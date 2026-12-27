import { Fragment } from 'react'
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
    <section id="exp">
      <h2>{t(ui.expTitle)}</h2>
      <div>
        {jobs.map((j, k) => (
          <article className="job" key={k}>
            <p className="when">
              {/* A data só quebra depois do travessão. */}
              {t(j.when)
                .split(/(?<=–) /)
                .map(part => (
                  <Fragment key={part}>
                    <span>{part}</span>{' '}
                  </Fragment>
                ))}
            </p>
            <div>
              <h3>{t(j.role)}</h3>
              <p className="org">{j.org}</p>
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
