import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="sobre">
      <h2>{t(ui.nav.sobre)}</h2>
      <dl className="roles">
        {ui.roles.map(r => (
          <div key={r.h[0]}>
            <dt>{t(r.h)}</dt>
            <dd>{t(r.p)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
