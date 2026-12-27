import { useState } from 'react'
import { bench, frames } from '../../content/bench'
import { ui } from '../../content/ui'
import { useLanguage } from '../../i18n/LanguageProvider'
import Choice from '../Choice'
import NeedsScript from '../NeedsScript'
import Restore from './Restore'

export default function Bench() {
  const { t } = useLanguage()
  const [chosen, setChosen] = useState(frames[0].id)
  const [used, setUsed] = useState(false)
  const frame = frames.find(f => f.id === chosen)!
  return (
    <section className="bench" id="bancada" aria-labelledby="bench-title">
      <div className="bench-bar">
        <h3 id="bench-title">{t(bench.title)}</h3>
        <Choice label={t(bench.frame)} value={frame.id} options={frames} onChange={setChosen} />
      </div>
      <NeedsScript />
      <Restore key={frame.id} frame={frame} hint={!used} onUse={() => setUsed(true)} />
      <p className="caption">
        <b>{t(ui.figure)} 1.</b> {t(bench.restoreCaption)} <a href="#saidas">{t(bench.seeModels)}</a>
      </p>
    </section>
  )
}
