#!/usr/bin/env node
/**
 * «Lo más usado» (W-162): lee de Google Analytics cuántas veces terminó bien cada herramienta
 * (evento `tool_done`, dimensión `tool`) en los últimos 30 días, web y app juntas, y escribe en
 * tools/top-tools.json SOLO la lista ordenada de ids, nunca las cifras.
 *
 * Lo corre el trabajo semanal .github/workflows/top-tools.yml con dos secretos que crea el dueño:
 *   GA_PROPERTY_ID  número de la propiedad de Analytics (p. ej. 123456789)
 *   GA_SA_KEY       clave JSON de una cuenta de servicio con permiso de solo lectura («Lector»)
 * Nunca se imprimen. Sin secretos, o si la lista no alcanza 10 herramientas con datos suficientes,
 * el archivo no se toca (se queda la última lista buena, o ninguna).
 */
import { createSign } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { TOP_FILE, TOP_MIN_USES, TOP_SIZE, pageToolKey, readTop, topPages } from '../tools/top-tools.mjs'

const root = join(import.meta.dirname, '..')
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly'

const b64url = (data) => Buffer.from(data).toString('base64url')

/** Token de acceso de la cuenta de servicio (OAuth 2.0 con JWT firmado, sin dependencias). */
export async function accessToken(key, fetchImpl = fetch) {
  const now = Math.floor(Date.now() / 1000)
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = b64url(JSON.stringify({ iss: key.client_email, scope: SCOPE, aud: key.token_uri ?? 'https://oauth2.googleapis.com/token', iat: now, exp: now + 600 }))
  const signature = createSign('RSA-SHA256').update(`${header}.${claims}`).sign(key.private_key, 'base64url')
  const res = await fetchImpl(key.token_uri ?? 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${header}.${claims}.${signature}` }),
  })
  if (!res.ok) throw new Error(`No se obtuvo el token (HTTP ${res.status})`)
  return (await res.json()).access_token
}

/** Filas [{ tool, uses }] de los últimos 30 días, de más a menos usadas. */
export async function fetchUses(propertyId, token, fetchImpl = fetch) {
  const res = await fetchImpl(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      dateRanges: [{ startDate: '30daysAgo', endDate: 'yesterday' }],
      dimensions: [{ name: 'customEvent:tool' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: { filter: { fieldName: 'eventName', stringFilter: { value: 'tool_done', matchType: 'EXACT' } } },
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 100,
    }),
  })
  if (!res.ok) throw new Error(`Analytics respondió HTTP ${res.status}`)
  const data = await res.json()
  return (data.rows ?? []).map((r) => ({ tool: r.dimensionValues?.[0]?.value ?? '', uses: Number(r.metricValues?.[0]?.value ?? 0) }))
}

/**
 * Ids del top, en orden: herramientas con página en la web y al menos TOP_MIN_USES usos, una por
 * página, hasta TOP_SIZE. Vacía si no alcanzan TOP_SIZE. Exportada para las pruebas.
 */
export function rankIds(rows) {
  const ids = rows.filter((r) => r.tool && r.uses >= TOP_MIN_USES).map((r) => r.tool)
  const top = topPages(ids)
  return top.map((page) => ids.find((id) => pageToolKey(page) === id))
}

async function main() {
  const propertyId = process.env.GA_PROPERTY_ID?.trim()
  const rawKey = process.env.GA_SA_KEY?.trim()
  if (!propertyId || !rawKey) {
    console.log('Sin GA_PROPERTY_ID o GA_SA_KEY: no se actualiza la lista.')
    return
  }
  const rows = await fetchUses(propertyId, await accessToken(JSON.parse(rawKey)))
  const ids = rankIds(rows)
  if (!ids.length) {
    console.log(`Todavía no hay ${TOP_SIZE} herramientas con al menos ${TOP_MIN_USES} usos: se queda la lista actual.`)
    return
  }
  if (JSON.stringify(readTop(root).ids) === JSON.stringify(ids)) {
    console.log('La lista no cambió.')
    return
  }
  writeFileSync(join(root, TOP_FILE), `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), ids }, null, 2)}\n`)
  console.log(`Lista actualizada: ${ids.length} herramientas.`)
}

// Solo al correrlo directamente (las pruebas importan rankIds sin ejecutar nada).
if (process.argv[1]?.replace(/\\/g, '/').endsWith('scripts/top-tools.mjs')) {
  main().catch((err) => {
    // Sin detalles de la respuesta: podrían incluir datos de la cuenta.
    console.error(`No se pudo actualizar la lista: ${err.message}`)
    process.exit(1)
  })
}
