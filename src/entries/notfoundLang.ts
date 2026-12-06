// Página 404 (W-167): muestra el bloque del idioma de la ruta (/en/…), si no el del navegador, si no el español.
import { pickNotFoundLang } from '../shared/platform/notFoundLang'

const blocks = [...document.querySelectorAll<HTMLElement>('.nf-lang')]
const available = blocks.map((b) => b.lang)
const lang = pickNotFoundLang(location.pathname, navigator.languages ?? [navigator.language], available)
for (const b of blocks) b.hidden = b.lang !== lang
const shown = blocks.find((b) => b.lang === lang)
document.documentElement.lang = lang
if (shown?.dataset.title) document.title = shown.dataset.title
