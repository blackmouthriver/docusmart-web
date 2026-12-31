/**
 * Publicidad de la web (W-90) con Google AdSense. APAGADA mientras los IDs de
 * los bloques estén vacíos: sin IDs no se descarga nada de Google, no se
 * reserva espacio y el aviso de cookies sigue hablando solo de analítica.
 *
 * Para activarla, sigue docs/ANUNCIOS.md: además de poner aquí los IDs hay que
 * abrir la CSP de firebase.json y actualizar la política de privacidad (una
 * prueba falla si se activan los anuncios sin abrir la CSP).
 */
export const ADS_CLIENT = 'ca-pub-1109506701099935'
export const ADS_ORIGIN = 'https://pagead2.googlesyndication.com'
export const ADS_SCRIPT = `${ADS_ORIGIN}/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}`

/**
 * Dónde puede ir un anuncio: solo en páginas con contenido propio. Nunca en la portada, la política de
 * privacidad ni la app web. Las páginas de herramientas y el listado quedan apagados desde el 2026-12-30:
 * AdSense volvió a rechazar el sitio y son las páginas con menos texto propio (política «Valor del inventario»).
 */
export type AdPlace = 'tool' | 'hub' | 'guide'

/** `data-ad-slot` de cada bloque Display adaptable creado en AdSense. */
export const AD_SLOTS: Record<AdPlace, string> = {
  /** Páginas de herramientas: apagado. Bloque de AdSense: 2392088871. */
  tool: '',
  /** /herramientas: apagado. Bloque de AdSense: 5485156078. */
  hub: '',
  /** Guías: antes de las preguntas frecuentes. Usa el bloque creado para las herramientas hasta tener uno propio. */
  guide: '2392088871',
}

export function adsEnabled(slots: Record<AdPlace, string> = AD_SLOTS): boolean {
  return Object.values(slots).some((s) => s.trim() !== '')
}
