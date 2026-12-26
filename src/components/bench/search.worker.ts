import { toGray, type Box, type Gray, type Pixels } from '../../vision/image'
import { correlate, searchStep } from '../../vision/match'

/** O quadro vai uma vez só; depois, cada pergunta leva apenas a área. */
export type Question = { pixels: Pixels } | { box: Box }
/** `map` é null quando a área é lisa demais. `size` está na escala reduzida. */
export type Answer = { box: Box; size: number; step: number; map: Gray | null }

let pixels: Pixels | null = null
const scaled = new Map<number, Gray>()

addEventListener('message', ({ data }: MessageEvent<Question>) => {
  if ('pixels' in data) {
    pixels = data.pixels
    scaled.clear()
    return
  }
  if (!pixels) return
  const { box } = data,
    step = searchStep(pixels.width, pixels.height, box.size),
    size = Math.round(box.size / step)
  const gray = scaled.get(step) ?? toGray(pixels, step)
  scaled.set(step, gray)
  const x = Math.min(Math.round(box.x / step), gray.width - size),
    y = Math.min(Math.round(box.y / step), gray.height - size)
  postMessage({ box, size, step, map: correlate(gray, x, y, size) } satisfies Answer)
})
