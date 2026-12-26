import { ui } from '../content/ui'
import { languages } from '../i18n/languages'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Header() {
  const { t, lang, setLang } = useLanguage()
  return (
    <header className="top">
      <nav>
        {Object.entries(ui.nav).map(([id, label]) => (
          <a key={id} className={id} href={'#' + id}>
            {t(label)}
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
    </header>
  )
}
