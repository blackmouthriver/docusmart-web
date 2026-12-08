import { describe, expect, it, vi } from 'vitest'
import { appShareLinks, canShareFile, docSummary, feedbackMailto, resultFile, shareFile, sizeChange, toolShareUrl, TOOL_PAGES } from '../../../../src/shared/files/share'
import { LANGS } from '../../../../src/shared/i18n/languages'
import { formatBytes } from '../../../../src/shared/files/files'

describe('resultFile', () => {
  it('limpia el nombre y usa un tipo seguro', async () => {
    const f = resultFile(new Uint8Array([1, 2, 3]), 'a/b:c.pdf', 'application/pdf')
    expect(f.name).toBe('a_b_c.pdf')
    expect(f.type).toBe('application/pdf')
    expect(f.size).toBe(3)
    expect(resultFile(new Blob(['<b>'], { type: 'text/html' }), 'x.html').type).toBe('application/octet-stream')
  })
})

describe('compartir', () => {
  const file = resultFile(new Uint8Array([1]), 'r.pdf', 'application/pdf')

  it('solo si el navegador sabe compartir archivos', () => {
    expect(canShareFile(file, {})).toBe(false)
    expect(canShareFile(file, { share: async () => {}, canShare: () => false })).toBe(false)
    expect(canShareFile(file, { share: async () => {}, canShare: () => true })).toBe(true)
    expect(canShareFile(file, { share: async () => {}, canShare: () => { throw new Error('x') } })).toBe(false)
  })

  it('comparte, detecta la cancelación y propaga otros errores', async () => {
    const share = vi.fn(async () => {})
    expect(await shareFile(file, { share, canShare: () => true })).toBe('shared')
    expect(share).toHaveBeenCalledWith({ files: [file], title: 'r.pdf' })
    expect(await shareFile(file, {})).toBe('unsupported')
    const abort = Object.assign(new Error('cerró'), { name: 'AbortError' })
    expect(await shareFile(file, { share: async () => Promise.reject(abort), canShare: () => true })).toBe('cancelled')
    await expect(shareFile(file, { share: async () => Promise.reject(new Error('otro')), canShare: () => true })).rejects.toThrow('otro')
  })

  it('dentro de la app (W-149.7) comparte con el plugin Share aunque no haya Web Share API', async () => {
    const file = new File([new Uint8Array([1])], 'r.pdf', { type: 'application/pdf' })
    const native = { filesystem: { writeFile: vi.fn(async () => ({ uri: 'file:///cache/r.pdf' })) }, share: { share: vi.fn(async () => ({})) } }
    expect(canShareFile(file, {}, native)).toBe(true)
    expect(await shareFile(file, {}, native)).toBe('shared')
    expect(native.share.share).toHaveBeenCalledWith({ title: 'r.pdf', files: ['file:///cache/r.pdf'] })
    const closed = { ...native, share: { share: async () => Promise.reject(new Error('Share canceled')) } }
    expect(await shareFile(file, {}, closed)).toBe('cancelled')
  })
})

describe('textos', () => {
  it('resumen y cambio de peso', () => {
    expect(docSummary(1, 2048, formatBytes)).toBe('1 página · 2 KB')
    expect(docSummary(12, 3 * 1024 * 1024, formatBytes)).toBe('12 páginas · 3,0 MB')
    expect(docSummary(0, 500, formatBytes)).toBe('500 B')
    expect(sizeChange(1000, 380)).toBe('62 % menos')
    expect(sizeChange(1000, 1080)).toBe('8 % más')
    expect(sizeChange(1000, 1000)).toBeNull()
    expect(sizeChange(1000, 999)).toBeNull()
    expect(sizeChange(0, 10)).toBeNull()
  })
})

describe('recomendar DocuSmart', () => {
  it('enlaces de redes con la dirección de la herramienta', () => {
    const links = appShareLinks('https://docusmart.online/comprimir-pdf', 'Hola & chao')
    expect(links.map((l) => l.id)).toEqual(['whatsapp', 'facebook', 'x', 'linkedin'])
    expect(links[0].href).toBe('https://wa.me/?text=Hola%20%26%20chao%20https%3A%2F%2Fdocusmart.online%2Fcomprimir-pdf')
    expect(new URL(links[1].href).searchParams.get('u')).toBe('https://docusmart.online/comprimir-pdf')
    expect(Object.fromEntries(new URL(links[2].href).searchParams)).toEqual({ text: 'Hola & chao', url: 'https://docusmart.online/comprimir-pdf' })
    expect(new URL(links[3].href).searchParams.get('url')).toBe('https://docusmart.online/comprimir-pdf')
    expect(appShareLinks()[1].href).toContain(encodeURIComponent('https://docusmart.online'))
    expect(feedbackMailto('compress')).toMatch(/^mailto:.+\?subject=Opini%C3%B3n%20sobre%20DocuSmart%20Web%20\(compress\)$/)
  })
})

it('página pública de cada herramienta', () => {
  expect(toolShareUrl('compress')).toBe('https://docusmart.online/comprimir-pdf')
  expect(toolShareUrl('form')).toBe('https://docusmart.online/llenar-formulario-pdf')
  expect(toolShareUrl('number_pages')).toBe('https://docusmart.online/app')
})

it('agrupa varios resultados en un ZIP (uno solo va tal cual)', async () => {
  const { unzipSync } = await import('fflate')
  const { bundleFiles } = await import('../../../../src/shared/files/share')
  const a = resultFile(new Uint8Array([1]), 'a.pdf', 'application/pdf')
  const b = resultFile(new Uint8Array([2, 3]), 'a.pdf', 'application/pdf')
  expect(await bundleFiles([], 'x.zip')).toBeNull()
  expect(await bundleFiles([a], 'x.zip')).toBe(a)
  const zip = (await bundleFiles([a, b], 'todo.zip'))!
  expect([zip.name, zip.type]).toEqual(['todo.zip', 'application/zip'])
  const entries = unzipSync(new Uint8Array(await zip.arrayBuffer()))
  expect(Object.keys(entries)).toEqual(['a.pdf', 'a-2.pdf'])
  expect([...entries['a-2.pdf']]).toEqual([2, 3])
})

it('toolShareUrl lleva a la página de la herramienta en el idioma del usuario', () => {
  expect(toolShareUrl('merge', 'en')).toBe('https://docusmart.online/en/merge-pdf')
  expect(toolShareUrl('compress', 'es')).toBe('https://docusmart.online/comprimir-pdf')
  expect(toolShareUrl('merge', 'ja')).toMatch(/^https:\/\/docusmart\.online\/ja\/[a-z0-9-]+$/)
  // Sin página pública: la app web, en cualquier idioma.
  expect(toolShareUrl('number_pages', 'fr')).toBe('https://docusmart.online/app')
})

it('toda herramienta con página tiene su slug en cada idioma', () => {
  for (const tool of Object.keys(TOOL_PAGES)) {
    for (const { code } of LANGS) {
      const url = toolShareUrl(tool, code)
      if (code === 'es') expect(url).toBe(`https://docusmart.online/${TOOL_PAGES[tool]}`)
      else {
        const prefix = `https://docusmart.online/${code}/`
        expect(url.startsWith(prefix), `${tool} en ${code}`).toBe(true)
        expect(url.slice(prefix.length)).toMatch(/^[a-z0-9-]+$/)
      }
    }
  }
})
