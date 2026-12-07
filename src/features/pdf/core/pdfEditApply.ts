/**
 * Dibujo de Editar PDF con pdf-lib: se descarga al guardar (W-169). Las piezas livianas
 * (tipos, geometría, colores) siguen en pdfEdit.ts.
 */
import { LineCapStyle, LineJoinStyle, PDFArray, PDFName, PDFString, closePath, degrees, fill, lineTo, moveTo, popGraphicsState, pushGraphicsState, rgb, setFillingRgbColor, setLineCap, setLineJoin, setLineWidth, setStrokingRgbColor, stroke, type PDFDocument, type PDFImage, type PDFPage } from 'pdf-lib'
import { drawPieces, fontsForText, wrapPieces, type FontFamily, type FontSet } from '../../../shared/pdf/pdfFonts'
import { eraseText, type Zone } from './pdfContent'
import { loadPdf } from '../../security/core/openPdf'
import { viewToPdf } from './pdfSign'
import { BASELINE, LINE_HEIGHT, hexToRgb, inkPoints, isPlaceable, lineEnds, arrowHead, linkAction, textLines, viewRectToPdf, type BoxItem, type EditItem, type FontName, type TextItem } from './pdfEdit'

type Pt = [number, number]
const quarterTurns = (rotation: number) => ((Math.round(rotation / 90) % 4) + 4) % 4

/** Con texto latino, la fuente estándar del PDF; con otros alfabetos, la libre de la misma familia. */
const FAMILY: Record<FontName, FontFamily> = { helvetica: 'sans', times: 'serif', courier: 'mono' }

export async function applyEdits(bytes: ArrayBuffer | Uint8Array, items: EditItem[]): Promise<Uint8Array> {
  if (!items.length) throw new Error('Agrega al menos un texto, una imagen o una forma.')
  if (items.every((i) => i.kind === 'link' && !linkAction(i))) throw new Error('Completa el enlace: escribe la dirección o elige la página.')
  const doc = await loadPdf(bytes)
  // Una carga de fuentes por familia, con todo el texto que se va a escribir en ella.
  const texts = items.filter((i): i is TextItem => i.kind === 'text')
  const fonts = new Map<FontName, FontSet>()
  for (const name of new Set(texts.map((t) => t.font))) {
    const mine = texts.filter((t) => t.font === name)
    const styles = mine.some((t) => t.bold) ? (['bold'] as const) : []
    fonts.set(name, await fontsForText(doc, FAMILY[name], styles, mine.map((t) => t.text).join('\n')))
  }
  const images = new Map<Uint8Array, PDFImage>()

  // Primero se borra el texto original de las zonas "erase", página por página.
  const erased = new Set<EditItem>()
  const erases = items.filter((i): i is BoxItem => i.kind === 'erase' && isPlaceable(i))
  for (const p of new Set(erases.map((e) => e.page))) {
    const page = doc.getPage(p)
    const box = page.getCropBox()
    const rotation = page.getRotation().angle
    const mine = erases.filter((e) => e.page === p)
    const zones: Zone[] = mine.map((e) => viewRectToPdf(e.x, e.y, e.w, e.h, box, rotation))
    let found: boolean[] = []
    try {
      found = eraseText(doc, p, zones)
    } catch {
      // Contenido que no se pudo leer: se tapa como antes.
    }
    mine.forEach((e, k) => found[k] && erased.add(e))
  }

  for (const item of items) {
    if (!isPlaceable(item) || erased.has(item)) continue
    const page = doc.getPage(item.page)
    const box = page.getCropBox()
    const rotation = page.getRotation().angle
    const turns = quarterTurns(rotation)
    const viewH = turns % 2 ? box.width : box.height

    if (item.kind === 'text') {
      const set = fonts.get(item.font)!
      const viewW = turns % 2 ? box.height : box.width
      const style = item.bold ? 'bold' : 'regular'
      // Cada línea del texto; con ancho, las largas se cortan por palabras como en un párrafo.
      const rows = textLines(item.text).flatMap((line) => {
        const pieces = set.pieces(line, style)
        return item.width ? wrapPieces(pieces, item.size, item.width * viewW) : [pieces]
      })
      const lh = item.lineHeight ?? LINE_HEIGHT
      rows.forEach((pieces, i) => {
        if (!pieces.some((p) => !p.space)) return
        const v = item.y + (BASELINE[item.font] * item.size + i * lh * item.size) / viewH
        const at = viewToPdf(item.x, v, box, rotation)
        drawPieces(page, pieces, { x: at.x, y: at.y, size: item.size, color: hexToRgb(item.color), rotateDeg: turns * 90, degrees })
      })
    } else if (item.kind === 'image') {
      let img = images.get(item.data)
      if (!img) {
        img = item.format === 'png' ? await doc.embedPng(item.data) : await doc.embedJpg(item.data)
        images.set(item.data, img)
      }
      const viewW = turns % 2 ? box.height : box.width
      const anchor = viewToPdf(item.x, item.y + item.h, box, rotation)
      page.drawImage(img, { x: anchor.x, y: anchor.y, width: item.w * viewW, height: item.h * viewH, rotate: degrees(turns * 90) })
    } else if (item.kind === 'ink' || item.kind === 'line' || item.kind === 'arrow') {
      const pts = (item.kind === 'ink' ? inkPoints(item) : lineEnds(item)).map(([u, v]) => viewToPdf(u, v, box, rotation))
      strokePath(page, pts.map((q) => [q.x, q.y] as [number, number]), item.color, item.width)
      if (item.kind === 'arrow' && pts.length === 2) {
        const head = arrowHead([pts[0].x, pts[0].y], [pts[1].x, pts[1].y], item.width)
        fillPolygon(page, head, item.color)
      }
    } else if (item.kind === 'link') {
      const action = linkAction(item)
      if (action) addLink(doc, page, viewRectToPdf(item.x, item.y, item.w, item.h, box, rotation), action)
    } else {
      const r = viewRectToPdf(item.x, item.y, item.w, item.h, box, rotation)
      const style = boxStyle(item as BoxItem)
      if (item.kind === 'ellipse') {
        page.drawEllipse({ x: r.x + r.width / 2, y: r.y + r.height / 2, xScale: r.width / 2, yScale: r.height / 2, ...style })
      } else page.drawRectangle({ ...r, ...style })
    }
  }
  return doc.save()
}

function boxStyle(item: BoxItem) {
  if (item.kind === 'highlight') return { color: hexToRgb(item.fill ?? '#FDE047'), opacity: 0.4, borderWidth: 0 }
  if (item.kind === 'whiteout') return { color: rgb(1, 1, 1), borderWidth: 0 }
  if (item.kind === 'erase') return { color: item.fill ? hexToRgb(item.fill) : rgb(1, 1, 1), borderWidth: 0 }
  return {
    color: item.fill ? hexToRgb(item.fill) : undefined,
    borderColor: item.stroke ? hexToRgb(item.stroke) : undefined,
    borderWidth: item.stroke ? item.strokeWidth : 0,
  }
}

/** Trazo con puntas y uniones redondeadas (se ve igual que en la pantalla). */
function strokePath(page: PDFPage, pts: Pt[], color: string, width: number) {
  if (pts.length < 2) return
  const c = hexToRgb(color)
  page.pushOperators(
    pushGraphicsState(),
    setStrokingRgbColor(c.red, c.green, c.blue),
    setLineWidth(width),
    setLineCap(LineCapStyle.Round),
    setLineJoin(LineJoinStyle.Round),
    moveTo(pts[0][0], pts[0][1]),
    ...pts.slice(1).map(([x, y]) => lineTo(x, y)),
    stroke(),
    popGraphicsState(),
  )
}

function fillPolygon(page: PDFPage, pts: Pt[], color: string) {
  const c = hexToRgb(color)
  page.pushOperators(pushGraphicsState(), setFillingRgbColor(c.red, c.green, c.blue), moveTo(pts[0][0], pts[0][1]), ...pts.slice(1).map(([x, y]) => lineTo(x, y)), closePath(), fill(), popGraphicsState())
}

/** Anotación de enlace sin borde: abre la dirección o salta a la página (ajustada a la ventana). */
function addLink(doc: PDFDocument, page: PDFPage, r: { x: number; y: number; width: number; height: number }, action: { url: string } | { page: number }) {
  const target = 'page' in action ? doc.getPages()[Math.min(action.page, doc.getPageCount() - 1)] : null
  const annot = doc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [r.x, r.y, r.x + r.width, r.y + r.height],
    Border: [0, 0, 0],
    ...(target ? { Dest: [target.ref, 'Fit'] } : { A: { Type: 'Action', S: 'URI', URI: PDFString.of((action as { url: string }).url) } }),
  })
  const ref = doc.context.register(annot)
  const annots = page.node.lookup(PDFName.of('Annots'))
  if (annots instanceof PDFArray) annots.push(ref)
  else page.node.set(PDFName.of('Annots'), doc.context.obj([ref]))
}
