import { describe, expect, it } from 'vitest'
import { crop, pixels, type Pixels } from '../src/vision/image'
import { errorMap, psnr } from '../src/vision/metrics'
import { resize, sharpen, type Kernel } from '../src/vision/resize'
import cv from './opencv.json' // valores gerados com cv2.resize e cv2.PSNR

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
