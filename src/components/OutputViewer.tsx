import { useState } from 'react'
import { bench, outputFile, outputs, viewer } from '../content/bench'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import { resizeBox, type Box } from '../vision/image'
import Choice from './Choice'
import FrameBox from './FrameBox'
import NeedsScript from './NeedsScript'
import Slider from './Slider'
import { useNear } from './useNear'

/** Mesma região de duas saídas dos modelos, lado a lado. */
export default function OutputViewer() {
  const { t } = useLanguage()
  const [root, near] = useNear<HTMLElement>()
  const [dataset, setDataset] = useState(outputs.datasets[0])
  const [box, setBox] = useState(dataset.box)
  const [used, setUsed] = useState(false)
  const change = (next: Box) => {
    setUsed(true)
    setBox(next)
  }
  const [models, setModels] = useState(['hat-antes', 'hat-depois'])
  const { id, name, width, height } = dataset
  const labels = [t(viewer.left), t(viewer.right)]
  const choose = (next: string) => {
    const d = outputs.datasets.find(x => x.id === next)!
    setDataset(d)
    setBox(d.box)
  }
  return (
    <figure className="viewer" id="saidas" ref={root}>
      <h4>{t(viewer.title)}</h4>
      <NeedsScript />
      <div className="viewer-body">
        {models.map((model, side) => (
          <div className="side" key={side}>
            <select
              aria-label={labels[side]}
              value={model}
              onChange={e => setModels(models.map((m, i) => (i === side ? e.target.value : m)))}
            >
              {outputs.models.map(m => (
                <option key={m.id} value={m.id}>
                  {t(m.name)}
                </option>
              ))}
            </select>
            <div className="zoom">
              <img
                key={id + model}
                src={near ? outputFile(id, model) : undefined}
                width={width}
                height={height}
                alt={`${name}, ${t(outputs.models.find(m => m.id === model)!.name)}`}
                style={{
                  width: `${(width / box.size) * 100}%`,
                  transform: `translate(${(-box.x / width) * 100}%, ${(-box.y / height) * 100}%)`,
                }}
              />
            </div>
          </div>
        ))}
        <FrameBox
          src={near ? outputFile(id, 'mapa') : undefined}
          alt={name}
          width={width}
          height={height}
          box={box}
          onBox={change}
          hint={!used}
        />
        <div className="controls">
          <p>{t(viewer.help)}</p>
          <Choice label={t(viewer.dataset)} value={id} options={outputs.datasets} onChange={choose} />
          <Slider
            label={t(bench.size)}
            value={box.size}
            text={`${box.size} px`}
            min={160}
            max={800}
            step={40}
            onChange={v => change(resizeBox(box, v, width, height))}
          />
        </div>
      </div>
      <figcaption>
        <b>{t(ui.figure)} 2.</b> {t(viewer.caption)}
      </figcaption>
    </figure>
  )
}
