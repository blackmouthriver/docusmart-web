/**
 * Idioma de la página 404 (W-167): el del primer tramo de la ruta (/en/…) si existe en la página;
 * si no, el primero del navegador que exista; si no, español.
 */
export function pickNotFoundLang(pathname: string, browser: readonly string[], available: readonly string[]): string {
  const first = pathname.split('/').filter(Boolean)[0]?.toLowerCase()
  if (first && first !== 'es' && available.includes(first)) return first
  for (const l of browser) {
    const base = l.toLowerCase().split('-')[0]
    if (available.includes(base)) return base
  }
  return 'es'
}
