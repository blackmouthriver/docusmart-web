import { describe, expect, it } from 'vitest'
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

  it('sin miniatura posible da null y el mismo archivo no se vuelve a calcular', async () => {
    const zip = f('datos.zip', 'application/zip')
    const first = fileThumb(zip)
    expect(fileThumb(zip)).toBe(first)
    await expect(first).resolves.toBeNull()
  })

  it('un archivo que no se puede dibujar da null en vez de fallar', async () => {
    await expect(fileThumb(f('roto.pdf', 'application/pdf'))).resolves.toBeNull()
  })
})
