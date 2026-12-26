import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './i18n/languages'

/** HTML da página pronta, usado no build para que o conteúdo apareça antes do JavaScript. */
export const render = (lang: Lang) => renderToString(<App lang={lang} />)
