import { useId, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { bench } from '../content/bench'
import { useLanguage } from '../i18n/LanguageProvider'
import { useNear } from './useNear'
import { moveBox, type Box } from '../vision/image'

type Props = {
  src?: string
  alt: string
  width: number
  height: number
  box: Box
  onBox: (box: Box) => void
  /** Mostra o aviso para arrastar, até o primeiro uso. */
  hint: boolean
  children?: ReactNode
}

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

/** Imagem com uma área quadrada que se move com mouse, toque ou teclado. */
export default function FrameBox({ src, alt, width, height, box, onBox, hint, children }: Props) {
  const { t } = useLanguage()
  const help = useId()
  const [root, seen] = useNear<HTMLDivElement>('-80px')
  const grab = useRef<{ x: number; y: number } | null>(null)
  const dragged = useRef(false)

  const locate = (e: { clientX: number; clientY: number }) => {
    const r = root.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * width, y: ((e.clientY - r.top) / r.height) * height }
  }
  const move = (x: number, y: number) => onBox(moveBox(box, x, y, width, height))
  const center = (p: { x: number; y: number }) => move(p.x - box.size / 2, p.y - box.size / 2)

  const down = (e: PointerEvent) => {
    const onSquare = (e.target as Element).closest('.selection')
    dragged.current = false
    // No toque, só o quadrado arrasta: o resto da imagem continua rolando a página.
    if (e.button || (!onSquare && e.pointerType !== 'mouse')) return
    const p = locate(e)
    grab.current = onSquare ? { x: p.x - box.x, y: p.y - box.y } : { x: box.size / 2, y: box.size / 2 }
    dragged.current = true
    root.current!.setPointerCapture(e.pointerId)
    if (!onSquare) center(p)
  }
  const drag = (e: PointerEvent) => {
    if (!grab.current) return
    const p = locate(e)
    move(p.x - grab.current.x, p.y - grab.current.y)
  }
  const key = (e: KeyboardEvent) => {
    const step = arrows[e.key]
    if (!step) return
    e.preventDefault()
    const by = Math.round(width / (e.shiftKey ? 20 : 170))
    move(box.x + step[0] * by, box.y + step[1] * by)
  }
  const percent = (value: number, of: number) => `${(value / of) * 100}%`
  return (
    <div
      className="frame"
      ref={root}
      style={{ aspectRatio: `${width} / ${height}` }}
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={() => {
        grab.current = null
      }}
      onPointerCancel={() => {
        grab.current = null
      }}
      onClick={e => {
        if (!dragged.current) center(locate(e))
      }}
    >
      <img src={src} alt={alt} width={width} height={height} draggable={false} />
      {children}
      <div
        className={hint && seen ? 'selection invite' : 'selection'}
        tabIndex={0}
        role="application"
        aria-label={`${t(bench.box)}: x ${box.x}, y ${box.y}`}
        aria-describedby={help}
        onKeyDown={key}
        style={{
          left: percent(box.x, width),
          top: percent(box.y, height),
          width: percent(box.size, width),
          height: percent(box.size, height),
        }}
      >
        {hint && (
          <span className="drag-hint" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M12 2v20M2 12h20M8.5 5.5 12 2l3.5 3.5M8.5 18.5 12 22l3.5-3.5M5.5 8.5 2 12l3.5 3.5M18.5 8.5 22 12l-3.5 3.5" />
            </svg>
            {t(bench.drag)}
          </span>
        )}
      </div>
      <span className="sr" id={help}>
        {t(bench.boxHelp)}
      </span>
    </div>
  )
}
