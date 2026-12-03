/**
 * Catálogo de herramientas de la app web (W-79): las mismas 9 categorías que la portada
 * y /herramientas (tools/pages.mjs, aprobadas por el usuario), pero con todas las
 * herramientas de la app, también las que no tienen página propia (reordenar, numerar,
 * marca de agua, imagen a PNG…). Cada entrada sabe a qué pantalla lleva.
 */
import type { IconName } from '../../../shared/ui/Icon'
import type { MessageKey } from '../../../shared/i18n/messages/es'
import { matchesQuery, sortByName } from '../../../shared/i18n/search'

export type CategoryId = 'organizar' | 'editar' | 'documentos' | 'seguridad' | 'optimizar' | 'convertir' | 'imagen' | 'multimedia' | 'escanear' | 'archivos' | 'qr' | 'texto'

/** En el mismo orden e íconos que CATEGORIES de tools/pages.mjs (una prueba lo verifica). */
export const CATEGORIES: ReadonlyArray<{ id: CategoryId; icon: IconName }> = [
  { id: 'organizar', icon: 'merge' },
  { id: 'editar', icon: 'pen' },
  { id: 'documentos', icon: 'file' },
  { id: 'seguridad', icon: 'lock' },
  { id: 'optimizar', icon: 'compress' },
  { id: 'convertir', icon: 'convert' },
  { id: 'imagen', icon: 'image' },
  { id: 'multimedia', icon: 'video' },
  { id: 'escanear', icon: 'camera' },
  { id: 'archivos', icon: 'archive' },
  { id: 'qr', icon: 'qr' },
  { id: 'texto', icon: 'text' },
]

export type CatalogTool = {
  /** Único en el catálogo: "pdf/unir", "convertir/img-pdf"… */
  key: string
  category: CategoryId
  icon: IconName
  name: MessageKey
  desc: MessageKey
  /** Pantalla de destino: go(section, sub). */
  section: string
  sub: string
  /** Otras categorías donde también se muestra (W-119: las conversiones de imagen también en Imagen). */
  also?: CategoryId[]
  /** Procesa varios archivos a la vez y los entrega en un ZIP (W-111): se marca con "Varios archivos". */
  batch?: boolean
}

const pdf = (id: string, category: CategoryId, icon: IconName): CatalogTool => ({
  key: `pdf/${id}`, category, icon, name: `tool.${id}` as MessageKey, desc: `tool.${id}.desc` as MessageKey, section: 'pdf', sub: id,
})
const conv = (id: string, icon: IconName, desc: MessageKey, also?: CategoryId[]): CatalogTool => ({
  key: `convertir/${id}`, category: 'convertir', icon, name: `conv.name.${id}` as MessageKey, desc, section: 'convertir', sub: id, ...(also && { also }),
})
const img = (id: string, icon: IconName, name: MessageKey): CatalogTool => ({
  key: `imagen/${id}`, category: 'imagen', icon, name, desc: `${name}.desc` as MessageKey, section: 'imagen', sub: id,
})

const media = (id: string, icon: IconName): CatalogTool => ({
  key: `multimedia/${id}`, category: 'multimedia', icon, name: `tools.media.${id}` as MessageKey, desc: `tools.media.${id}.desc` as MessageKey, section: 'multimedia', sub: id,
})

const text = (id: string, icon: IconName, also?: CategoryId[]): CatalogTool => ({
  key: `texto/${id}`, category: 'texto', icon, name: `tools.text.${id}` as MessageKey, desc: `tools.text.${id}.desc` as MessageKey, section: 'texto', sub: id, ...(also && { also }),
})

const ENTRIES: readonly CatalogTool[] = [
  pdf('unir', 'organizar', 'merge'),
  pdf('dividir', 'organizar', 'split'),
  pdf('rotar', 'organizar', 'rotate'),
  pdf('reordenar', 'organizar', 'reorder'),
  pdf('numerar', 'organizar', 'hash'),
  pdf('editar', 'editar', 'edit'),
  pdf('firmar', 'editar', 'pen'),
  pdf('formulario', 'editar', 'form'),
  pdf('marca', 'editar', 'stamp'),
  pdf('recortar', 'editar', 'crop'),
  pdf('censurar', 'editar', 'redact'),
  pdf('proteger', 'seguridad', 'lock'),
  pdf('desbloquear', 'seguridad', 'unlock'),
  pdf('reparar', 'seguridad', 'wrench'),
  { key: 'documentos/cv', category: 'documentos', icon: 'user', name: 'tools.cv', desc: 'tools.cv.desc', section: 'documentos', sub: 'cv' },
  { key: 'documentos/cobro', category: 'documentos', icon: 'file', name: 'tools.billing', desc: 'tools.billing.desc', section: 'documentos', sub: 'cobro' },
  { key: 'metadatos/quitar', category: 'seguridad', icon: 'eraser', name: 'tools.meta', desc: 'tools.meta.desc', section: 'metadatos', sub: 'quitar' },
  { key: 'hash/calcular', category: 'seguridad', icon: 'fingerprint', name: 'tools.hash', desc: 'tools.hash.desc', section: 'hash', sub: 'calcular' },
  pdf('comprimir', 'optimizar', 'compress'),
  pdf('pdfa', 'optimizar', 'archive'),
  pdf('comparar', 'optimizar', 'compare'),
  pdf('imagenes', 'optimizar', 'images'),
  pdf('escanear', 'escanear', 'camera'),
  pdf('ocr', 'escanear', 'text'),
  { key: 'imagen/texto', category: 'escanear', icon: 'text', name: 'imgt.toText', desc: 'imgt.toText.desc', section: 'imagen', sub: 'texto', also: ['imagen'] },
  conv('img-pdf', 'image', 'conv.desc.imgPdf'),
  conv('img-jpg', 'image', 'conv.desc.imgJpg', ['imagen']),
  conv('img-png', 'image', 'conv.desc.imgPng', ['imagen']),
  conv('img-webp', 'image', 'conv.desc.imgWebp', ['imagen']),
  conv('img-bmp', 'image', 'conv.desc.imgBmp', ['imagen']),
  conv('img-gif', 'image', 'conv.desc.imgGif', ['imagen']),
  conv('img-avif', 'image', 'conv.desc.imgAvif', ['imagen']),
  conv('img-ico', 'image', 'conv.desc.imgIco', ['imagen']),
  conv('heic-jpg', 'image', 'conv.desc.heicJpg', ['imagen']),
  conv('svg-png', 'image', 'conv.desc.svgPng', ['imagen']),
  conv('tiff-jpg', 'image', 'conv.desc.tiffJpg', ['imagen']),
  conv('pdf-img', 'images', 'conv.desc.pdfImg'),
  conv('pdf-txt', 'text', 'conv.desc.pdfTxt'),
  conv('pdf-word', 'convert', 'conv.desc.pdfWord'),
  conv('pdf-excel', 'convert', 'conv.desc.pdfExcel'),
  conv('word-pdf', 'convert', 'conv.desc.wordPdf'),
  conv('excel-pdf', 'convert', 'conv.desc.excelPdf'),
  conv('ppt-pdf', 'convert', 'conv.desc.pptToPdf'),
  conv('pdf-ppt', 'convert', 'conv.desc.pdfPpt'),
  conv('csv-excel', 'convert', 'conv.desc.csvExcel'),
  conv('excel-csv', 'convert', 'conv.desc.excelCsv'),
  img('comprimir', 'compress', 'imgt.compress'),
  img('redimensionar', 'resize', 'imgt.resize'),
  img('recortar', 'crop', 'imgt.crop'),
  img('rotar', 'rotate', 'imgt.rotate'),
  img('fondo', 'eraser', 'imgt.removeBg'),
  img('documento', 'user', 'imgt.idPhoto'),
  img('marca', 'stamp', 'imgt.watermark'),
  img('ajustar', 'settings', 'imgt.adjust'),
  media('audio', 'music'),
  media('convertir', 'convert'),
  media('recortar', 'scissors'),
  media('comprimir', 'compress'),
  media('girar', 'rotate'),
  media('gif', 'image'),
  media('unir', 'merge'),
  { key: 'multimedia/texto', category: 'multimedia', icon: 'volume', name: 'tools.stt', desc: 'tools.stt.desc', section: 'multimedia', sub: 'texto', also: ['texto'] },
  { key: 'archivos/crear', category: 'archivos', icon: 'archive', name: 'tools.arch.create', desc: 'tools.arch.create.desc', section: 'archivos', sub: 'crear' },
  { key: 'archivos/extraer', category: 'archivos', icon: 'folder', name: 'tools.arch.extract', desc: 'tools.arch.extract.desc', section: 'archivos', sub: 'extraer' },
  { key: 'archivos/renombrar', category: 'archivos', icon: 'edit', name: 'tools.arch.rename', desc: 'tools.arch.rename.desc', section: 'archivos', sub: 'renombrar' },
  { key: 'qr/crear', category: 'qr', icon: 'qr', name: 'qr.create', desc: 'quick.makeQr.hint', section: 'qr', sub: 'crear' },
  text('contar', 'text'),
  text('comparar', 'compare'),
  text('contrasena', 'lock', ['seguridad']),
  text('resumir', 'note', ['documentos']),
  { key: 'qr/leer', category: 'qr', icon: 'camera', name: 'qr.read', desc: 'quick.readQr.hint', section: 'qr', sub: 'leer' },
]

/** Herramientas que aceptan varios archivos a la vez y los entregan en un ZIP (W-111). */
const BATCH_KEYS = new Set([
  // Varios videos o audios a la vez (W-147.4).
  'multimedia/audio',
  'multimedia/convertir',
  'multimedia/comprimir',
  'pdf/comprimir',
  'imagen/comprimir',
  'imagen/redimensionar',
  'imagen/rotar',
  'imagen/fondo',
  'imagen/marca',
  'imagen/ajustar',
  'archivos/renombrar',
  'metadatos/quitar',
  ...['img-jpg', 'img-png', 'img-webp', 'img-bmp', 'img-gif', 'img-avif', 'img-ico', 'heic-jpg', 'svg-png', 'tiff-jpg'].map((id) => `convertir/${id}`),
])

export const CATALOG: readonly CatalogTool[] = ENTRIES.map((x) => (BATCH_KEYS.has(x.key) ? { ...x, batch: true } : x))

export type CategoryGroup = { id: CategoryId; icon: IconName; tools: CatalogTool[] }

/** ¿La herramienta se muestra en la categoría? (la suya o una adicional). */
export const inCategory = (x: CatalogTool, id: CategoryId) => x.category === id || !!x.also?.includes(id)

/**
 * Herramientas agrupadas por categoría (en el orden de CATEGORIES), cada grupo en orden
 * alfabético del idioma y filtradas por la búsqueda (nombre, descripción o categoría).
 * Al buscar, cada herramienta aparece una sola vez (en su categoría principal).
 * Las categorías sin resultados no aparecen.
 */
/**
 * Las más usadas van primero en su categoría, en este orden (W-154 i: Unir PDF salía de última por el
 * abecedario); el resto sigue por nombre. Debe coincidir con FEATURED de tools/pages.mjs (una prueba lo
 * verifica), así la app y /herramientas muestran el mismo orden.
 */
export const FEATURED: readonly string[] = [
  'pdf/unir', 'pdf/dividir', 'pdf/editar', 'pdf/firmar', 'pdf/proteger', 'pdf/desbloquear', 'pdf/comprimir',
  'convertir/pdf-word', 'convertir/word-pdf', 'convertir/img-pdf', 'convertir/pdf-img', 'convertir/pdf-excel', 'convertir/excel-pdf',
  'imagen/comprimir', 'imagen/fondo', 'imagen/redimensionar', 'multimedia/comprimir', 'multimedia/audio', 'multimedia/texto',
  'pdf/escanear', 'pdf/ocr', 'archivos/extraer', 'archivos/crear', 'documentos/cv', 'texto/contar',
]
const rank = (key: string) => {
  const i = FEATURED.indexOf(key)
  return i < 0 ? FEATURED.length : i
}
/** Primero las más usadas (FEATURED) y después por nombre en el idioma. */
export const sortTools = (tools: readonly CatalogTool[], name: (x: CatalogTool) => string, lang: string): CatalogTool[] => {
  const byName = sortByName(tools, name, lang)
  return byName.map((x, i) => ({ x, i })).sort((a, b) => rank(a.x.key) - rank(b.x.key) || a.i - b.i).map(({ x }) => x)
}

export function groupTools(t: (key: MessageKey) => string, lang: string, query = '', catalog: readonly CatalogTool[] = CATALOG): CategoryGroup[] {
  return CATEGORIES.map((c) => {
    const catName = t(`cat.${c.id}` as MessageKey)
    const tools = catalog.filter((x) => (query.trim() ? x.category === c.id : inCategory(x, c.id)) && matchesQuery(`${t(x.name)} ${t(x.desc)} ${catName}`, query))
    return { ...c, tools: sortTools(tools, (x) => t(x.name), lang) }
  }).filter((g) => g.tools.length > 0)
}

/** Cuántas herramientas se ven en cada categoría (para los accesos del inicio), contando las adicionales. */
export const countByCategory = (catalog: readonly CatalogTool[] = CATALOG): Record<CategoryId, number> =>
  Object.fromEntries(CATEGORIES.map((c) => [c.id, catalog.filter((x) => inCategory(x, c.id)).length])) as Record<CategoryId, number>

/** Clave del catálogo de la pantalla `#/section/sub`, o null si no es una herramienta (W-161.1). */
export function toolKeyForRoute(section: string, sub?: string): string | null {
  return CATALOG.find((c) => c.section === section && c.sub === sub)?.key ?? null
}

/** Sección de la app que corresponde a cada `data-kind` de las páginas propias (tools/pages.mjs). */
const PAGE_SECTION: Record<string, string> = {
  pdf: 'pdf', conv: 'convertir', img: 'imagen', media: 'multimedia', archive: 'archivos', text: 'texto', qr: 'qr',
}
/** Páginas propias sin `data-id`, o con uno que no es la sub de la app. */
const PAGE_DEFAULT: Record<string, string> = {
  qr: 'qr/crear', archive: 'archivos/crear', meta: 'metadatos/quitar', hash: 'hash/calcular', doc: 'documentos/cobro',
}

/** Clave del catálogo de una página propia (/unir-pdf → "pdf/unir"), o null (W-161.1). */
export function toolKeyForPage(kind?: string, id?: string): string | null {
  if (!kind) return null
  if (kind === 'doc' && id) return toolKeyForRoute('documentos', id)
  const section = PAGE_SECTION[kind]
  return (section && id ? toolKeyForRoute(section, id) : null) ?? PAGE_DEFAULT[kind] ?? null
}
