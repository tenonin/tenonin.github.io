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
  await page.locator('.bench').scrollIntoViewIfNeeded()
  const before = await score.textContent(),
    box = (await page.locator('.bench .selection').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x - 150, box.y + 60, { steps: 5 })
  await page.mouse.up()
  await expect.poll(() => score.textContent()).not.toBe(before)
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
it('avisa quando o quadro não carrega', async () => {
  const broken = await browser.newPage()
  await broken.route('**/dead-cells.webp', route => route.abort())
  await broken.goto(url + 'en/')
  await broken.getByRole('button', { name: 'Dead Cells' }).click()
  await expect.poll(() => broken.locator('.bench .help').textContent(), { timeout: 5_000 }).toContain('could not run')
  await broken.close()
})
it('mostra experiência, pesquisa e projetos nesta ordem', async () => {
  const ids = await page.locator('main > section[id]').evaluateAll(list => list.map(s => s.id))
  expect(ids).toEqual(['sobre', 'exp', 'tese', 'proj', 'contato'])
})
it('deixa o fundo mais nítido e marca o menu conforme a página desce', async () => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(url + 'en/')
  expect(await page.getAttribute('.backdrop .on', 'src')).toContain('skyrim-32')
  await page.locator('#proj').scrollIntoViewIfNeeded()
  await page.locator('nav a', { hasText: 'Projects' }).click()
  await expect.poll(() => page.getAttribute('.backdrop .on', 'src')).toContain('skyrim.webp')
  expect(await page.textContent('nav [aria-current]')).toBe('Projects')
})
it('não gera erros no console', () => expect(errors).toEqual([]))
