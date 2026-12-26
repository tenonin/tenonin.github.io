import { useEffect } from 'react'
import { ui } from './content/ui'
import { LanguageProvider, useLanguage } from './i18n/LanguageProvider'
import Background from './sections/Background'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Research from './sections/Research'

function Page() {
  const { t } = useLanguage()
  // A página é montada depois que o navegador procura a âncora do endereço, então a rolagem inicial é feita aqui.
  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1))
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [])
  return (
    <>
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <Header />
      <main id="main">
        <Hero />
        <Research />
        <Projects />
        <Experience />
        <Background />
        <Contact />
      </main>
    </>
  )
}

export default function App() {
  return <LanguageProvider title={t => `Lucas Andrade Tenório | ${t(ui.role)}`} description={ui.description}><Page /></LanguageProvider>
}
