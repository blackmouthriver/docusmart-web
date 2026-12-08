import INFO from '../files/infoPaths.json'
import PATHS from '../files/privacyPaths.json'

const inLang = (paths: Record<string, string>, lang: string) => `${paths[lang.slice(0, 2)] ?? paths.es}.html`

/** La política de privacidad en un idioma (español si no lo hay). */
export const privacyHref = (lang: string): string => inLang(PATHS, lang)
/** Términos de uso, Contacto y Comprobar privacidad (W-175), igual. */
export const infoHref = (page: 'terms' | 'contact' | 'verify', lang: string): string => inLang(INFO[page], lang)
