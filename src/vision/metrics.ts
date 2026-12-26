import { pixels, type Pixels } from './image'

/** PSNR em dB sobre os três canais de cor. Infinito quando as imagens são iguais. */
export function psnr(a: Pixels, b: Pixels) {
  let sum = 0
  for (let i = 0; i < a.data.length; i++) if (i % 4 !== 3) sum += (a.data[i] - b.data[i]) ** 2
  const mse = sum / (a.width * a.height * 3)
  return mse === 0 ? Infinity : 10 * Math.log10(255 ** 2 / mse)
}

/** Erro médio por pixel, do preto (0) ao amarelo (`limit` níveis ou mais). */
export function errorMap(a: Pixels, b: Pixels, limit = 64): Pixels {
  const out = pixels(a.width, a.height)
  for (let i = 0; i < a.data.length; i += 4) {
    const error =
      (Math.abs(a.data[i] - b.data[i]) +
        Math.abs(a.data[i + 1] - b.data[i + 1]) +
        Math.abs(a.data[i + 2] - b.data[i + 2])) /
      3
    out.data.set(heat(error / limit), i)
  }
  return out
}

export function heat(value: number): [number, number, number, number] {
  const v = Math.min(Math.max(value, 0), 1)
  return [255 * v, 214 * v, 10 * v, 255]
}
