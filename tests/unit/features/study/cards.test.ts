// Tarjetas de repaso y cuestionarios del Modo Estudio (W-134).
import { describe, expect, it } from 'vitest'
import { BOX_DAYS, MAX_BOX, buildQuiz, dueCards, generateCards, keyword, newCard, parseDecks, review, seeded, type Deck } from '../../../../src/features/study/core/cards'

const DAY = 24 * 60 * 60 * 1000
const NOW = Date.UTC(2026, 11, 2, 12)

describe('repaso espaciado', () => {
  it('«Bien» sube una caja, «Fácil» dos y «Otra vez» vuelve a la primera', () => {
    const c = newCard('¿Qué es la fotosíntesis?', 'El proceso de las plantas', NOW)
    const good = review(c, 'good', NOW)
    expect(good.box).toBe(2)
    expect(good.due).toBe(NOW + BOX_DAYS[2] * DAY)
    const easy = review(good, 'easy', NOW)
    expect(easy.box).toBe(4)
    expect(easy.due).toBe(NOW + 7 * DAY)
    const again = review(easy, 'again', NOW)
    expect(again.box).toBe(1)
    expect(again.due - NOW).toBeLessThan(5 * 60 * 1000)
    expect(review({ ...c, box: MAX_BOX }, 'easy', NOW).box).toBe(MAX_BOX)
  })

  it('solo se repasan las que ya tocan, las más atrasadas primero', () => {
    const deck: Deck = { id: 'd', title: 'Biología', createdAt: 0, updatedAt: 0, cards: [
      { ...newCard('a', 'A', NOW), id: '1', due: NOW + DAY },
      { ...newCard('b', 'B', NOW), id: '2', due: NOW - 2 * DAY },
      { ...newCard('c', 'C', NOW), id: '3', due: NOW - DAY },
    ] }
    expect(dueCards(deck, NOW).map((c) => c.id)).toEqual(['2', '3'])
  })
})

describe('mazos guardados', () => {
  it('descarta lo que no es válido y nunca falla', () => {
    expect(parseDecks('no es json')).toEqual([])
    expect(parseDecks('{"a":1}')).toEqual([])
    const decks = parseDecks(JSON.stringify([{ id: 'd', title: 'Historia', cards: [{ id: 'c', front: 'f', back: 'b', box: 9, due: 'x' }, { nada: 1 }], createdAt: 1, updatedAt: 2 }, { id: 3 }]))
    expect(decks).toHaveLength(1)
    expect(decks[0].cards).toEqual([{ id: 'c', front: 'f', back: 'b', box: MAX_BOX, due: 0 }])
  })
})

describe('crear tarjetas desde un texto', () => {
  const ES = [
    'Fotosíntesis: proceso por el que las plantas convierten la luz en energía química.',
    'La mitocondria es el orgánulo que produce la energía de la célula.',
    'Durante la Revolución Francesa, que comenzó en 1789, cayó la monarquía absoluta en Francia.',
    'Hola.',
  ].join('\n')

  it('definiciones primero y luego frases para completar', () => {
    const cards = generateCards(ES, 'es', '¿Qué es {term}?')
    expect(cards[0]).toEqual({ front: '¿Qué es Fotosíntesis?', back: 'proceso por el que las plantas convierten la luz en energía química.', kind: 'definition' })
    expect(cards[1]).toMatchObject({ front: '¿Qué es La mitocondria?', back: 'el orgánulo que produce la energía de la célula', kind: 'definition' })
    expect(cards[2]).toMatchObject({ kind: 'cloze', back: '1789' })
    expect(cards[2].front).toContain('_____')
    expect(cards).toHaveLength(3)
  })

  it('en inglés también, y respeta el límite', () => {
    const en = 'Osmosis is the movement of water through a semipermeable membrane.\nPhotosynthesis: how plants turn light into chemical energy.'
    expect(generateCards(en, 'en', 'What is {term}?').map((c) => c.front)).toEqual(['What is Photosynthesis?', 'What is Osmosis?'])
    expect(generateCards(ES, 'es', '¿Qué es {term}?', 1)).toHaveLength(1)
  })

  it('la palabra clave: un número, o la palabra larga que no es de relleno', () => {
    expect(keyword('El tratado se firmó en 1648 en Westfalia')).toBe('1648')
    expect(keyword('Las plantas necesitan agua además de luz para crecer')).toBe('necesitan')
    expect(keyword('Yo sé que tú lo sabes')).toBeNull()
  })
})

describe('cuestionario', () => {
  const deck: Deck = {
    id: 'd',
    title: 'Capitales',
    createdAt: 0,
    updatedAt: 0,
    cards: [
      ['Capital de Francia', 'París'],
      ['Capital de Italia', 'Roma'],
      ['Capital de Japón', 'Tokio'],
      ['Capital de Perú', 'Lima'],
      ['Capital de Chile', 'Santiago'],
    ].map(([f, b], i) => ({ ...newCard(f, b, NOW), id: String(i) })),
  }

  it('cuatro opciones distintas, una correcta', () => {
    const quiz = buildQuiz(deck, 10, seeded(7))
    expect(quiz).toHaveLength(5)
    for (const q of quiz) {
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.options[q.answer]).toBe(q.card.back)
    }
  })

  it('con menos de 4 respuestas distintas no hay cuestionario', () => {
    expect(buildQuiz({ ...deck, cards: deck.cards.slice(0, 3) })).toEqual([])
  })
})
