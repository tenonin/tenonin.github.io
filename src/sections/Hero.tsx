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
        <h1>{ui.site}</h1>
        <p className="role">{t(ui.role)}</p>
        <dl className="roles">
          {ui.roles.map(r => (
            <div key={r.h[0]}>
              <dt>{t(r.h)}</dt>
              <dd>{t(r.p)}</dd>
            </div>
          ))}
        </dl>
        <p className="links">
          <a href="#tese">{t(ui.thesis)}</a>
          <a href="#exp">{t(ui.expTitle)}</a>
          {contact.links.map(l => (
            <ExternalLink key={l.url} href={l.url}>
              {l.label}
            </ExternalLink>
          ))}
          <a href={'mailto:' + contact.email}>E-mail</a>
        </p>
      </section>
      <Bench />
    </>
  )
}
