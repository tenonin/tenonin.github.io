import type { Box, Gray } from './image'

export type Match = Box & { score: number }

/**
 * Correlação cruzada normalizada (TM_CCOEFF_NORMED do OpenCV).
 * Devolve um mapa com um valor de -1 a 1 por posição do modelo, ou null se ele for liso demais.
 */
export function correlate(image: Gray, x0: number, y0: number, size: number): Gray | null {
  return correlateRect(image, x0, y0, size, size)
}

export function correlateRect(image: Gray, x0: number, y0: number, w: number, h: number): Gray | null {
  const n = w * h,
    template = new Float32Array(n)
  let mean = 0
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) mean += template[y * w + x] = image.data[(y0 + y) * image.width + x0 + x]
  mean /= n
  let energy = 0
  for (let i = 0; i < n; i++) {
    template[i] -= mean
    energy += template[i] ** 2
  }
  if (energy / n < 4) return null

  // Tabelas de soma acumulada: média e variância de qualquer janela em tempo constante.
  const W = image.width + 1,
    sum = new Float64Array(W * (image.height + 1)),
    square = new Float64Array(sum.length)
  for (let y = 1; y <= image.height; y++)
    for (let x = 1; x < W; x++) {
      const v = image.data[(y - 1) * image.width + x - 1],
        i = y * W + x
      sum[i] = v + sum[i - 1] + sum[i - W] - sum[i - W - 1]
      square[i] = v * v + square[i - 1] + square[i - W] - square[i - W - 1]
    }
  const area = (t: Float64Array, x: number, y: number) =>
    t[(y + h) * W + x + w] - t[y * W + x + w] - t[(y + h) * W + x] + t[y * W + x]

  const width = image.width - w + 1,
    height = image.height - h + 1,
    data = new Float32Array(width * height)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const variance = area(square, x, y) - area(sum, x, y) ** 2 / n
      if (variance / n < 1) continue
      let dot = 0
      for (let ty = 0; ty < h; ty++) {
        const row = (y + ty) * image.width + x,
          trow = ty * w
        for (let tx = 0; tx < w; tx++) dot += image.data[row + tx] * template[trow + tx]
      }
      data[y * width + x] = dot / Math.sqrt(variance * energy)
    }
  return { width, height, data }
}

/** Sobreposição entre dois quadrados: interseção sobre união. */
export function overlap(a: Box, b: Box) {
  const w = Math.min(a.x + a.size, b.x + b.size) - Math.max(a.x, b.x)
  const h = Math.min(a.y + a.size, b.y + b.size) - Math.max(a.y, b.y)
  if (w <= 0 || h <= 0) return 0
  return (w * h) / (a.size ** 2 + b.size ** 2 - w * h)
}

/** Supressão de não máximos: fica o melhor resultado de cada grupo sobreposto. */
export function suppress(matches: Match[], limit = 0.3) {
  const kept: Match[] = []
  for (const m of [...matches].sort((a, b) => b.score - a.score))
    if (kept.every(k => overlap(k, m) <= limit)) kept.push(m)
  return kept
}

/** Máximos locais do mapa acima do limiar, já sem sobreposição. */
export function detect(map: Gray, size: number, threshold: number): Match[] {
  const found: Match[] = []
  const at = (x: number, y: number) =>
    x < 0 || y < 0 || x >= map.width || y >= map.height ? -1 : map.data[y * map.width + x]
  for (let y = 0; y < map.height; y++)
    for (let x = 0; x < map.width; x++) {
      const score = at(x, y)
      if (score < threshold) continue
      if (score >= at(x - 1, y) && score >= at(x + 1, y) && score >= at(x, y - 1) && score >= at(x, y + 1))
        found.push({ x, y, size, score })
    }
  return suppress(found)
}

/** Redução da imagem que mantém a busca rápida para um modelo de `size` pixels. */
export function searchStep(width: number, height: number, size: number, budget = 1.6e8) {
  for (let step = 2; ; step++) if ((width / step) * (height / step) * (size / step) ** 2 <= budget) return step
}
