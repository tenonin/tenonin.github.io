import { pixels, type Pixels } from './image'

export type Kernel = 'nearest' | 'bilinear' | 'bicubic'

// Mesmos núcleos do OpenCV (INTER_LINEAR e INTER_CUBIC, com a = -0,75).
// Como lá, reduzir não aplica filtro contra serrilhado.
const A = -0.75
function weight(kernel: Kernel, distance: number) {
  const d = Math.abs(distance)
  if (kernel === 'bilinear') return Math.max(0, 1 - d)
  if (d <= 1) return ((A + 2) * d - (A + 3)) * d * d + 1
  if (d < 2) return ((A * d - 5 * A) * d + 8 * A) * d - 4 * A
  return 0
}

/** Para cada posição de saída, `count` índices de entrada com seus pesos. */
function taps(from: number, to: number, kernel: Kernel) {
  const count = kernel === 'nearest' ? 1 : kernel === 'bilinear' ? 2 : 4
  const index = new Int32Array(to * count),
    weights = new Float64Array(to * count),
    scale = from / to
  for (let i = 0; i < to; i++) {
    const center = (i + 0.5) * scale - 0.5,
      first = Math.floor(center) - (count === 4 ? 1 : 0)
    for (let k = 0; k < count; k++) {
      const at = kernel === 'nearest' ? Math.floor(i * scale) : first + k
      index[i * count + k] = Math.min(Math.max(at, 0), from - 1)
      weights[i * count + k] = kernel === 'nearest' ? 1 : weight(kernel, center - at)
    }
  }
  return { count, index, weights }
}

export function resize(source: Pixels, width: number, height: number, kernel: Kernel): Pixels {
  const out = pixels(width, height)
  const columns = taps(source.width, width, kernel),
    rows = taps(source.height, height, kernel),
    { count } = rows
  const middle = new Float32Array(width * source.height * 3)
  for (let y = 0; y < source.height; y++)
    for (let x = 0; x < width; x++)
      for (let c = 0; c < 3; c++) {
        let sum = 0
        for (let k = x * count; k < (x + 1) * count; k++)
          sum += source.data[(y * source.width + columns.index[k]) * 4 + c] * columns.weights[k]
        middle[(y * width + x) * 3 + c] = sum
      }
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      for (let c = 0; c < 3; c++) {
        let sum = 0
        for (let k = y * count; k < (y + 1) * count; k++)
          sum += middle[(rows.index[k] * width + x) * 3 + c] * rows.weights[k]
        out.data[i + c] = sum
      }
      out.data[i + 3] = 255
    }
  return out
}

/** Máscara de nitidez: soma a diferença entre a imagem e sua versão borrada (média 3 por 3). */
export function sharpen(source: Pixels, amount = 1): Pixels {
  const { width, height, data } = source,
    out = pixels(width, height)
  const at = (x: number, y: number, c: number) =>
    data[(Math.min(Math.max(y, 0), height - 1) * width + Math.min(Math.max(x, 0), width - 1)) * 4 + c]
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      for (let c = 0; c < 3; c++) {
        let blur = 0
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) blur += at(x + dx, y + dy, c)
        out.data[i + c] = data[i + c] + amount * (data[i + c] - blur / 9)
      }
      out.data[i + 3] = 255
    }
  return out
}
