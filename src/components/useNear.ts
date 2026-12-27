import { useEffect, useRef, useState } from 'react'

/** Fica verdadeiro quando o elemento chega a essa distância da tela. */
export function useNear<T extends Element>(rootMargin = '300px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [rootMargin])
  return [ref, near] as const
}
