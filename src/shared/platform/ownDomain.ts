/**
 * Dominio propio (W-173): Firebase Hosting también sirve el sitio en `docusmart-8904e.web.app` y en
 * `docusmart-8904e.firebaseapp.com`, y esos dominios no se pueden apagar. Las páginas ya declaran como canónica
 * su dirección en docusmart.online, pero quien llega a uno de ellos usaría la app en otro origen, con sus
 * preferencias y sus datos guardados aparte. Por eso cada página que se abre ahí salta a la misma dirección en
 * docusmart.online antes de cargar nada más.
 */

export const OWN_ORIGIN = 'https://docusmart.online'
const FIREBASE_HOSTS = /^docusmart-8904e\.(web\.app|firebaseapp\.com)$/

/** La dirección equivalente en docusmart.online, o null si la página ya está donde debe (o en localhost). */
export function ownDomainUrl(loc: Pick<Location, 'hostname' | 'pathname' | 'search' | 'hash'>): string | null {
  if (!FIREBASE_HOSTS.test(loc.hostname)) return null
  // Las rutas internas de Firebase (/__/…) quedan donde están.
  if (loc.pathname.startsWith('/__/')) return null
  return OWN_ORIGIN + loc.pathname + loc.search + loc.hash
}

if (typeof location !== 'undefined') {
  const target = ownDomainUrl(location)
  if (target) location.replace(target)
}
