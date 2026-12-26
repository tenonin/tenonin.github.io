/** Imagem RGBA, no mesmo formato do ImageData do navegador, sem depender dele. */
export type Pixels = { width: number; height: number; data: Uint8ClampedArray }
export type Gray = { width: number; height: number; data: Float32Array }
export type Box = { x: number; y: number; size: number }

export const pixels = (width: number, height: number): Pixels => ({
  width,
  height,
  data: new Uint8ClampedArray(width * height * 4),
})

export function crop(source: Pixels, { x, y, size }: Box): Pixels {
  const out = pixels(size, size)
  for (let row = 0; row < size; row++) {
    const start = ((y + row) * source.width + x) * 4
    out.data.set(source.data.subarray(start, start + size * 4), row * size * 4)
  }
  return out
}

/** Luminância média de blocos `step` por `step`. */
export function toGray(source: Pixels, step = 1): Gray {
  const width = Math.floor(source.width / step),
    height = Math.floor(source.height / step)
  const data = new Float32Array(width * height)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      let sum = 0
      for (let dy = 0; dy < step; dy++)
        for (let dx = 0; dx < step; dx++) {
          const i = ((y * step + dy) * source.width + x * step + dx) * 4
          sum += 0.299 * source.data[i] + 0.587 * source.data[i + 1] + 0.114 * source.data[i + 2]
        }
      data[y * width + x] = sum / (step * step)
    }
  return { width, height, data }
}

/** Leva a área para (x, y), em pixels inteiros e sem sair da imagem. */
export const moveBox = (box: Box, x: number, y: number, width: number, height: number): Box => ({
  size: box.size,
  x: Math.round(Math.min(Math.max(x, 0), width - box.size)),
  y: Math.round(Math.min(Math.max(y, 0), height - box.size)),
})

/** Muda o tamanho da área mantendo o centro, quando cabe. */
export const resizeBox = (box: Box, size: number, width: number, height: number) =>
  moveBox({ ...box, size }, box.x + (box.size - size) / 2, box.y + (box.size - size) / 2, width, height)
