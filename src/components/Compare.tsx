import { useState, type CSSProperties } from 'react'
import { research } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Compare() {
  const { t } = useLanguage()
  const [v, setV] = useState(50)
  return (
    <figure className="compare-fig">
      <div className="compare" style={{ '--v': v + '%' } as CSSProperties}>
        <img src="media/skyrim-hr.jpg" alt="" width="1600" height="900" loading="lazy" />
        <img src="media/skyrim-lr.jpg" alt="" width="1600" height="900" loading="lazy" className="low" />
        <span className="tag l">480×270</span><span className="tag r">1920×1080</span><i />
        <input type="range" min="0" max="100" value={v} onChange={e => setV(+e.target.value)} aria-label={t(research.compare)} />
      </div>
      <figcaption>{t(research.compareText)}</figcaption>
    </figure>
  )
}
