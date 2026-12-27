import Bench from '../components/bench/Bench'
import OutputViewer from '../components/OutputViewer'
import Paper from '../components/Paper'
import PsnrChart from '../components/PsnrChart'
import RetrainingChart from '../components/RetrainingChart'
import SourcesChart from '../components/SourcesChart'
import { docs, insights, research as r } from '../content/research'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Research() {
  const { t } = useLanguage()
  const [dissertation, thesis] = docs
  return (
    <section id="tese" className="split">
      <h2>{t(ui.nav.tese)}</h2>
      <Bench />
      <div>
        <Paper doc={dissertation}>
          <OutputViewer />
          <div className="charts">
            <RetrainingChart figure={3} />
            <SourcesChart figure={4} />
          </div>
          <h4>{t(r.insights)}</h4>
          <dl className="insights">
            {insights.map(x => (
              <div key={x.h[0]}>
                <dt>{t(x.h)}</dt>
                <dd>{t(x.p)}</dd>
              </div>
            ))}
          </dl>
        </Paper>
        <Paper doc={thesis}>
          <div className="charts">
            <PsnrChart figure={5} />
          </div>
        </Paper>
      </div>
    </section>
  )
}
