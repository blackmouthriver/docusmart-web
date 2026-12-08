// Páginas de información (W-156/W-157): Términos de uso, Acerca de, Contacto y Comprobar privacidad (W-175), en los 12 idiomas.
// El español (es.mjs) es la fuente. Cada idioma trae las mismas secciones, con el mismo número de
// párrafos y de puntos en cada lista. Marcas dentro del texto: {privacy}, {tools}, {guides}, {contact},
// {terms}, {home}, {play}, {mail}, {facebook}, {instagram}, {tiktok}; y el bloque {mailbox}.
import es from './es.mjs'
import en from './en.mjs'
import pt from './pt.mjs'
import fr from './fr.mjs'
import it from './it.mjs'
import de from './de.mjs'
import ca from './ca.mjs'
import eu from './eu.mjs'
import ru from './ru.mjs'
import ja from './ja.mjs'
import ko from './ko.mjs'
import zh from './zh.mjs'

const INFO = { es, en, pt, fr, it, de, ca, eu, ru, ja, ko, zh }
export const INFO_PAGES = ['terms', 'about', 'contact', 'verify']
/** Fecha de cada página: la de Términos también se muestra en la página. */
export const INFO_UPDATED = { terms: '2026-11-30', about: '2026-11-30', contact: '2026-11-29', verify: '2026-12-06' }

// Cada traducción debe tener la misma forma que el español: nada puede quedar sin traducir.
const shape = (p) => JSON.stringify(p.sections.map(([, blocks]) => blocks.map((b) => (Array.isArray(b) ? b.length : b === '{mailbox}' ? 'm' : 'p'))))
const marks = (p) => JSON.stringify((JSON.stringify(p.sections).match(/\{[a-z]+\}/g) ?? []).sort())
for (const [lang, info] of Object.entries(INFO)) {
  if (!info.back || !info.updated.includes('{date}')) throw new Error(`tools/info/${lang}.mjs: faltan back o updated`)
  if (lang !== 'es' && !info.notice?.includes('{original}')) throw new Error(`tools/info/${lang}.mjs: falta notice con {original}`)
  for (const id of INFO_PAGES) {
    const p = info[id]
    if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`tools/info/${lang}.mjs: slug inválido "${p.slug}"`)
    if (shape(p) !== shape(es[id])) throw new Error(`tools/info/${lang}.mjs: ${id} no tiene las mismas secciones que el español`)
    if (marks(p) !== marks(es[id])) throw new Error(`tools/info/${lang}.mjs: ${id} no tiene los mismos enlaces que el español`)
  }
}

export const infoIn = (lang) => INFO[lang]
/** Ruta pública: /terminos o /en/terms. */
export const infoPath = (id, lang) => (lang === 'es' ? `/${es[id].slug}` : `/${lang}/${INFO[lang][id].slug}`)
/** Archivo generado, relativo a site/. */
export const infoFile = (id, lang) => `${infoPath(id, lang).slice(1)}.html`
export const infoHtmlFiles = () => Object.keys(INFO).flatMap((lang) => INFO_PAGES.map((id) => infoFile(id, lang)))
