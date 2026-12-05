// Capturas de las guías (W-99): abre cada herramienta del sitio ya compilado con archivos de
// muestra (PDF y fotos generados aquí: nunca documentos reales) y guarda sus pasos clave en
// public/img/guides/<idioma>/<herramienta>/<paso>-<ancho>.webp, en los 12 idiomas, a 1280 px
// (escritorio) y 390 px (celular), en tema claro y sin anuncios ni avisos encima.
//
// Uso (después de `npm run build`):
//   node scripts/screenshots.mjs                       todas
//   node scripts/screenshots.mjs unir-pdf es,en        solo esa herramienta e idiomas
//
// Escribe también tools/guide-shots.json con el tamaño de cada captura (el generador de páginas
// lo usa para poner width/height y no mover la página al cargar).
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import * as fontkit from 'fontkit'
import { OFFICE_SAMPLES_MORE } from './office-samples.mjs'
import { strToU8, zipSync } from 'fflate'
import QRCode from 'qrcode'
import { LANGS, pagePath } from '../tools/locales/index.mjs'
import { pages } from '../tools/pages.mjs'
import { SHOT_WIDTHS, SHOTS } from '../tools/guide-shots.mjs'
import { sampleCsv, samplePptx, sampleText } from './sample-texts.mjs'
import { buildExif, jpegWithMeta } from '../tests/shared/metaFixtures.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(root, 'public', 'img', 'guides')
const MANIFEST = join(root, 'tools', 'guide-shots.json')
const PORT = 5493
const BASE = `http://localhost:${PORT}`
const MAX_BYTES = 80 * 1024

/* ───────────── Archivos de muestra ───────────── */

/** PDF de muestra: páginas A4 con un encabezado de color y renglones grises (sin texto real). */
async function samplePdf(pageCount, hue) {
  const doc = await PDFDocument.create()
  const colors = [rgb(0.15, 0.39, 0.92), rgb(0.06, 0.6, 0.5), rgb(0.85, 0.35, 0.2)]
  for (let p = 0; p < pageCount; p++) {
    const page = doc.addPage([595, 842])
    page.drawRectangle({ x: 56, y: 760, width: 140, height: 26, color: colors[hue % colors.length] })
    page.drawRectangle({ x: 56, y: 730, width: 300, height: 10, color: rgb(0.55, 0.58, 0.63) })
    let y = 690
    for (let line = 0; line < 22; line++) {
      const w = line % 6 === 5 ? 220 : 483 - ((line * 37) % 60)
      page.drawRectangle({ x: 56, y, width: w, height: 7, color: rgb(0.78, 0.8, 0.84) })
      y -= line % 6 === 5 ? 34 : 22
    }
    page.drawRectangle({ x: 280, y: 40, width: 35, height: 7, color: rgb(0.78, 0.8, 0.84) })
  }
  return Buffer.from(await doc.save())
}

/** Foto de muestra: una hoja algo girada sobre una mesa, como la toma un celular. */
async function samplePhoto(page, tilt) {
  const b64 = await page.evaluate((tilt) => {
    const c = document.createElement('canvas')
    c.width = 1200
    c.height = 1600
    const g = c.getContext('2d')
    const wood = g.createLinearGradient(0, 0, 1200, 1600)
    wood.addColorStop(0, '#6b4a2f')
    wood.addColorStop(1, '#8a6240')
    g.fillStyle = wood
    g.fillRect(0, 0, 1200, 1600)
    g.translate(600, 800)
    g.rotate(tilt)
    g.shadowColor = 'rgba(0,0,0,.45)'
    g.shadowBlur = 40
    g.fillStyle = '#fbfbf8'
    g.fillRect(-430, -600, 860, 1200)
    g.shadowBlur = 0
    g.fillStyle = '#2563eb'
    g.fillRect(-370, -540, 220, 40)
    g.fillStyle = '#8c939f'
    g.fillRect(-370, -470, 420, 16)
    g.fillStyle = '#c8ccd4'
    for (let i = 0; i < 24; i++) g.fillRect(-370, -410 + i * 40, i % 6 === 5 ? 380 : 740 - ((i * 37) % 80), 12)
    return c.toDataURL('image/jpeg', 0.97).split(',')[1]
  }, tilt)
  return Buffer.from(b64, 'base64')
}

/** Foto de una hoja impresa con texto de verdad (inventado), para mostrar el OCR. */
async function textPhoto(page, tilt) {
  const b64 = await page.evaluate((tilt) => {
    const c = document.createElement('canvas')
    c.width = 1200
    c.height = 1600
    const g = c.getContext('2d')
    g.fillStyle = '#7a5636'
    g.fillRect(0, 0, 1200, 1600)
    g.translate(600, 800)
    g.rotate(tilt)
    g.shadowColor = 'rgba(0,0,0,.4)'
    g.shadowBlur = 36
    g.fillStyle = '#fbfbf8'
    g.fillRect(-470, -640, 940, 1280)
    g.shadowBlur = 0
    g.fillStyle = '#1f2937'
    const lines = [
      ['bold 44px Arial', 'CONSTANCIA DE ASISTENCIA'],
      ['', ''],
      ['30px Arial', 'La Fundación Ejemplo hace constar que'],
      ['30px Arial', 'Luis Prueba Gómez asistió al taller'],
      ['30px Arial', '"Finanzas personales para todos", con'],
      ['30px Arial', 'una intensidad de 12 horas, entre el 3'],
      ['30px Arial', 'y el 7 de noviembre de 2026.'],
      ['', ''],
      ['30px Arial', 'Se expide a solicitud del interesado en'],
      ['30px Arial', 'Medellín, el 10 de noviembre de 2026.'],
      ['', ''],
      ['', ''],
      ['bold 30px Arial', 'Ana María Ejemplo'],
      ['30px Arial', 'Coordinadora académica'],
    ]
    let y = -520
    for (const [font, text] of lines) {
      if (font) g.font = font
      if (text) g.fillText(text, -400, y)
      y += 62
    }
    return c.toDataURL('image/jpeg', 0.95).split(',')[1]
  }, tilt)
  return Buffer.from(b64, 'base64')
}

/** Extracto de muestra con una tabla (movimientos inventados), para PDF a Excel. */
async function statementPdf() {
  const doc = await PDFDocument.create()
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const page = doc.addPage([595, 842])
  const ink = rgb(0.1, 0.1, 0.12)
  page.drawText('BANCO EJEMPLO - EXTRACTO DE CUENTA DE AHORROS', { x: 50, y: 780, size: 13, font: bold, color: ink })
  page.drawText('Titular: Ana María Ejemplo   Cuenta: 000-123456-00   Periodo: noviembre de 2026', { x: 50, y: 758, size: 9, font: regular, color: ink })
  const cols = [50, 120, 360, 460]
  const head = ['Fecha', 'Descripción', 'Valor', 'Saldo']
  head.forEach((h, i) => page.drawText(h, { x: cols[i], y: 720, size: 10, font: bold, color: ink }))
  page.drawRectangle({ x: 50, y: 712, width: 495, height: 1, color: rgb(0.6, 0.62, 0.66) })
  const rows = [
    ['01/11/2026', 'Saldo anterior', '', '2.450.000'],
    ['03/11/2026', 'Pago nómina', '3.200.000', '5.650.000'],
    ['05/11/2026', 'Arriendo apartamento', '-1.200.000', '4.450.000'],
    ['08/11/2026', 'Supermercado', '-385.400', '4.064.600'],
    ['12/11/2026', 'Servicios públicos', '-212.350', '3.852.250'],
    ['15/11/2026', 'Transferencia recibida', '150.000', '4.002.250'],
    ['20/11/2026', 'Plan de celular', '-65.900', '3.936.350'],
    ['25/11/2026', 'Retiro cajero', '-300.000', '3.636.350'],
    ['28/11/2026', 'Cuota de manejo', '-14.990', '3.621.360'],
  ]
  let y = 694
  for (const r of rows) {
    r.forEach((v, i) => {
      if (!v) return
      const x = i >= 2 ? cols[i] + 70 - regular.widthOfTextAtSize(v, 10) : cols[i]
      page.drawText(v, { x, y, size: 10, font: regular, color: ink })
    })
    y -= 20
  }
  return Buffer.from(await doc.save())
}

/** Un PDF de 6 páginas cortado al 70 %, como una descarga que no terminó (para Reparar PDF). */
async function brokenPdf() {
  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  for (let i = 1; i <= 6; i++) {
    const page = doc.addPage([595, 842])
    page.drawText(`Informe de actividades - página ${i}`, { x: 60, y: 770, size: 16, font })
    for (let l = 0; l < 18; l++) page.drawRectangle({ x: 60, y: 720 - l * 24, width: 470 - ((l * 37) % 80), height: 7, color: rgb(0.78, 0.8, 0.84) })
  }
  const full = Buffer.from(await doc.save({ useObjectStreams: false }))
  return full.subarray(0, Math.round(full.length * 0.7))
}

/** PDF con una foto grande adentro (para que comprimir muestre una reducción real). */
async function photoPdf(photo) {
  const doc = await PDFDocument.create()
  const img = await doc.embedJpg(photo)
  const page = doc.addPage([595, 842])
  page.drawImage(img, { x: 0, y: 0, width: 595, height: 842 })
  return Buffer.from(await doc.save())
}

/**
 * Contrato de muestra con texto de verdad (para comparar y censurar). Todo es inventado: nombres,
 * número de documento y valores. `version` 2 cambia el canon, la fecha y suma una cláusula.
 */
async function contractPdf(version) {
  const doc = await PDFDocument.create()
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const lines = [
    ['CONTRATO DE ARRENDAMIENTO DE VIVIENDA', bold, 15],
    ['', regular, 11],
    ['Arrendador: Ana María Ejemplo, documento 1.023.456.789.', regular, 11],
    ['Arrendatario: Luis Prueba Gómez, documento 79.654.321.', regular, 11],
    ['Inmueble: apartamento 302, Calle 10 # 20-30.', regular, 11],
    ['', regular, 11],
    ['PRIMERA. Duración: doce (12) meses desde el 1 de febrero de 2026.', regular, 11],
    [version === 1 ? 'SEGUNDA. Canon mensual: un millón doscientos mil pesos ($1.200.000).' : 'SEGUNDA. Canon mensual: un millón trescientos mil pesos ($1.300.000).', regular, 11],
    ['TERCERA. El pago se hará dentro de los primeros cinco días de cada mes.', regular, 11],
    [version === 1 ? 'CUARTA. Servicios públicos a cargo del arrendatario.' : 'CUARTA. Servicios públicos y administración a cargo del arrendatario.', regular, 11],
    ...(version === 2 ? [['QUINTA. Se permite una mascota pequeña.', regular, 11]] : []),
    ['', regular, 11],
    [`Firmado en Bogotá el ${version === 1 ? '15' : '20'} de enero de 2026.`, regular, 11],
  ]
  const page = doc.addPage([595, 842])
  let y = 770
  for (const [text, font, size] of lines) {
    if (text) page.drawText(text, { x: 60, y, size, font, color: rgb(0.1, 0.1, 0.12) })
    y -= size + 12
  }
  for (let p = 2; p <= 2; p++) doc.addPage([595, 842]).drawText(`Página ${p}: anexos del contrato.`, { x: 60, y: 770, size: 11, font: regular })
  return Buffer.from(await doc.save())
}

/**
 * Video de muestra (W-101 lote 4): un atardecer con un sol que sube y un tono de audio, grabado en el
 * navegador (canvas + MediaRecorder). MP4 si el navegador lo graba; si no, WebM.
 */
async function sampleVideo(page, seconds) {
  const out = await page.evaluate(async (secs) => {
    const c = document.createElement('canvas')
    c.width = 960
    c.height = 540
    const g = c.getContext('2d')
    const stream = c.captureStream(30)
    const ac = new AudioContext()
    await ac.resume()
    const osc = ac.createOscillator()
    osc.frequency.value = 330
    const gain = ac.createGain()
    gain.gain.value = 0.2
    const dst = ac.createMediaStreamDestination()
    osc.connect(gain).connect(dst)
    osc.start()
    stream.addTrack(dst.stream.getAudioTracks()[0])
    const type = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1,mp4a.40.2') ? 'video/mp4;codecs=avc1,mp4a.40.2' : 'video/webm;codecs=vp8,opus'
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000 })
    const chunks = []
    rec.ondataavailable = (e) => chunks.push(e.data)
    rec.start(250)
    const t0 = performance.now()
    await new Promise((done) => {
      const timer = setInterval(() => {
        const t = (performance.now() - t0) / 1000
        const sky = g.createLinearGradient(0, 0, 0, 540)
        sky.addColorStop(0, '#1e3a8a')
        sky.addColorStop(0.6, '#f97316')
        sky.addColorStop(1, '#fde68a')
        g.fillStyle = sky
        g.fillRect(0, 0, 960, 540)
        g.fillStyle = '#fef3c7'
        g.beginPath()
        g.arc(480, 420 - t * 14, 70, 0, Math.PI * 2)
        g.fill()
        g.fillStyle = '#0f172a'
        g.beginPath()
        g.moveTo(0, 540)
        for (let x = 0; x <= 960; x += 40) g.lineTo(x, 430 + Math.sin(x / 90) * 30)
        g.lineTo(960, 540)
        g.fill()
        if (t >= secs) {
          clearInterval(timer)
          done()
        }
      }, 33)
    })
    rec.requestData()
    rec.stop()
    await new Promise((r) => (rec.onstop = r))
    osc.stop()
    await ac.close()
    const bytes = new Uint8Array(await new Blob(chunks).arrayBuffer())
    let s = ''
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
    return { type: type.split(';')[0], b64: btoa(s) }
  }, seconds)
  return { buffer: Buffer.from(out.b64, 'base64'), type: out.type, ext: out.type === 'video/mp4' ? 'mp4' : 'webm' }
}

/** Foto de producto para Quitar fondo: una taza sobre una mesa, con una pared detrás. */
async function productPhoto(page) {
  const b64 = await page.evaluate(() => {
    const c = document.createElement('canvas')
    c.width = 1000
    c.height = 1000
    const g = c.getContext('2d')
    const wall = g.createLinearGradient(0, 0, 1000, 700)
    wall.addColorStop(0, '#d9cbb4')
    wall.addColorStop(1, '#b9a88e')
    g.fillStyle = wall
    g.fillRect(0, 0, 1000, 700)
    g.fillStyle = '#7a5636'
    g.fillRect(0, 680, 1000, 320)
    g.fillStyle = 'rgba(0,0,0,.25)'
    g.beginPath()
    g.ellipse(500, 810, 250, 40, 0, 0, Math.PI * 2)
    g.fill()
    // Asa
    g.strokeStyle = '#1d4ed8'
    g.lineWidth = 46
    g.beginPath()
    g.arc(700, 560, 95, -Math.PI / 2.2, Math.PI / 2.2)
    g.stroke()
    // Cuerpo
    const body = g.createLinearGradient(290, 0, 710, 0)
    body.addColorStop(0, '#1e40af')
    body.addColorStop(0.45, '#3b82f6')
    body.addColorStop(1, '#1e3a8a')
    g.fillStyle = body
    g.beginPath()
    g.moveTo(290, 360)
    g.lineTo(710, 360)
    g.lineTo(680, 790)
    g.quadraticCurveTo(500, 830, 320, 790)
    g.closePath()
    g.fill()
    g.fillStyle = '#1e3a8a'
    g.beginPath()
    g.ellipse(500, 360, 210, 42, 0, 0, Math.PI * 2)
    g.fill()
    g.fillStyle = '#4a2c17'
    g.beginPath()
    g.ellipse(500, 366, 185, 30, 0, 0, Math.PI * 2)
    g.fill()
    g.fillStyle = '#fbfbf8'
    g.font = 'bold 64px Arial'
    g.textAlign = 'center'
    g.fillText('CAFÉ', 500, 610)
    return c.toDataURL('image/jpeg', 0.93).split(',')[1]
  })
  return Buffer.from(b64, 'base64')
}

/** Texto de muestra para el Contador de palabras (inventado). */
const SAMPLE_TEXT = [
  'El agua es el recurso más importante para la vida en el planeta. Sin agua no hay cultivos, no hay animales y no hay ciudades. Por eso cuidar el agua es una tarea de todos.',
  'En casa podemos ahorrar agua con gestos sencillos: cerrar la llave mientras nos cepillamos, tomar duchas cortas y reparar las fugas a tiempo. En el colegio también podemos ayudar, recogiendo agua lluvia para regar las plantas.',
  'Si cada familia ahorra un poco de agua cada día, al final del año el ahorro es enorme. El agua que no gastamos hoy es el agua que tendremos mañana.',
].join('\n\n')

/* ───────────── Lote 6: retrato ilustrado, informe y cláusula (inventados) ───────────── */

/** Retrato dibujado (una ilustración, no la foto de una persona real) sobre una pared, como para una foto de documento. */
async function portraitPhoto(page) {
  const b64 = await page.evaluate(() => {
    const c = document.createElement('canvas')
    c.width = 900
    c.height = 1200
    const g = c.getContext('2d')
    const wall = g.createLinearGradient(0, 0, 900, 1200)
    wall.addColorStop(0, '#c9ccc4')
    wall.addColorStop(1, '#a9ada3')
    g.fillStyle = wall
    g.fillRect(0, 0, 900, 1200)
    // Hombros y camisa
    g.fillStyle = '#2f4f7f'
    g.beginPath()
    g.moveTo(120, 1200)
    g.quadraticCurveTo(140, 860, 450, 840)
    g.quadraticCurveTo(760, 860, 780, 1200)
    g.closePath()
    g.fill()
    g.fillStyle = '#f4f1ea'
    g.beginPath()
    g.moveTo(380, 850)
    g.lineTo(450, 960)
    g.lineTo(520, 850)
    g.closePath()
    g.fill()
    // Cuello y cara
    g.fillStyle = '#d9a07c'
    g.fillRect(395, 700, 110, 160)
    g.beginPath()
    g.ellipse(450, 560, 165, 205, 0, 0, Math.PI * 2)
    g.fill()
    // Orejas
    g.beginPath()
    g.ellipse(287, 575, 26, 45, 0, 0, Math.PI * 2)
    g.ellipse(613, 575, 26, 45, 0, 0, Math.PI * 2)
    g.fill()
    // Pelo
    g.fillStyle = '#3b2a20'
    g.beginPath()
    g.ellipse(450, 420, 180, 120, 0, Math.PI, Math.PI * 2)
    g.ellipse(450, 440, 175, 70, 0, 0, Math.PI * 2)
    g.fill()
    // Cejas, ojos, nariz y boca
    g.strokeStyle = '#3b2a20'
    g.lineWidth = 10
    g.lineCap = 'round'
    g.beginPath()
    g.moveTo(360, 505); g.lineTo(415, 498)
    g.moveTo(485, 498); g.lineTo(540, 505)
    g.stroke()
    g.fillStyle = '#2b2b2b'
    g.beginPath()
    g.ellipse(390, 545, 13, 16, 0, 0, Math.PI * 2)
    g.ellipse(510, 545, 13, 16, 0, 0, Math.PI * 2)
    g.fill()
    g.strokeStyle = '#b77d5c'
    g.lineWidth = 7
    g.beginPath()
    g.moveTo(450, 560); g.lineTo(438, 625); g.lineTo(458, 630)
    g.stroke()
    g.strokeStyle = '#8f4f45'
    g.lineWidth = 8
    g.beginPath()
    g.moveTo(400, 680); g.quadraticCurveTo(450, 705, 500, 680)
    g.stroke()
    return c.toDataURL('image/jpeg', 0.92).split(',')[1]
  })
  return Buffer.from(b64, 'base64')
}

/** Informe de ejemplo para Resumir PDF (inventado). */
const SAMPLE_REPORT = [
  'Informe de gestión del primer semestre. Durante el primer semestre, la biblioteca municipal atendió a 18.400 visitantes, un 22 % más que en el mismo periodo del año anterior. El crecimiento se concentró en los fines de semana y en las actividades para niños.',
  'El programa de lectura en familia fue la actividad con más asistencia. Se realizaron 48 sesiones, con un promedio de 35 participantes por sesión. Los padres valoraron sobre todo los horarios de los sábados en la mañana.',
  'La sala de computadores se usó principalmente para tareas escolares y búsqueda de empleo. Los usuarios pidieron más equipos y una conexión a internet más rápida. Por eso, el informe recomienda ampliar la sala con diez equipos nuevos durante el segundo semestre.',
  'El préstamo de libros aumentó un 15 %. Los libros más pedidos fueron las novelas juveniles y los textos de apoyo para el colegio. En cambio, el préstamo de revistas siguió bajando, por lo que se propone reemplazar parte de las suscripciones por libros digitales.',
  'En cuanto al presupuesto, se ejecutó el 47 % de lo asignado para el año. Los mayores gastos fueron la compra de libros nuevos y el mantenimiento del edificio. El informe concluye que la biblioteca va por buen camino y que la prioridad del segundo semestre debe ser la sala de computadores.',
].join('\n\n')

/** Dos versiones de una cláusula de arriendo (inventadas) para Comparar textos. */
const SAMPLE_CLAUSE = [
  'Cláusula quinta. El arrendatario pagará el canon mensual dentro de los treinta días siguientes a la entrega de la factura. Si el pago se retrasa, se cobrará un interés de mora del 1 % mensual.',
  'Cláusula quinta. El arrendatario pagará el canon mensual dentro de los sesenta días siguientes a la entrega de la factura electrónica. Si el pago se retrasa, se cobrará un interés de mora del 1,5 % mensual.',
]

/* ───────────── Lote 5: Word, Excel, formulario, QR y ZIP de muestra (datos inventados) ───────────── */

const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
const X_NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
const xmlEsc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/**
 * Textos de las muestras de Word, Excel y formulario (lote 5), en el idioma de la guía. Los idiomas sin
 * traducir usan el español hasta que se traduzca su lote.
 */
const OFFICE_SAMPLES = {
  es: {
    formName: 'Ana María Ejemplo',
    docx: {
      title: 'Informe de avance del proyecto',
      date: 'Noviembre de 2026',
      summary: 'Resumen',
      intro: 'Este mes avanzamos en el trabajo de campo y empezamos el análisis de los primeros resultados. La encuesta llegó a 240 personas de tres barrios, por encima de la meta inicial.',
      bullets: ['Se completó el diseño de la encuesta.', 'El trabajo de campo va en un 75 %.', 'El informe final se entrega en febrero.'],
      status: 'Estado por actividad',
      rows: [
        ['Actividad', 'Responsable', 'Avance'],
        ['Diseño de la encuesta', 'Laura', '100 %'],
        ['Trabajo de campo', 'Andrés', '75 %'],
        ['Análisis de resultados', 'Camila', '40 %'],
        ['Informe final', 'Equipo', '10 %'],
      ],
      next: 'Próximos pasos: cerrar el trabajo de campo, revisar los datos y preparar la presentación para el comité.',
      page: 'Página ',
    },
    xlsx: {
      sheet: 'Cotización',
      head: ['Producto', 'Cantidad', 'Precio unitario', 'Total'],
      total: 'Total',
      // Pesos colombianos: «$ 8.500» (Excel pone el separador de miles según la configuración regional).
      currency: '&quot;$&quot; #,##0',
      items: [
        ['Cuaderno argollado', 12, 8500],
        ['Lápiz negro (caja x 12)', 4, 9900],
        ['Resma de papel carta', 6, 21500],
        ['Marcador borrable', 10, 3200],
        ['Carpeta plástica', 15, 2100],
        ['Calculadora básica', 2, 28000],
        ['Cinta adhesiva', 8, 2600],
      ],
    },
    form: {
      title: 'FORMULARIO DE INSCRIPCIÓN - CURSO DE VERANO',
      note: 'Llena todos los campos marcados con * y envía el formulario antes del 15 de enero.',
      fields: ['Nombre completo', 'Número de documento', 'Correo electrónico'],
      city: 'Ciudad',
      cities: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Otra'],
      schedule: 'Horario preferido',
      times: ['Mañana', 'Tarde'],
      consent: 'Acepto el tratamiento de mis datos',
      consentText: 'Acepto el tratamiento de mis datos para esta inscripción.',
    },
  },
  en: {
    formName: 'Jane Example',
    docx: {
      title: 'Project progress report',
      date: 'November 2026',
      summary: 'Summary',
      intro: 'This month we moved ahead with the fieldwork and started analyzing the first results. The survey reached 240 people in three neighborhoods, above the initial goal.',
      bullets: ['The survey design is complete.', 'Fieldwork is 75% done.', 'The final report is due in February.'],
      status: 'Status by activity',
      rows: [
        ['Activity', 'Owner', 'Progress'],
        ['Survey design', 'Laura', '100%'],
        ['Fieldwork', 'Andrew', '75%'],
        ['Results analysis', 'Camila', '40%'],
        ['Final report', 'Team', '10%'],
      ],
      next: 'Next steps: finish the fieldwork, review the data and prepare the presentation for the committee.',
      page: 'Page ',
    },
    xlsx: {
      sheet: 'Quote',
      head: ['Product', 'Quantity', 'Unit price', 'Total'],
      total: 'Total',
      currency: '&quot;$&quot;#,##0.00',
      items: [
        ['Spiral notebook', 12, 3.5],
        ['Black pencils (box of 12)', 4, 4.25],
        ['Ream of letter paper', 6, 8.99],
        ['Dry-erase marker', 10, 1.35],
        ['Plastic folder', 15, 0.9],
        ['Basic calculator', 2, 11.5],
        ['Adhesive tape', 8, 1.1],
      ],
    },
    form: {
      title: 'REGISTRATION FORM - SUMMER COURSE',
      note: 'Fill in all the fields marked with * and send the form before January 15.',
      fields: ['Full name', 'ID number', 'Email'],
      city: 'City',
      cities: ['New York', 'Chicago', 'Houston', 'Los Angeles', 'Other'],
      schedule: 'Preferred schedule',
      times: ['Morning', 'Afternoon'],
      consent: 'I agree to the processing of my data',
      consentText: 'I agree to the processing of my data for this registration.',
    },
  },
}
const officeSample = (lang) => OFFICE_SAMPLES[lang] ?? OFFICE_SAMPLES_MORE[lang] ?? OFFICE_SAMPLES.es

/** Un informe corto en Word: título, párrafos, viñetas y una tabla con encabezado de color. */
function sampleDocx(lang = 'es') {
  const t = officeSample(lang).docx
  const run = (s, props = '') => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${xmlEsc(s)}</w:t></w:r>`
  const p = (s, props = '', pPr = '') => `<w:p>${pPr ? `<w:pPr>${pPr}</w:pPr>` : ''}${run(s, props)}</w:p>`
  const bullet = (s) => `<w:p><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr>${run('•\t')}${run(s)}</w:p>`
  const cell = (s, w, head) => `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${head ? '<w:shd w:val="clear" w:fill="1F4E79"/>' : ''}</w:tcPr>${p(s, head ? '<w:b/><w:color w:val="FFFFFF"/>' : '')}</w:tc>`
  const widths = [4200, 2400, 2400]
  const border = '<w:top w:val="single" w:sz="4" w:color="9AA5B1"/><w:left w:val="single" w:sz="4" w:color="9AA5B1"/><w:bottom w:val="single" w:sz="4" w:color="9AA5B1"/><w:right w:val="single" w:sz="4" w:color="9AA5B1"/><w:insideH w:val="single" w:sz="4" w:color="9AA5B1"/><w:insideV w:val="single" w:sz="4" w:color="9AA5B1"/>'
  const table = `<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/><w:tblBorders>${border}</w:tblBorders></w:tblPr><w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${t.rows.map((r, i) => `<w:tr>${r.map((s, j) => cell(s, widths[j], i === 0)).join('')}</w:tr>`).join('')}</w:tbl>`
  const body = [
    p(t.title, '<w:b/><w:sz w:val="40"/><w:color w:val="1F4E79"/>', '<w:spacing w:after="120"/>'),
    p(t.date, '<w:i/><w:color w:val="5A6472"/>', '<w:spacing w:after="240"/>'),
    p(t.summary, '<w:b/><w:sz w:val="28"/><w:color w:val="1F4E79"/>', '<w:spacing w:before="120" w:after="120"/>'),
    p(t.intro, '', '<w:spacing w:after="160" w:line="300" w:lineRule="auto"/>'),
    ...t.bullets.map(bullet),
    p(t.status, '<w:b/><w:sz w:val="28"/><w:color w:val="1F4E79"/>', '<w:spacing w:before="240" w:after="120"/>'),
    table,
    p(t.next, '', '<w:spacing w:before="200" w:line="300" w:lineRule="auto"/>'),
    '<w:sectPr><w:footerReference w:type="default" r:id="rF"/><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708"/></w:sectPr>',
  ].join('')
  return Buffer.from(
    zipSync({
      'word/document.xml': strToU8(`<w:document ${W_NS}><w:body>${body}</w:body></w:document>`),
      'word/footer1.xml': strToU8(`<w:ftr ${W_NS}><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t xml:space="preserve">${xmlEsc(t.page)}</w:t></w:r><w:fldSimple w:instr="PAGE"><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>`),
      'word/_rels/document.xml.rels': strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rF" Type="x/footer" Target="footer1.xml"/></Relationships>'),
    }),
  )
}

/** Una cotización en Excel: productos, cantidades, precios y totales (fórmulas con su resultado). */
function sampleXlsx(lang = 'es') {
  const t = officeSample(lang).xlsx
  const str = (ref, s) => `<c r="${ref}" t="inlineStr"><is><t>${xmlEsc(s)}</t></is></c>`
  const num = (ref, v, s = 0, f = '') => `<c r="${ref}"${s ? ` s="${s}"` : ''}>${f ? `<f>${f}</f>` : ''}<v>${v}</v></c>`
  const round = (v) => Math.round(v * 100) / 100
  const rows = [`<row r="1">${t.head.map((h, i) => str(`${'ABCD'[i]}1`, h)).join('')}</row>`]
  t.items.forEach(([name, qty, price], i) => {
    const r = i + 2
    rows.push(`<row r="${r}">${str(`A${r}`, name)}${num(`B${r}`, qty)}${num(`C${r}`, price, 1)}${num(`D${r}`, round(qty * price), 1, `B${r}*C${r}`)}</row>`)
  })
  const last = t.items.length + 1
  const total = round(t.items.reduce((s, [, q, p]) => s + q * p, 0))
  rows.push(`<row r="${last + 1}">${str(`A${last + 1}`, t.total)}${num(`D${last + 1}`, total, 1, `SUM(D2:D${last})`)}</row>`)
  return Buffer.from(
    zipSync({
      'xl/workbook.xml': strToU8(`<workbook ${X_NS}><sheets><sheet name="${xmlEsc(t.sheet)}" sheetId="1" r:id="rId1"/></sheets></workbook>`),
      'xl/_rels/workbook.xml.rels': strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>'),
      'xl/styles.xml': strToU8(`<styleSheet ${X_NS}><numFmts><numFmt numFmtId="164" formatCode="${t.currency}"/></numFmts><cellXfs><xf/><xf numFmtId="164"/></cellXfs></styleSheet>`),
      'xl/worksheets/sheet1.xml': strToU8(`<worksheet ${X_NS}><sheetData>${rows.join('')}</sheetData></worksheet>`),
    }),
  )
}

/**
 * Fuentes del formulario de muestra. Helvetica solo dibuja latín (WinAnsi): para ruso, japonés,
 * chino y coreano se incrustan las mismas fuentes libres que usa la app (public/pdf-fonts/).
 * Completas, sin subconjunto, para que los campos puedan mostrar lo que se escriba después.
 */
async function formFonts(doc, lang) {
  const file = { ru: ['Carlito-Regular.ttf', 'Carlito-Bold.ttf'], ja: ['DroidSansFallbackFull.ttf'], zh: ['DroidSansFallbackFull.ttf'], ko: ['NanumGothic-Regular.ttf'] }[lang]
  if (!file) return { regular: await doc.embedFont(StandardFonts.Helvetica), bold: await doc.embedFont(StandardFonts.HelveticaBold) }
  doc.registerFontkit(fontkit)
  const load = (f) => doc.embedFont(readFileSync(join(root, 'public', 'pdf-fonts', f)), { subset: false })
  const regular = await load(file[0])
  // Droid Sans Fallback no trae letras latinas ni cifras: esas van en Helvetica.
  const latin = lang === 'ja' || lang === 'zh' ? await doc.embedFont(StandardFonts.Helvetica) : null
  return { regular, bold: file[1] ? await load(file[1]) : regular, latin }
}

/** Dibuja un texto; con `latin`, los caracteres ASCII van en esa fuente y el resto en `font`. */
function drawMixed(page, text, { x, y, size, font, latin, color }) {
  if (!latin) return page.drawText(text, { x, y, size, font, color })
  for (const run of text.match(/[\x20-\x7e]+|[^\x20-\x7e]+/g) ?? []) {
    const f = /^[\x20-\x7e]/.test(run) ? latin : font
    page.drawText(run, { x, y, size, font: f, color })
    x += f.widthOfTextAtSize(run, size)
  }
}

/** Un formulario de inscripción con campos rellenables (texto, lista, opciones y casilla). */
async function sampleFormPdf(lang = 'es') {
  const t = officeSample(lang).form
  const doc = await PDFDocument.create()
  const { regular, bold, latin } = await formFonts(doc, lang)
  const draw = (text, o) => drawMixed(page, text, { ...o, latin })
  const page = doc.addPage([595, 842])
  const ink = rgb(0.1, 0.1, 0.12)
  const form = doc.getForm()
  page.drawRectangle({ x: 0, y: 782, width: 595, height: 60, color: rgb(0.16, 0.36, 0.62) })
  draw(t.title, { x: 50, y: 806, size: 14, font: bold, color: rgb(1, 1, 1) })
  draw(t.note, { x: 50, y: 752, size: 10, font: regular, color: ink })
  let y = 712
  const label = (s) => draw(s, { x: 50, y: y + 22, size: 10, font: bold, color: ink })
  const text = (name, required) => {
    label(name + (required ? ' *' : ''))
    const f = form.createTextField(name)
    if (required) f.enableRequired()
    f.addToPage(page, { x: 50, y, width: 495, height: 20, font: regular })
    y -= 54
    return f
  }
  for (const name of t.fields) text(name, true)
  label(`${t.city} *`)
  const city = form.createDropdown(t.city)
  city.addOptions(t.cities)
  city.enableRequired()
  city.addToPage(page, { x: 50, y, width: 240, height: 20, font: regular })
  y -= 54
  label(t.schedule)
  const turn = form.createRadioGroup(t.schedule)
  t.times.forEach((opt, i) => {
    turn.addOptionToPage(opt, page, { x: 50 + i * 120, y, width: 14, height: 14 })
    draw(opt, { x: 70 + i * 120, y: y + 3, size: 10, font: regular, color: ink })
  })
  y -= 44
  const ok = form.createCheckBox(t.consent)
  ok.addToPage(page, { x: 50, y, width: 14, height: 14 })
  draw(t.consentText, { x: 72, y: y + 3, size: 10, font: regular, color: ink })
  return Buffer.from(await doc.save())
}

/** Un ZIP con fotos en una carpeta, dos PDF y una nota de texto. */
function sampleZip(files) {
  return Buffer.from(
    zipSync({
      'Fotos/foto-1.jpg': new Uint8Array(files.photos[0]),
      'Fotos/foto-2.jpg': new Uint8Array(files.photos[1]),
      'contrato.pdf': new Uint8Array(files.contract[0]),
      'informe.pdf': new Uint8Array(files.pdfs[0]),
      'notas.txt': strToU8('Documentos para la reunión del lunes.\nRevisar la cláusula segunda del contrato.\n'),
    }),
  )
}

/* ───────────── Servidor y navegador ───────────── */

function startPreview() {
  // Node directo (sin shell), así al terminar se cierra el servidor y no queda ocupando el puerto.
  const vite = join(root, 'node_modules', 'vite', 'bin', 'vite.js')
  const child = spawn(process.execPath, [vite, 'preview', '--port', String(PORT), '--strictPort'], { cwd: root, stdio: 'pipe' })
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('vite preview no arrancó')), 30_000)
    child.stdout.on('data', (d) => {
      if (String(d).includes(String(PORT))) {
        clearTimeout(timer)
        resolve(child)
      }
    })
    child.on('exit', (code) => reject(new Error(`vite preview terminó (${code})`)))
  })
}

/** Lo que no debe salir en una captura: asistente, aviso de cookies, anuncios y animaciones. */
const HIDE = `
  .assistant-root, .ds-consent, .ds-ad, ins.adsbygoogle, [data-ad-slot], .toast-wrap { display: none !important; }
  .tp-nav { position: static !important; }
  *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
`

/** PNG → WebP de hasta 80 KB (bajando la calidad si hace falta), con el navegador. */
async function toWebp(page, png) {
  return page.evaluate(
    async ({ b64, max }) => {
      const bytes = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0))
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/png' }))
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      c.getContext('2d').drawImage(bmp, 0, 0)
      let out = null
      for (const q of [0.82, 0.72, 0.62, 0.52, 0.42, 0.32]) {
        out = await new Promise((r) => c.toBlob(r, 'image/webp', q))
        if (out.size <= max) break
      }
      const buf = new Uint8Array(await out.arrayBuffer())
      let s = ''
      for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000))
      return { b64: btoa(s), width: c.width, height: c.height, size: out.size }
    },
    { b64: png.toString('base64'), max: MAX_BYTES },
  )
}

/* ───────────── Captura ───────────── */

/** Alto máximo de una captura, en píxeles CSS (las más largas se cortan abajo). */
const MAX_HEIGHT = 1100
/** `maxHeight` de un paso: un número o uno por ancho ({ escritorio, movil }). */
const heightFor = (h, w) => (typeof h === 'object' ? (h[w] ?? MAX_HEIGHT) : (h ?? MAX_HEIGHT))

/** Captura de un elemento, cortada a `maxHeight` si es muy alto. */
async function capture(page, target, maxHeight) {
  await target.scrollIntoViewIfNeeded()
  const box = await target.boundingBox()
  if (!box) throw new Error('el elemento a capturar no se ve')
  if (box.height <= maxHeight) return target.screenshot({ animations: 'disabled' })
  const scrollY = await page.evaluate(() => window.scrollY)
  return page.screenshot({ animations: 'disabled', fullPage: true, clip: { x: box.x, y: box.y + scrollY, width: box.width, height: maxHeight } })
}

const [onlyTool, onlyLangs] = process.argv.slice(2)
const langs = LANGS.filter((l) => !onlyLangs || onlyLangs.split(',').includes(l.lang))
// Herramientas separadas por comas (o todas).
const shots = SHOTS.filter((s) => !onlyTool || onlyTool.split(',').includes(s.tool))

/** Tamaños ya guardados (si todavía no hay, se empieza de cero). */
function readManifest() {
  try {
    return JSON.parse(readFileSync(MANIFEST, 'utf8'))
  } catch {
    return {}
  }
}
const manifest = readManifest()
const server = await startPreview()
// En CI, el Chromium de Playwright; en un equipo, el Chrome instalado (como las pruebas).
// El audio del video de muestra arranca sin que nadie toque la página.
const args = ['--autoplay-policy=no-user-gesture-required']
const browser = await chromium.launch(process.env.CI ? { args } : { channel: 'chrome', args })
let failures = 0
try {
  const helper = await browser.newPage()
  const photos = [await samplePhoto(helper, -0.06), await samplePhoto(helper, 0.04)]
  const files = {
    pdfs: [await samplePdf(3, 0), await samplePdf(1, 1), await samplePdf(2, 2)],
    photos,
    scanned: await photoPdf(photos[1]),
    contract: [await contractPdf(1), await contractPdf(2)],
    textPhoto: await textPhoto(helper, 0.03),
    statement: await statementPdf(),
    broken: await brokenPdf(),
  }
  files.textScan = await photoPdf(files.textPhoto)
  // Lote 4: video, voz, presentación, CSV, texto y foto de producto (todo de muestra).
  files.video = await sampleVideo(helper, 8)
  files.voice = readFileSync(join(root, 'tests', 'fixtures', 'audio', 'voz-es.wav'))
  files.pptx = readFileSync(join(root, 'tests', 'fixtures', 'office', 'presentacion.pptx'))
  files.textEs = SAMPLE_TEXT
  files.product = await productPhoto(helper)
  // Una foto de celular con cámara, fecha y GPS (para Quitar metadatos): datos inventados.
  files.metaPhoto = Buffer.from(jpegWithMeta(photos[0], buildExif({ make: 'Apple', model: 'iPhone 15', date: '2026:11:20 09:41:00', gps: [4.6097, -74.0817] }), false))
  // Lote 5: Word, Excel, formulario, QR y ZIP de muestra (datos inventados).
  // El Word, el Excel y el formulario van en el idioma de la guía (los demás idiomas, en español por ahora).
  files.docx = sampleDocx()
  files.xlsx = sampleXlsx()
  files.form = await sampleFormPdf()
  const office = {}
  for (const loc of langs) office[loc.lang] = { docx: sampleDocx(loc.lang), xlsx: sampleXlsx(loc.lang), form: await sampleFormPdf(loc.lang) }
  files.qr = await QRCode.toBuffer('https://docusmart.online', { width: 400, margin: 2 })
  files.zip = sampleZip(files)
  // Lote 6: retrato ilustrado (no es una persona real), informe y cláusula inventados.
  files.portrait = await portraitPhoto(helper)
  files.report = SAMPLE_REPORT
  files.clause = SAMPLE_CLAUSE
  for (const [w, width] of Object.entries(SHOT_WIDTHS)) {
    const context = await browser.newContext({
      viewport: { width, height: w === 'movil' ? 844 : 900 },
      deviceScaleFactor: w === 'movil' ? 2 : 1,
      colorScheme: 'light',
      reducedMotion: 'reduce',
    })
    await context.addInitScript(() => {
      try {
        localStorage.setItem('ds-consent', 'denied')
        localStorage.setItem('ds-consent-scope', 'ads')
        sessionStorage.setItem('ds-assistant-seen', '1')
      } catch {
        /* sin almacenamiento */
      }
    })
    for (const loc of langs) {
      // Las muestras de texto van en el idioma de la guía.
      const local = { ...files, ...office[loc.lang], formName: officeSample(loc.lang).formName, csv: Buffer.from(sampleCsv(loc.lang), 'utf8'), text: sampleText(loc.lang, SAMPLE_TEXT), pptx: samplePptx(loc.lang, files.pptx) }
      for (const shot of shots) {
        const tool = pages.find((p) => p.slug === shot.tool)
        const page = await context.newPage()
        try {
          await page.goto(BASE + pagePath(tool, loc))
          await page.addStyleTag({ content: HIDE })
          const host = page.locator('#tool')
          // La herramienta ya cargó (el Generador de contraseñas y el lector de QR con cámara no tienen selector de archivos).
          await host.locator('input[type=file], .pw-out, #qr-read').first().waitFor({ state: 'attached' })
          // Cada paso de la herramienta, en orden; se captura el que corresponde.
          for (const step of shot.steps) {
            await step.run({ page, host, files: local, lang: loc.lang })
            await page.waitForTimeout(400)
            const name = `${loc.lang}/${shot.tool}/${step.id}-${width}`
            const png = await capture(page, step.target ? step.target(host) : host, heightFor(step.maxHeight, w))
            const webp = await toWebp(helper, png)
            const file = join(OUT, `${name}.webp`)
            mkdirSync(dirname(file), { recursive: true })
            writeFileSync(file, Buffer.from(webp.b64, 'base64'))
            manifest[name] = [webp.width, webp.height]
            console.log(`${name}  ${webp.width}×${webp.height}  ${Math.round(webp.size / 1024)} KB`)
          }
        } catch (e) {
          failures++
          console.error(`✗ ${loc.lang} ${shot.tool} (${w}): ${e instanceof Error ? e.message.split('\n')[0] : e}`)
        } finally {
          await page.close()
        }
      }
    }
    await context.close()
  }
} finally {
  await browser.close()
  server.kill()
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(MANIFEST, JSON.stringify(sorted, null, 1) + '\n')
}
if (failures) {
  console.error(`${failures} capturas fallaron`)
  process.exit(1)
}
