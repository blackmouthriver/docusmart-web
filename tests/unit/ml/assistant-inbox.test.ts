// Revisión mensual de «Enviar esta pregunta» (W-151.13): leer los correos exportados sin guardar datos de nadie.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { questionMail } from '../../../src/features/assistant/core/sendQuestion'
// @ts-expect-error: módulo .mjs de las herramientas de ml, sin tipos
import { collect, decodeHeader, extractQuestion, langFor, parseMessage, scrub, splitMessages } from '../../../ml/assistant/inbox-parse.mjs'

type Ui = { sendSubject: string; sendIntro: string; sendQuestion: string }
const ui = (lang: string): Ui => JSON.parse(readFileSync(join(process.cwd(), 'public', 'assistant', `${lang}.json`), 'utf8')).ui
const SUBJECTS = Object.fromEntries(['es', 'en', 'pt', 'ja'].map((l) => [l, ui(l).sendSubject]))

/** El correo tal como lo arma el panel, guardado como .eml (base64, como lo exporta Gmail). */
function eml(lang: string, question: string, page: string, from = 'ana@correo.com'): string {
  const u = ui(lang)
  const href = questionMail(question, { label: u.sendQuestion, subject: u.sendSubject, intro: u.sendIntro }, 'soporte@docusmart.online', page).href
  const body = decodeURIComponent(/body=([^&]*)/.exec(href)![1])
  const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64')
  return [`From: ${from}`, `Subject: =?UTF-8?B?${b64(u.sendSubject)}?=`, 'Content-Type: text/plain; charset="UTF-8"', 'Content-Transfer-Encoding: base64', '', b64(body), ''].join('\r\n')
}

describe('lectura de los correos de «Enviar esta pregunta» (W-151.13)', () => {
  it('saca la pregunta y la página del correo que arma el panel', () => {
    const msg = parseMessage(eml('es', 'cómo paso un pdf a blanco y negro', '/convertir'))
    expect(msg.subject).toBe(ui('es').sendSubject)
    expect(extractQuestion(msg.text)).toEqual({ question: 'cómo paso un pdf a blanco y negro', page: '/convertir' })
    expect(extractQuestion('hola, un correo cualquiera')).toBeNull()
  })

  it('entiende quoted-printable, asuntos codificados y correos de varias partes', () => {
    expect(decodeHeader('=?utf-8?Q?Pregunta_para_Smarthy_=C2=BFc=C3=B3mo=3F?=')).toBe('Pregunta para Smarthy ¿cómo?')
    const raw = [
      'Subject: hola',
      'Content-Type: multipart/alternative; boundary="b1"',
      '',
      '--b1',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: quoted-printable',
      '',
      '=E2=80=9Cqu=C3=A9 formatos abre=E2=80=9D',
      '',
      '=E2=80=94 /app/',
      '--b1',
      'Content-Type: text/html',
      '',
      '<p>no</p>',
      '--b1--',
    ].join('\n')
    expect(extractQuestion(parseMessage(raw).text)).toEqual({ question: 'qué formatos abre', page: '/app/' })
  })

  it('separa un .mbox de Google Takeout en mensajes', () => {
    const mbox = ['From 1@xxx Mon Dec 01 10:00:00 2026', eml('es', 'una', '/'), 'From 2@xxx Mon Dec 01 11:00:00 2026', eml('en', 'two', '/en/')].join('\n')
    expect(splitMessages(mbox)).toHaveLength(2)
    expect(splitMessages(eml('es', 'una', '/'))).toHaveLength(1)
  })

  it('quita correos, enlaces y números largos, y dice qué quitó', () => {
    expect(scrub('mi cédula es 1023456789, escríbeme a ana.m+1@correo.com.co o mira https://x.co/a')).toEqual({
      text: 'mi cédula es [número], escríbeme a [correo] o mira [enlace]',
      removed: ['correo', 'enlace', 'número'],
    })
    expect(scrub('tel +57 300 123 4567').text).toBe('tel [número]')
    // Lo que no identifica a nadie se queda.
    expect(scrub('comprimir a 200 kb, 3 páginas').removed).toEqual([])
  })

  it('el idioma sale del asunto y, si no, de la ruta', () => {
    expect(langFor(ui('ja').sendSubject, '/', SUBJECTS)).toBe('ja')
    expect(langFor('Fwd: algo', '/pt/juntar-pdf', SUBJECTS)).toBe('pt')
    expect(langFor('', '/app/', SUBJECTS)).toBe('es')
  })

  it('junta las repetidas por idioma, cuenta las veces y nunca guarda quién la mandó', () => {
    const files = [eml('es', 'Cómo paso un PDF a blanco y negro?', '/convertir', 'ana@correo.com'), eml('es', 'como paso un pdf a blanco y negro', '/app/', 'luis@correo.com'), eml('en', 'how do I merge two pdfs', '/en/merge-pdf')]
    const out = collect(files, SUBJECTS)
    expect(out).toHaveLength(2)
    expect(out[0]).toMatchObject({ lang: 'en', count: 1 })
    expect(out[1]).toMatchObject({ lang: 'es', count: 2, pages: ['/convertir', '/app/'] })
    expect(JSON.stringify(out)).not.toMatch(/@correo\.com/)
  })

  it('la carpeta de la revisión está fuera del repositorio', () => {
    expect(readFileSync(join(process.cwd(), '.gitignore'), 'utf8')).toMatch(/^ml\/assistant\/inbox\/$/m)
  })
})
