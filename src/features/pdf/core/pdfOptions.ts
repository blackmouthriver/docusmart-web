/**
 * Opciones de Numerar páginas y Marca de agua, sin pdf-lib: las pantallas las usan para
 * dibujar sus controles sin descargar el motor de PDF antes de elegir un archivo (W-169).
 */
export type NumberPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
export const NUMBER_POSITIONS: readonly NumberPosition[] = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right']

export type NumberOptions = {
  position: NumberPosition
  /** Texto de cada página: {n} es el número y {total} el último número. */
  template: string
  /** Número de la primera página numerada. */
  start: number
  /** Cuántas páginas del inicio quedan sin número (por ejemplo, la portada). */
  skip: number
  /** Tamaño de la letra en puntos. */
  size: number
  /** Color del número, en hexadecimal (#RRGGBB). */
  color: string
}

export const DEFAULT_NUMBER_OPTIONS: NumberOptions = { position: 'bottom-center', template: '{n}', start: 1, skip: 0, size: 10, color: '#555555' }

export type WatermarkPosition = 'top-left' | 'top-center' | 'top-right' | 'middle-left' | 'center' | 'middle-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'mosaic'
export const WATERMARK_POSITIONS: readonly WatermarkPosition[] = ['top-left', 'top-center', 'top-right', 'middle-left', 'center', 'middle-right', 'bottom-left', 'bottom-center', 'bottom-right']
export type WatermarkSize = 'small' | 'medium' | 'large'

export type WatermarkOptions = {
  /** Texto de la marca (si no hay imagen). */
  text: string
  /** Imagen o logo: reemplaza al texto. */
  image?: { data: Uint8Array; format: 'png' | 'jpg' }
  position: WatermarkPosition
  /** Giro en grados, en sentido contrario a las agujas del reloj (45 = diagonal hacia arriba). */
  rotation: number
  /** 0 (invisible) a 1 (opaca). */
  opacity: number
  size: WatermarkSize
  /** "#RRGGBB" (solo para texto). */
  color: string
  /** Encima del contenido o detrás (detrás no se ve sobre páginas escaneadas, que son una imagen). */
  layer: 'over' | 'under'
  /** Páginas (base 0); todas si se omite. */
  pages?: number[]
}

export const DEFAULT_WATERMARK: WatermarkOptions = { text: 'DocuSmart', position: 'center', rotation: 45, opacity: 0.2, size: 'medium', color: '#2563EB', layer: 'over' }
