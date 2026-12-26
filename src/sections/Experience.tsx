import { jobs } from '../content/experience'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import type { Text } from '../i18n/languages'

/** Itens sempre visíveis em cada cargo; os outros ficam recolhidos. */
const SHOWN = 3

export default function Experience() {
  const { t } = useLanguage()
  const list = (items: Text[]) => (
    <ul>
      {items.map(x => (
        <li key={x[0]}>{t(x)}</li>
      ))}
    </ul>
  )
  return (
    <section id="exp" className="split">
      <h2>{t(ui.expTitle)}</h2>
      <div>
        {jobs.map((j, k) => (
          <article className="job" key={k}>
            <div className="job-head">
              <h3>{j.org}</h3>
              <p className={j.now ? 'when now' : 'when'}>{t(j.when)}</p>
            </div>
            <div>
              <p className="job-role">{t(j.role)}</p>
              {list(j.items.slice(0, SHOWN))}
              {j.items.length > SHOWN && (
                <details>
                  <summary>
                    {t(ui.more)} ({j.items.length - SHOWN})
                  </summary>
                  {list(j.items.slice(SHOWN))}
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
