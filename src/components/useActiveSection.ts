import { useEffect, useState } from 'react'

/** Id da seção que está sendo lida. A linha de leitura desce junto com a página, para a primeira e a última também contarem. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const update = () => {
      const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
        line = Math.max(120, progress * innerHeight)
      setActive(ids.filter(id => document.getElementById(id)!.getBoundingClientRect().top <= line).at(-1) ?? ids[0])
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [ids])
  return active
}
