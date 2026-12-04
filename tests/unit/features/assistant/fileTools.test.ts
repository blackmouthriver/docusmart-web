import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildIndex, suggestionsFor, type Kb } from '../../../../src/features/assistant/core/engine'
import { fileKind, HEAVY_PDF, toolsForFiles } from '../../../../src/features/assistant/core/fileTools'

const LANGS = ['es', 'en', 'pt', 'fr', 'it', 'de', 'ca', 'eu', 'ru', 'ja', 'ko', 'zh']
const load = (lang: string): Kb => JSON.parse(readFileSync(join(process.cwd(), 'public', 'assistant', `${lang}.json`), 'utf-8')) as Kb
const ES = buildIndex(load('es'))

const pdf = (size = 200_000, name = 'contrato.pdf') => ({ name, type: 'application/pdf', size })
const photo = (size = 300_000, name = 'foto.jpg') => ({ name, type: 'image/jpeg', size })

describe('sugerencias según el archivo abierto (W-151.6)', () => {
  it('reconoce el tipo por la extensión o por el tipo MIME', () => {
    expect(fileKind({ name: 'a.PDF', type: '' })).toBe('pdf')
    expect(fileKind({ name: 'IMG_1.HEIC', type: '' })).toBe('heic')
    expect(fileKind({ name: 'informe.docx', type: '' })).toBe('word')
    expect(fileKind({ name: 'datos.xlsx', type: '' })).toBe('excel')
    expect(fileKind({ name: 'clase.pptx', type: '' })).toBe('powerpoint')
    expect(fileKind({ name: 'nota', type: 'audio/ogg' })).toBe('audio')
    expect(fileKind({ name: 'clip.mov', type: '' })).toBe('video')
    expect(fileKind({ name: 'fotos.zip', type: 'application/zip' })).toBe('archive')
    expect(fileKind({ name: 'x.bin', type: 'application/octet-stream' })).toBe('other')
  })

  it('sin archivos no sugiere nada', () => {
    expect(toolsForFiles([])).toEqual([])
    expect(toolsForFiles([{ name: 'x.bin', type: '', size: 1 }])).toEqual([])
  })

  it('un PDF pesado sugiere comprimir primero; varios PDF, unir', () => {
    expect(toolsForFiles([pdf(HEAVY_PDF + 1)])[0]).toBe('comprimir-pdf')
    expect(toolsForFiles([pdf(), pdf(1000, 'anexo.pdf')])[0]).toBe('unir-pdf')
  })

  it('no sugiere la herramienta que ya está abierta', () => {
    expect(toolsForFiles([pdf(HEAVY_PDF + 1)], 'comprimir-pdf')).not.toContain('comprimir-pdf')
  })

  it('fotos HEIC sugieren pasarlas a JPG; imágenes mezcladas, las de imagen', () => {
    expect(toolsForFiles([{ name: 'IMG_2.heic', type: 'image/heic', size: 1000 }])[0]).toBe('heic-a-jpg')
    expect(toolsForFiles([photo(), { name: 'b.heic', type: '', size: 1 }])[0]).toBe('imagen-a-pdf')
    expect(toolsForFiles([photo(5_000_000)])[0]).toBe('comprimir-imagen')
  })

  it('cada herramienta sugerida tiene su respuesta en los 12 idiomas', () => {
    const files = [[pdf()], [photo()], [{ name: 'a.heic', type: '', size: 1 }], [{ name: 'a.docx', type: '', size: 1 }], [{ name: 'a.xlsx', type: '', size: 1 }], [{ name: 'a.pptx', type: '', size: 1 }], [{ name: 'a.csv', type: '', size: 1 }], [{ name: 'a.mp4', type: '', size: 1 }], [{ name: 'a.mp3', type: '', size: 1 }], [{ name: 'a.zip', type: '', size: 1 }]]
    const tools = new Set(files.flatMap((f) => toolsForFiles(f)))
    for (const lang of LANGS) {
      const ids = new Set(load(lang).entries.map((e) => e.id))
      for (const t of tools) expect(ids.has(`tool:${t}`), `${lang}: tool:${t}`).toBe(true)
    }
  })

  it('el panel mezcla las de la herramienta abierta con las del archivo', () => {
    const own = suggestionsFor(ES, 'unir-pdf', 4)
    const mixed = suggestionsFor(ES, 'unir-pdf', 4, toolsForFiles([pdf(HEAVY_PDF + 1), pdf()], 'unir-pdf'))
    expect(mixed).toHaveLength(4)
    expect(mixed.slice(0, 2)).toEqual(own.slice(0, 2))
    expect(mixed.slice(2).map((e) => e.id)).toEqual(['tool:comprimir-pdf', 'tool:firmar-pdf'])
    // Sin herramienta abierta: primero las del archivo y después las generales.
    expect(suggestionsFor(ES, undefined, 4, toolsForFiles([{ name: 'a.docx', type: '', size: 1 }])).map((e) => e.id)).toEqual(['tool:word-a-pdf', 'que-es', 'privacidad', 'precio'])
    // Sin archivo, igual que antes.
    expect(suggestionsFor(ES, 'unir-pdf', 4, [])).toEqual(own)
  })
})
