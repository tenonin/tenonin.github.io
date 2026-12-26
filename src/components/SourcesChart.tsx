import { imageSources, research } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'

export default function SourcesChart() {
  const { t, locale } = useLanguage()
  const max = Math.max(...imageSources.map(s => s.count))
  return (
    <figure className="chart">
      <figcaption>{t(research.chart1)}</figcaption>
      <table className="bars"><tbody>{imageSources.map(({ name: n, count: v }) => (
        <tr key={n}><th scope="row">{n}</th><td><span className="bar" style={{ width: `calc((100% - 4.5em) * ${v / max})` }} /><b>{v.toLocaleString(locale)}</b></td></tr>))}
      </tbody></table>
      <p className="note">{t(research.chart1Note)}</p>
    </figure>
  )
}
