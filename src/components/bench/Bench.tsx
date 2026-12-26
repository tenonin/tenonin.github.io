import { useState } from 'react'
import { bench, frames } from '../../content/bench'
import { ui } from '../../content/ui'
import { useLanguage } from '../../i18n/LanguageProvider'
import Choice from '../Choice'
import Detect from './Detect'
import Restore from './Restore'

type Mode = 'restore' | 'detect'
const first: Record<Mode, string> = { restore: 'skyrim', detect: 'dead-cells' }

export default function Bench() {
  const { t } = useLanguage()
  const [mode, setMode] = useState<Mode>('restore')
  const [chosen, setChosen] = useState(first)
  const available = frames.filter(f => f[mode])
  const frame = available.find(f => f.id === chosen[mode])!
  const Experiment = mode === 'restore' ? Restore : Detect
  return (
    <section className="bench" aria-labelledby="bench-title">
      <div className="bench-bar">
        <h2 id="bench-title">{t(bench.title)}</h2>
        <Choice
          label={t(bench.mode)}
          value={mode}
          options={[
            { id: 'restore', name: t(bench.restore) },
            { id: 'detect', name: t(bench.detect) },
          ]}
          onChange={setMode}
        />
        {available.length > 1 && (
          <Choice
            label={t(bench.frame)}
            value={frame.id}
            options={available}
            onChange={id => setChosen({ ...chosen, [mode]: id })}
          />
        )}
      </div>
      <Experiment key={mode + frame.id} frame={frame} />
      {mode === 'restore' && (
        <p className="caption">
          <b>{t(ui.figure)} 1.</b> {t(bench.restoreCaption)} <a href="#saidas">{t(bench.seeModels)}</a>
        </p>
      )}
    </section>
  )
}
