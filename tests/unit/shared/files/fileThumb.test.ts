import { describe, expect, it, vi } from 'vitest'
import { fileThumb, thumbKind } from '../../../../src/shared/files/fileThumb'

const f = (name: string, type = '') => new File(['x'], name, { type })

describe('miniatura de la fila del archivo (W-163.1)', () => {
  it('intenta miniatura solo con PDF, imágenes y video', () => {
    expect(thumbKind(f('a.pdf', 'application/pdf'))).toBe('pdf')
    expect(thumbKind(f('foto.jpg', 'image/jpeg'))).toBe('image')
    expect(thumbKind(f('clip.mp4', 'video/mp4'))).toBe('video')
    expect(thumbKind(f('clip.MOV'))).toBe('video')
    expect(thumbKind(f('audio.mp3', 'audio/mpeg'))).toBeNull()
    expect(thumbKind(f('datos.zip', 'application/zip'))).toBeNull()
    expect(thumbKind(f('carta.docx'))).toBeNull()
  })

  it('sin miniatura posible da null sin dibujar nada', async () => {
    const drawer = vi.fn(async () => 'blob:x')
    await expect(fileThumb(f('datos.zip', 'application/zip'), drawer)).resolves.toBeNull()
    expect(drawer).not.toHaveBeenCalled()
  })

  it('cada archivo se dibuja una sola vez, con su clase de miniatura', async () => {
    const drawer = vi.fn(async () => 'blob:uno')
    const pdf = f('a.pdf', 'application/pdf')
    const first = fileThumb(pdf, drawer)
    expect(fileThumb(pdf, drawer)).toBe(first)
    await expect(first).resolves.toBe('blob:uno')
    expect(drawer).toHaveBeenCalledTimes(1)
    expect(drawer).toHaveBeenCalledWith(pdf, 'pdf')
  })

  it('se dibujan de a una y en orden', async () => {
    const order: string[] = []
    let running = 0
    let max = 0
    const drawer = async (file: File) => {
      running++
      max = Math.max(max, running)
      await new Promise((r) => setTimeout(r, 5))
      order.push(file.name)
      running--
      return `blob:${file.name}`
    }
    const files = ['1.jpg', '2.jpg', '3.jpg'].map((n) => f(n, 'image/jpeg'))
    const urls = await Promise.all(files.map((x) => fileThumb(x, drawer)))
    expect(urls).toEqual(['blob:1.jpg', 'blob:2.jpg', 'blob:3.jpg'])
    expect(order).toEqual(['1.jpg', '2.jpg', '3.jpg'])
    expect(max).toBe(1)
  })

  it('un archivo que no se puede dibujar da null y no frena a los siguientes', async () => {
    const broken = f('roto.pdf', 'application/pdf')
    const ok = f('bien.png', 'image/png')
    const drawer = async (file: File) => {
      if (file === broken) throw new Error('PDF dañado')
      return 'blob:bien'
    }
    await expect(fileThumb(broken, drawer)).resolves.toBeNull()
    await expect(fileThumb(ok, drawer)).resolves.toBe('blob:bien')
  })
})
