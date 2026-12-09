/**
 * Avisos de violaciones de la CSP y de Trusted Types en producción (W-173).
 *
 * Firebase Hosting en el plan gratuito no tiene funciones para recibir `report-to`, y mandar los informes a un
 * servicio externo sacaría datos del visitante a un tercero. Por eso la página escucha `securitypolicyviolation`
 * y manda a Analytics un evento `csp_violation` con lo mínimo:
 *  - `directive`: la directiva violada (por ejemplo `script-src-elem` o `require-trusted-types-for`).
 *  - `blocked`: solo el origen de lo bloqueado (`https://ejemplo.com`), el esquema (`blob:`, `data:`) o la
 *    palabra del navegador (`inline`, `eval`, `trusted-types-sink`…). Nunca la ruta ni la consulta de la URL.
 * Como todo evento, sale solo si el visitante aceptó la analítica (`track` lo comprueba).
 *
 * Se descartan las violaciones de extensiones del navegador (no son del sitio) y las repetidas: cada pareja
 * directiva/bloqueado se avisa una vez por página, con un máximo de MAX_PER_PAGE avisos.
 */
import { track } from './analytics'

export const MAX_PER_PAGE = 5

/** Palabras que el navegador pone en `blockedURI` en vez de una URL. */
const KEYWORDS = new Set(['inline', 'eval', 'wasm-eval', 'self', 'trusted-types-policy', 'trusted-types-sink'])
const EXTENSION = /^(chrome|moz|safari(-web)?|ms-browser)-extension:/i

export type Violation = Pick<SecurityPolicyViolationEvent, 'effectiveDirective' | 'blockedURI' | 'sourceFile'>

/** Lo que se puede contar de lo bloqueado, sin ruta ni consulta. */
export function blockedLabel(blockedURI: string): string {
  const raw = (blockedURI || '').trim()
  if (!raw) return 'inline'
  if (KEYWORDS.has(raw)) return raw
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(raw)?.[1]?.toLowerCase()
  if (scheme === 'http' || scheme === 'https' || scheme === 'wss' || scheme === 'ws') {
    try {
      return new URL(raw).origin
    } catch {
      return 'otro'
    }
  }
  return scheme ? `${scheme}:` : 'otro'
}

/** Los parámetros del evento, o null si la violación no se avisa. */
export function violationParams(v: Violation): { directive: string; blocked: string } | null {
  if (EXTENSION.test(v.blockedURI || '') || EXTENSION.test(v.sourceFile || '')) return null
  const directive = (v.effectiveDirective || '').trim() || 'desconocida'
  return { directive, blocked: blockedLabel(v.blockedURI) }
}

type Target = Pick<EventTarget, 'addEventListener'>
type Report = (name: string, params: { directive: string; blocked: string }) => void

/** Escucha las violaciones de `target` y avisa cada una con `report`. Devuelve cuántas se avisaron (para pruebas). */
export function watchCspViolations(target: Target, report: Report = track): () => number {
  const seen = new Set<string>()
  target.addEventListener('securitypolicyviolation', (e) => {
    if (seen.size >= MAX_PER_PAGE) return
    const params = violationParams(e as SecurityPolicyViolationEvent)
    if (!params) return
    const key = `${params.directive} ${params.blocked}`
    if (seen.has(key)) return
    seen.add(key)
    report('csp_violation', params)
  })
  return () => seen.size
}

if (typeof document !== 'undefined') watchCspViolations(document)
