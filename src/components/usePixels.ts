import { useEffect, useState } from 'react'
import type { Pixels } from '../vision/image'

/** Pixels de uma imagem do próprio site, ou null enquanto ela carrega. */
export function usePixels(src: string) {
  const [loaded, setLoaded] = useState<{ src: string; pixels: Pixels } | null>(null)
  useEffect(() => {
    let off = false
    const image = new Image()
    image.src = src
    image.decode().then(() => {
      if (off) return
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth; canvas.height = image.naturalHeight
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      context.drawImage(image, 0, 0)
      setLoaded({ src, pixels: context.getImageData(0, 0, canvas.width, canvas.height) })
    }).catch(() => { /* sem a imagem, os painéis ficam vazios */ })
    return () => { off = true }
  }, [src])
  return loaded?.src === src ? loaded.pixels : null
}
