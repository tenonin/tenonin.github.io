import Backdrop from '../components/Backdrop'
import ExternalLink from '../components/ExternalLink'
import { useActiveSection } from '../components/useActiveSection'
import { contact } from '../content/profile'
import { ui } from '../content/ui'
import { languages } from '../i18n/languages'
import { useLanguage } from '../i18n/LanguageProvider'

const sections = Object.keys(ui.nav)

/** Nome, contatos, menu e idioma. Fica parado ao lado do conteúdo em telas largas. */
export default function Sidebar() {
  const { t, lang, setLang } = useLanguage()
  const active = useActiveSection(sections)
  return (
    <header className="sidebar">
      <Backdrop level={Math.min(sections.indexOf(active), 3)} />
      <div className="identity">
        <h1>
          <span>Lucas Andrade</span> <span>Tenório</span>
        </h1>
        <p className="role">{t(ui.role)}</p>
        <p className="cta">
          {contact.links.map((l, i) => (
            <ExternalLink key={l.url} href={l.url} className={i ? 'btn ghost' : 'btn'}>
              {l.label}
            </ExternalLink>
          ))}
          <a className="btn ghost" href={'mailto:' + contact.email}>
            E-mail
          </a>
        </p>
      </div>
      <nav>
        {sections.map(id => (
          <a key={id} href={'#' + id} aria-current={id === active ? 'true' : undefined}>
            {t(ui.nav[id])}
          </a>
        ))}
      </nav>
      <div className="langs" role="group" aria-label={t(ui.langLabel)}>
        {languages.map(l => (
          <button key={l.id} lang={l.html} aria-pressed={l.id === lang} onClick={() => setLang(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <p className="backdrop-note">{t(ui.backdrop)}</p>
    </header>
  )
}
