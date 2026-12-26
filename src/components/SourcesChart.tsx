import { imageSources, research, sourceLinks } from '../content/research'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import ExternalLink from './ExternalLink'

export default function SourcesChart({ figure }: { figure: number }) {
  const { t, locale } = useLanguage()
  const max = Math.max(...imageSources.map(s => s.count))
  return (
    <figure className="chart">
      <figcaption>
        <b>
          {t(ui.figure)} {figure}.
        </b>{' '}
        {t(research.chart1)}
      </figcaption>
      <table className="bars">
        <tbody>
          {imageSources.map(({ name: n, count: v }) => (
            <tr key={n}>
              <th scope="row">{n}</th>
              <td>
                <span className="bar" style={{ width: `calc((100% - 4.5em) * ${v / max})` }} />
                <b>{v.toLocaleString(locale)}</b>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">{t(research.chart1Note)}</p>
      <p className="note links">
        {t(research.sources)}{' '}
        {sourceLinks.map(s => (
          <ExternalLink key={s.url} href={s.url}>
            {s.name}
          </ExternalLink>
        ))}
      </p>
    </figure>
  )
}
