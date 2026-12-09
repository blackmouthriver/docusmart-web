// Límites de memoria en la app de iPhone (W-149.10): solo en iOS, antes de procesar el archivo.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DeviceLimitError, IOS_LIMITS, checkDeviceLimit, deviceLimit, limitLabel } from '../../../../../src/shared/platform/native/deviceLimits'

const ios = { Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios' } }
const android = { Capacitor: { isNativePlatform: () => true, getPlatform: () => 'android' } }
const web = {}

describe('topes por dispositivo', () => {
  it('solo hay tope en iPhone', () => {
    expect(deviceLimit('pdfCompressBytes', ios)).toBe(80 * 1024 * 1024)
    expect(deviceLimit('extractBytes', ios)).toBe(150 * 1024 * 1024)
    expect(deviceLimit('pdfCompressBytes', android)).toBeNull()
    expect(deviceLimit('pdfCompressBytes', web)).toBeNull()
  })
  it('corta lo que pasa el tope y deja pasar lo demás', () => {
    expect(() => checkDeviceLimit('pdfCompressBytes', IOS_LIMITS.pdfCompressBytes, ios)).not.toThrow()
    expect(() => checkDeviceLimit('pdfCompressBytes', IOS_LIMITS.pdfCompressBytes + 1, ios)).toThrow(DeviceLimitError)
    expect(() => checkDeviceLimit('pdfCompressBytes', 10 ** 10, web)).not.toThrow()
    try {
      checkDeviceLimit('extractBytes', 10 ** 9, ios)
    } catch (e) {
      expect((e as DeviceLimitError).max).toBe(IOS_LIMITS.extractBytes)
    }
  })
  it('el tope se muestra redondo', () => {
    expect(limitLabel(IOS_LIMITS.pdfCompressBytes)).toBe('80 MB')
    expect(limitLabel(IOS_LIMITS.extractBytes)).toBe('150 MB')
  })
})

describe('al extraer archivos comprimidos', () => {
  afterEach(() => vi.unstubAllGlobals())
  it('en iPhone el tope baja a 150 MB; en la web sigue en 1,5 GB', async () => {
    const { MAX_EXTRACT_BYTES, maxExtractBytes, checkExtractLimits, ArchiveTooBigError } = await import('../../../../../src/features/archive/core/archive')
    const big = [{ size: 200 * 1024 * 1024, isDir: false }]
    expect(maxExtractBytes()).toBe(MAX_EXTRACT_BYTES)
    expect(() => checkExtractLimits(big)).not.toThrow()
    vi.stubGlobal('Capacitor', ios.Capacitor)
    expect(maxExtractBytes()).toBe(IOS_LIMITS.extractBytes)
    expect(() => checkExtractLimits(big)).toThrow(ArchiveTooBigError)
  })
})

describe('textos', () => {
  it('el aviso existe en los 12 idiomas y lleva el tope', async () => {
    for (const l of ['es', 'en', 'pt', 'fr', 'it', 'de', 'ca', 'eu', 'ru', 'ja', 'ko', 'zh']) {
      const mod = await import(`../../../../../src/shared/i18n/messages/${l}.ts`)
      const msgs = (mod.default ?? Object.values(mod).find((v) => v && typeof v === 'object' && 'err.memory' in (v as object))) as Record<string, string>
      expect(msgs['err.tooBigDevice'], l).toContain('{max}')
    }
  })
})
