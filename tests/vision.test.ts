import { describe, expect, it } from 'vitest'
import { crop, pixels, toGray, type Gray, type Pixels } from '../src/vision/image'
import { correlateRect, detect, overlap, suppress } from '../src/vision/match'
import { errorMap, psnr } from '../src/vision/metrics'
import { resize, sharpen, type Kernel } from '../src/vision/resize'
import cv from './opencv.json' // valores gerados com cv2.resize, cv2.PSNR e cv2.matchTemplate

const fromGray = (values: number[], size: number): Pixels => {
  const out = pixels(size, size)
  values.forEach((v, i) => out.data.set([v, v, v, 255], i * 4))
  return out
}
const red = (p: Pixels) => Array.from({ length: p.width * p.height }, (_, i) => p.data[i * 4])
const near = (actual: number[], expected: number[], by: number) =>
  expect(Math.max(...actual.map((v, i) => Math.abs(v - expected[i])))).toBeLessThanOrEqual(by)

describe('redimensionamento, comparado com o OpenCV', () => {
  const input = fromGray(cv.input, 16),
    small = fromGray(cv.down, 4)
  it('reduz 4 vezes com bicúbico', () => near(red(resize(input, 4, 4, 'bicubic')), cv.down, 1))
  it.each(['nearest', 'bilinear', 'bicubic'] as Kernel[])('amplia 4 vezes com %s', kernel => {
    const up = resize(small, 16, 16, kernel)
    near(red(up), cv[kernel as 'bicubic'], 1)
    expect(psnr(input, up)).toBeCloseTo(cv[`${kernel}Psnr` as 'bicubicPsnr'], 1)
  })
  it('não altera uma imagem lisa', () => {
    const flat = fromGray(Array(256).fill(120), 16)
    expect(red(resize(flat, 4, 4, 'bicubic'))).toEqual(Array(16).fill(120))
    expect(red(sharpen(flat))).toEqual(Array(256).fill(120))
  })
})

describe('métricas', () => {
  it('dá PSNR infinito para imagens iguais e o valor conhecido para erro constante', () => {
    const a = fromGray(Array(256).fill(100), 16),
      b = fromGray(Array(256).fill(110), 16)
    expect(psnr(a, a)).toBe(Infinity)
    expect(psnr(a, b)).toBeCloseTo(28.13, 2)
  })
  it('mostra preto onde não há erro', () => {
    const a = fromGray(cv.input, 16)
    expect(Math.max(...red(errorMap(a, a)))).toBe(0)
  })
})

describe('busca por modelo', () => {
  const gray: Gray = { width: 16, height: 16, data: Float32Array.from(cv.input) }
  it('calcula a mesma correlação que o OpenCV', () => {
    const map = correlateRect(gray, 6, 5, 5, 4)!
    expect([map.width, map.height]).toEqual([12, 13])
    near(Array.from(map.data), cv.ncc, 0.001)
    expect(map.data[5 * 12 + 6]).toBeCloseTo(1, 4)
  })
  it('recusa um modelo liso', () => {
    expect(correlateRect({ width: 8, height: 8, data: new Float32Array(64).fill(9) }, 0, 0, 4, 4)).toBeNull()
  })
  it('encontra cópias do modelo', () => {
    const data = new Float32Array(32 * 16)
    for (const x0 of [2, 20])
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) data[(y + 6) * 32 + x0 + x] = ((x * 7 + y * 13) % 11) * 20
    const found = detect(correlateRect({ width: 32, height: 16, data }, 2, 6, 5, 5)!, 5, 0.99)
    expect(found.map(m => [m.x, m.y]).sort((a, b) => a[0] - b[0])).toEqual([
      [2, 6],
      [20, 6],
    ])
  })
  it('mantém só o melhor de um grupo sobreposto', () => {
    const a = { x: 0, y: 0, size: 10, score: 0.8 },
      b = { x: 1, y: 1, size: 10, score: 0.9 },
      c = { x: 30, y: 0, size: 10, score: 0.7 }
    expect(overlap(a, c)).toBe(0)
    expect(suppress([a, b, c])).toEqual([b, c])
  })
  it('recorta e reduz a cinza', () => {
    const p = fromGray(cv.input, 16)
    expect(red(crop(p, { x: 3, y: 2, size: 2 }))).toEqual([cv.input[35], cv.input[36], cv.input[51], cv.input[52]])
    expect(toGray(p, 2).data[0]).toBeCloseTo((cv.input[0] + cv.input[1] + cv.input[16] + cv.input[17]) / 4, 3)
  })
})
