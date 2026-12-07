// Topes de entrada (W-172): ZIP bomba en Office, imágenes con demasiados píxeles y falta de memoria.
import { strToU8, zipSync } from 'fflate'
import { describe, expect, it } from 'vitest'
import { MAX_IMAGE_PIXELS, TooBigError, imageDimensions, isOutOfMemory, tooManyPixels, unzipLimited } from '../../../../src/shared/files/limits'
import { problemMessage, problemOf } from '../../../../src/shared/files/sniff'

const be32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
const le16 = (n: number) => [n & 255, (n >>> 8) & 255]
const le24 = (n: number) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255]
const le32 = (n: number) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]
const ascii = (s: string) => [...s].map((c) => c.charCodeAt(0))
const pad = (bytes: number[], to = 64) => new Uint8Array([...bytes, ...new Array(Math.max(0, to - bytes.length)).fill(0)])

const png = (w: number, h: number) => pad([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, ...ascii('IHDR'), ...be32(w), ...be32(h)])
/** JPEG con un APP1 (EXIF) antes del SOF0, como los de las cámaras. */
const jpeg = (w: number, h: number) =>
  pad([0xff, 0xd8, 0xff, 0xe1, 0x00, 0x10, ...new Array(14).fill(0), 0xff, 0xc0, 0x00, 0x11, 0x08, h >> 8, h & 255, w >> 8, w & 255, 0x03])

describe('unzipLimited', () => {
  const zip = zipSync({ 'word/document.xml': new Uint8Array(1024 * 1024) }) // 1 MB de ceros: unos pocos KB comprimidos

  it('descomprime lo que entra en el tope', () => {
    expect(unzipLimited(zip)['word/document.xml'].length).toBe(1024 * 1024)
  })
  it('corta antes de descomprimir si lo declarado pasa del tope (ZIP bomba)', () => {
    expect(zip.length).toBeLessThan(20_000)
    expect(() => unzipLimited(zip, 512 * 1024)).toThrow(TooBigError)
  })
  it('corta si hay demasiadas entradas', () => {
    const many = zipSync(Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`f${i}.xml`, strToU8('x')])))
    expect(() => unzipLimited(many, 1e9, 10)).toThrow(TooBigError)
  })
})

describe('imageDimensions', () => {
  it('lee el tamaño de PNG, JPEG (tras un EXIF), GIF, BMP y WebP sin decodificar', () => {
    expect(imageDimensions(png(4000, 3000))).toEqual({ width: 4000, height: 3000 })
    expect(imageDimensions(jpeg(4032, 3024))).toEqual({ width: 4032, height: 3024 })
    expect(imageDimensions(pad([...ascii('GIF89a'), ...le16(320), ...le16(200)]))).toEqual({ width: 320, height: 200 })
    expect(imageDimensions(pad([0x42, 0x4d, ...new Array(16).fill(0), ...le32(800), ...le32(-600)]))).toEqual({ width: 800, height: 600 })
    expect(imageDimensions(pad([...ascii('RIFF'), 0, 0, 0, 0, ...ascii('WEBPVP8X'), 0, 0, 0, 0, 0, 0, 0, 0, ...le24(1919), ...le24(1079)]))).toEqual({ width: 1920, height: 1080 })
  })
  it('null si no reconoce el formato', () => {
    expect(imageDimensions(pad(ascii('hola, mundo')))).toBeNull()
  })
})

describe('tope de píxeles', () => {
  it('rechaza una imagen de más de ~268 Mpx y acepta una foto normal', () => {
    expect(tooManyPixels(png(20000, 20000))).toBe(true)
    expect(tooManyPixels(png(16384, 16384))).toBe(false)
    expect(16384 * 16384).toBe(MAX_IMAGE_PIXELS)
    expect(tooManyPixels(jpeg(4032, 3024))).toBe(false)
  })
  it('al elegir el archivo, la imagen gigante se rechaza con su propio mensaje', () => {
    const head = png(60000, 60000)
    expect(problemOf(5_000_000, head, 'image')).toBe('tooManyPixels')
    expect(problemOf(5_000_000, head, 'pdfOrImage')).toBe('tooManyPixels')
    expect(problemOf(5_000_000, png(800, 600), 'image')).toBeNull()
    expect(problemMessage('tooManyPixels')).toMatch(/268/)
  })
})

describe('isOutOfMemory', () => {
  it('reconoce los errores de memoria del navegador', () => {
    expect(isOutOfMemory(new RangeError('Array buffer allocation failed'))).toBe(true)
    expect(isOutOfMemory(new RangeError('Invalid array length'))).toBe(true)
    expect(isOutOfMemory(Object.assign(new Error('quota'), { name: 'QuotaExceededError' }))).toBe(true)
    expect(isOutOfMemory(new Error('out of memory'))).toBe(true)
  })
  it('no confunde otros errores', () => {
    expect(isOutOfMemory(new Error('Invalid PDF structure'))).toBe(false)
    expect(isOutOfMemory('texto')).toBe(false)
  })
})
