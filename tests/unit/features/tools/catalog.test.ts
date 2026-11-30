import { describe, expect, it } from 'vitest'
import { CATALOG, CATEGORIES, FEATURED, countByCategory, groupTools } from '../../../../src/features/tools/core/catalog'
import { es } from '../../../../src/shared/i18n/messages/es'
import en from '../../../../src/shared/i18n/messages/en'
import { CATEGORIES as SITE_CATEGORIES, FEATURED as PAGES_FEATURED, pages } from '../../../../tools/pages.mjs'
import type { MessageKey } from '../../../../src/shared/i18n/messages/es'

const tEs = (k: MessageKey) => es[k]
const tEn = (k: MessageKey) => en[k]

describe('catálogo de la app', () => {
  it('cada categoría tiene su nombre traducido en la app (no la clave cat.<id>)', async () => {
    const { LANGS } = await import('../../../../src/shared/i18n/languages')
    for (const { code } of LANGS) {
      const mod = await import(`../../../../src/shared/i18n/messages/${code}.ts`)
      const msgs = (mod.default ?? mod[code]) as Record<string, string>
      for (const c of CATEGORIES) expect(msgs[`cat.${c.id}`], `${code}: cat.${c.id}`).toBeTruthy()
    }
  })
  it('usa las mismas categorías, en el mismo orden e íconos, que el sitio', () => {
    expect(CATEGORIES.map((c) => [c.id, c.icon])).toEqual(SITE_CATEGORIES.map((c) => [c.id, c.icon]))
  })
  it('cada herramienta tiene clave única y textos en todos los idiomas', () => {
    expect(new Set(CATALOG.map((x) => x.key)).size).toBe(CATALOG.length)
    for (const x of CATALOG) {
      expect(es[x.name], x.name).toBeTruthy()
      expect(es[x.desc], x.desc).toBeTruthy()
      expect(en[x.name], x.name).toBeTruthy()
    }
  })
  it('cada herramienta con página propia está en la misma categoría que en el sitio', () => {
    const route = (kind: string, id?: string) =>
      kind === 'pdf' ? `pdf/${id}` : kind === 'conv' ? `convertir/${id}` : kind === 'img' ? `imagen/${id}` : kind === 'archive' ? `archivos/${id}` : kind === 'hash' ? 'hash/calcular' : kind === 'meta' ? 'metadatos/quitar' : kind === 'doc' ? `documentos/${id}` : kind === 'media' ? `multimedia/${id}` : kind === 'text' ? `texto/${id}` : `qr/${id ?? 'crear'}`
    for (const p of pages) {
      const tool = CATALOG.find((x) => x.key === route(p.tool.kind, p.tool.id))
      expect(tool?.category, p.slug).toBe(p.category)
    }
  })
  it('cuenta las herramientas de cada categoría', () => {
    const n = countByCategory()
    // Las herramientas con categorías adicionales (W-119) cuentan en cada una.
    const extra = CATALOG.reduce((k, x) => k + (x.also?.length ?? 0), 0)
    expect(Object.values(n).reduce((a, b) => a + b, 0)).toBe(CATALOG.length + extra)
    expect(n.organizar).toBe(5)
    expect(n.qr).toBe(2)
    expect(n.documentos).toBe(3)
    expect(n.multimedia).toBe(8)
    expect(n.texto).toBe(5)
    expect(n.imagen).toBe(19)
  })
  it('marca las herramientas que procesan varios archivos y existe Renombrar archivos (W-111)', () => {
    const batch = CATALOG.filter((x) => x.batch).map((x) => x.key)
    expect(batch).toEqual(expect.arrayContaining(['pdf/comprimir', 'imagen/comprimir', 'imagen/rotar', 'archivos/renombrar', 'convertir/img-jpg', 'convertir/heic-jpg', 'multimedia/audio', 'multimedia/convertir', 'multimedia/comprimir']))
    // las que trabajan con un solo archivo no llevan la marca
    for (const key of ['pdf/unir', 'pdf/firmar', 'pdf/proteger', 'qr/crear', 'hash/calcular']) expect(CATALOG.find((x) => x.key === key)?.batch, key).toBeUndefined()
    const rename = CATALOG.find((x) => x.key === 'archivos/renombrar')!
    expect([rename.section, rename.sub, rename.category]).toEqual(['archivos', 'renombrar', 'archivos'])
  })
  it('las conversiones de imagen también están en Imagen, pero al buscar aparecen una vez (W-119)', () => {
    const t = (k: string) => (es as Record<string, string>)[k] ?? k
    const imagen = groupTools(t, 'es').find((g) => g.id === 'imagen')!
    expect(imagen.tools.map((x) => x.key)).toEqual(expect.arrayContaining(['convertir/img-png', 'convertir/img-jpg', 'imagen/rotar']))
    const found = groupTools(t, 'es', 'png').flatMap((g) => g.tools.map((x) => `${g.id}:${x.key}`))
    expect(found.filter((k) => k.endsWith('convertir/img-png'))).toEqual(['convertir:convertir/img-png'])
  })
})

describe('groupTools', () => {
  it('agrupa en el orden de las categorías: primero las más usadas y después por nombre (W-154 i)', () => {
    const groups = groupTools(tEs, 'es')
    expect(groups.map((g) => g.id)).toEqual(CATEGORIES.map((c) => c.id))
    expect(groups[0].tools.map((x) => es[x.name])).toEqual(['Unir PDF', 'Dividir PDF', 'Numerar páginas', 'Ordenar páginas', 'Rotar PDF'])
    const convertEn = groupTools(tEn, 'en').find((g) => g.id === 'convertir')!
    expect(convertEn.tools.map((x) => en[x.name]).slice(0, 4)).toEqual(['PDF to Word', 'Word to PDF', 'Image to PDF', 'PDF to image'])
    // Después de las destacadas, por abecedario.
    const rest = convertEn.tools.filter((x) => !FEATURED.includes(x.key)).map((x) => en[x.name])
    expect(rest.slice(0, 3)).toEqual(['CSV to Excel', 'Excel to CSV', 'HEIC to JPG'])
  })

  it('la app y /herramientas destacan las mismas herramientas en el mismo orden', () => {
    const KIND: Record<string, string> = { pdf: 'pdf', convertir: 'conv', imagen: 'img', multimedia: 'media', texto: 'text', documentos: 'doc', archivos: 'archive' }
    const slugOf = (key: string) => {
      const [section, sub] = key.split('/')
      return pages.find((p) => p.tool.kind === KIND[section] && p.tool.id === sub)?.slug
    }
    expect(FEATURED.map(slugOf)).toEqual(PAGES_FEATURED)
  })
  it('filtra por nombre, descripción o categoría y oculta las categorías vacías', () => {
    const word = groupTools(tEs, 'es', 'word')
    // Resumir PDF menciona Word en su descripción: aparece en Texto.
    expect(word.map((g) => g.id)).toEqual(['documentos', 'convertir', 'escanear', 'texto'])
    expect(word[2].tools.map((x) => x.sub)).toEqual(['texto'])
    expect(word[0].tools.map((x) => x.sub)).toEqual(['cv'])
    expect(word[1].tools.map((x) => x.sub).sort()).toEqual(['pdf-word', 'word-pdf'])
    const seguridad = groupTools(tEs, 'es', 'seguridad')
    expect(seguridad.map((g) => g.id)).toEqual(['seguridad'])
    expect(groupTools(tEs, 'es', 'zzzz')).toEqual([])
  })
  it('busca sin tildes ni mayúsculas', () => {
    expect(groupTools(tEs, 'es', 'IMAGENES').some((g) => g.tools.some((x) => x.sub === 'imagenes'))).toBe(true)
  })
})

// La portada y el listado cuentan por las páginas; la app, por el catálogo: deben decir lo mismo (W-154).
it('cada categoría tiene las mismas herramientas en la app y en el sitio', () => {
  const site = Object.fromEntries(CATEGORIES.map((c) => [c.id, pages.filter((p) => p.category === c.id || p.alsoIn?.includes(c.id)).length]))
  expect(site).toEqual(countByCategory())
})
