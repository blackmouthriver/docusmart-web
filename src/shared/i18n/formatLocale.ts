/** Variante por defecto donde el idioma solo no basta: el español de la web es el de Colombia y el portugués, el de Brasil. */
const DEFAULTS: Record<string, string> = { es: 'es-CO', pt: 'pt-BR' }

/**
 * Con qué variante escribir números y fechas en el idioma de la app: la del navegador si es del mismo
 * idioma (inglés con un navegador británico → "en-GB", que pone el día primero) o la de siempre.
 */
export function formatLocale(lang: string, languages: readonly string[] = typeof navigator === 'undefined' ? [] : (navigator.languages ?? [navigator.language])): string {
  return languages.find((l) => l.includes('-') && l.split('-')[0] === lang) ?? DEFAULTS[lang] ?? lang
}

/** La de la página que se está viendo. */
export const pageLocale = (): string => (typeof document === 'undefined' ? DEFAULTS.es : formatLocale(document.documentElement.lang || 'es'))
