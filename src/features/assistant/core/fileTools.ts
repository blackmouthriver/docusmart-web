/**
 * Sugerencias según el archivo abierto (W-151.6): con los archivos que la persona eligió en la pantalla
 * (solo nombre, tipo y tamaño; nunca el contenido), qué herramientas suelen servirle después.
 * Lógica pura: el panel pinta como sugerencias las respuestas `tool:<herramienta>` que devuelve.
 */
import type { ScreenFile } from '../../../shared/files/screenContext'

export type FileKind = 'pdf' | 'image' | 'heic' | 'word' | 'excel' | 'powerpoint' | 'csv' | 'video' | 'audio' | 'archive' | 'other'

const EXT: Record<string, FileKind> = {
  pdf: 'pdf',
  heic: 'heic',
  heif: 'heic',
  doc: 'word',
  docx: 'word',
  xls: 'excel',
  xlsx: 'excel',
  ppt: 'powerpoint',
  pptx: 'powerpoint',
  csv: 'csv',
  zip: 'archive',
  rar: 'archive',
  '7z': 'archive',
  tar: 'archive',
  gz: 'archive',
}

/** Tipo de un archivo por su extensión o, si no la tiene conocida, por su tipo MIME. */
export function fileKind(file: Pick<ScreenFile, 'name' | 'type'>): FileKind {
  const ext = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]?.toLowerCase() ?? ''
  if (EXT[ext]) return EXT[ext]
  const type = file.type.toLowerCase()
  if (type === 'application/pdf') return 'pdf'
  if (type === 'image/heic' || type === 'image/heif') return 'heic'
  if (type.startsWith('image/') || /^(png|jpe?g|webp|bmp|gif|avif|ico|svg|tiff?)$/.test(ext)) return 'image'
  if (type.startsWith('video/') || /^(mp4|mov|webm|mkv|avi)$/.test(ext)) return 'video'
  if (type.startsWith('audio/') || /^(mp3|wav|m4a|ogg|opus|aac)$/.test(ext)) return 'audio'
  return 'other'
}

/** Lo que más se hace con cada tipo de archivo, de más a menos común. */
const BY_KIND: Record<FileKind, string[]> = {
  pdf: ['comprimir-pdf', 'firmar-pdf', 'pdf-a-word', 'unir-pdf', 'editar-pdf', 'proteger-pdf'],
  image: ['imagen-a-pdf', 'comprimir-imagen', 'redimensionar-imagen', 'quitar-fondo'],
  heic: ['heic-a-jpg', 'imagen-a-pdf', 'comprimir-imagen'],
  word: ['word-a-pdf'],
  excel: ['excel-a-pdf', 'excel-a-csv'],
  powerpoint: ['powerpoint-a-pdf'],
  csv: ['csv-a-excel'],
  video: ['comprimir-video', 'video-a-mp3', 'recortar-audio-video'],
  audio: ['audio-a-texto', 'recortar-audio-video'],
  archive: ['descomprimir-archivos'],
  other: [],
}

/** Desde este tamaño, lo primero que se sugiere es achicar el archivo. */
export const HEAVY_PDF = 10 * 1024 * 1024
export const HEAVY_IMAGE = 2 * 1024 * 1024

/**
 * Herramientas para los archivos de la pantalla, sin la que ya está abierta (`current`).
 * Varios PDF → unir primero; un archivo pesado → comprimir primero.
 */
export function toolsForFiles(files: readonly ScreenFile[], current?: string): string[] {
  if (!files.length) return []
  const kinds = files.map(fileKind)
  const kind = kinds.every((k) => k === kinds[0]) ? kinds[0] : kinds.every((k) => k === 'image' || k === 'heic') ? 'image' : 'other'
  const first: string[] = []
  const heavy = files.some((f) => f.size >= (kind === 'pdf' ? HEAVY_PDF : HEAVY_IMAGE))
  if (kind === 'pdf' && files.length > 1) first.push('unir-pdf')
  if (kind === 'pdf' && heavy) first.push('comprimir-pdf')
  if (kind === 'image' && heavy) first.push('comprimir-imagen')
  return [...new Set([...first, ...BY_KIND[kind]])].filter((t) => t !== current)
}
