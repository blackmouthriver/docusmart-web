import { beforeEach, describe, expect, it } from 'vitest'
import { setCurrentTool, toolOutcome } from '../../../../src/shared/platform/analytics'
import { CATALOG, toolKeyForPage, toolKeyForRoute } from '../../../../src/features/tools/core/catalog'
import { pages } from '../../../../tools/pages.mjs'

describe('evento único por herramienta (W-161.1)', () => {
  beforeEach(() => setCurrentTool(null))

  it('fuera de una herramienta no sale nada', () => {
    expect(toolOutcome('pdf_tool_used', { tool_name: 'merge' })).toBeNull()
  })

  it('un resultado de la herramienta abierta sale como tool_done con su clave', () => {
    setCurrentTool('pdf/unir')
    expect(toolOutcome('pdf_tool_used', { tool_name: 'merge' }, 0)).toEqual(['tool_done', { tool: 'pdf/unir' }])
  })

  it('un error sale como tool_error', () => {
    setCurrentTool('convertir/word-pdf')
    expect(toolOutcome('conversion_error', { conversion_type: 'x' }, 0)).toEqual(['tool_error', { tool: 'convertir/word-pdf' }])
  })

  it('eventos que no son resultado no cuentan', () => {
    setCurrentTool('pdf/formulario')
    expect(toolOutcome('pdf_tool_used', { tool_name: 'form_answers_save' }, 0)).toBeNull()
    expect(toolOutcome('screen_view', {}, 0)).toBeNull()
    expect(toolOutcome('result_saved', { tool_name: 'merge' }, 0)).toBeNull()
  })

  it('dos eventos del mismo resultado se cuentan una vez, y otro uso más tarde vuelve a contar', () => {
    setCurrentTool('pdf/comprimir')
    expect(toolOutcome('pdf_tool_used', { tool_name: 'compress' }, 1000)).not.toBeNull()
    expect(toolOutcome('pdf_compress_result', {}, 1200)).toBeNull()
    expect(toolOutcome('pdf_tool_used', { tool_name: 'compress' }, 9000)).not.toBeNull()
  })

  it('cambiar de herramienta reinicia la cuenta', () => {
    setCurrentTool('pdf/unir')
    expect(toolOutcome('pdf_tool_used', {}, 0)).not.toBeNull()
    setCurrentTool('pdf/dividir')
    expect(toolOutcome('pdf_tool_used', {}, 10)).toEqual(['tool_done', { tool: 'pdf/dividir' }])
  })

  it('cada pantalla de herramienta del catálogo se reconoce por su ruta', () => {
    for (const c of CATALOG) expect(toolKeyForRoute(c.section, c.sub)).toBe(c.key)
    expect(toolKeyForRoute('pdf')).toBeNull()
    expect(toolKeyForRoute('')).toBeNull()
  })

  it('cada página propia de herramienta tiene su clave del catálogo', () => {
    const keys = new Set(CATALOG.map((c) => c.key))
    for (const p of pages as Array<{ slug: string; tool?: { kind: string; id?: string } }>) {
      if (!p.tool) continue
      const key = toolKeyForPage(p.tool.kind, p.tool.id)
      expect(key, p.slug).not.toBeNull()
      expect(keys.has(key!), `${p.slug} → ${key}`).toBe(true)
    }
    expect(toolKeyForPage('pdf', 'unir')).toBe('pdf/unir')
    expect(toolKeyForPage('qr', 'leer')).toBe('qr/leer')
    expect(toolKeyForPage('doc', 'cv')).toBe('documentos/cv')
    expect(toolKeyForPage('media', 'texto')).toBe('multimedia/texto')
  })
})
