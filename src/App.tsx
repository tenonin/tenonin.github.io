import { useEffect } from 'react'
import { ui } from './content/ui'
import { LanguageProvider, useLanguage } from './i18n/LanguageProvider'
import type { Lang } from './i18n/languages'
import About from './sections/About'
import Background from './sections/Background'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Research from './sections/Research'
import Sidebar from './sections/Sidebar'

function Page() {
  const { t } = useLanguage()
  // A página é montada depois que o navegador procura a âncora do endereço, então a rolagem inicial é feita aqui.
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        {t(ui.skip)}
      </a>
      <div className="page">
        <Sidebar />
        <main id="main">
          <About />
          <Experience />
          <Research />
          <Projects />
          <Background />
          <Contact />
        </main>
      </div>
    </>
  )
}

/** `lang` só é usado na geração das páginas; no navegador, o idioma vem do endereço. */
export default function App({ lang }: { lang?: Lang }) {
  return (
    <LanguageProvider initial={lang} title={t => `${ui.site} | ${t(ui.role)}`} description={ui.description}>
      <Page />
    </LanguageProvider>
  )
}
