import { useEffect, useState } from 'react'

/** Degrau de 0 a `steps - 1` conforme a rolagem. Os primeiros degraus são mais curtos, para a mudança aparecer logo. */
export function useScrollLevel(steps: number) {
  const [level, setLevel] = useState(0)
  useEffect(() => {
    const update = () => {
      const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
      setLevel(Math.min(steps - 1, Math.floor(Math.sqrt(Math.max(0, progress)) * steps)))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [steps])
  return level
}
