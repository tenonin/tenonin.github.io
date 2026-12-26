import ExternalLink from '../components/ExternalLink'
import { contact } from '../content/profile'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contato" className="split contact">
      <h2>{t(ui.contact)}</h2>
      <div>
        <p className="intro">{t(ui.contactText)}</p>
        <p className="big">
          <a href={'mailto:' + contact.email}>{contact.email}</a>
        </p>
        <p className="links">
          {contact.links.map(l => (
            <ExternalLink key={l.url} href={l.url}>
              {l.label}
            </ExternalLink>
          ))}
        </p>
      </div>
    </section>
  )
}
