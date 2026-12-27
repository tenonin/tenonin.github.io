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
  expect(await page.locator('.bench .drag-hint').textContent()).toBe('Drag')
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x - 150, box.y + 60, { steps: 5 })
  await page.mouse.up()
  await expect.poll(() => score.textContent()).not.toBe(before)
  expect(await page.locator('.bench .drag-hint').count()).toBe(0)
  await page.getByRole('button', { name: 'Dead Cells' }).click()
  expect(await page.locator('.bench .drag-hint').count()).toBe(0)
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
it('volta ao idioma do endereço com o botão Voltar', async () => {
  await page.goto(url + 'pt/')
  await page.locator('nav a').nth(3).click()
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await expect.poll(() => page.url()).toContain('/en/')
  await page.goBack()
  await expect.poll(() => page.getAttribute('html', 'lang')).toBe('pt-BR')
})
it('mantém o menu na tela do celular', async () => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(url + 'pt/')
  await page.locator('#competencias').scrollIntoViewIfNeeded()
  await expect.poll(async () => (await page.locator('nav').boundingBox())!.y).toBe(0)
  await page.setViewportSize({ width: 1280, height: 900 })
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
  expect(await plain.locator('.bench').textContent()).toContain('precisa de JavaScript')
  expect(await plain.locator('.bench-body').isVisible()).toBe(false)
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
  expect(ids).toEqual(['sobre', 'exp', 'tese', 'proj', 'competencias'])
})
it('cobre a tela com o fundo e o deixa mais nítido conforme a página desce', async () => {
  for (const viewport of [
    { width: 1280, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto(url + 'en/')
    const backdrop = page.locator('.backdrop'),
      level = () => backdrop.getAttribute('data-level')
    expect(await level()).toBe('0')
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight / 4, behavior: 'instant' }))
    await expect.poll(level).toBe('2')
    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
    await expect.poll(level).toBe('4')
    expect(await backdrop.boundingBox()).toEqual({ x: 0, y: 0, ...viewport })
  }
})
it('marca no menu a seção que está na tela', async () => {
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto(url + 'en/')
  expect(await page.textContent('nav [aria-current]')).toBe('About')
  await page.locator('nav a', { hasText: 'Projects' }).click()
  await expect.poll(() => page.textContent('nav [aria-current]'), { timeout: 5_000 }).toBe('Projects')
})
it('mostra a coluna fixa inteira em telas comuns', async () => {
  for (const [width, height] of [
    [1366, 640],
    [1280, 720],
    [1440, 900],
  ])
    for (const lang of ['pt', 'en', 'ja']) {
      await page.setViewportSize({ width, height })
      await page.goto(`${url}${lang}/`)
      const hidden = await page.locator('.sidebar').evaluate(e => e.scrollHeight - e.clientHeight)
      expect(hidden, `${width}x${height} ${lang}`).toBe(0)
    }
})
it('oferece o currículo em PDF', async () => {
  const link = await page.locator('.sidebar a[href$=".pdf"]').getAttribute('href')
  const file = await page.request.get(new URL(link!, url).href)
  expect(file.headers()['content-type']).toContain('pdf')
})
it('não gera erros no console', () => expect(errors).toEqual([]))
