/**
 * Límites de memoria dentro de la app de iPhone (W-149.10). Cuando WKWebView se queda sin memoria, iOS cierra la
 * página sin ningún error que la app pueda atrapar, así que el límite se aplica antes de procesar el archivo.
 *
 * Medido el 2026-12-09 en WebKit (Windows) y Chrome con archivos de unos 200 MB:
 *  - Comprimir PDF escaneado de 200 MB: pico de 1,6 GB (unas 6,5 veces el archivo).
 *  - Extraer un ZIP de 210 MB: pico de 1,4 GB.
 *  - Imagen a texto (foto de 12 MP), Comprimir video (182 MB) y un PDF de 1000 páginas: menos de 600 MB.
 * Un iPhone suele cerrar la página entre 1 y 1,5 GB según el modelo; estos topes buscan quedar cerca de 800 MB.
 * Hay que ajustarlos con el iPhone de prueba (W-149.3). En el navegador y en Android no hay tope nuevo.
 */
import { nativePlatform } from './platform'

const MiB = 1024 * 1024

export const IOS_LIMITS = {
  /** Tamaño de cada PDF que se comprime. */
  pdfCompressBytes: 80 * MiB,
  /** Lo que se descomprime en total al extraer un archivo comprimido. */
  extractBytes: 150 * MiB,
} as const

export type DeviceLimit = keyof typeof IOS_LIMITS
type Host = Parameters<typeof nativePlatform>[0]

/** El tope de este dispositivo, o null si no hay (navegador o Android). */
export function deviceLimit(kind: DeviceLimit, host?: Host): number | null {
  return nativePlatform(host) === 'ios' ? IOS_LIMITS[kind] : null
}

export class DeviceLimitError extends Error {
  constructor(readonly max: number) {
    super('File too big for this device')
    this.name = 'DeviceLimitError'
  }
}

/** Falla con DeviceLimitError si `bytes` pasa el tope de este dispositivo. */
export function checkDeviceLimit(kind: DeviceLimit, bytes: number, host?: Host): void {
  const max = deviceLimit(kind, host)
  if (max !== null && bytes > max) throw new DeviceLimitError(max)
}

/** El tope como se muestra al usuario: «80 MB». */
export const limitLabel = (max: number): string => `${Math.round(max / MiB)} MB`
