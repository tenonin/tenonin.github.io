import { useEffect, useRef, useState } from 'react'
import { psnr, research, scales } from '../content/research'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function PsnrChart({ figure }: { figure: number }) {
  const { t, locale } = useLanguage()
  const [hot, setHot] = useState<number | null>(null)
  const f = (v: number) => v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  // O desenho usa a largura real do cartão, para o texto ter o mesmo tamanho no celular e no computador.
  const svg = useRef<SVGSVGElement>(null)
  const [width, setWidth] = useState(400)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(Math.round(entry.contentRect.width), 200)))
    observer.observe(svg.current!)
    return () => observer.disconnect()
  }, [])
  const gap = (width - 105) / 2
  const x = (i: number) => 50 + i * gap,
    y = (v: number) => 210 - ((v - 15) / 20) * 190
  return (
    <figure className="chart">
      <figcaption>
        <b>
          {t(ui.figure)} {figure}.
        </b>{' '}
        {t(research.chart2)}
      </figcaption>
      <ul className="legend">
        {research.methods.map((m, i) => (
          <li key={i}>
            <i className={`k${i}`} />
            {t(m)}
          </li>
        ))}
      </ul>
      <svg ref={svg} viewBox={`0 0 ${width} 240`} aria-hidden="true" onPointerLeave={() => setHot(null)}>
        {[15, 20, 25, 30, 35].map(v => (
          <g key={v}>
            <line className="grid" x1="36" x2={width - 10} y1={y(v)} y2={y(v)} />
            <text x="28" y={y(v) + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {scales.map((k, i) => (
          <text key={k} x={x(i)} y="234" textAnchor="middle">
            {k}
          </text>
        ))}
        {hot !== null && <line className="cross" x1={x(hot)} x2={x(hot)} y1="20" y2="210" />}
        {psnr.map((s, i) => (
          <g key={i} className={`s${i}`}>
            <polyline points={s.map((v, j) => `${x(j)},${y(v)}`).join(' ')} />
            {s.map((v, j) => (
              <circle key={j} cx={x(j)} cy={y(v)} r="5" />
            ))}
          </g>
        ))}
        {psnr.map((s, i) => (
          <text key={i} className="val" x={x(hot ?? 2) + 11} y={y(s[hot ?? 2]) + (i > 0 && (hot ?? 2) === 2 ? 17 : -7)}>
            {f(s[hot ?? 2])}
          </text>
        ))}
        {[0, 1, 2].map(j => (
          <rect
            key={j}
            x={x(j) - gap / 2}
            y="0"
            width={gap}
            height="240"
            fill="transparent"
            onPointerEnter={() => setHot(j)}
          />
        ))}
      </svg>
      <div className="sr">
        <table>
          <caption>{t(research.chart2)}</caption>
          <thead>
            <tr>
              <th />
              {scales.map(k => (
                <th key={k}>{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {psnr.map((s, i) => (
              <tr key={i}>
                <th scope="row">{t(research.methods[i])}</th>
                {s.map((v, j) => (
                  <td key={j}>{f(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">{t(research.chart2Note)}</p>
    </figure>
  )
}
