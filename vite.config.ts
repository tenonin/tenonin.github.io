import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { createServer, defineConfig, type Plugin } from 'vite'
import { ui } from './src/content/ui'
import { languages, translate, type Lang } from './src/i18n/languages'

// O navegador só aceita código, estilos, mídia e conexões do próprio site.
// Fica fora do modo dev, porque a recarga automática do Vite usa scripts embutidos.
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "worker-src 'self'",
  "style-src 'self'",
  // Só atributos style, que o HTML gerado pelo React usa para posições; folhas embutidas seguem bloqueadas.
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head' },
  ],
}

const origin = 'https://tenonin.github.io'

/** Título, descrição e prévia de links no idioma da página. */
function head(lang: Lang) {
  const title = `${ui.site} | ${translate(ui.role, lang)}`,
    description = translate(ui.description, lang)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website">`,
    `<meta property="og:url" content="${origin}/${lang}/"><meta property="og:image" content="${origin}/og-${lang}.png"><meta name="twitter:card" content="summary_large_image">`,
    `<link rel="canonical" href="${origin}/${lang}/"><link rel="alternate" hreflang="x-default" href="${origin}/">`,
    ...languages.map(l => `<link rel="alternate" hreflang="${l.html}" href="${origin}/${l.id}/">`),
  ].join('\n')
}
const localize = (html: string, lang: Lang) =>
  html
    .replace('<!--head-->', head(lang))
    .replace(/<html lang="[^"]*">/, `<html lang="${languages.find(l => l.id === lang)!.html}">`)

/** Pede a fonte principal logo no início, para o texto não mudar de tamanho depois. */
const preloadFont: Plugin = {
  name: 'preload-font',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (_, { bundle }) =>
      Object.keys(bundle ?? {})
        .filter(f => /(archivo|source-serif-4)-latin-wght.*\.woff2$/.test(f))
        .map(f => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
          injectTo: 'head' as const,
        })),
  },
}

/** Desenha a página em cada idioma com o próprio React. */
async function prerender() {
  const server = await createServer({
    configFile: false,
    plugins: [react()],
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true, watch: null },
  })
  try {
    const { render } = (await server.ssrLoadModule('/src/prerender.tsx')) as typeof import('./src/prerender')
    return languages.map(({ id }) => ({ id, body: render(id) }))
  } finally {
    await server.close()
  }
}

/** Gera /pt/, /en/ e /ja/ já com o conteúdo. A raiz fica vazia, porque o idioma depende do visitante. */
const languagePages: Plugin = {
  name: 'language-pages',
  transformIndexHtml: { order: 'pre', handler: (html, { server }) => (server ? localize(html, 'pt') : html) },
  async writeBundle({ dir }) {
    const root = join(dir!, 'index.html'),
      html = await readFile(root, 'utf8')
    for (const { id, body } of await prerender()) {
      await mkdir(join(dir!, id), { recursive: true })
      await writeFile(
        join(dir!, id, 'index.html'),
        localize(html, id).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`),
      )
    }
    await writeFile(root, localize(html, 'pt'))
    const urls = languages.map(l => `<url><loc>${origin}/${l.id}/</loc></url>`).join('')
    await writeFile(
      join(dir!, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    )
    await writeFile(join(dir!, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  },
}

export default defineConfig({ plugins: [react(), contentSecurityPolicy, preloadFont, languagePages] })
