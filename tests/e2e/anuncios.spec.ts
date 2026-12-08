// Publicidad (W-90): solo con consentimiento, en páginas con contenido propio (herramientas, guías y
// /herramientas) y nunca en la portada, la política de privacidad ni la app web. El script de AdSense se simula: no sale nada a la red.
import type { Page } from '@playwright/test'
import { expect, makePdf, test, upload } from './helpers'

// Sin service worker: cuando controla la página, Playwright en WebKit deja de interceptar los pedidos y se
// cargaba el AdSense real (con el ID de editor real) en vez del simulado. Eso rompía la prueba de las
// guías en la Mac del CI (rechazo de promesa del script de Google al cambiar de página) y generaba
// pedidos de anuncios reales desde el CI.
test.use({ presetConsent: 'none', serviceWorkers: 'block' })

const GOOGLE_ADS = /googlesyndication|doubleclick|adtrafficquality|fundingchoices/
/** Pedidos a Google que salieron a la red sin pasar por la simulación (debe quedar vacío). */
const leaks = new WeakMap<Page, string[]>()

async function fakeAdSense(page: Page) {
  const requested: string[] = []
  const leaked: string[] = []
  leaks.set(page, leaked)
  await page.route(GOOGLE_ADS, (route) => {
    requested.push(route.request().url())
    return route.fulfill({ contentType: 'text/javascript', body: 'window.__fakeAds = (window.__fakeAds || 0) + 1' })
  })
  page.on('requestfinished', (r) => {
    if (GOOGLE_ADS.test(r.url()) && !requested.includes(r.url())) leaked.push(r.url())
  })
  return requested
}

test.afterEach(async ({ page }) => {
  expect(leaks.get(page) ?? [], 'pedidos a Google sin simular').toEqual([])
})
const decide = (page: Page, value: 'granted' | 'denied') =>
  page.addInitScript((v) => {
    localStorage.setItem('ds-consent', v)
    localStorage.setItem('ds-consent-scope', 'ads')
  }, value)

test('sin decidir aparece el aviso de privacidad y cookies, y no se carga nada de Google', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await page.goto('/unir-pdf')
  await expect(page.getByRole('dialog', { name: 'Privacidad y cookies' })).toBeVisible()
  await expect(page.locator('.ad-slot')).toHaveCount(0)
  expect(requested).toEqual([])
})

test('una decisión anterior a los anuncios se vuelve a preguntar', async ({ page }) => {
  await fakeAdSense(page)
  await page.addInitScript(() => localStorage.setItem('ds-consent', 'granted'))
  await page.goto('/unir-pdf')
  await expect(page.getByRole('dialog', { name: 'Privacidad y cookies' })).toBeVisible()
})

test('al aceptar, el anuncio va antes de las preguntas y se pide al acercarse', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await page.goto('/unir-pdf')
  await page.getByRole('dialog', { name: 'Privacidad y cookies' }).getByRole('button', { name: 'Aceptar' }).click()
  const slot = page.locator('.ad-slot[data-ad="tool"]')
  await expect(slot).toHaveCount(1)
  expect(await slot.evaluate((el) => !!el.nextElementSibling?.querySelector('.tp-faq'))).toBe(true)
  await expect(slot.locator('ins.adsbygoogle')).toHaveAttribute('data-ad-slot', '2392088871')
  await slot.scrollIntoViewIfNeeded()
  // El script de AdSense (simulado) o el pedido del anuncio.
  await expect.poll(() => requested.some((u) => u.includes('adsbygoogle.js') || u.includes('/pagead/ads?'))).toBe(true)
})

test('en /herramientas va después de la tercera categoría', async ({ page }) => {
  await fakeAdSense(page)
  await decide(page, 'granted')
  await page.goto('/herramientas')
  const slot = page.locator('.ad-slot[data-ad="hub"]')
  await expect(slot).toHaveCount(1)
  expect(await slot.evaluate((el) => el.previousElementSibling?.matches('[data-cat]:nth-of-type(3), [data-cat]'))).toBe(true)
  await expect(slot.locator('ins')).toHaveAttribute('data-ad-slot', '5485156078')
})

test('en las guías va antes de las preguntas frecuentes; el índice no lleva', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await decide(page, 'granted')
  await page.goto('/guias/unir-pdf-en-el-celular')
  const slot = page.locator('.ad-slot[data-ad="guide"]')
  await expect(slot).toHaveCount(1)
  expect(await slot.evaluate((el) => !!el.nextElementSibling?.querySelector('.tp-faq'))).toBe(true)
  await slot.scrollIntoViewIfNeeded()
  await expect.poll(() => requested.length).toBeGreaterThan(0)
  await page.goto('/guias')
  await page.waitForLoadState('networkidle')
  await expect(page.locator('.ad-slot')).toHaveCount(0)
})

test('la app web no tiene anuncios: sus pantallas son la herramienta (política de AdSense)', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await decide(page, 'granted')
  for (const hash of ['#/convertir', '#/herramientas', '#/pdf/unir']) {
    await page.goto('/app/' + hash)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('.ad-slot'), hash).toHaveCount(0)
  }
  expect(requested).toEqual([])
})

test('nunca hay anuncios en la portada ni en la política de privacidad', async ({ page }) => {
  await fakeAdSense(page)
  await decide(page, 'granted')
  for (const path of ['/', '/en/', '/privacidad', '/en/privacy']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('.ad-slot'), path).toHaveCount(0)
  }
})

test('si se rechaza, no hay espacios ni se carga nada', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await decide(page, 'denied')
  for (const path of ['/unir-pdf', '/herramientas', '/app/#/convertir']) {
    await page.goto(path)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('.ad-slot'), path).toHaveCount(0)
  }
  expect(requested).toEqual([])
})

// W-156: en estas páginas el botón se veía, pero no abría nada.
for (const path of ['/privacidad', '/terminos', '/en/contact', '/en/privacy'])
  test(`en ${path}, «Preferencias de cookies» del pie abre el aviso`, async ({ page }) => {
    const requested = await fakeAdSense(page)
    await decide(page, 'denied')
    await page.goto(path)
    await expect(page.locator('.ds-consent')).toHaveCount(0)
    await page.locator('.site-foot [data-consent-open]').click()
    await expect(page.locator('.ds-consent')).toBeVisible()
    expect(requested).toEqual([])
  })

test('con un documento abierto en la herramienta AdSense no se descarga; al quitarlo, sí (W-171) @movil', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await decide(page, 'granted')
  await page.goto('/unir-pdf')
  await upload(page, [
    { name: 'a.pdf', mimeType: 'application/pdf', buffer: makePdf(1) },
    { name: 'b.pdf', mimeType: 'application/pdf', buffer: makePdf(1) },
  ])
  await expect(page.locator('.file-item')).toHaveCount(2)
  const slot = page.locator('.ad-slot[data-ad="tool"]')
  await slot.scrollIntoViewIfNeeded()
  // Más que el margen de 5 s después de elegir: con los archivos a la vista, sigue sin pedirse nada.
  await page.waitForTimeout(6000)
  expect(requested).toEqual([])

  for (const name of ['a.pdf', 'b.pdf']) await page.getByRole('button', { name: `Quitar ${name}` }).click()
  await expect(page.locator('.file-item')).toHaveCount(0)
  await slot.scrollIntoViewIfNeeded()
  await expect.poll(() => requested.some((u) => u.includes('adsbygoogle.js')), { timeout: 15_000 }).toBe(true)
})

test('lo que se escribe en la herramienta también retiene el anuncio (W-171)', async ({ page }) => {
  const requested = await fakeAdSense(page)
  await decide(page, 'granted')
  await page.goto('/contador-de-palabras')
  await page.locator('#tool textarea').first().fill('Texto privado de prueba')
  await page.locator('.ad-slot[data-ad="tool"]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(6000)
  expect(requested).toEqual([])
})
