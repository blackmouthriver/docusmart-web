// Citas en APA 7 e IEEE (W-134).
import { describe, expect, it } from 'vitest'
import { apa, apaList, ieee, ieeeList, initials, isComplete, parseAuthors, type Source } from '../../../../src/features/study/core/citations'

const ES = { and: 'y', noDate: 's. f.' }
const EN = { and: '&', noDate: 'n.d.' }

const book: Source = { type: 'book', authors: parseAuthors('García Márquez, Gabriel'), year: '1967', title: 'Cien años de soledad', publisher: 'Editorial Sudamericana' }
const article: Source = {
  type: 'article',
  authors: parseAuthors('Smith, John A.\nJean-Paul Durand\nLee, Min'),
  year: '2021',
  title: 'Learning with flashcards',
  journal: 'Journal of Education',
  volume: '12',
  issue: '3',
  pages: '45-60',
  doi: 'https://doi.org/10.1234/je.2021.003',
}
const web: Source = { type: 'web', authors: [], year: '2024', title: 'Cómo citar en APA', publisher: 'Biblioteca Central', url: 'https://biblioteca.example/apa', accessed: '2026-12-02' }

describe('autores', () => {
  it('«Apellido, Nombre» o «Nombre Apellido», uno por línea o separados por punto y coma', () => {
    expect(parseAuthors('Smith, John A.; Jean-Paul Durand\nUNESCO')).toEqual([
      { family: 'Smith', given: 'John A.' },
      { family: 'Durand', given: 'Jean-Paul' },
      { family: 'UNESCO', given: '' },
    ])
  })
  it('iniciales con punto, también con guion', () => {
    expect(initials('Ana María')).toBe('A. M.')
    expect(initials('Jean-Paul')).toBe('J.-P.')
  })
})

describe('APA 7', () => {
  it('libro', () => {
    const c = apa(book, ES)
    expect(c.text).toBe('García Márquez, G. (1967). Cien años de soledad. Editorial Sudamericana.')
    expect(c.html).toContain('<i>Cien años de soledad</i>.')
  })
  it('artículo: revista y volumen en cursiva, páginas con guion largo y DOI como enlace', () => {
    const c = apa(article, EN)
    expect(c.text).toBe('Smith, J. A., Durand, J.-P., & Lee, M. (2021). Learning with flashcards. Journal of Education, 12(3), 45–60. https://doi.org/10.1234/je.2021.003')
    expect(c.html).toContain('<i>Journal of Education</i>, <i>12</i>(3), 45–60.')
  })
  it('dos autores en español con «y»', () => {
    expect(apa({ ...book, authors: parseAuthors('Pérez, Ana\nRuiz, Luis') }, ES).text).toMatch(/^Pérez, A., y Ruiz, L\. \(1967\)/)
  })
  it('página web sin autor: el título va primero; sin año, «s. f.»', () => {
    expect(apa(web, ES).text).toBe('Cómo citar en APA. (2024). Biblioteca Central. https://biblioteca.example/apa')
    expect(apa({ ...web, year: '' }, ES).text).toContain('(s. f.)')
  })
  it('la lista va en orden alfabético', () => {
    expect(apaList([article, book, web], ES).map((c) => c.text.slice(0, 6))).toEqual(['Cómo c', 'García', 'Smith,'])
  })
})

describe('IEEE', () => {
  it('libro', () => {
    const c = ieee(book, 1)
    expect(c.text).toBe('[1] G. García Márquez, Cien años de soledad. Editorial Sudamericana, 1967.')
    expect(c.html).toContain('<i>Cien años de soledad</i>')
  })
  it('artículo', () => {
    expect(ieee(article, 2).text).toBe('[2] J. A. Smith, J.-P. Durand, and M. Lee, “Learning with flashcards,” Journal of Education, vol. 12, no. 3, pp. 45–60, 2021, doi: 10.1234/je.2021.003.')
  })
  it('página web con fecha de consulta', () => {
    expect(ieee(web, 3).text).toBe('[3] “Cómo citar en APA,” Biblioteca Central. Accessed: Dec. 2, 2026. [Online]. Available: https://biblioteca.example/apa')
  })
  it('más de 6 autores: el primero y «et al.»; numeradas en orden', () => {
    const many = { ...book, authors: parseAuthors('A, Uno\nB, Dos\nC, Tres\nD, Cuatro\nE, Cinco\nF, Seis\nG, Siete') }
    expect(ieee(many, 1).text).toMatch(/^\[1\] U\. A et al\., /)
    expect(ieeeList([book, web]).map((c) => c.text.slice(0, 3))).toEqual(['[1]', '[2]'])
  })
})

it('lo mínimo para citar', () => {
  expect(isComplete(book)).toBe(true)
  expect(isComplete({ ...book, title: ' ' })).toBe(false)
  expect(isComplete({ ...article, journal: '' })).toBe(false)
  expect(isComplete({ ...web, url: '' })).toBe(false)
})
