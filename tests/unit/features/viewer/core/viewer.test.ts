// Visor de la web (W-179): tipos de archivo, búsqueda, memoria y cuentas de páginas.
import { describe, expect, it } from 'vitest'
import { isOfficeKind, isOldOffice, viewerKind } from '../../../../../src/features/viewer/core/viewerKind'
import { buildPageText, findInPage, firstMatchFrom, fold, matchBoxes, type TextChunk } from '../../../../../src/features/viewer/core/search'
import { MAX_DOCS, docKey, parseMemory, recall, remember, toggleMark } from '../../../../../src/features/viewer/core/viewerMemory'
import { MAX_CANVAS_PIXELS, canvasWidth, flattenOutline, parsePage } from '../../../../../src/features/viewer/core/pages'

const file = (name: string, type = '') => new File(['x'], name, { type })
const chunk = (str: string, x = 0, y = 0, extra: Partial<TextChunk> = {}): TextChunk => ({ str, transform: [10, 0, 0, 10, x, y], width: str.length * 5, height: 10, ...extra })

describe('viewerKind', () => {
  it('reconoce Office por extensión aunque llegue sin tipo, también los formatos antiguos', () => {
    expect(['a.docx', 'a.DOC', 'b.xlsx', 'b.xls', 'c.pptx', 'c.ppt'].map((n) => viewerKind(file(n)))).toEqual(['word', 'word', 'excel', 'excel', 'powerpoint', 'powerpoint'])
    expect([isOldOffice(file('a.DOC')), isOldOffice(file('a.docx'))]).toEqual([true, false])
    expect([isOfficeKind('word'), isOfficeKind('pdf')]).toEqual([true, false])
  })
  it('reconoce Office por su tipo si no hay extensión', () => {
    expect(viewerKind(file('sin-extension', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'))).toBe('powerpoint')
    expect(viewerKind(file('viejo', 'application/msword'))).toBe('word')
  })
  it('PDF, imágenes, HEIC, texto y lo que no se puede abrir', () => {
    expect([file('a.pdf'), file('b.png', 'image/png'), file('c.HEIC'), file('d.txt'), file('e.zip', 'application/zip')].map(viewerKind)).toEqual(['pdf', 'image', 'heic', 'text', 'other'])
  })
})

describe('búsqueda', () => {
  it('fold quita tildes, separa ligaduras, junta espacios y recuerda la posición', () => {
    expect(fold('Canción  ﬁn').text).toBe('cancion fin')
    expect(fold('e\u0301x')).toEqual({ text: 'ex', from: [0, 2], to: [1, 3] })
    expect(fold('が 한글').text).toBe('が 한글')
  })
  it('encuentra sin importar tildes ni mayúsculas, y entre trozos o líneas', () => {
    const p = buildPageText([chunk('La CANCIÓN'), chunk(' del'), chunk('fin', 0, 0), chunk('primera', 0, 20, { hasEOL: true }), chunk('línea')])
    expect(findInPage(p, 3, 'cancion')).toEqual([{ page: 3, from: 3, to: 10 }])
    expect(findInPage(p, 1, 'canción delfin')).toHaveLength(1)
    expect(findInPage(p, 1, 'PRIMERA LINEA')).toHaveLength(1)
    expect(findInPage(p, 1, '   ')).toEqual([])
    expect(findInPage(p, 1, 'nada')).toEqual([])
  })
  it('respeta el tope de coincidencias', () => {
    expect(findInPage(buildPageText([chunk('aaaaaa')]), 1, 'a', 4)).toHaveLength(4)
  })
  it('empieza en la página actual y, si no hay más adelante, vuelve al principio', () => {
    const m = [1, 2, 5].map((page) => ({ page, from: 0, to: 1 }))
    expect([firstMatchFrom(m, 1), firstMatchFrom(m, 3), firstMatchFrom(m, 9)]).toEqual([0, 2, 0])
  })

  const base = { width: 100, height: 200, transform: [1, 0, 0, -1, 0, 200] }
  it('la caja cubre solo las letras encontradas', () => {
    const p = buildPageText([chunk('hola mundo', 10, 100)])
    const [b] = matchBoxes(p, findInPage(p, 1, 'mundo')[0], base)
    expect(b.left).toBeCloseTo(35)
    expect(b.width).toBeCloseTo(25)
    expect(b.top).toBeCloseTo(45.5)
    expect(b.height).toBeCloseTo(5.6)
  })
  it('texto girado 90°, de derecha a izquierda y repartido en dos trozos', () => {
    const up = buildPageText([chunk('abcd', 50, 100, { transform: [0, 10, -10, 0, 50, 100] })])
    const [r] = matchBoxes(up, { page: 1, from: 0, to: 4 }, base)
    expect(r.height).toBeCloseTo(10)
    expect(r.width).toBeCloseTo(11.2)
    const rtl = buildPageText([chunk('abcd', 0, 0, { dir: 'rtl' })])
    expect(matchBoxes(rtl, { page: 1, from: 0, to: 1 }, base)[0].left).toBeCloseTo(15)
    const two = buildPageText([chunk('ab'), chunk('cd', 10), chunk('', 20, 0, { width: 0 })])
    expect(matchBoxes(two, { page: 1, from: 1, to: 3 }, base)).toHaveLength(2)
  })
})

describe('memoria del visor', () => {
  it('recuerda página y marcadores por documento, sin guardar el nombre', () => {
    const key = docKey({ name: 'contrato secreto.pdf', size: 10 })
    expect(key).toBe(docKey({ name: 'contrato secreto.pdf', size: 10 }))
    expect(key).not.toBe(docKey({ name: 'contrato secreto.pdf', size: 11 }))
    const raw = JSON.stringify(remember(parseMemory(null), key, { page: 4, marks: [2, 9] }, 1))
    expect(raw).not.toContain('contrato')
    expect(recall(parseMemory(raw), key, 20)).toEqual({ page: 4, marks: [2, 9] })
    expect(recall(parseMemory(raw), key, 3)).toEqual({ page: 3, marks: [2] })
    expect(recall(parseMemory(raw), 'otro', 3)).toEqual({ page: 1, marks: [] })
  })
  it('olvida el más antiguo al pasarse y no guarda documentos sin nada que recordar', () => {
    let m = parseMemory(null)
    for (let i = 0; i <= MAX_DOCS; i++) m = remember(m, `d${i}`, { page: 2, marks: [] }, i)
    expect(Object.keys(m.docs)).toHaveLength(MAX_DOCS)
    expect(m.docs.d0).toBeUndefined()
    expect(remember(m, 'd5', { page: 1, marks: [] }).docs.d5).toBeUndefined()
  })
  it('ignora datos dañados', () => {
    expect(parseMemory('{mal')).toEqual({ dark: false, docs: {} })
    expect(parseMemory('null')).toEqual({ dark: false, docs: {} })
    expect(parseMemory('{"dark":true,"docs":{"a":null,"b":{"page":"x"},"c":{"page":2,"marks":[3,1,3,-1,"z"]},"d":{"page":5}}}')).toEqual({
      dark: true,
      docs: { c: { page: 2, marks: [1, 3], at: 0 }, d: { page: 5, marks: [], at: 0 } },
    })
  })
  it('pone y quita marcadores en orden', () => {
    expect(toggleMark([1, 5], 3)).toEqual([1, 3, 5])
    expect(toggleMark([1, 3, 5], 3)).toEqual([1, 5])
  })
})

describe('páginas', () => {
  it('el lienzo es nítido pero con tope de píxeles', () => {
    expect(canvasWidth(400, { width: 595, height: 842 }, 2)).toBe(800)
    expect(canvasWidth(400, { width: 595, height: 842 }, 3)).toBe(800)
    expect(canvasWidth(0, { width: 1, height: 1 }, 0)).toBe(1)
    const w = canvasWidth(2580, { width: 595, height: 842 }, 2)
    expect(w * w * (842 / 595)).toBeLessThanOrEqual(MAX_CANVAS_PIXELS * 1.01)
  })
  it('número de página escrito', () => {
    expect([parsePage(' 7 ', 10), parsePage('99', 10), parsePage('0', 10), parsePage('x', 10)]).toEqual([7, 10, 1, null])
  })
  it('índice como lista con niveles y tope', () => {
    const tree = [{ title: ' Uno\n ', dest: 'a', items: [{ title: 'Uno.1', dest: [1] }] }, { title: 'Sin destino', dest: null }, { title: '', dest: 'b' }]
    expect(flattenOutline(tree)).toEqual([{ title: 'Uno', level: 0, dest: 'a' }, { title: 'Uno.1', level: 1, dest: [1] }])
    expect(flattenOutline(tree, 1)).toHaveLength(1)
    expect(flattenOutline(null)).toEqual([])
  })
})
