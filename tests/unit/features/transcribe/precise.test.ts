// «Más precisa» en Audio a texto (W-158): Whisper small, solo desde Cloudflare Pages.
import { describe, expect, it, vi } from 'vitest'
import { MODEL_PART_BYTES, WHISPER_MODEL, WHISPER_SMALL_BYTES, WHISPER_SMALL_MODEL, splitParts, whisperModel } from '../../../../src/features/transcribe/core/whisper'
import { preciseAvailable } from '../../../../src/features/transcribe/infra/precise'
import { MODELS_ORIGIN, fetchModelFile } from '../../../../src/shared/files/modelSource'

describe('partes de Whisper small', () => {
  it('splitParts corta como `split -b`', () => {
    expect(splitParts('x', 25, 10)).toEqual([
      { file: 'x.part0.bin', bytes: 10 },
      { file: 'x.part1.bin', bytes: 10 },
      { file: 'x.part2.bin', bytes: 5 },
    ])
    expect(splitParts('x', 20, 10)).toHaveLength(2)
  })
  it('las partes suman el modelo y ninguna pasa de 20 MiB', () => {
    for (const f of [WHISPER_SMALL_MODEL.encoder, WHISPER_SMALL_MODEL.decoder]) {
      expect(f.parts.reduce((n, p) => n + p.bytes, 0)).toBe(f.bytes)
      expect(Math.max(...f.parts.map((p) => p.bytes))).toBeLessThanOrEqual(MODEL_PART_BYTES)
    }
    expect(WHISPER_SMALL_MODEL.encoder.parts).toHaveLength(5)
    expect(WHISPER_SMALL_MODEL.decoder.parts).toHaveLength(8)
    expect(WHISPER_SMALL_BYTES).toBe(92326160 + 156750845)
  })
  it('usa los tokens del modelo base y sus propias capas y cabezas', () => {
    expect(WHISPER_SMALL_MODEL.tokens).toBe(WHISPER_MODEL.tokens)
    expect(whisperModel('small')).toMatchObject({ layers: 12, heads: 12, base: '/models/whisper-small/' })
    expect(whisperModel('base')).toMatchObject({ layers: 6, heads: 8 })
  })
  it('el CI publica las mismas huellas que declara el código', async () => {
    const { readFileSync } = await import('node:fs')
    const ci = readFileSync('.github/workflows/ci.yml', 'utf8')
    expect(ci).toContain(WHISPER_SMALL_MODEL.encoder.sha256)
    expect(ci).toContain(WHISPER_SMALL_MODEL.decoder.sha256)
    expect(ci).toContain(`split -b ${MODEL_PART_BYTES}`)
  })
})

describe('dónde se ofrece', () => {
  const site = { origin: 'https://docusmart.online' }
  it('solo en docusmart.online y fuera de la app de iPhone', () => {
    expect(preciseAvailable(site, {})).toBe(true)
    expect(preciseAvailable({ origin: 'http://localhost:5173' }, {})).toBe(false)
    expect(preciseAvailable(site, { Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios' } })).toBe(false)
  })
})

describe('descarga solo desde Cloudflare', () => {
  it('con onlyFrom no hay respaldo en docusmart.online', async () => {
    const fetchImpl = vi.fn(async (_url: string) => new Response(null, { status: 503 }))
    await expect(fetchModelFile('/models/whisper-small/encoder.v1.part0.bin', () => undefined, '', fetchImpl as never, MODELS_ORIGIN)).rejects.toThrow('HTTP 503')
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    expect(fetchImpl.mock.calls[0][0]).toBe(MODELS_ORIGIN + '/models/whisper-small/encoder.v1.part0.bin')
  })
})

describe('aviso si falla la descarga de «Más precisa»', () => {
  it('existe en los 12 idiomas y nombra la opción como se ve en pantalla', async () => {
    for (const l of ['es', 'en', 'pt', 'fr', 'it', 'de', 'ca', 'eu', 'ru', 'ja', 'ko', 'zh']) {
      const mod = await import(`../../../../src/shared/i18n/messages/${l}.ts`)
      const msgs = (mod.default ?? Object.values(mod).find((v) => v && typeof v === 'object' && 'stt.precise' in (v as object))) as Record<string, string>
      const name = msgs['stt.precise'].split(/ ?[（(]/)[0]
      expect(msgs['stt.err.preciseModel'], l).toContain(name)
    }
  })
})
