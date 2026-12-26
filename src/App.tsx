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
