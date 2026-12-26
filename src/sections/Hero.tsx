import Bench from '../components/bench/Bench'
import ExternalLink from '../components/ExternalLink'
import { contact } from '../content/profile'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <>
      <section className="hero">
        <h1>Lucas Andrade Tenório</h1>
        <p className="role">{t(ui.role)}</p>
        <div>
          <p className="question">{t(ui.question)}</p>
          <p className="now">{t(ui.now)}</p>
          <p className="links"><a href="#tese">{t(ui.thesis)}</a>{contact.links.map(l => <ExternalLink key={l.url} href={l.url}>{l.label}</ExternalLink>)}<a href={'mailto:' + contact.email}>E-mail</a></p>
        </div>
      </section>
      <Bench />
    </>
  )
}
