import { jobs } from '../content/experience'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Experience() {
  const { t } = useLanguage()
  return (
    <section id="exp" className="split"><h2>{t(ui.expTitle)}</h2><div>
      {jobs.map((j, k) => (
        <article className="job" key={k}>
          <div className="job-head"><h3>{j.org}</h3><p className={j.now ? 'when now' : 'when'}>{t(j.when)}</p></div>
          <div><p className="job-role">{t(j.role)}</p><ul>{j.items.map((x, n) => <li key={n}>{t(x)}</li>)}</ul></div>
        </article>))}</div>
    </section>
  )
}
