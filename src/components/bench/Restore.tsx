import { useEffect, useMemo, useState } from 'react'
import { bench, frameSize, type Frame, type Method } from '../../content/bench'
import { useLanguage } from '../../i18n/LanguageProvider'
import { crop, resizeBox, type Box } from '../../vision/image'
import { errorMap, psnr } from '../../vision/metrics'
import { resize, sharpen } from '../../vision/resize'
import FrameBox from '../FrameBox'
import PixelCanvas from '../PixelCanvas'
import Slider from '../Slider'
import { usePixels } from '../usePixels'

const SCALE = 4
const methods: Method[] = ['nearest', 'bilinear', 'bicubic', 'sharp']
const { width, height } = frameSize

type Props = { frame: Frame; hint: boolean; onUse: () => void }

export default function Restore({ frame, hint, onUse }: Props) {
  const { t, locale } = useLanguage()
  const [box, setBox] = useState(frame.restore)
  const change = (next: Box) => {
    onUse()
    setBox(next)
  }
  const [method, setMethod] = useState<Method>('bicubic')
  const { pixels, failed } = usePixels(frame.src)

  const result = useMemo(() => {
    if (!pixels) return null
    const original = crop(pixels, box),
      n = box.size
    const small = resize(original, n / SCALE, n / SCALE, 'bicubic')
    const bicubic = resize(small, n, n, 'bicubic')
    const images = {
      nearest: resize(small, n, n, 'nearest'),
      bilinear: resize(small, n, n, 'bilinear'),
      bicubic,
      sharp: sharpen(bicubic),
    }
    return { original, images, scores: methods.map(m => psnr(original, images[m])) }
  }, [pixels, box])
  const error = useMemo(() => result && errorMap(result.original, result.images[method]), [result, method])
  const format = (v: number) =>
    Number.isFinite(v) ? v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' dB' : '∞'
  const name = t(bench.methods[method])

  // Leitor de tela: anuncia o resultado só quando a área para de se mover.
  const summary = result ? `${name}, ${t(bench.psnr)}: ${format(result.scores[methods.indexOf(method)])}` : ''
  const [announced, setAnnounced] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => setAnnounced(summary), 600)
    return () => clearTimeout(timer)
  }, [summary])

  return (
    <div className="bench-body">
      <div>
        <p className="help" role={failed ? 'alert' : undefined}>
          {t(failed ? bench.failed : bench.restoreHelp)}
        </p>
        <FrameBox src={frame.src} alt={frame.name} width={width} height={height} box={box} onBox={change} hint={hint} />
        <Slider
          label={t(bench.size)}
          value={box.size}
          text={`${box.size} px`}
          min={64}
          max={256}
          step={32}
          onChange={v => change(resizeBox(box, v, width, height))}
        />
      </div>
      <div className="panels">
        <figure>
          {result ? <PixelCanvas pixels={result.original} label={t(bench.original)} /> : <span className="pixels" />}
          <figcaption>{t(bench.original)}</figcaption>
        </figure>
        <figure>
          {result ? <PixelCanvas pixels={result.images[method]} label={name} /> : <span className="pixels" />}
          <figcaption>{name}</figcaption>
        </figure>
        <figure>
          {error ? <PixelCanvas pixels={error} label={t(bench.error)} /> : <span className="pixels" />}
          <figcaption>
            {t(bench.error)}
            <small>{t(bench.errorNote)}</small>
          </figcaption>
        </figure>
        <fieldset className="methods">
          <legend>{t(bench.psnr)}</legend>
          {methods.map((m, i) => (
            <label key={m}>
              <input type="radio" name="method" checked={m === method} onChange={() => setMethod(m)} />
              <span>{t(bench.methods[m])}</span>
              <b>{result ? format(result.scores[i]) : '–'}</b>
            </label>
          ))}
        </fieldset>
        <p className="sr" role="status">
          {announced}
        </p>
      </div>
    </div>
  )
}
