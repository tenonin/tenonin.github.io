/** Imagem RGBA, no mesmo formato do ImageData do navegador, sem depender dele. */
export type Pixels = { width: number; height: number; data: Uint8ClampedArray }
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

/** Leva a área para (x, y), em pixels inteiros e sem sair da imagem. */
export const moveBox = (box: Box, x: number, y: number, width: number, height: number): Box => ({
  size: box.size,
  x: Math.round(Math.min(Math.max(x, 0), width - box.size)),
  y: Math.round(Math.min(Math.max(y, 0), height - box.size)),
})

/** Muda o tamanho da área mantendo o centro, quando cabe. */
export const resizeBox = (box: Box, size: number, width: number, height: number) =>
  moveBox({ ...box, size }, box.x + (box.size - size) / 2, box.y + (box.size - size) / 2, width, height)
