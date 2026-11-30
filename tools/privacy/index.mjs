// Política de privacidad en los 12 idiomas (W-156). El español es site/privacidad.html; cada
// traducción trae sus fragmentos en el mismo orden (tools/privacy/segments.mjs).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkTranslation, sourceHash, sourceSegments } from './segments.mjs'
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

const PRIVACY = { en, pt, fr, it, de, ca, eu, ru, ja, ko, zh }
export const PRIVACY_SOURCE = 'site/privacidad.html'
const source = readFileSync(join(import.meta.dirname, '../..', PRIVACY_SOURCE), 'utf-8')
const segments = sourceSegments(source)
const hash = sourceHash(source)

// Un cambio en el español obliga a revisar las traducciones: nada puede quedar desactualizado en silencio.
for (const [lang, p] of Object.entries(PRIVACY)) {
  const where = `tools/privacy/${lang}.mjs`
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`${where}: slug inválido "${p.slug}"`)
  const bad = checkTranslation(segments, p.segments)
  if (bad.length) throw new Error(`${where}: ${bad.join('; ')}`)
  if (p.source !== hash) throw new Error(`${where}: el español cambió. Revisa la traducción y pon source: '${hash}'`)
}

export const privacySegments = (lang) => PRIVACY[lang].segments
/** Ruta pública: /privacidad o /en/privacy. */
export const privacyPath = (lang) => (lang === 'es' ? '/privacidad' : `/${lang}/${PRIVACY[lang].slug}`)
/** Archivo, relativo a site/. */
export const privacyFile = (lang) => `${privacyPath(lang).slice(1)}.html`
/** Los generados (el español se escribe a mano). */
export const privacyHtmlFiles = () => Object.keys(PRIVACY).map(privacyFile)
