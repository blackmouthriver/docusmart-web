// Origen de los modelos de IA (W-159): Cloudflare Pages primero, la copia propia de respaldo.
import { describe, expect, it, vi } from 'vitest'
import { activeModelsOrigin, concatBytes, fetchModelFile, modelUrls, MODELS_ORIGIN, pruneModelCache } from '../../../../src/shared/files/modelSource'

const CF = 'https://docusmart-modelos.pages.dev'
const body = (...chunks: number[][]) =>
  new ReadableStream<Uint8Array>({
    start(c) {
      for (const ch of chunks) c.enqueue(new Uint8Array(ch))
      c.close()
    },
  })
/** Un cuerpo que entrega un trozo y luego se corta. */
const broken = () =>
  new ReadableStream<Uint8Array>({
    pull(c) {
      c.enqueue(new Uint8Array([9, 9]))
      c.error(new Error('corte'))
    },
  })

describe('direcciones de un modelo', () => {
  it('el servidor externo solo se usa en docusmart.online', () => {
    expect(MODELS_ORIGIN).toBe('https://docusmart-modelos.pages.dev')
    expect(activeModelsOrigin({ origin: 'https://docusmart.online' })).toBe(MODELS_ORIGIN)
    for (const origin of ['http://localhost:5173', 'capacitor://localhost', 'https://docusmart-8904e.web.app']) expect(activeModelsOrigin({ origin }), origin).toBe('')
    expect(activeModelsOrigin(undefined)).toBe('')
  })
  it('sin servidor externo (en las pruebas no hay location), solo la copia propia', () => {
    expect(modelUrls('/models/isnet/a.bin')).toEqual(['/models/isnet/a.bin'])
  })
  it('la CSP deja descargar del servidor externo', async () => {
    const { readFileSync } = await import('node:fs')
    const { resolve } = await import('node:path')
    const fb = JSON.parse(readFileSync(resolve(__dirname, '../../../../firebase.json'), 'utf8'))
    const csp: string = fb.hosting.headers.find((h: { source: string }) => h.source === '**').headers.find((x: { key: string }) => x.key === 'Content-Security-Policy').value
    const connect = csp.split('; ').find((d) => d.startsWith('connect-src '))!
    expect(connect.split(' ')).toContain(MODELS_ORIGIN)
    expect(csp.split('; ').find((d) => d.startsWith('script-src '))).not.toContain('pages.dev')
  })
  it('con servidor externo, primero ese y después la copia propia', () => {
    expect(modelUrls('/models/isnet/a.bin', CF + '/')).toEqual([CF + '/models/isnet/a.bin', '/models/isnet/a.bin'])
  })
})

describe('descarga con respaldo', () => {
  it('baja del servidor externo sin cookies y avisa cada trozo', async () => {
    const fetchImpl = vi.fn(async () => new Response(body([1, 2], [3])))
    const onBytes = vi.fn()
    const out = await fetchModelFile('/models/x/a.bin', onBytes, CF, fetchImpl as unknown as typeof fetch)
    expect(Array.from(out)).toEqual([1, 2, 3])
    expect(fetchImpl).toHaveBeenCalledWith(CF + '/models/x/a.bin', { mode: 'cors', credentials: 'omit' })
    expect(onBytes.mock.calls.map((c) => c[0])).toEqual([2, 1])
  })
  it('si el servidor externo responde con error, usa la copia propia', async () => {
    const fetchImpl = vi.fn(async (url: string) => (url.startsWith('http') ? new Response('no', { status: 503 }) : new Response(body([7]))))
    const out = await fetchModelFile('/models/x/a.bin', () => {}, CF, fetchImpl as unknown as typeof fetch)
    expect(Array.from(out)).toEqual([7])
    expect(fetchImpl).toHaveBeenLastCalledWith('/models/x/a.bin', undefined)
  })
  it('si la red falla (por ejemplo, CORS), usa la copia propia', async () => {
    const fetchImpl = vi.fn(async (url: string) => {
      if (url.startsWith('http')) throw new TypeError('Failed to fetch')
      return new Response(body([5, 6]))
    })
    expect(Array.from(await fetchModelFile('/models/x/a.bin', () => {}, CF, fetchImpl as unknown as typeof fetch))).toEqual([5, 6])
  })
  it('si se corta a mitad, descuenta lo avisado y sigue con la copia propia', async () => {
    const fetchImpl = vi.fn(async (url: string) => new Response(url.startsWith('http') ? broken() : body([1, 2, 3])))
    let total = 0
    const out = await fetchModelFile('/models/x/a.bin', (n) => (total += n), CF, fetchImpl as unknown as typeof fetch)
    expect(Array.from(out)).toEqual([1, 2, 3])
    expect(total).toBe(3)
  })
  it('si fallan todas, lanza el último error', async () => {
    const fetchImpl = vi.fn(async () => new Response('x', { status: 404 }))
    await expect(fetchModelFile('/models/x/a.bin', () => {}, CF, fetchImpl as unknown as typeof fetch)).rejects.toThrow('HTTP 404')
    expect(fetchImpl).toHaveBeenCalledTimes(2)
  })
  it('una respuesta sin cuerpo en flujo también sirve', async () => {
    const res = { ok: true, status: 200, body: null, arrayBuffer: async () => new Uint8Array([4, 4]).buffer } as unknown as Response
    const onBytes = vi.fn()
    expect(Array.from(await fetchModelFile('/models/x/a.bin', onBytes, '', (async () => res) as unknown as typeof fetch))).toEqual([4, 4])
    expect(onBytes).toHaveBeenCalledWith(2)
  })
})

describe('caché', () => {
  it('une trozos', () => {
    expect(Array.from(concatBytes([new Uint8Array([1]), new Uint8Array([2, 3])]))).toEqual([1, 2, 3])
    const one = new Uint8Array([8])
    expect(concatBytes([one])).toBe(one)
  })
  it('borra solo las partes viejas de esa carpeta', async () => {
    const keys = ['/models/isnet/m.v1.part0.bin', '/models/isnet/m.v2.part0.bin', '/models/whisper-base/decoder.v1.part0.bin'].map((p) => new Request('https://docusmart.online' + p))
    const deleted: string[] = []
    const cache = { keys: async () => keys, delete: async (r: Request) => (deleted.push(new URL(r.url).pathname), true) }
    expect(await pruneModelCache(cache as unknown as Cache, '/models/isnet/', ['m.v2.part0.bin'])).toBe(1)
    expect(deleted).toEqual(['/models/isnet/m.v1.part0.bin'])
  })
  it('sin caché o con errores no hace nada', async () => {
    expect(await pruneModelCache(null, '/models/isnet/', [])).toBe(0)
    const cache = { keys: async () => { throw new Error('bloqueada') }, delete: async () => true }
    expect(await pruneModelCache(cache as unknown as Cache, '/models/isnet/', [])).toBe(0)
  })
})

describe('archivos publicados (W-159)', async () => {
  const { readdirSync, statSync } = await import('node:fs')
  const { join, resolve } = await import('node:path')
  const { MODEL } = await import('../../../../src/features/image/core/background')
  const { WHISPER_MODEL } = await import('../../../../src/features/transcribe/core/whisper')
  const { DIARIZE_MODEL } = await import('../../../../src/features/transcribe/core/diarize')
  const pub = resolve(__dirname, '../../../../public')
  const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]))

  it('ningún archivo de public/models pasa de 24 MiB (Cloudflare Pages acepta hasta 25 MiB)', () => {
    for (const f of files(join(pub, 'models'))) expect(statSync(f).size, f).toBeLessThanOrEqual(24 * 1024 * 1024)
  })
  it('cada parte declarada existe con su tamaño y suman el total', () => {
    const groups = [
      { base: MODEL.base, parts: MODEL.parts, bytes: MODEL.bytes },
      { base: WHISPER_MODEL.base, parts: WHISPER_MODEL.encoder.parts, bytes: WHISPER_MODEL.encoder.bytes },
      { base: WHISPER_MODEL.base, parts: WHISPER_MODEL.decoder.parts, bytes: WHISPER_MODEL.decoder.bytes },
      { base: WHISPER_MODEL.base, parts: [WHISPER_MODEL.tokens], bytes: WHISPER_MODEL.tokens.bytes },
      { base: DIARIZE_MODEL.base, parts: [DIARIZE_MODEL.segmentation], bytes: DIARIZE_MODEL.segmentation.bytes },
      { base: DIARIZE_MODEL.base, parts: [DIARIZE_MODEL.embedding], bytes: DIARIZE_MODEL.embedding.bytes },
    ]
    for (const g of groups) {
      for (const p of g.parts) expect(statSync(join(pub, g.base, p.file)).size, p.file).toBe(p.bytes)
      expect(g.parts.reduce((n, p) => n + p.bytes, 0)).toBe(g.bytes)
    }
  })
})
