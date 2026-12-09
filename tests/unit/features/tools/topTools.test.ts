// «Lo más usado» en /herramientas (W-162): la lista sale de datos reales y nunca se inventa.
import { generateKeyPairSync } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { pages } from '../../../../tools/pages.mjs'
import { TOP_MIN_USES, TOP_SIZE, pageToolKey, readTop, topPages } from '../../../../tools/top-tools.mjs'
import { accessToken, fetchUses, rankIds } from '../../../../scripts/top-tools.mjs'
import { CATALOG, toolKeyForPage } from '../../../../src/features/tools/core/catalog'

const keys = pages.map(pageToolKey).filter((k): k is string => !!k)
const uniqueKeys = [...new Set(keys)]

describe('id de cada página', () => {
  it('es el mismo que manda tool_done (toolKeyForPage) y existe en el catálogo', () => {
    for (const p of pages) {
      const tool = p.tool as { kind?: string; id?: string }
      expect(pageToolKey(p), p.slug).toBe(toolKeyForPage(tool.kind, tool.id))
      const key = pageToolKey(p)
      if (key) expect(CATALOG.some((c) => c.key === key), `${p.slug} → ${key}`).toBe(true)
    }
  })
})

describe('topPages', () => {
  it('con 10 herramientas devuelve sus páginas en orden, sin repetir', () => {
    const ids = uniqueKeys.slice(0, TOP_SIZE)
    const top = topPages(ids)
    expect(top).toHaveLength(TOP_SIZE)
    expect(top.map(pageToolKey)).toEqual(ids)
  })
  it('con menos de 10, o con ids que no tienen página, no devuelve nada', () => {
    expect(topPages(uniqueKeys.slice(0, TOP_SIZE - 1))).toEqual([])
    expect(topPages([...uniqueKeys.slice(0, TOP_SIZE - 1), 'no/existe'])).toEqual([])
    expect(topPages([])).toEqual([])
  })
})

describe('rankIds', () => {
  const rows = uniqueKeys.slice(0, 12).map((tool, i) => ({ tool, uses: 100 - i }))
  it('toma las 10 primeras con usos suficientes, en el orden de Analytics', () => {
    expect(rankIds(rows)).toEqual(uniqueKeys.slice(0, TOP_SIZE))
  })
  it('descarta las que tienen pocos usos o no tienen página, y si no alcanza no devuelve nada', () => {
    const few = rows.map((r, i) => (i === 0 ? { ...r, uses: TOP_MIN_USES - 1 } : r))
    expect(rankIds(few)).toEqual(uniqueKeys.slice(1, TOP_SIZE + 1))
    expect(rankIds([{ tool: '(not set)', uses: 999 }, { tool: 'no/existe', uses: 999 }, ...rows]).slice(0, 1)).toEqual([uniqueKeys[0]])
    expect(rankIds(rows.slice(0, TOP_SIZE - 1))).toEqual([])
  })
})

describe('consulta a Analytics', () => {
  it('pide un token de solo lectura firmado con la clave de la cuenta de servicio', async () => {
    const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
    const fetchImpl = vi.fn(async (_url: string, init: RequestInit) => {
      const body = new URLSearchParams(String(init.body))
      const claims = JSON.parse(Buffer.from(String(body.get('assertion')).split('.')[1], 'base64url').toString())
      expect(claims.scope).toBe('https://www.googleapis.com/auth/analytics.readonly')
      expect(claims.iss).toBe('lector@ejemplo.iam.gserviceaccount.com')
      return new Response(JSON.stringify({ access_token: 'tok' }))
    })
    const key = { client_email: 'lector@ejemplo.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }).toString() }
    expect(await accessToken(key, fetchImpl as unknown as typeof fetch)).toBe('tok')
  })
  it('cuenta solo tool_done por herramienta en los últimos 30 días', async () => {
    const fetchImpl = vi.fn(async (url: string, init: RequestInit) => {
      expect(url).toContain('/properties/123:runReport')
      const req = JSON.parse(String(init.body))
      expect(req.dimensions).toEqual([{ name: 'customEvent:tool' }])
      expect(req.dimensionFilter.filter.stringFilter.value).toBe('tool_done')
      expect(req.dateRanges[0].startDate).toBe('30daysAgo')
      return new Response(JSON.stringify({ rows: [{ dimensionValues: [{ value: 'pdf/unir' }], metricValues: [{ value: '42' }] }] }))
    })
    expect(await fetchUses('123', 'tok', fetchImpl as unknown as typeof fetch)).toEqual([{ tool: 'pdf/unir', uses: 42 }])
  })
})

describe('página de herramientas', () => {
  it('sin una lista real (la de hoy), no muestra la sección', () => {
    expect(readTop().ids.length < TOP_SIZE || topPages(readTop().ids).length === TOP_SIZE).toBe(true)
    if (!topPages(readTop().ids).length) expect(readFileSync('site/herramientas.html', 'utf8')).not.toContain('data-top')
  })
  it('el buscador oculta la sección mientras se escribe', () => {
    expect(readFileSync('src/entries/tools-hub.ts', 'utf8')).toContain("top.hidden = query.trim() !== ''")
  })
})
