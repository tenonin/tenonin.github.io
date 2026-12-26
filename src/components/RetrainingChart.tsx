import type { CSSProperties } from 'react'
import { research, retraining } from '../content/research'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

const MIN = 25
const MAX = 45
const position = (value: number) => ((value - MIN) / (MAX - MIN)) * 100

export default function RetrainingChart({ figure }: { figure: number }) {
  const { t, locale } = useLanguage()
  const format = (value: number) => value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  return (
    <figure className="chart retrain">
      <figcaption>
        <b>
          {t(ui.figure)} {figure}.
        </b>{' '}
        {t(research.retrain)}
      </figcaption>
      <ul className="legend">
        <li>
          <i className="dot open" />
          {t(research.before)}
        </li>
        <li>
          <i className="dot" />
          {t(research.after)}
        </li>
      </ul>
      <table>
        <thead className="sr">
          <tr>
            <th>{t(research.dataset)}</th>
            <th>
              {t(research.before)}, {t(research.after)}
            </th>
          </tr>
        </thead>
        {retraining.map(({ dataset, models }) => (
          <tbody key={dataset}>
            <tr>
              <th colSpan={2} scope="rowgroup">
                {dataset}
              </th>
            </tr>
            {models.map(({ name, before, after }, i) => (
              <tr key={name} className={`m${i}`}>
                <th scope="row">{name}</th>
                <td>
                  <span
                    className="track"
                    aria-hidden="true"
                    style={
                      {
                        '--from': `${position(Math.min(before, after))}%`,
                        '--to': `${position(Math.max(before, after))}%`,
                        '--before': `${position(before)}%`,
                        '--after': `${position(after)}%`,
                      } as CSSProperties
                    }
                  >
                    <i className="span" />
                    <i className="dot open" />
                    <i className="dot" />
                  </span>
                  <b>
                    {format(before)} → {format(after)}
                  </b>
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="note">{t(research.retrainNote)}</p>
    </figure>
  )
}
