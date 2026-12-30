import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const ROOT = resolve(__dirname, '../../..')
const { redirects } = JSON.parse(readFileSync(resolve(ROOT, 'firebase.json'), 'utf8')).hosting as {
  redirects: Array<{ regex: string; destination: string; type: number }>
}

/** Primera regla que coincide, como en Firebase Hosting (`:1` es el primer grupo). */
function redirect(path: string): string | null {
  for (const rule of redirects) {
    const m = new RegExp(rule.regex).exec(path)
    if (m) return rule.destination.replace(/:(\d)/g, (_, n: string) => m[Number(n)])
  }
  return null
}

const pages = readdirSync(resolve(ROOT, 'site'), { recursive: true, encoding: 'utf8' })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.html'))

describe('direcciones con barra final (firebase.json)', () => {
  it('cada página .html redirige a su dirección sin barra', () => {
    const slugs = pages.filter((f) => !f.endsWith('index.html')).map((f) => '/' + f.slice(0, -5))
    expect(slugs.length).toBeGreaterThan(1000)
    expect(slugs.filter((s) => s !== '/404' && redirect(`${s}/`) !== s)).toEqual([])
    expect(slugs.filter((s) => redirect(s) !== null)).toEqual([])
  })

  it('la portada, /app/ y las portadas por idioma conservan la barra', () => {
    const dirs = pages.filter((f) => f.endsWith('index.html')).map((f) => '/' + f.slice(0, -'index.html'.length))
    expect(dirs).toContain('/en/')
    expect(dirs.filter((d) => redirect(d) !== null)).toEqual([])
  })

  it('nunca manda a otro sitio', () => {
    for (const p of ['//evil.com/', '/\\evil.com/', '/%5Cevil.com/', '//evil/', '/evil.com/']) expect(redirect(p)).toBeNull()
  })
})
