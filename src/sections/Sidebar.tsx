import { useEffect, useRef } from 'react'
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
  const menu = useRef<HTMLElement>(null)
  // No celular o menu rola de lado: a seção atual fica sempre visível.
  useEffect(() => {
    const bar = menu.current!,
      item = bar.querySelector<HTMLElement>('[aria-current]')!
    bar.scrollTo({ left: item.offsetLeft - (bar.clientWidth - item.offsetWidth) / 2 })
  }, [active, lang])
  return (
    <header className="sidebar">
      <Backdrop />
      <div className="identity">
        <img className="photo" src={contact.photo} alt={t(ui.photo)} width={336} height={336} />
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
          <a className="btn ghost" href={'mailto:' + contact.email} title={contact.email}>
            E-mail
          </a>
          <a className="btn ghost" href={contact.cv}>
            {t(ui.cv)}
          </a>
        </p>
      </div>
      <nav ref={menu}>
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
