import { education, skills, spoken } from '../content/profile'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Background() {
  const { t } = useLanguage()
  return (
    <section id="competencias" className="facts">
      <div>
        <h2>{t(ui.nav.competencias)}</h2>
        <dl>
          {skills.map((s, k) => (
            <div key={k}>
              <dt>{t(s.h)}</dt>
              <dd>{s.items.map(x => (typeof x === 'string' ? x : t(x))).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>{t(ui.edu)}</h2>
        <dl>
          {education.map((e, k) => (
            <div key={k}>
              <dt>{t(e.t)}</dt>
              <dd>
                {e.s}, {e.y}
              </dd>
            </div>
          ))}
          <div>
            <dt>{t(ui.idiomas)}</dt>
            <dd>{t(spoken)}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
