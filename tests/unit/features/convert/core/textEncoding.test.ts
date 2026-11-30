// Codificaciones con que Excel guarda el CSV en cada idioma. Los bytes están en base64 porque
// TextEncoder solo escribe UTF-8.
import { describe, expect, it } from 'vitest'
import { decodeText, detectLegacyEncoding } from '../../../../../src/features/convert/core/textEncoding'

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
const SAMPLES: [encoding: string, lang: string, text: string, b64: string][] = [
  ['windows-1251', 'ru', "Код;Товар;Цена\n00125;Тетрадь в клетку;1 234,56\n00126;Карандаш;45,00\n", 'yu7kO9Lu4uDwO9bl7eAKMDAxMjU70uXy8ODk/CDiIOrr5fLq8zsxIDIzNCw1NgowMDEyNjvK4PDg7eTg+Ds0NSwwMAo='],
  ['windows-1251', 'ru', "Имя,Город\nИван,Москва\n", 'yOz/LMPu8O7kCsji4O0szO7x6uLgCg=='],
  ['windows-1251', 'ru', "DocuSmart;отчёт\nPDF;Файл №5\n", 'RG9jdVNtYXJ0O+7y97jyClBERjvU4OnrILk1Cg=='],
  ['shift_jis', 'ja', "コード,商品,価格\n00125,ノート,1200\n00126,鉛筆,90\n", 'g1KBW4NoLI+klWksib+KaQowMDEyNSyDbYFbg2csMTIwMAowMDEyNiyJlJVNLDkwCg=='],
  ['shift_jis', 'ja', "氏名,住所\n山田太郎,東京都千代田区\n", 'joGWvCyPWo+KCo5Sk2ORvphZLJOMi56Tc5DnkeOTY4vmCg=='],
  ['shift_jis', 'ja', "DocuSmart株式会社,請求書\n", 'RG9jdVNtYXJ0ipSOronvjtAskL+LgY+RCg=='],
  ['euc-kr', 'ko', "코드,상품,가격\n00125,공책,1200\n00126,연필,900\n", 'xNq15Sy788ewLLChsN0KMDAxMjUssPjDpSwxMjAwCjAwMTI2LL+sx8osOTAwCg=='],
  ['euc-kr', 'ko', "이름,도시\n김민수,서울\n", 'wMy4pyy1tb3DCrHouc689iy8rb/vCg=='],
  ['gb18030', 'zh', "编号,产品,价格\n00125,笔记本,12.5\n00126,铅笔,3\n", 'seC6xSyy+sa3LLzbuPEKMDAxMjUsscq8x7G+LDEyLjUKMDAxMjYsx6axyiwzCg=='],
  ['gb18030', 'zh', "姓名,城市\n王小明,北京\n", '0NXD+yyzx8rQCs310KHD9yyxsb6pCg=='],
  ['gb18030', 'zh', "发票号码,金额\n", 't6LGsbrFwussvfC27go='],
  ['big5', 'zh', "編號,產品,價格\n00125,筆記本,12.5\n00126,鉛筆,3\n", 'vXO4uSyyo6t+LLv5ruYKMDAxMjUstaewT6W7LDEyLjUKMDAxMjYsuV21pywzCg=='],
  ['windows-1252', 'es', "Código;Niño;Precio\n1;Año;€ 5\n", 'Q/NkaWdvO05p8W87UHJlY2lvCjE7QfFvO4AgNQo='],
  ['windows-1252', 'es', "Nombre;Ciudad\nJosé Muñoz;Bogotá\n", 'Tm9tYnJlO0NpdWRhZApKb3PpIE118W96O0JvZ2904Qo='],
  ['windows-1252', 'es', "Größe;Übergröße\nMüller;Straße\n", 'R3L232U73GJlcmdy9t9lCk38bGxlcjtTdHJh32UK'],
  ['windows-1252', 'es', "Prénom;Élève\nÉloïse;Façade\n", 'UHLpbm9tO8ls6HZlCslsb+9zZTtGYedhZGUK'],
  ['windows-1252', 'es', "Preço;Ação\nJoão;São Paulo\n", 'UHJl5287QefjbwpKb+NvO1PjbyBQYXVsbwo='],
  ['windows-1252', 'es', "«Città»;perché\n", 'q0NpdHTguztwZXJjaOkK'],
]

describe('decodeText', () => {
  it.each(SAMPLES)('%s con la app en %s: %s', (encoding, lang, text, b64) => {
    expect(detectLegacyEncoding(bytes(b64), lang)).toBe(encoding)
    expect(decodeText(bytes(b64), lang)).toBe(text)
  })

  // El idioma de la app solo desempata: un archivo en español no se daña por usarla en otro idioma.
  it.each(SAMPLES.filter(([e]) => e === 'windows-1252').flatMap(([, , text, b64]) => ['ru', 'ja', 'ko', 'zh', 'en'].map((lang) => [lang, text, b64])))('con la app en %s se lee bien: %s', (lang, text, b64) => {
    expect(decodeText(bytes(b64), lang)).toBe(text)
  })

  it.each(SAMPLES.filter(([e]) => e === 'windows-1251' || e === 'shift_jis').map(([, , text, b64]) => [text, b64]))('sin pista del idioma también: %s', (text, b64) => {
    expect(decodeText(bytes(b64), 'es')).toBe(text)
  })

  it('UTF-8 (con y sin marca) y UTF-16 no cambian', () => {
    const utf8 = new TextEncoder().encode('Код;価格;año')
    expect(decodeText(utf8, 'ru')).toBe('Код;価格;año')
    expect(decodeText(new Uint8Array([0xef, 0xbb, 0xbf, ...utf8]), 'ja')).toBe('Код;価格;año')
    expect(decodeText(new Uint8Array([0xff, 0xfe, 0x1a, 0x04]))).toBe('К')
    expect(decodeText(new Uint8Array([0xfe, 0xff, 0x04, 0x1a]))).toBe('К')
  })

  it('una muestra que corta un carácter por la mitad no confunde la detección', () => {
    const [, , , b64] = SAMPLES.find(([e]) => e === 'shift_jis')!
    const one = bytes(b64)
    const big = new Uint8Array(one.length * 3000 + 1)
    big[0] = 0x31
    for (let i = 0; i < 3000; i++) big.set(one, 1 + i * one.length)
    expect(detectLegacyEncoding(big)).toBe('shift_jis')
  })
})
