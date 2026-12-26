import { chromium, type Browser, type Page } from 'playwright-core'
import { preview, type PreviewServer } from 'vite'
import { afterAll, beforeAll, expect, it } from 'vitest'

// Abre o site já construído (npm run build) em um Chrome de verdade.
let server: PreviewServer, browser: Browser, page: Page, url: string
const errors: string[] = []

beforeAll(async () => {
  server = await preview({ preview: { port: 4179 } })
  url = server.resolvedUrls!.local[0]
  browser = await chromium.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] }
      : { channel: 'chrome' },
  )
  page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', e => errors.push(e.message))
}, 60_000)
afterAll(async () => {
  await browser?.close()
  await server?.close()
})

it('move a área da bancada com o mouse e recalcula o PSNR', async () => {
  await page.goto(url + 'en/')
  const score = page.locator('.methods b').first()
  await expect.poll(() => score.textContent()).toContain('dB')
  const before = await score.textContent(),
    box = (await page.locator('.bench .selection').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x - 150, box.y + 60, { steps: 5 })
  await page.mouse.up()
  await expect.poll(() => score.textContent()).not.toBe(before)
})
it('acha as teclas repetidas no modo Detectar', async () => {
  await page.getByRole('button', { name: 'Detect', exact: true }).click()
  await expect.poll(() => page.locator('.results strong').textContent(), { timeout: 10_000 }).toBe('Regions found: 3')
})
it('abre o resumo em inglês da dissertação', async () => {
  await page.getByRole('button', { name: 'Read the English abstract' }).first().click()
  await expect.poll(() => page.locator('.textLayer').textContent(), { timeout: 15_000 }).toContain('ABSTRACT')
}, 20_000)
it('troca de idioma e de endereço', async () => {
  await page.getByRole('button', { name: '日本語' }).click()
  await expect.poll(() => page.url()).toMatch(/\/ja\/$/)
  expect(await page.getAttribute('html', 'lang')).toBe('ja')
})
it('não passa da largura de um celular pequeno', async () => {
  await page.setViewportSize({ width: 360, height: 800 })
  for (const lang of ['pt', 'en', 'ja']) {
    await page.goto(`${url}${lang}/`)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  }
})
it('mostra o conteúdo sem JavaScript', async () => {
  const context = await browser.newContext({ javaScriptEnabled: false }),
    plain = await context.newPage()
  await plain.goto(url + 'pt/')
  expect(await plain.locator('h1').textContent()).toBe('Lucas Andrade Tenório')
  await context.close()
})
it.each([
  ['o quadro', '**/dead-cells.webp'],
  ['o script de busca', '**/search.worker-*.js'],
])('avisa quando %s não carrega', async (_, file) => {
  const broken = await browser.newPage()
  await broken.route(file, route => route.abort())
  await broken.goto(url + 'en/')
  await broken.getByRole('button', { name: 'Detect', exact: true }).click()
  await expect.poll(() => broken.locator('.results').textContent(), { timeout: 5_000 }).toContain('could not run')
  await broken.close()
})
it('não gera erros no console', () => expect(errors).toEqual([]))
