import { describe, expect, it } from 'vitest'
import { BEAM_LOGPROB, beamWins, topLogProbs, worthBeam } from '../../../../../src/features/transcribe/core/whisper'

const score = (avgLogProb: number, compression = 1.4, noSpeech = 0.01) => ({ avgLogProb, compression, noSpeech })

describe('comparar varias frases', () => {
  it('solo cuando el resultado es dudoso: el habla clara no tarda más', () => {
    expect(worthBeam(score(-0.18))).toBe(false)
    expect(worthBeam(score(BEAM_LOGPROB))).toBe(false)
    expect(worthBeam(score(-0.5))).toBe(true)
    expect(worthBeam(score(-0.1, 3))).toBe(true)
    // El silencio no se compara.
    expect(worthBeam(score(-1.5, 1.2, 0.9))).toBe(false)
  })

  it('gana la más probable, pero no una recortada', () => {
    expect(beamWins(score(-0.5), 100, score(-0.4), 95)).toBe(true)
    expect(beamWins(score(-0.5), 100, score(-0.6), 100)).toBe(false)
    expect(beamWins(score(-0.5), 100, score(-0.2), 40)).toBe(false)
    expect(beamWins(score(-0.5), 100, score(-0.2), 0)).toBe(false)
  })

  it('si la primera entró en un bucle, una más corta también vale; un bucle nunca gana', () => {
    expect(beamWins(score(-0.2, 3), 300, score(-0.6), 60)).toBe(true)
    expect(beamWins(score(-0.5), 100, score(-0.1, 3), 300)).toBe(false)
  })

  it('los tokens más probables, en orden y sin los prohibidos', () => {
    const logits = Float32Array.from([1, -Infinity, 3, 2, 0])
    const top = topLogProbs(logits, 3)
    expect(top.map((t) => t.id)).toEqual([2, 3, 0])
    const total = Math.log(Math.exp(1) + Math.exp(3) + Math.exp(2) + Math.exp(0))
    expect(top[0].logProb).toBeCloseTo(3 - total, 5)
    expect(topLogProbs(Float32Array.from([-Infinity, 5]), 3)).toHaveLength(1)
  })
})
