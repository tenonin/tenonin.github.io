import { useEffect, useMemo, useState } from 'react'
import { bench, frameSize, targets, type Frame } from '../../content/bench'
import { ui } from '../../content/ui'
import { useLanguage } from '../../i18n/LanguageProvider'
import { pixels as blank, resizeBox, type Box, type Gray } from '../../vision/image'
import { detect, searchStep } from '../../vision/match'
import { heat } from '../../vision/metrics'
import FrameBox from '../FrameBox'
import PixelCanvas from '../PixelCanvas'
import Slider from '../Slider'
import { usePixels } from '../usePixels'
import type { Answer, Question } from './search.worker'

const { width, height } = frameSize
const LIMIT = 50
type Search = Answer & { box: Box }

function picture(map: Gray) {
  const out = blank(map.width, map.height)
  map.data.forEach((v, i) => out.data.set(heat(v), i * 4))
  return out
}

export default function Detect({ frame }: { frame: Frame }) {
  const { t, locale } = useLanguage()
  const [box, setBox] = useState(frame.detect!)
  const [threshold, setThreshold] = useState(0.8)
  const [last, setLast] = useState<Search | null>(null)
  const pixels = usePixels(frame.src)

  // A busca pode levar centenas de milissegundos: roda fora da página e só quando a área para.
  useEffect(() => {
    if (!pixels) return
    let worker: Worker | null = null
    const timer = setTimeout(() => {
      worker = new Worker(new URL('./search.worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = ({ data }: MessageEvent<Answer>) => { setLast({ ...data, box }); worker?.terminate() }
      worker.postMessage({ pixels, box } satisfies Question)
    }, 120)
    return () => { clearTimeout(timer); worker?.terminate() }
  }, [pixels, box])

  const search = last?.box === box ? last : null
  const response = useMemo(() => search?.map && picture(search.map), [search])
  const matches = useMemo(() => search?.map ? detect(search.map, search.size, threshold) : [], [search, threshold])
  const number = (v: number) => v.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const percent = (v: number, of: number) => `${v * (search?.step ?? 1) / of * 100}%`
  const shown = matches.slice(0, LIMIT)

  return (
    <div className="bench-body">
      <div>
        <p className="help">{t(bench.detectHelp)}</p>
        <p className="targets">{t(bench.tryOn)} {targets.map(o => <button key={o.id} aria-pressed={o.box === box} onClick={() => { setBox(o.box); setThreshold(o.threshold) }}>{t(o.name)}</button>)}</p>
        <FrameBox src={frame.src} alt={frame.name} width={width} height={height} box={box} onBox={setBox}>
          {shown.slice(1).map(m => (
            <span className="match" key={`${m.x},${m.y}`} aria-hidden="true" style={{ left: percent(m.x, width), top: percent(m.y, height), width: percent(m.size, width), height: percent(m.size, height) }}><b>{number(m.score)}</b></span>))}
        </FrameBox>
        <Slider label={t(bench.size)} value={box.size} text={`${box.size} px`} min={16} max={160} step={4} onChange={v => setBox(resizeBox(box, v, width, height))} />
        <Slider label={t(bench.threshold)} value={threshold} text={number(threshold)} min={0.5} max={0.95} step={0.05} onChange={setThreshold} />
      </div>
      <div className="results">
        <figure>
          <div className="response" style={{ aspectRatio: `${width} / ${height}` }}>{response && <PixelCanvas pixels={response} label={t(bench.response)} />}</div>
          <figcaption>{t(bench.response)}<small>{t(bench.responseNote)}</small></figcaption>
        </figure>
        <div aria-live="polite">
          {!search ? <p>{t(bench.searching)}</p> : !search.map ? <p>{t(bench.flat)}</p> : <>
            <p><strong>{t(bench.found)}: {matches.length}</strong></p>
            <p className="scores">{shown.slice(0, 12).map(m => number(m.score)).join('  ')}{matches.length > 12 && ' …'}</p>
            <p><small>{t(bench.foundNote)} {matches.length > LIMIT && t(bench.capped)}</small></p></>}
        </div>
        <p><small><b>{t(ui.figure)} 1.</b> {t(bench.detectCaption)}{search?.step ?? searchStep(width, height, box.size)}</small></p>
      </div>
    </div>
  )
}
