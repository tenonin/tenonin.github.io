import { useEffect, useRef } from 'react'
import type { Pixels } from '../vision/image'

export default function PixelCanvas({ pixels, label }: { pixels: Pixels; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      context = canvas.getContext('2d')!
    canvas.width = pixels.width
    canvas.height = pixels.height
    const image = context.createImageData(pixels.width, pixels.height)
    image.data.set(pixels.data)
    context.putImageData(image, 0, 0)
  }, [pixels])
  return <canvas className="pixels" ref={ref} role="img" aria-label={label} />
}
