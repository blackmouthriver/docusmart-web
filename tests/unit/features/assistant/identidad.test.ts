// El asistente se presenta como Smarthy y responde sobre sí mismo en los 12 idiomas (W-160.2/.3).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadModel, type ModelJson } from '../../../../src/features/assistant/core/classifier'
import { buildIndex, type Kb } from '../../../../src/features/assistant/core/engine'
import { reply } from '../../../../src/features/assistant/core/reply'

const read = (...p: string[]) => JSON.parse(readFileSync(join(process.cwd(), ...p), 'utf-8'))

// [idioma, quién eres, eres una IA, quién te creó, te acuerdas de mí, adiós]
const CASES: Array<[string, string, string, string, string, string]> = [
  ['es', '¿cómo te llamas?', '¿eres un robot?', '¿quién te creó?', '¿te acuerdas de mí?', 'chao'],
  ['en', "what's your name?", 'am i talking to a human?', 'who made you?', 'do you remember me?', 'goodbye'],
  ['pt', 'qual é o seu nome?', 'você é um robô?', 'quem te criou?', 'você se lembra de mim?', 'tchau'],
  ['fr', 'qui es-tu ?', 'es-tu une personne ?', 'qui t’a créé ?', 'tu te souviens de moi ?', 'au revoir'],
  ['it', 'come ti chiami?', 'sei un robot?', 'chi ti ha creato?', 'ti ricordi di me?', 'arrivederci'],
  ['de', 'wie heißt du?', 'bist du ein mensch?', 'wer hat dich gemacht?', 'erinnerst du dich an mich?', 'tschüss'],
  ['ca', 'com et dius?', 'ets un robot?', 'qui t’ha creat?', 'em recordes?', 'adéu'],
  ['eu', 'nor zara?', 'robot bat zara?', 'nork sortu zaitu?', 'gogoratzen nauzu?', 'agur'],
  ['ru', 'как тебя зовут?', 'ты робот?', 'кто тебя создал?', 'ты меня помнишь?', 'до свидания'],
  ['ja', 'あなたは誰？', 'ロボットですか？', '誰が作ったの？', '私のことを覚えていますか？', 'さようなら'],
  ['ko', '이름이 뭐예요?', '로봇이에요?', '누가 만들었어요?', '저를 기억하세요?', '안녕히 계세요'],
  ['zh', '你叫什么名字？', '你是机器人吗？', '谁创造了你？', '你还记得我吗？', '再见'],
]

describe.each(CASES)('%s', (lang, who, ai, maker, remember, bye) => {
  const kb = read('public', 'assistant', `${lang}.json`) as Kb
  const index = buildIndex(kb)
  const model = loadModel(read('public', 'assistant', 'model', `${lang}.json`) as ModelJson)
  const answer = (q: string) => {
    const r = reply(index, q, undefined, model)
    return r.kind === 'answer' ? r.entry.id : r.kind
  }
  it('se presenta como Smarthy', () => {
    expect(kb.ui.title).toContain('Smarthy')
    expect(kb.ui.greeting).toContain('Smarthy')
    expect(kb.ui.typing).toContain('Smarthy')
    expect(index.byId.get('quien-eres')?.a).toContain('Smarthy')
  })
  it('responde sobre sí mismo', () => {
    expect(answer(who)).toBe('quien-eres')
    expect(answer(ai)).toBe('eres-ia')
    expect(answer(maker)).toBe('quien-te-creo')
    expect(answer(remember)).toBe('me-recuerdas')
    expect(answer(bye)).toBe('adios')
  })
  it('«¿eres una IA?» ofrece escribir al equipo', () => {
    expect(index.byId.get('eres-ia')?.actions?.[0]?.href).toMatch(/^mailto:/)
  })
})

it('sin género ni emojis en los textos de Smarthy en español (W-160.1)', () => {
  const kb = read('public', 'assistant', 'es.json') as Kb
  const texts = [kb.ui.greeting, kb.ui.clarify, kb.ui.fallback, ...['quien-eres', 'eres-ia', 'quien-te-creo', 'me-recuerdas', 'adios', 'hola', 'gracias'].map((id) => buildIndex(kb).byId.get(id)?.a ?? '')]
  for (const t of texts) {
    expect(t).not.toMatch(/\b(segur[oa]|list[oa] para|content[oa])\b/)
    expect(t).not.toMatch(/\p{Extended_Pictographic}/u)
  }
})
