import NameCanvas from '../components/NameCanvas'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero">
      <h1><span className="sr">Lucas Andrade Tenório</span><NameCanvas /></h1>
      <div className="hero-row">
        <p className="role">{t(ui.role)}</p>
        <div><p className="lead">{t(ui.hero)}</p>
          <p className="cta"><a className="btn" href="#proj">{t(ui.seeProjects)}</a><a className="btn ghost" href="#tese">{t(ui.seeThesis)}</a></p></div>
      </div>
    </section>
  )
}
