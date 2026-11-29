import PATHS from '../files/privacyPaths.json'

/** La política de privacidad en un idioma (español si no lo hay). */
export const privacyHref = (lang: string): string => `${(PATHS as Record<string, string>)[lang.slice(0, 2)] ?? PATHS.es}.html`
