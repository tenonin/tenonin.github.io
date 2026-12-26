import { useEffect, useState } from 'react'
import type { Pixels } from '../vision/image'

/** Pixels de uma imagem do próprio site: null enquanto ela carrega, `failed` se não der para ler. */
export function usePixels(src: string) {
  const [loaded, setLoaded] = useState<{ src: string; pixels: Pixels | null } | null>(null)
  useEffect(() => {
    let off = false
    const image = new Image()
    image.src = src
    image
      .decode()
      .then(() => {
        if (off) return
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const context = canvas.getContext('2d', { willReadFrequently: true })!
        context.drawImage(image, 0, 0)
        setLoaded({ src, pixels: context.getImageData(0, 0, canvas.width, canvas.height) })
      })
      .catch(() => {
        if (!off) setLoaded({ src, pixels: null })
      })
    return () => {
      off = true
    }
  }, [src])
  const current = loaded?.src === src ? loaded : null
  return { pixels: current?.pixels ?? null, failed: current !== null && !current.pixels }
}
