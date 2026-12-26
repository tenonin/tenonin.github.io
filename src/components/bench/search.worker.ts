import { toGray, type Box, type Gray, type Pixels } from '../../vision/image'
import { correlate, searchStep } from '../../vision/match'

export type Question = { pixels: Pixels; box: Box }
/** `map` é null quando a área é lisa demais. `size` está na escala reduzida. */
export type Answer = { size: number; step: number; map: Gray | null }

addEventListener('message', ({ data: { pixels, box } }: MessageEvent<Question>) => {
  const step = searchStep(pixels.width, pixels.height, box.size), size = Math.round(box.size / step), gray = toGray(pixels, step)
  const x = Math.min(Math.round(box.x / step), gray.width - size), y = Math.min(Math.round(box.y / step), gray.height - size)
  postMessage({ size, step, map: correlate(gray, x, y, size) } satisfies Answer)
})
