import { describe, expect, it, vi } from 'vitest'
import { safeFilename } from '../../../../../src/shared/files/files'
import { isNative, nativePlatform, nativePlugin, platformFeatures, saveFile, toBase64 } from '../../../../../src/shared/platform/native'

const app = (platform = 'ios', Plugins: Record<string, unknown> = {}) => ({
  Capacitor: { isNativePlatform: () => true, getPlatform: () => platform, Plugins },
})
const browser = {}

describe('capa de plataforma (W-149.6)', () => {
  it('en el navegador no es nativo', () => {
    expect(isNative(browser)).toBe(false)
    expect(nativePlatform(browser)).toBeNull()
    expect(nativePlugin('Share', browser)).toBeNull()
    expect(platformFeatures(browser)).toEqual({ serviceWorker: true, installPrompt: true, desktopHelp: true, webAds: true })
  })

  it('Capacitor en el navegador (sin plataforma nativa) cuenta como web', () => {
    const web = { Capacitor: { isNativePlatform: () => false, getPlatform: () => 'web' } }
    expect(isNative(web)).toBe(false)
    expect(nativePlatform(web)).toBeNull()
  })

  it('un Capacitor raro o que falla no rompe nada', () => {
    expect(isNative({ Capacitor: 'x' as never })).toBe(false)
    expect(isNative({ Capacitor: { isNativePlatform: () => { throw new Error('x') } } })).toBe(false)
  })

  it('dentro de la app reconoce iOS y Android y sus plugins', () => {
    expect(isNative(app('ios'))).toBe(true)
    expect(nativePlatform(app('ios'))).toBe('ios')
    expect(nativePlatform(app('android'))).toBe('android')
    expect(nativePlatform(app('electron'))).toBeNull()
    const share = { share: vi.fn() }
    expect(nativePlugin('Share', app('ios', { Share: share }))).toBe(share)
    expect(nativePlugin('Filesystem', app('ios', { Share: share }))).toBeNull()
    expect(platformFeatures(app())).toEqual({ serviceWorker: false, installPrompt: false, desktopHelp: false, webAds: false })
  })

  it('usa window.Capacitor cuando no se le pasa nada', () => {
    vi.stubGlobal('Capacitor', app('android').Capacitor)
    try {
      expect(isNative()).toBe(true)
      expect(nativePlatform()).toBe('android')
    } finally {
      vi.unstubAllGlobals()
    }
    expect(isNative()).toBe(false)
  })
})

describe('guardar con la misma interfaz en web y app (W-149.6)', () => {
  it('en la web descarga como siempre', async () => {
    const webDownload = vi.fn()
    const r = await saveFile(new Uint8Array([1]), 'a.pdf', 'application/pdf', { filesystem: null, share: null, webDownload })
    expect(r).toBe('downloaded')
    expect(webDownload).toHaveBeenCalledWith(new Uint8Array([1]), 'a.pdf', 'application/pdf')
  })

  it('en la app escribe el archivo en la carpeta temporal y abre la hoja de compartir', async () => {
    const filesystem = { writeFile: vi.fn(async () => ({ uri: 'file:///cache/informe.pdf' })) }
    const share = { share: vi.fn(async () => ({})) }
    const webDownload = vi.fn()
    const r = await saveFile(new Blob(['hola'], { type: 'application/pdf' }), 'informe.pdf', 'application/pdf', { filesystem, share, webDownload })
    expect(r).toBe('shared')
    expect(webDownload).not.toHaveBeenCalled()
    expect(filesystem.writeFile).toHaveBeenCalledWith({ path: 'informe.pdf', data: btoa('hola'), directory: 'CACHE' })
    expect(share.share).toHaveBeenCalledWith({ title: 'informe.pdf', files: ['file:///cache/informe.pdf'] })
  })

  it('limpia el nombre del archivo como en la web', async () => {
    const filesystem = { writeFile: vi.fn(async () => ({ uri: 'u' })) }
    await saveFile(new Uint8Array([1]), '../../secreto/a.pdf', 'application/pdf', { filesystem, share: { share: async () => ({}) } })
    const path = (filesystem.writeFile.mock.calls[0] as unknown as [{ path: string }])[0].path
    expect(path).not.toContain('/')
    expect(path).toBe(safeFilename('../../secreto/a.pdf'))
  })

  it('cerrar la hoja de compartir no es un error', async () => {
    const filesystem = { writeFile: async () => ({ uri: 'u' }) }
    const share = { share: async () => { throw new Error('Share canceled') } }
    await expect(saveFile(new Uint8Array([1]), 'a.pdf', undefined, { filesystem, share })).resolves.toBe('cancelled')
  })

  it('otros errores al compartir sí se informan', async () => {
    const filesystem = { writeFile: async () => ({ uri: 'u' }) }
    const share = { share: async () => { throw new Error('sin espacio') } }
    await expect(saveFile(new Uint8Array([1]), 'a.pdf', undefined, { filesystem, share })).rejects.toThrow('sin espacio')
  })

  it('si falta un plugin vuelve a la descarga web', async () => {
    const webDownload = vi.fn()
    expect(await saveFile(new Uint8Array([1]), 'a.pdf', undefined, { filesystem: { writeFile: async () => ({ uri: 'u' }) }, share: null, webDownload })).toBe('downloaded')
  })

  it('toma los plugins de la app cuando no se le pasan', async () => {
    const filesystem = { writeFile: vi.fn(async () => ({ uri: 'u' })) }
    const share = { share: vi.fn(async () => ({})) }
    vi.stubGlobal('Capacitor', app('ios', { Filesystem: filesystem, Share: share }).Capacitor)
    try {
      expect(await saveFile(new Uint8Array([1]), 'a.pdf')).toBe('shared')
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('pasa a base64 archivos grandes por partes', async () => {
    const big = new Uint8Array(100_000).map((_, i) => i % 256)
    const b64 = await toBase64(new Blob([big]))
    expect(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))).toEqual(big)
  })
})
