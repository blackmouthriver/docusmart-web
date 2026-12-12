// Genera las páginas para buscadores a partir de tools/pages.mjs (español) y de
// tools/locales/<idioma>.mjs (traducciones):
//   - Una página por herramienta: /unir-pdf (español) y /en/merge-pdf, etc.
//   - La portada en cada idioma: /en/ se arma desde site/index.html con la tabla
//     de reemplazos del idioma, así hay una sola portada que mantener.
//   - hreflang entre todas las versiones, selector de idioma y sitemap.xml.
// Las páginas se escriben en site/ (la raíz de Vite). El texto queda en el HTML
// para que los buscadores lo lean sin ejecutar JavaScript; la herramienta se
// monta encima con src/entries/tool-page.tsx.
// Se ejecuta antes de `dev` y `build`; los archivos generados se versionan y el
// CI verifica que estén al día (`npm run pages:check`).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { CATEGORIES, FEATURED, FACEBOOK_URL, INSTAGRAM_URL, PAGES_UPDATED, PRIVACY_UPDATED, SITE, TIKTOK_URL, pages } from '../tools/pages.mjs'
import { KB_OWN, buildKb, kbJson } from '../tools/assistant/build.mjs'
import { GUIDES_UPDATED } from '../tools/guides.mjs'
import { GUIDE_IMAGES, ogShot } from '../tools/guide-images.mjs'
import { SHOT_WIDTHS } from '../tools/guide-shots.mjs'
import { GUIDE_LANGS, guideFile, guideLangs, guidePath, guideUi, guides, guidesIn, guidesIndexFile, guidesIndexPath, hasGuideIn, hasGuides, localizedGuide } from '../tools/guides/index.mjs'
import { PRIVACY_SOURCE, privacyFile, privacyPath, privacySegments } from '../tools/privacy/index.mjs'
import { mapSegments } from '../tools/privacy/segments.mjs'
import { INFO_PAGES, INFO_UPDATED, infoFile, infoIn, infoPath } from '../tools/info/index.mjs'
import { TRAMITES, TRAMITES_FILE, TRAMITES_PATH } from '../tools/tramites.mjs'
import { readTop, topPages } from '../tools/top-tools.mjs'
import { ES, LANGS, LOCALES, filePath, homePath, hubFile, hubPath, localized, pagePath, toolCount } from '../tools/locales/index.mjs'

const root = join(import.meta.dirname, '..')
/** Carpeta de las páginas HTML (raíz de Vite), relativa al proyecto. */
const SITE_DIR = 'site'
/** Ruta del script de entrada desde una página a cierta profundidad bajo site/. */
const entryScript = (name, depth) => `${'../'.repeat(depth + 1)}src/entries/${name}`
const check = process.argv.includes('--check')
const stale = []

/** Escribe el archivo si cambió (o lo anota como desactualizado con --check). */
function emit(rel, content) {
  const file = join(root, rel)
  let current = null
  try {
    current = readFileSync(file, 'utf-8')
  } catch {
    /* todavía no existe */
  }
  if (current === content) return
  if (check) stale.push(rel)
  else {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
  }
}

// ── Íconos (W-73): los mismos trazos que src/shared/ui/Icon.tsx, para no duplicarlos ──
const ICON_PATHS = Object.fromEntries(
  [...readFileSync(join(root, 'src/shared/ui/Icon.tsx'), 'utf-8').matchAll(/^ {2}([a-z]+): '([^']+)'/gm)].map((m) => [m[1], m[2]]),
)
/** SVG decorativo (aria-hidden) con un ícono de la app. */
function svg(name, cls) {
  const d = ICON_PATHS[name]
  if (!d) throw new Error(`Ícono desconocido: ${name}`)
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
}
/** Ícono de cada herramienta, el mismo que usa en la app web (PdfTools, ImageTools, Converter…). */
const PDF_ICONS = { unir: 'merge', reordenar: 'reorder', numerar: 'hash', marca: 'stamp', dividir: 'split', rotar: 'rotate', escanear: 'camera', formulario: 'form', editar: 'edit', imagenes: 'images', comparar: 'compare', censurar: 'redact', firmar: 'pen', recortar: 'crop', comprimir: 'compress', proteger: 'lock', desbloquear: 'unlock', reparar: 'wrench', ocr: 'text', pdfa: 'archive' }
const IMG_ICONS = { comprimir: 'compress', redimensionar: 'resize', recortar: 'crop', rotar: 'rotate', fondo: 'eraser', documento: 'user', marca: 'stamp', ajustar: 'settings', texto: 'text' }
const CONV_ICONS = { 'img-pdf': 'image', 'img-png': 'image', 'img-jpg': 'image', 'img-webp': 'image', 'heic-jpg': 'image', 'img-gif': 'image', 'img-avif': 'image', 'img-ico': 'image', 'svg-png': 'image', 'tiff-jpg': 'image', 'pdf-img': 'images', 'pdf-txt': 'text' }
function toolIcon({ kind, id }) {
  if (kind === 'pdf') return PDF_ICONS[id] ?? 'pdf'
  if (kind === 'img') return IMG_ICONS[id] ?? 'image'
  if (kind === 'conv') return CONV_ICONS[id] ?? 'convert'
  if (kind === 'archive') return id === 'extraer' ? 'folder' : 'archive'
  if (kind === 'text') return { contar: 'text', comparar: 'compare', contrasena: 'lock' }[id] ?? 'text'
  if (kind === 'meta') return 'eraser'
  if (kind === 'hash') return 'fingerprint'
  if (kind === 'media') return { audio: 'music', convertir: 'convert', recortar: 'scissors', comprimir: 'compress', texto: 'volume' }[id] ?? 'video'
  if (kind === 'doc') return id === 'cv' ? 'user' : 'file'
  return id === 'leer' ? 'camera' : 'qr'
}
/** Los tres pasos: elegir → la herramienta → descargar (escribir en el QR, cámara al escanear). */
function stepIcons(tool) {
  const first = tool.kind === 'qr' && tool.id !== 'leer' ? 'type' : tool.id === 'escanear' || tool.id === 'leer' ? 'camera' : 'upload'
  return [first, toolIcon(tool), 'download']
}

/** Primera letra en minúscula para "Cómo unir PDF…", salvo siglas como OCR. */
const lowerFirst = (s) => (/^\p{Lu}{2}/u.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/**
 * Título para <title>: Google corta los resultados en unos 60 caracteres, así que a los largos
 * se les quita el sufijo " | DocuSmart" (la marca sigue en og:title y en los datos estructurados).
 */
export const searchTitle = (t) => ([...t].length > 60 ? t.replace(/\s*\|\s*DocuSmart$/, '') : t)
// JSON-LD dentro de <script>: evita que un "</" del texto cierre la etiqueta.
const jsonLd = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')

/** <link rel="alternate" hreflang> de una página en todos los idiomas (más x-default = español). */
function alternates(pathFor) {
  return [
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${SITE}${pathFor(l)}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor(ES)}">`,
  ].join('\n')
}

/** Selector de idioma sin JavaScript: enlaces a la misma página en cada idioma. */
function langMenu(current, pathFor, cls, indent) {
  const items = LANGS.map(
    (l) =>
      `    <li><a href="${pathFor(l)}" hreflang="${l.lang}" lang="${l.lang}" data-set-lang="${l.lang}"${l.lang === current.lang ? ' aria-current="page"' : ''}>${esc(l.label)}</a></li>`,
  )
  return [
    `<details class="${cls}">`,
    `  <summary aria-label="${current.lang.toUpperCase()} · ${esc(current.ui.langMenu)}: ${esc(current.label)}"><span aria-hidden="true">🌐</span> ${current.lang.toUpperCase()}</summary>`,
    '  <ul>',
    ...items,
    '  </ul>',
    '</details>',
  ]
    .map((l) => indent + l)
    .join('\n')
}

// ── Guías relacionadas en las páginas de herramientas (W-19) ──────────────
// ── Pie de página común (W-157) ─────────────────────────────────────────────
/** Las herramientas más usadas, en el pie de todas las páginas. */
const FOOT_TOOLS = ['unir-pdf', 'comprimir-pdf', 'pdf-a-word', 'imagen-a-pdf', 'firmar-pdf']
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.docsmart'
export const CONTACT_EMAIL = 'supportdocusmart@docusmart.online'
/**
 * Pie común de las páginas estáticas (portada, herramientas, listado, guías, privacidad, acerca de y
 * contacto): marca, herramientas más usadas, recursos y lo legal, en el idioma de la página.
 */
function siteFoot(loc) {
  const ui = loc.ui
  const tools = FOOT_TOOLS.map((slug) => {
    const page = pages.find((x) => x.slug === slug)
    if (!page) throw new Error(`pie de página: herramienta desconocida ${slug}`)
    return `        <li><a href="${pagePath(page, loc)}">${esc(localized(page, loc).h1)}</a></li>`
  }).join('\n')
  const guides = hasGuides(loc.lang) ? `        <li><a href="${guidesIndexPath(loc.lang)}" data-track="guides_footer">${esc(guideUi(loc.lang).guides)}</a></li>\n` : ''
  return `<footer class="site-foot">
  <div class="sf-inner">
    <div class="sf-brand">
      <a class="sf-logo" href="${homePath(loc)}"><img src="/img/icon.svg" alt="" width="32" height="32">DocuSmart</a>
      <p>${esc(ui.footTagline)}</p>
      <p class="sf-social">
        <a href="${FACEBOOK_URL}" target="_blank" rel="noopener" data-track="facebook_footer">Facebook</a>
        <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener" data-track="instagram_footer">Instagram</a>
        <a href="${TIKTOK_URL}" target="_blank" rel="noopener" data-track="tiktok_footer">TikTok</a>
      </p>
    </div>
    <nav class="sf-col" aria-label="${esc(ui.footTools)}">
      <h2 class="sf-title">${esc(ui.footTools)}</h2>
      <ul>
${tools}
        <li><a href="${hubPath(loc)}">${esc(ui.allTools)}</a></li>
      </ul>
    </nav>
    <nav class="sf-col" aria-label="${esc(ui.footResources)}">
      <h2 class="sf-title">${esc(ui.footResources)}</h2>
      <ul>
${guides}${loc.lang === 'es' ? `        <li><a href="${TRAMITES_PATH}" data-track="tramites_footer">${esc(TRAMITES.footLink)}</a></li>\n` : ''}        <li><a href="/app/" data-track="web_app_footer">DocuSmart Web</a></li>
        <li><a href="${PLAY_URL}" target="_blank" rel="noopener" data-track="play_store_footer">${esc(ui.footAndroid)}</a></li>
        <li><a href="${infoPath('about', loc.lang)}">${esc(ui.footAbout)}</a></li>
      </ul>
    </nav>
    <nav class="sf-col" aria-label="${esc(ui.footLegal)}">
      <h2 class="sf-title">${esc(ui.footLegal)}</h2>
      <ul>
        <li><a href="${privacyPath(loc.lang)}">${esc(ui.footPrivacy)}</a></li>
        <li><a href="${infoPath('terms', loc.lang)}">${esc(ui.footTerms)}</a></li>
        <li><a href="${infoPath('contact', loc.lang)}">${esc(ui.footContact)}</a></li>
        <li><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
        <li><button type="button" class="sf-link" data-consent-open hidden>${esc(ui.footConsent)}</button></li>
      </ul>
    </nav>
  </div>
  <p class="sf-bottom">© DocuSmart · docusmart.online</p>
</footer>`
}

function relatedGuides(page, loc) {
  if (!hasGuides(loc.lang)) return ''
  const list = guidesIn(loc.lang).filter((g) => g.tools.includes(page.slug))
  if (!list.length) return ''
  const gui = guideUi(loc.lang)
  return `  <section class="tp-wrap tp-section reveal">
    <h2>${esc(gui.related)}</h2>
    <ul class="tp-related">
${list.map((g) => `      <li><a href="${guidePath(g, loc.lang)}"><b>${esc(localizedGuide(g, loc.lang).h1)}</b><span>${esc(gui.minutes.replace('{n}', String(g.minutes)))}</span></a></li>`).join('\n')}
    </ul>
  </section>

`
}

// ── Página de cada herramienta ───────────────────────────────────────────────
function render(page, loc) {
  const p = localized(page, loc)
  const ui = loc.ui
  const url = `${SITE}${pagePath(page, loc)}`
  const pathFor = (l) => pagePath(page, l)
  const related = pages.filter((x) => x.slug !== page.slug)
  const toolAttrs = `data-kind="${esc(page.tool.kind)}"${page.tool.id ? ` data-id="${esc(page.tool.id)}"` : ''} data-slug="${esc(page.slug)}"`
  const home = homePath(loc)

  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${p.h1} · DocuSmart`,
      url,
      description: p.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: ui.os,
      isAccessibleForFree: true,
      inLanguage: loc.lang,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'DocuSmart', url: SITE, sameAs: [FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'DocuSmart', item: `${SITE}${home}` },
        { '@type': 'ListItem', position: 2, name: p.h1, item: url },
      ],
    },
  ]

  return `<!doctype html>
<!-- Generado por scripts/generate-tool-pages.mjs desde tools/pages.mjs. No editar a mano. -->
<html lang="${loc.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(searchTitle(p.title))}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="theme-color" content="#0B1020">
<link rel="canonical" href="${url}">
${alternates(pathFor)}
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DocuSmart">
<meta property="og:locale" content="${loc.ogLocale}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/og/${loc.lang}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonLd(structured)}
</script>
</head>
<body class="tool-page">
<a class="skip-link" href="#tool">${esc(ui.skip)}</a>
<header class="tp-nav">
  <div class="tp-wrap tp-nav-inner">
    <a class="tp-brand" href="${home}"><img src="/img/icon.svg" alt="" width="30" height="30">DocuSmart</a>
    <nav aria-label="${esc(ui.navMain)}">
      <a href="#herramientas">${esc(ui.navTools)}</a>
      <a href="/app/">${esc(ui.navWebApp)}</a>
${langMenu(loc, pathFor, 'tp-lang', '      ')}
      <a class="tp-nav-cta" href="https://play.google.com/store/apps/details?id=com.docsmart" target="_blank" rel="noopener" data-track="play_store_tool">${esc(ui.navDownload)}</a>
    </nav>
  </div>
</header>

<main>
  <section class="tp-hero">
    <div class="tp-wrap tp-hero-grid">
      <div class="tp-hero-text">
      <nav class="tp-crumbs" aria-label="${esc(ui.crumbs)}"><a href="${home}">DocuSmart</a><span aria-hidden="true">›</span><span>${esc(p.h1)}</span></nav>
      <h1>${esc(p.h1)}</h1>
      <p class="tp-lead">${esc(p.lead)}</p>
      <ul class="tp-badges">
${ui.badges.map((b) => `        <li>${esc(b)}</li>`).join('\n')}
      </ul>
      </div>
      <div class="tp-hero-art" aria-hidden="true">
        <span class="tp-ring"></span><span class="tp-ring tp-ring-2"></span>
        <span class="tp-tile">${svg(toolIcon(page.tool), 'tp-tile-ico')}<span class="tp-scan"></span></span>
        <span class="tp-chip tp-chip-a">${svg('shield', 'tp-chip-ico')}</span>
        <span class="tp-chip tp-chip-b">${svg('check', 'tp-chip-ico')}</span>
      </div>
    </div>
  </section>

  <section class="tp-wrap tp-tool" aria-label="${esc(ui.toolAria)}">
    <div id="tool" ${toolAttrs}>
      <noscript><p class="tp-noscript">${esc(ui.noscript)}</p></noscript>
    </div>
  </section>

  <section class="tp-wrap tp-section reveal">
    <h2>${esc(p.howTo ?? ui.howTo.replace('{tool}', lowerFirst(p.h1)))}</h2>
    <ol class="tp-steps" data-stagger="120">
${p.steps.map((s, i) => `      <li class="reveal"><span class="tp-step-ico">${svg(stepIcons(page.tool)[i] ?? 'check', 'tp-step-svg')}</span><span>${esc(s)}</span></li>`).join('\n')}
    </ol>
  </section>

  <section class="tp-wrap tp-section tp-privacy reveal">
    <h2>${esc(ui.privacyTitle)}</h2>
    <p>${esc(ui.privacyText)} <a href="${privacyPath(loc.lang)}">${esc(ui.privacyLink)}</a>.</p>
  </section>

  <section class="tp-wrap tp-section reveal">
    <h2>${esc(ui.faqTitle)}</h2>
    <div class="tp-faq">
${p.faq.map(([q, a]) => `      <details>\n        <summary>${esc(q)}</summary>\n        <p>${esc(a)}</p>\n      </details>`).join('\n')}
    </div>
  </section>

${relatedGuides(page, loc)}  <section class="tp-wrap tp-section reveal" id="herramientas">
    <h2>${esc(ui.moreTools)}</h2>
    <ul class="tp-related">
${related.map((r) => `      <li><a href="${pagePath(r, loc)}"><b>${esc(localized(r, loc).h1)}</b><span>${esc(localized(r, loc).short)}</span></a></li>`).join('\n')}
      <li><a href="${hubPath(loc)}"><b>${esc(ui.allTools)}</b><span>${esc(toolCount(loc, pages.length))}</span></a></li>
    </ul>
  </section>

  <section class="tp-wrap tp-section reveal" data-reveal="scale">
    <div class="tp-cta">
      <div>
        <h2>${esc(ui.ctaTitle)}</h2>
        <p>${esc(ui.ctaText)}</p>
      </div>
      <a class="btn btn-primary ds-press" href="https://play.google.com/store/apps/details?id=com.docsmart" target="_blank" rel="noopener" data-track="play_store_tool_cta">${esc(ui.ctaBtn)}</a>
    </div>
  </section>
</main>

${siteFoot(loc)}
<script type="module" src="${entryScript('tool-page.tsx', loc.lang === 'es' ? 0 : 1)}"></script>
</body>
</html>
`
}

for (const loc of LANGS) for (const page of pages) emit(`${SITE_DIR}/${filePath(page, loc)}`, render(page, loc))

// ── Página "Todas las herramientas" (W-78) ──────────────────────────────────
/** Herramientas de una categoría, en orden alfabético según el idioma. */
/** ¿La página se lista en la categoría? (la suya o una de alsoIn, W-119). */
/** Las más usadas primero en su categoría (W-154 i). */
const featuredRank = (p) => (FEATURED.includes(p.slug) ? FEATURED.indexOf(p.slug) : FEATURED.length)
const inCategory = (p, id) => p.category === id || (p.alsoIn ?? []).includes(id)
function toolsIn(cat, loc) {
  const collator = new Intl.Collator(loc.lang, { sensitivity: 'base', numeric: true })
  return pages
    .filter((p) => inCategory(p, cat.id))
    .map((p) => ({ page: p, l: localized(p, loc) }))
    .sort((a, b) => featuredRank(a.page) - featuredRank(b.page) || collator.compare(a.l.h1, b.l.h1))
}

function renderHub(loc) {
  const ui = loc.ui
  const url = `${SITE}${hubPath(loc)}`
  const home = homePath(loc)
  const n = pages.length
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: ui.hubTitle,
    url,
    description: ui.hubDescription,
    inLanguage: loc.lang,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: n,
      itemListElement: CATEGORIES.flatMap((c) => toolsIn(c, loc).filter((t) => t.page.category === c.id)).map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.l.h1, url: `${SITE}${pagePath(t.page, loc)}` })),
    },
  }
  // «Lo más usado» (W-162): solo con una lista real de 10, nunca inventada.
  const top = topPages(readTop(root).ids)
  const topSection = top.length
    ? `    <section class="th-cat th-top reveal" data-top aria-labelledby="h-top">
      <div class="th-cat-head"><span class="th-cat-ico">${svg('chart', 'th-svg')}</span><div><p class="th-top-eyebrow">${esc(ui.hubTopEyebrow)}</p><h2 id="h-top">${esc(ui.hubTopTitle)}</h2></div></div>
      <ol class="th-grid th-top-grid">
${top.map((p, i) => {
  const l = localized(p, loc)
  return `        <li><a href="${pagePath(p, loc)}" data-track="hub_top"><span class="th-top-rank" aria-hidden="true">${i + 1}</span><span class="th-tool-ico">${svg(toolIcon(p.tool), 'th-svg')}</span><span class="th-tool-text"><b>${esc(l.h1)}</b><span>${esc(l.short)}</span></span></a></li>`
}).join('\n')}
      </ol>
      <p class="th-top-note">${esc(ui.hubTopNote)}</p>
    </section>
`
    : ''
  const sections = CATEGORIES.map((c) => {
    const items = toolsIn(c, loc)
    return `    <section class="th-cat reveal" id="cat-${c.id}" data-cat aria-labelledby="h-${c.id}">
      <div class="th-cat-head"><span class="th-cat-ico">${svg(c.icon, 'th-svg')}</span><h2 id="h-${c.id}">${esc(ui.cats[c.id])}</h2><span class="th-count">${esc(toolCount(loc, items.length))}</span></div>
      <ul class="th-grid">
${items.map((t) => `        <li data-tool${t.page.category === c.id ? '' : ' data-also'} data-search="${esc([t.l.h1, t.l.short, ui.cats[c.id]].join(' '))}"><a href="${pagePath(t.page, loc)}"><span class="th-tool-ico">${svg(toolIcon(t.page.tool), 'th-svg')}</span><span class="th-tool-text"><b>${esc(t.l.h1)}</b><span>${esc(t.l.short)}</span></span></a></li>`).join('\n')}
      </ul>
    </section>`
  }).join('\n')

  return `<!doctype html>
<!-- Generado por scripts/generate-tool-pages.mjs desde tools/pages.mjs. No editar a mano. -->
<html lang="${loc.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(searchTitle(ui.hubTitle))}</title>
<meta name="description" content="${esc(ui.hubDescription)}">
<meta name="theme-color" content="#0B1020">
<link rel="canonical" href="${url}">
${alternates(hubPath)}
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DocuSmart">
<meta property="og:locale" content="${loc.ogLocale}">
<meta property="og:title" content="${esc(ui.hubTitle)}">
<meta property="og:description" content="${esc(ui.hubDescription)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/og/${loc.lang}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonLd(structured)}
</script>
</head>
<body class="tool-page tools-hub">
<a class="skip-link" href="#main">${esc(ui.skip)}</a>
<header class="tp-nav">
  <div class="tp-wrap tp-nav-inner">
    <a class="tp-brand" href="${home}"><img src="/img/icon.svg" alt="" width="30" height="30">DocuSmart</a>
    <nav aria-label="${esc(ui.navMain)}">
      <a href="/app/">${esc(ui.navWebApp)}</a>
${langMenu(loc, hubPath, 'tp-lang', '      ')}
      <a class="tp-nav-cta" href="https://play.google.com/store/apps/details?id=com.docsmart" target="_blank" rel="noopener" data-track="play_store_tool">${esc(ui.navDownload)}</a>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1">
  <section class="tp-hero th-hero">
    <div class="tp-wrap">
      <div class="tp-hero-text">
      <nav class="tp-crumbs" aria-label="${esc(ui.crumbs)}"><a href="${home}">DocuSmart</a><span aria-hidden="true">›</span><span>${esc(ui.hubH1)}</span></nav>
      <h1>${esc(ui.hubH1)}</h1>
      <p class="tp-lead">${esc(ui.hubLead.replace('{n}', String(n)))}</p>
      <div class="th-search">
        <label class="th-search-label" for="th-q">${esc(ui.hubSearch)}</label>
        ${svg('search', 'th-search-ico')}
        <input id="th-q" type="search" placeholder="${esc(ui.hubSearchHint)}" autocomplete="off" enterkeyhint="search" aria-controls="th-results">
      </div>
      </div>
    </div>
  </section>

  <div class="tp-wrap th-body">
    <nav class="th-jump" aria-label="${esc(ui.hubJump)}">
      <div class="th-marquee">
        <div class="th-track">
${CATEGORIES.map((c) => `          <a href="#cat-${c.id}" data-jump="${c.id}">${svg(c.icon, 'th-svg')}${esc(ui.cats[c.id])}</a>`).join('\n')}
        </div>
        <div class="th-track" aria-hidden="true">
${CATEGORIES.map((c) => `          <a href="#cat-${c.id}" data-jump="${c.id}" tabindex="-1">${svg(c.icon, 'th-svg')}${esc(ui.cats[c.id])}</a>`).join('\n')}
        </div>
      </div>
    </nav>
    <div id="th-results" aria-live="polite">
${topSection}${sections}
      <p class="th-empty" hidden>${esc(ui.hubEmpty)}</p>
    </div>
  </div>

  <section class="tp-wrap tp-section reveal" data-reveal="scale">
    <div class="tp-cta">
      <div>
        <h2>${esc(ui.ctaTitle)}</h2>
        <p>${esc(ui.ctaText)}</p>
      </div>
      <a class="btn btn-primary ds-press" href="https://play.google.com/store/apps/details?id=com.docsmart" target="_blank" rel="noopener" data-track="play_store_tool_cta">${esc(ui.ctaBtn)}</a>
    </div>
  </section>
</main>

${siteFoot(loc)}
<script type="module" src="${entryScript('tools-hub.ts', loc.lang === 'es' ? 0 : 1)}"></script>
</body>
</html>
`
}

for (const loc of LANGS) emit(`${SITE_DIR}/${hubFile(loc)}`, renderHub(loc))

// ── Guías (W-19): índice y cada guía en los idiomas de tools/guides ─────────
const LOC_BY_LANG = Object.fromEntries(LANGS.map((l) => [l.lang, l]))
const toolBySlug = Object.fromEntries(pages.map((p) => [p.slug, p]))
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k]))
const minutesLabel = (n, lang) => fill(guideUi(lang).minutes, { n })
const dateLabel = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const PLAY = 'https://play.google.com/store/apps/details?id=com.docsmart'

/**
 * Los textos de las guías enlazan con la ruta ESPAÑOLA (/unir-pdf, /guias/<slug>); aquí se
 * traducen a la ruta del idioma. Una ruta desconocida corta el build.
 */
function localHref(href, lang, where) {
  const loc = LOC_BY_LANG[lang]
  const tool = pages.find((p) => pagePath(p, ES) === href)
  if (tool) return pagePath(tool, loc)
  if (href === hubPath(ES)) return hubPath(loc)
  if (href === '/guias') return guidesIndexPath(lang)
  const guide = guides.find((g) => `/guias/${g.slug}` === href)
  if (guide) return guidePath(guide, hasGuideIn(guide, lang) ? lang : 'es')
  if (href === '/privacidad') return privacyPath(lang)
  if (href === '/app/') return href
  throw new Error(`guías (${where}): enlace a una ruta que no existe: ${href}`)
}
/** Texto con **negrita** y enlaces internos [texto](/ruta); todo lo demás se escapa. */
function rich(text, lang, where) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, label, href) => `<a href="${localHref(href, lang, where)}">${label}</a>`)
}
function guideBlock(b, lang, where) {
  if (typeof b === 'string') return `      <p>${rich(b, lang, where)}</p>`
  if (b.ul) return `      <ul>\n${b.ul.map((li) => `        <li>${rich(li, lang, where)}</li>`).join('\n')}\n      </ul>`
  if (b.tip) return `      <aside class="gd-tip">${svg('info', 'gd-tip-ico')}<p>${rich(b.tip, lang, where)}</p></aside>`
  throw new Error(`guías (${where}): bloque desconocido ${JSON.stringify(b)}`)
}

// Capturas de las guías (W-99/W-100): tamaño de cada una en tools/guide-shots.json (lo escribe
// scripts/screenshots.mjs). Se usa la del idioma de la guía; si falta, la española.
const SHOT_SIZES = JSON.parse(readFileSync(join(root, 'tools', 'guide-shots.json'), 'utf8'))
const { escritorio: WIDE, movil: NARROW } = SHOT_WIDTHS
function shotFiles(shot, lang, where) {
  for (const l of [lang, 'es']) {
    const wide = SHOT_SIZES[`${l}/${shot}-${WIDE}`]
    const narrow = SHOT_SIZES[`${l}/${shot}-${NARROW}`]
    if (wide && narrow) return { l, wide, narrow }
  }
  throw new Error(`guías (${where}): falta la captura ${shot} (corre node scripts/screenshots.mjs)`)
}
function guideFigure(img, lang, where) {
  const alt = img.alt[lang]
  if (!alt) throw new Error(`guías (${where}): falta el texto alternativo de ${img.shot} en ${lang}`)
  const { l, wide, narrow } = shotFiles(img.shot, lang, where)
  const src = (w) => `/img/guides/${l}/${img.shot}-${w}.webp`
  return `      <figure class="gd-shot">
        <picture>
          <source media="(max-width: 600px)" srcset="${src(NARROW)}" width="${narrow[0]}" height="${narrow[1]}">
          <img src="${src(WIDE)}" width="${wide[0]}" height="${wide[1]}" alt="${esc(alt)}" loading="lazy" decoding="async">
        </picture>
      </figure>`
}
/** Bloques de una sección con sus capturas intercaladas (después del bloque `after`). */
function sectionBlocks(guide, s, i, lang, where) {
  const imgs = (GUIDE_IMAGES[guide.slug] ?? []).filter((img) => img.section === i)
  return s.body.flatMap((b, j) => [guideBlock(b, lang, where), ...imgs.filter((img) => img.after === j).map((img) => guideFigure(img, lang, where))])
}

const toolCards = (slugs, lang, where) =>
  slugs
    .map((s) => {
      const t = toolBySlug[s]
      if (!t) throw new Error(`guías (${where}): herramienta desconocida ${s}`)
      const l = localized(t, LOC_BY_LANG[lang])
      return `      <li><a href="${pagePath(t, LOC_BY_LANG[lang])}"><b>${esc(l.h1)}</b><span>${esc(l.short)}</span></a></li>`
    })
    .join('\n')

/** hreflang entre los idiomas que tienen la guía (más x-default = español). */
const guideAlternates = (pathFor, langs = GUIDE_LANGS) =>
  [...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${pathFor(l)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor('es')}">`].join('\n')

/** Selector de idioma de las guías: solo los idiomas que las tienen. */
function guideLangMenu(lang, pathFor, langs = GUIDE_LANGS) {
  const loc = LOC_BY_LANG[lang]
  const items = langs.map((l) => {
    const o = LOC_BY_LANG[l]
    return `          <li><a href="${pathFor(l)}" hreflang="${l}" lang="${l}" data-set-lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${esc(o.label)}</a></li>`
  })
  return [
    '      <details class="tp-lang">',
    `        <summary aria-label="${lang.toUpperCase()} · ${esc(loc.ui.langMenu)}: ${esc(loc.label)}"><span aria-hidden="true">🌐</span> ${lang.toUpperCase()}</summary>`,
    '        <ul>',
    ...items,
    '        </ul>',
    '      </details>',
  ].join('\n')
}

/**
 * Imagen para compartir una guía (W-102): la suya, de scripts/og-guides.py, con el título y su mejor
 * captura. Se guarda en el repo, así que si falta (guía nueva o traducida) se avisa como con las capturas.
 */
function guideOgImage(guide, lang, where) {
  const rel = `img/og/guias/${lang}/${guide.slug}.jpg`
  if (!existsSync(join(root, 'public', rel))) throw new Error(`guías (${where}): falta la imagen para compartir ${rel} (corre python scripts/og-guides.py ${lang})`)
  return `${SITE}/${rel}`
}

function guideHead({ lang, title, description, url, pathFor, structured, langs = GUIDE_LANGS, image, imageAlt }) {
  const loc = LOC_BY_LANG[lang]
  return `<!doctype html>
<!-- Generado por scripts/generate-tool-pages.mjs desde tools/guides. No editar a mano. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(searchTitle(title))}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0B1020">
<link rel="canonical" href="${url}">
${guideAlternates(pathFor, langs)}
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="DocuSmart">
<meta property="og:locale" content="${loc.ogLocale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image ?? `${SITE}/img/og/${lang}.jpg`}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">${imageAlt ? `
<meta property="og:image:alt" content="${esc(imageAlt)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonLd(structured)}
</script>
</head>`
}

function guideNav(lang, pathFor, langs = GUIDE_LANGS) {
  const loc = LOC_BY_LANG[lang]
  const ui = loc.ui
  return `<a class="skip-link" href="#main">${esc(ui.skip)}</a>
<header class="tp-nav">
  <div class="tp-wrap tp-nav-inner">
    <a class="tp-brand" href="${homePath(loc)}"><img src="/img/icon.svg" alt="" width="30" height="30">DocuSmart</a>
    <nav aria-label="${esc(ui.navMain)}">
      <a href="${hubPath(loc)}">${esc(ui.navTools)}</a>
      <a href="${guidesIndexPath(lang)}">${esc(guideUi(lang).guides)}</a>
      <a href="/app/">${esc(ui.navWebApp)}</a>
${guideLangMenu(lang, pathFor, langs)}
      <a class="tp-nav-cta" href="${PLAY}" target="_blank" rel="noopener" data-track="play_store_guide">${esc(ui.navDownload)}</a>
    </nav>
  </div>
</header>`
}

function guideFoot(lang, depth) {
  return `${siteFoot(LOC_BY_LANG[lang])}
<script type="module" src="${entryScript('guide.ts', depth)}"></script>
</body>
</html>
`
}

const guideCta = (lang) => {
  const ui = LOC_BY_LANG[lang].ui
  return `  <section class="tp-wrap tp-section reveal" data-reveal="scale">
    <div class="tp-cta">
      <div>
        <h2>${esc(ui.ctaTitle)}</h2>
        <p>${esc(ui.ctaText)}</p>
      </div>
      <a class="btn btn-primary ds-press" href="${PLAY}" target="_blank" rel="noopener" data-track="play_store_guide_cta">${esc(ui.ctaBtn)}</a>
    </div>
  </section>`
}

const faqBlock = (faq, lang) => `  <section class="tp-wrap tp-section reveal">
    <h2>${esc(LOC_BY_LANG[lang].ui.faqTitle)}</h2>
    <div class="tp-faq">
${faq.map(([q, a]) => `      <details>\n        <summary>${esc(q)}</summary>\n        <p>${esc(a)}</p>\n      </details>`).join('\n')}
    </div>
  </section>`

/** Profundidad del HTML bajo site/ (para la ruta del script de entrada). */
const depthOf = (file) => file.split('/').length - 1

function renderGuide(guide, lang) {
  const g = localizedGuide(guide, lang)
  const gui = guideUi(lang)
  const loc = LOC_BY_LANG[lang]
  const path = guidePath(guide, lang)
  const url = `${SITE}${path}`
  const where = `${lang}/${g.slug}`
  const others = guidesIn(lang).filter((x) => x.slug !== guide.slug)
  const org = { '@type': 'Organization', name: 'DocuSmart', url: SITE }
  const ogImage = guideOgImage(guide, lang, where)
  // La captura elegida, tal cual (más ancha que alta): Google usa la proporción que mejor le quede.
  const shot = ogShot(guide.slug)
  const shotImage = shot && `${SITE}/img/guides/${shotFiles(shot, lang, where).l}/${shot}-${WIDE}.webp`
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      url,
      inLanguage: lang,
      datePublished: guide.updated ?? GUIDES_UPDATED,
      dateModified: guide.updated ?? GUIDES_UPDATED,
      image: shotImage ? [ogImage, shotImage] : ogImage,
      author: org,
      publisher: { ...org, logo: { '@type': 'ImageObject', url: `${SITE}/img/pwa/icon-512.png` } },
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: g.h1,
      totalTime: `PT${g.minutes}M`,
      step: g.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'DocuSmart', item: `${SITE}${homePath(loc)}` },
        { '@type': 'ListItem', position: 2, name: gui.guides, item: `${SITE}${guidesIndexPath(lang)}` },
        { '@type': 'ListItem', position: 3, name: g.h1, item: url },
      ],
    },
  ]
  const [before, after = ''] = gui.updated.split('{date}')
  return `${guideHead({ lang, title: g.title, description: g.description, url, pathFor: (l) => guidePath(guide, l), structured, langs: guideLangs(guide), image: ogImage, imageAlt: g.h1 })}
<body class="tool-page guide-page">
${guideNav(lang, (l) => guidePath(guide, l), guideLangs(guide))}

<main id="main" tabindex="-1">
  <section class="tp-hero gd-hero">
    <div class="tp-wrap tp-hero-grid">
      <div class="tp-hero-text">
      <nav class="tp-crumbs" aria-label="${esc(loc.ui.crumbs)}"><a href="${homePath(loc)}">DocuSmart</a><span aria-hidden="true">›</span><a href="${guidesIndexPath(lang)}">${esc(gui.guides)}</a><span aria-hidden="true">›</span><span>${esc(g.h1)}</span></nav>
      <h1>${esc(g.h1)}</h1>
      <p class="tp-lead">${esc(g.lead)}</p>
      <p class="gd-meta"><span>${svg('clock', 'gd-meta-ico')}${esc(minutesLabel(g.minutes, lang))}</span><span>${esc(before)}<time datetime="${guide.updated ?? GUIDES_UPDATED}">${esc(dateLabel(guide.updated ?? GUIDES_UPDATED, lang))}</time>${esc(after)}</span></p>
      </div>
      <div class="tp-hero-art" aria-hidden="true">
        <span class="tp-ring"></span><span class="tp-ring tp-ring-2"></span>
        <span class="tp-tile">${svg(g.icon, 'tp-tile-ico')}<span class="tp-scan"></span></span>
        <span class="tp-chip tp-chip-a">${svg('shield', 'tp-chip-ico')}</span>
        <span class="tp-chip tp-chip-b">${svg('check', 'tp-chip-ico')}</span>
      </div>
    </div>
  </section>

  <article class="tp-wrap gd-article">
${g.sections
  .map(
    (s, i) => `    <section class="gd-section reveal">
      <h2>${esc(s.h2)}</h2>
${sectionBlocks(guide, s, i, lang, where).join('\n')}
    </section>`,
  )
  .join('\n')}
    <section class="gd-section reveal">
      <h2>${esc(gui.summary)}</h2>
      <ol class="gd-steps">
${g.steps.map((s) => `        <li><b>${esc(s.name)}.</b> ${esc(s.text)}</li>`).join('\n')}
      </ol>
    </section>
  </article>

  <section class="tp-wrap tp-section reveal">
    <h2>${esc(gui.toolsTitle)}</h2>
    <ul class="tp-related">
${toolCards(g.tools, lang, where)}
    </ul>
  </section>

${faqBlock(g.faq, lang)}

  <section class="tp-wrap tp-section reveal">
    <h2>${esc(gui.moreGuides)}</h2>
    <ul class="tp-related">
${others.map((o) => `      <li><a href="${guidePath(o, lang)}"><b>${esc(localizedGuide(o, lang).h1)}</b><span>${esc(minutesLabel(o.minutes, lang))}</span></a></li>`).join('\n')}
    </ul>
  </section>

${guideCta(lang)}
</main>

${guideFoot(lang, depthOf(guideFile(guide, lang)))}`
}

function renderGuidesIndex(lang) {
  const gui = guideUi(lang)
  const loc = LOC_BY_LANG[lang]
  const url = `${SITE}${guidesIndexPath(lang)}`
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: gui.indexH1,
      url,
      description: gui.indexDescription,
      inLanguage: lang,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: guidesIn(lang).length,
        itemListElement: guidesIn(lang).map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: localizedGuide(g, lang).h1, url: `${SITE}${guidePath(g, lang)}` })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'DocuSmart', item: `${SITE}${homePath(loc)}` },
        { '@type': 'ListItem', position: 2, name: gui.guides, item: url },
      ],
    },
  ]
  return `${guideHead({ lang, title: gui.indexTitle, description: gui.indexDescription, url, pathFor: guidesIndexPath, structured })}
<body class="tool-page guide-page">
${guideNav(lang, guidesIndexPath)}

<main id="main" tabindex="-1">
  <section class="tp-hero gd-hero">
    <div class="tp-wrap">
      <div class="tp-hero-text">
      <nav class="tp-crumbs" aria-label="${esc(loc.ui.crumbs)}"><a href="${homePath(loc)}">DocuSmart</a><span aria-hidden="true">›</span><span>${esc(gui.guides)}</span></nav>
      <h1>${esc(gui.indexH1)}</h1>
      <p class="tp-lead">${esc(gui.indexLead)}</p>
      </div>
    </div>
  </section>

  <section class="tp-wrap tp-section">
    <ul class="gd-cards">
${guidesIn(lang)
  .map((guide) => {
    const g = localizedGuide(guide, lang)
    return `      <li class="reveal"><a href="${guidePath(guide, lang)}">
        <span class="gd-card-ico">${svg(g.icon, 'gd-card-svg')}</span>
        <b>${esc(g.h1)}</b>
        <span>${esc(g.lead)}</span>
        <small>${svg('clock', 'gd-meta-ico')}${esc(minutesLabel(g.minutes, lang))}</small>
      </a></li>`
  })
  .join('\n')}
    </ul>
  </section>

${guideCta(lang)}
</main>

${guideFoot(lang, depthOf(guidesIndexFile(lang)))}`
}

for (const lang of GUIDE_LANGS) {
  emit(`${SITE_DIR}/${guidesIndexFile(lang)}`, renderGuidesIndex(lang))
  for (const g of guidesIn(lang)) emit(`${SITE_DIR}/${guideFile(g, lang)}`, renderGuide(g, lang))
}

// ── Portada ──────────────────────────────────────────────────────────────────
/** Reemplaza el bloque entre <!-- name:start --> y <!-- name:end -->. */
function block(html, name, content, file) {
  const re = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`)
  if (!re.test(html)) throw new Error(`${file} no tiene los marcadores ${name}:start/${name}:end`)
  return html.replace(re, () => `<!-- ${name}:start -->\n${content}\n<!-- ${name}:end -->`)
}

/** Datos estructurados de la portada: organización, sitio, app de Android y app web (sin valoraciones inventadas). */
function landingLd(html, loc, file) {
  const m = html.match(/<meta name="description" content="([^"]*)">/)
  if (!m) throw new Error(`${file} no tiene <meta name="description">`)
  const description = m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  const url = `${SITE}${homePath(loc)}`
  const org = { '@id': `${SITE}/#org` }
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...org,
        name: 'DocuSmart',
        url: `${SITE}/`,
        logo: `${SITE}/img/pwa/icon-512.png`,
        email: 'supportdocusmart@docusmart.online',
        sameAs: [PLAY, FACEBOOK_URL, INSTAGRAM_URL, TIKTOK_URL],
      },
      { '@type': 'WebSite', '@id': `${url}#website`, name: 'DocuSmart', url, description, inLanguage: loc.lang, publisher: org },
      {
        '@type': 'MobileApplication',
        name: 'DocuSmart',
        operatingSystem: 'Android',
        applicationCategory: 'BusinessApplication',
        description,
        inLanguage: loc.lang,
        image: `${SITE}/img/pwa/icon-512.png`,
        installUrl: PLAY,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: org,
      },
      {
        '@type': 'WebApplication',
        name: 'DocuSmart Web',
        url: `${SITE}/app/`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: loc.ui.os,
        browserRequirements: 'requires JavaScript',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: org,
      },
    ],
  }
  return `<script type="application/ld+json">\n${jsonLd(graph)}\n</script>`
}

/**
 * Cuántas herramientas hay, en el chip del hero y en el título de la sección (data-tool-count):
 * sale de tools/pages.mjs, así no queda desactualizado cuando se suma una herramienta.
 */
function toolCountTexts(html, loc, file) {
  const texts = { chip: loc.ui.countChip, title: loc.ui.countTitle }
  let out = html
  for (const [kind, tpl] of Object.entries(texts)) {
    const re = new RegExp(String.raw`(data-tool-count="${kind}">(?:<svg[^>]*>[\s\S]*?</svg>)?)[^<]*`)
    if (!re.test(out)) throw new Error(`${file} no tiene data-tool-count="${kind}"`)
    out = out.replace(re, (_, head) => head + esc(tpl.replace('{n}', String(pages.length))))
  }
  // «N formas de convertir» de la portada: las herramientas de la categoría Convertir (W-154).
  if (!/<div class="conv-count">\d+<\/div>/.test(out)) throw new Error(`${file} no tiene conv-count`)
  return out.replace(/<div class="conv-count">\d+<\/div>/, `<div class="conv-count">${pages.filter((p) => inCategory(p, 'convertir')).length}</div>`)
}

function landingBlocks(html, loc, file) {
  const hub = hubPath(loc)
  const cards = CATEGORIES.map((c) => {
    const n = pages.filter((p) => inCategory(p, c.id)).length
    return `        <li class="reveal"><a href="${hub}#cat-${c.id}"><span class="wt-ico">${svg(c.icon, 'wt-svg')}</span><span class="wt-text"><b>${esc(loc.ui.cats[c.id])}</b><span>${esc(toolCount(loc, n))}</span></span></a></li>`
  }).join('\n')
  const items = `      <ul class="web-tools wt-cats" data-stagger="60">
${cards}
      </ul>
      <div class="wt-more reveal"><a class="btn btn-primary" href="${hub}">${esc(loc.ui.seeAll.replace('{n}', String(pages.length)))} <span aria-hidden="true">→</span></a></div>`
  let out = block(html, 'tools', items, file)
  out = toolCountTexts(out, loc, file)
  out = block(out, 'ldjson', landingLd(html, loc, file), file)
  out = block(out, 'footer', siteFoot(loc), file)
  out = block(out, 'hreflang', alternates(homePath), file)
  out = block(out, 'langs', langMenu(loc, homePath, 'lang-menu', '  '), file)
  return out
}

// ── Términos, Acerca de y Contacto en los 12 idiomas (W-156) ────────────────
const BACK_ICON = '<svg class="pv-svg pv-back-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
const longDate = (iso, lang) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
/** Lista de idiomas al final de las páginas de información y de la privacidad. */
const langList = (loc, pathFor) => `  <nav class="pv-langs" aria-label="${esc(loc.ui.langMenu)}">
    <ul>
${LANGS.map((l) => `      <li><a href="${pathFor(l)}" hreflang="${l.lang}" lang="${l.lang}" data-set-lang="${l.lang}"${l.lang === loc.lang ? ' aria-current="page"' : ''}>${esc(l.label)}</a></li>`).join('\n')}
    </ul>
  </nav>`
function renderInfo(id, loc) {
  const info = infoIn(loc.lang)
  const p = info[id]
  const file = `${SITE_DIR}/${infoFile(id, loc.lang)}`
  const up = '../'.repeat(infoFile(id, loc.lang).split('/').length)
  const urls = {
    home: homePath(loc), tools: hubPath(loc), guides: guidesIndexPath(loc.lang), privacy: privacyPath(loc.lang), play: PLAY_URL, mail: CONTACT_EMAIL,
    terms: infoPath('terms', loc.lang), contact: infoPath('contact', loc.lang), original: infoPath('terms', 'es'),
    facebook: FACEBOOK_URL, instagram: INSTAGRAM_URL, tiktok: TIKTOK_URL,
  }
  const fillUrls = (s) => s.replace(/\{([a-z]+)\}/g, (_, k) => {
    if (!urls[k]) throw new Error(`${file}: marca desconocida {${k}}`)
    return urls[k]
  })
  const block1 = (b) => {
    if (b === '{mailbox}') return `    <p class="contact"><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>`
    if (Array.isArray(b)) return `    <ul>\n${b.map((x) => `      <li>${fillUrls(x)}</li>`).join('\n')}\n    </ul>`
    return `    <p>${fillUrls(b)}</p>`
  }
  const sections = p.sections
    .map(([h, blocks], i) => `  <section class="pv-card reveal" aria-labelledby="i${i + 1}">
    <div class="pv-card-head"><h2 id="i${i + 1}">${id === 'terms' ? `${i + 1}. ` : ''}${esc(h)}</h2></div>
${blocks.map(block1).join('\n')}
  </section>`)
    .join('\n\n')
  const date = id === 'terms' ? `\n    <p class="pv-updated">${esc(info.updated.replace('{date}', longDate(INFO_UPDATED.terms, loc.lang)))}</p>` : ''
  // La traducción de los Términos es una ayuda: vale el original en español.
  const notice = id === 'terms' && loc.lang !== 'es' ? `  <p class="pv-notice">${fillUrls(info.notice)}</p>\n\n` : ''
  return `<!DOCTYPE html>
<!-- Generado por scripts/generate-tool-pages.mjs desde tools/info/. No editar a mano. -->
<html lang="${loc.lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${SITE}${infoPath(id, loc.lang)}">
${alternates((l) => infoPath(id, l.lang))}
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}src/shared/ui/motion.css">
<link rel="stylesheet" href="${up}src/entries/privacy.css">
</head>
<body>
<header class="pv-hero">
  <div class="pv-hero-inner">
    <a class="pv-back" href="${homePath(loc)}">${BACK_ICON} ${esc(info.back)}</a>
    <div class="pv-brand"><img src="/img/icon.svg" alt="" width="44" height="44"> DocuSmart</div>
    <h1 class="pv-title">${esc(p.h1)}</h1>${date}
    <p class="pv-lead">${esc(p.lead)}</p>
  </div>
</header>

<main class="pv-main pv-solo">
${notice}${sections}

${langList(loc, (l) => infoPath(id, l.lang))}
</main>

<!-- footer:start -->
${siteFoot(loc)}
<!-- footer:end -->
<script type="module" src="${up}src/entries/privacy.ts"></script>
</body>
</html>
`
}
// ── Privacidad: el español a mano y sus traducciones por fragmentos (W-156) ─
{
  const pathFor = (l) => privacyPath(l.lang)
  const common = (html, loc, file) => {
    let out = block(html, 'hreflang', alternates(pathFor), file)
    out = block(out, 'langs', langList(loc, pathFor), file)
    return block(out, 'footer', siteFoot(loc), file)
  }
  const esFile = `${SITE_DIR}/${privacyFile('es')}`
  if (esFile !== PRIVACY_SOURCE) throw new Error('privacidad: la fuente no coincide con su ruta')
  const es = common(readFileSync(join(root, esFile), 'utf-8'), ES, esFile)
  emit(esFile, es)
  for (const loc of LOCALES) {
    const file = `${SITE_DIR}/${privacyFile(loc.lang)}`
    const info = infoIn(loc.lang)
    const [title, description, tocName, tocTitle, toTop, ...body] = privacySegments(loc.lang)
    let i = 0
    let html = mapSegments(es, () => body[i++])
    if (i !== body.length) throw new Error(`${file}: sobran textos traducidos`)
    const headings = Object.fromEntries([...html.matchAll(/<h2 id="([\w-]+)">(\d+\. [^<]*)<\/h2>/g)].map((m) => [m[1], m[2]]))
    const swap = (from, to) => {
      const next = html.replace(from, to)
      if (next === html) throw new Error(`${file}: no se pudo reemplazar ${from}`)
      html = next
    }
    swap(/<!DOCTYPE html>\n<html lang="es">/i, () => `<!DOCTYPE html>\n<!-- Generado por scripts/generate-tool-pages.mjs desde ${PRIVACY_SOURCE} y tools/privacy/. No editar a mano. -->\n<html lang="${loc.lang}">`)
    swap(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    swap(/(<meta name="description" content=").*?(">)/, (_, a, b) => a + esc(description) + b)
    swap(/(<link rel="canonical" href=").*?(">)/, (_, a, b) => `${a}${SITE}${privacyPath(loc.lang)}${b}`)
    swap(/(class="pv-toc" aria-label=").*?"/, (_, a) => `${a}${esc(tocName)}"`)
    swap(/(class="pv-toc-title">).*?</, (_, a) => `${a}${esc(tocTitle)}<`)
    swap(/(class="pv-top" aria-label=").*?"/, (_, a) => `${a}${esc(toTop)}"`)
    swap(/<a class="pv-back" href="\/">(<svg[\s\S]*?<\/svg>)[^<]*<\/a>/, (_, icon) => `<a class="pv-back" href="${homePath(loc)}">${icon} ${esc(info.back)}</a>`)
    swap(/(<p class="pv-updated">)[^<]*/, (_, a) => a + esc(info.updated.replace('{date}', longDate(PRIVACY_UPDATED, loc.lang))))
    swap(/<li><a href="#[\w-]+">\d+\. [^<]*<\/a><\/li>/g, (m) => {
      const id = /#([\w-]+)/.exec(m)[1]
      return `<li><a href="#${id}">${headings[id]}</a></li>`
    })
    swap(/href="\/terminos"/, () => `href="${infoPath('terms', loc.lang)}"`)
    swap('<main class="pv-main">', () => `<main class="pv-main">\n    <p class="pv-notice">${info.notice.replace('{original}', privacyPath('es'))}</p>`)
    html = html.replaceAll('"../src/', '"../../src/')
    emit(file, common(html, loc, file))
  }
}
// Rutas de la privacidad, los términos y el contacto para la app y el aviso de cookies.
emit('src/shared/files/infoPaths.json', `${JSON.stringify(Object.fromEntries(['terms', 'contact', 'verify'].map((id) => [id, Object.fromEntries(LANGS.map((l) => [l.lang, infoPath(id, l.lang)]))])), null, 2)}\n`)
emit('src/shared/files/privacyPaths.json', `${JSON.stringify(Object.fromEntries(LANGS.map((l) => [l.lang, privacyPath(l.lang)])), null, 2)}\n`)
for (const id of INFO_PAGES) for (const loc of LANGS) emit(`${SITE_DIR}/${infoFile(id, loc.lang)}`, renderInfo(id, loc))

// ── Página 404 (W-167) ─────────────────────────────────────────────
// Firebase sirve un solo /404.html para cualquier ruta que no existe. Lleva un bloque por idioma y
// src/entries/notfound.ts muestra el de la ruta (/en/…), o el del navegador, o el español.
const NOT_FOUND_TOOLS = ['unir-pdf', 'comprimir-pdf', 'pdf-a-word', 'firmar-pdf', 'imagen-a-pdf', 'ocr-pdf']
function render404() {
  const langs = LANGS.filter((loc) => infoIn(loc.lang).notFound)
  const block1 = (loc) => {
    const nf = infoIn(loc.lang).notFound
    const tools = NOT_FOUND_TOOLS.map((slug) => {
      const page = pages.find((x) => x.slug === slug)
      if (!page) throw new Error(`404: herramienta desconocida ${slug}`)
      return `        <li><a class="nf-tool" href="${pagePath(page, loc)}">${esc(localized(page, loc).h1)}</a></li>`
    }).join('\n')
    const guides = hasGuides(loc.lang) ? `\n      <a class="nf-btn" href="${guidesIndexPath(loc.lang)}">${esc(guideUi(loc.lang).guides)}</a>` : ''
    return `<div class="nf-lang" lang="${loc.lang}" data-title="${esc(nf.title)}"${loc.lang === 'es' ? '' : ' hidden'}>
<header class="pv-hero">
  <div class="pv-hero-inner nf-hero">
    <div class="nf-hero-text">
      <div class="pv-brand"><img src="/img/icon.svg" alt="" width="44" height="44"> DocuSmart</div>
      <h1 class="pv-title">${esc(nf.h1)}</h1>
      <p class="pv-lead">${esc(nf.lead)}</p>
    </div>
    <img class="nf-smarthy" src="/smarthy/error-hd.webp" alt="" width="560" height="560">
  </div>
</header>
<main class="pv-main pv-solo">
  <section class="pv-card" aria-labelledby="nf-${loc.lang}">
    <div class="nf-actions">
      <a class="nf-btn nf-primary" href="${homePath(loc)}">${esc(nf.home)}</a>
      <a class="nf-btn" href="${hubPath(loc)}">${esc(nf.tools)}</a>${guides}
    </div>
    <h2 id="nf-${loc.lang}">${esc(nf.popular)}</h2>
    <ul class="nf-tools">
${tools}
    </ul>
  </section>
</main>
${siteFoot(loc)}
</div>`
  }
  return `<!DOCTYPE html>
<!-- Generado por scripts/generate-tool-pages.mjs desde tools/info/ (notFound). No editar a mano. -->
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(infoIn('es').notFound.title)}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/img/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../src/shared/ui/motion.css">
<link rel="stylesheet" href="../src/entries/privacy.css">
<link rel="stylesheet" href="../src/entries/notfound.css">
</head>
<body>
${langs.map(block1).join('\n')}
<script type="module" src="../src/entries/notfound.ts"></script>
</body>
</html>
`
}
emit(`${SITE_DIR}/404.html`, render404())

const landingEs = landingBlocks(readFileSync(join(root, SITE_DIR, 'index.html'), 'utf-8'), ES, `${SITE_DIR}/index.html`)
emit(`${SITE_DIR}/index.html`, landingEs)
emit(`${SITE_DIR}/${TRAMITES_FILE}`, tramitesPage(landingEs))

for (const loc of LOCALES) {
  // Guías (W-19): la portada traducida enlaza a las de su idioma, o no las enlaza si no hay.
  const guidesLink = '      <a href="/guias" data-track="guides_footer">Guías</a>\n'
  let html = landingEs.replace(
    guidesLink,
    hasGuides(loc.lang) ? `      <a href="${guidesIndexPath(loc.lang)}" data-track="guides_footer">${guideUi(loc.lang).guides}</a>\n` : '',
  )
  // Primero los textos más largos, para que uno corto no pise parte de otro.
  const pairs = [...loc.landing].sort((a, b) => b[0].length - a[0].length)
  for (const [from, to] of pairs) {
    if (!html.includes(from)) throw new Error(`tools/locales/${loc.lang}.mjs: la portada ya no contiene ${JSON.stringify(from)}`)
    html = html.split(from).join(to)
  }
  html = html
    .replace('<html lang="es">', `<html lang="${loc.lang}">`)
    .replace(`<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}/${loc.lang}/">`)
    .replace(`<meta property="og:url" content="${SITE}/">`, `<meta property="og:url" content="${SITE}/${loc.lang}/">`)
    .replace('<meta property="og:locale" content="es_ES">', `<meta property="og:locale" content="${loc.ogLocale}">`)
    // Imagen para compartir en el idioma de la portada (W-12, scripts/og-images.py).
    .replace(`<meta property="og:image" content="${SITE}/img/og/es.jpg">`, `<meta property="og:image" content="${SITE}/img/og/${loc.lang}.jpg">`)
    .replace('<!doctype html>', '<!doctype html>\n<!-- Generado por scripts/generate-tool-pages.mjs desde site/index.html. No editar a mano. -->')
    // Un nivel más abajo (site/en/index.html): el script de entrada está un "../" más arriba.
    .replace(`src="${entryScript('landing.ts', 0)}"`, `src="${entryScript('landing.ts', 1)}"`)
    .replace(`href="${entryScript('landing.css', 0)}"`, `href="${entryScript('landing.css', 1)}"`)
  if (!html.includes(entryScript('landing.ts', 1))) throw new Error(`${SITE_DIR}/index.html no carga ${entryScript('landing.ts', 0)}`)
  if (!html.includes(entryScript('landing.css', 1))) throw new Error(`${SITE_DIR}/index.html no carga ${entryScript('landing.css', 0)}`)
  // Lo nuevo (W-103): la tarjeta de guías lleva al índice de guías del idioma.
  html = html.replace('href="/guias" data-news="guides"', `href="${guidesIndexPath(loc.lang)}" data-news="guides"`)
  html = html.replaceAll('href="/herramientas" data-track="news_', `href="${hubPath(loc)}" data-track="news_`)
  emit(`${SITE_DIR}/${loc.lang}/index.html`, landingBlocks(html, loc, `${SITE_DIR}/${loc.lang}/index.html`))
}

// ── Página de trámites (W-176), solo en español ─────────────────────────────
/** Recorta `html` entre dos marcas (incluida la primera, sin la segunda). */
function between(html, from, to, file) {
  const a = html.indexOf(from)
  const b = html.indexOf(to, a + 1)
  if (a < 0 || b < 0) throw new Error(`${file}: no se encontró ${JSON.stringify(a < 0 ? from : to)}`)
  return html.slice(a, b)
}
function swap(html, from, to, file) {
  if (!html.includes(from)) throw new Error(`${file}: no se encontró ${JSON.stringify(from)}`)
  return html.replace(from, to)
}
function tramitesPage(landing) {
  const t = TRAMITES
  const file = `${SITE_DIR}/${TRAMITES_FILE}`
  const url = `${SITE}${TRAMITES_PATH}`
  let head = landing.slice(0, landing.indexOf('<main id="top">'))
  head = swap(head, /<title>[^<]*<\/title>/.exec(head)[0], `<title>${esc(t.title)}</title>`, file)
  head = head.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(t.description)}">`)
  head = head.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(t.title)}">`)
  head = head.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(t.description)}">`)
  head = head.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
  head = head.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
  // Solo existe en español: sin alternativas por idioma ni los datos estructurados de la portada.
  head = head.replace(/<!-- ldjson:start -->[\s\S]*?<!-- ldjson:end -->\n/, '').replace(/<!-- hreflang:start -->[\s\S]*?<!-- hreflang:end -->\n/, '')
  // Los enlaces del menú llevan a las secciones de la portada; «Herramientas» está también en esta página.
  head = head.replace('href="#top" aria-label="DocuSmart, inicio"', 'href="/" aria-label="DocuSmart, inicio"')
  for (const id of ['funciones', 'privacidad', 'planes', 'preguntas']) head = swap(head, `href="#${id}"`, `href="/#${id}"`, file)
  head = head.replace('<!doctype html>', '<!doctype html>\n<!-- Generado por scripts/generate-tool-pages.mjs desde site/index.html y tools/tramites.mjs. No editar a mano. -->')

  let hero = between(landing, '  <!-- ── Hero ── -->', '  <!-- ── Formatos ── -->', 'site/index.html')
  hero = hero.replace(/<span class="pill reveal">[\s\S]*?<\/span>\n/, `<span class="pill reveal">${t.pill}</span>\n`)
  const words = t.h1Words
    .map((w) => (typeof w === 'string' ? `          <span class="word">${esc(w)}</span>` : w.br ? '          <br class="h1-break">' : `          <span class="word"><em>${esc(w.em)}</em></span>`))
    .join('\n')
  hero = hero.replace(/<h1 aria-label="[^"]*">[\s\S]*?<\/h1>/, `<h1 aria-label="${esc(t.h1)}">\n${words}\n        </h1>`)
  hero = hero.replace(/<p class="hero-lead reveal d-420">[^<]*<\/p>/, `<p class="hero-lead reveal d-420">${esc(t.lead)}</p>`)
  if (!hero.includes(t.lead)) throw new Error(`${file}: no se pudo poner el texto del héroe`)

  const cards = t.tasks
    .map((task) => {
      const page = pages.find((p) => p.slug === task.slug)
      if (!page) throw new Error(`tools/tramites.mjs: herramienta desconocida ${task.slug}`)
      return `          <li class="reveal"><a href="${pagePath(page, ES)}" data-track="tramites_task"><span class="wt-ico">${svg(toolIcon(page.tool), 'wt-svg')}</span><span class="wt-text"><b>${esc(task.name)}</b><span>${esc(task.text)}</span></span></a></li>`
    })
    .join('\n')
  const guideLinks = t.guides
    .map((g) => {
      const guide = guides.find((x) => x.slug === g.slug)
      if (!guide) throw new Error(`tools/tramites.mjs: guía desconocida ${g.slug}`)
      return `      <p class="tr-guide reveal"><a href="${guidePath(guide, 'es')}" data-track="tramites_guide">${esc(g.label)} <span aria-hidden="true">→</span></a></p>\n`
    })
    .join('')
  const tasks = `  <!-- ── Tareas de trámite ── -->
  <section class="section" id="tramites">
    <div class="wrap">
      <div class="section-head">
        <div class="reveal">
          <span class="eyebrow">${esc(t.tasksEyebrow)}</span>
          <h2>${esc(t.tasksTitle)}</h2>
        </div>
      </div>
      <ul class="web-tools wt-cats wt-tasks" data-stagger="80">
${cards}
      </ul>
      <div class="wt-more reveal"><a class="btn btn-primary" href="${hubPath(ES)}">${esc(t.allTools)} <span aria-hidden="true">→</span></a></div>
${guideLinks}    </div>
  </section>

`
  let tools = between(landing, '  <section class="section section-flush" id="herramientas">', '<!-- tools:end -->', 'site/index.html')
  tools = swap(tools, '<span class="eyebrow">En el navegador</span>', `<span class="eyebrow">${esc(t.toolsEyebrow)}</span>`, file)
  tools += '<!-- tools:end -->\n    </div>\n  </section>\n'
  const foot = landing.slice(landing.indexOf('</main>'))
  return `${head}<main id="top">\n${hero}${tasks}${tools}${foot}`
}

// ── sitemap.xml con las versiones de cada página ─────────────────────────────
const entry = (pathFor, freq, prio, lastmod = PAGES_UPDATED) => {
  const links = [...LANGS.map((l) => [l.lang, pathFor(l)]), ['x-default', pathFor(ES)]]
    .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${SITE}${p}"/>`)
    .join('\n')
  return LANGS.map((l) => `  <url>\n    <loc>${SITE}${pathFor(l)}</loc>\n${links}\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`).join('\n')
}
/** Guías en el sitemap: una <url> por idioma, con sus alternativas. */
function guideEntries() {
  const entryFor = (pathFor, prio, lastmod, langs = GUIDE_LANGS) => {
    const links = [...langs.map((l) => [l, pathFor(l)]), ['x-default', pathFor('es')]]
      .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${SITE}${p}"/>`)
      .join('\n')
    return langs.map(
      (l) => `  <url>\n    <loc>${SITE}${pathFor(l)}</loc>\n${links}\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}    <changefreq>monthly</changefreq>\n    <priority>${prio}</priority>\n  </url>`,
    ).join('\n')
  }
  return [entryFor(guidesIndexPath, '0.8', GUIDES_UPDATED), ...guides.map((g) => entryFor((l) => guidePath(g, l), '0.7', g.updated ?? GUIDES_UPDATED, guideLangs(g)))].join('\n')
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generado por scripts/generate-tool-pages.mjs. No editar a mano. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entry(homePath, 'monthly', '1.0')}
${entry(hubPath, 'monthly', '0.9')}
  <url><loc>${SITE}${TRAMITES_PATH}</loc><lastmod>${PAGES_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>
${pages.map((p) => entry((l) => pagePath(p, l), 'monthly', '0.9')).join('\n')}
${guideEntries()}
  <url><loc>${SITE}/app/</loc><lastmod>${PAGES_UPDATED}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
${entry((l) => privacyPath(l.lang), 'yearly', '0.3', PRIVACY_UPDATED)}
${INFO_PAGES.map((id) => entry((l) => infoPath(id, l.lang), 'yearly', '0.3', INFO_UPDATED[id])).join('\n')}
</urlset>
`
emit('public/sitemap.xml', sitemap)

// ── Base de conocimiento del asistente (W-70a) ──────────────────────────────
for (const lang of Object.keys(KB_OWN)) emit(`public/assistant/${lang}.json`, kbJson(buildKb(lang)))

// ── Slugs por idioma para la app ─────────────────────────────────────────────
// Los enlaces de compartir/recomendar llevan a la página del idioma del usuario
// (/en/merge-pdf…). Solo los slugs, para no meter los textos SEO en el bundle.
const slugs = Object.fromEntries(pages.map((p) => [p.slug, Object.fromEntries(LOCALES.map((l) => [l.lang, l.pages[p.slug].slug]))]))
emit('src/shared/files/toolPageSlugs.json', `${JSON.stringify(slugs, null, 2)}
`)

if (check && stale.length) {
  console.error(`Páginas desactualizadas: ${stale.join(', ')}. Ejecuta: npm run pages`)
  process.exit(1)
}
console.log(`Páginas: ${pages.length} herramientas × ${LANGS.length} idiomas y ${GUIDE_LANGS.reduce((n, l) => n + guidesIn(l).length, 0)} páginas de guías (${guides.length} en español) ${check ? "al día" : "generadas"}`)
