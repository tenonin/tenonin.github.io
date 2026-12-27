import { useEffect, useState } from 'react'

/** Id da seção que está sendo lida: a última que passou do alto da tela ou, no fim da rolagem, a última da página. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const update = () => {
      const atEnd = scrollY > 0 && document.documentElement.scrollHeight - innerHeight - scrollY < 4,
        line = atEnd ? innerHeight : Math.min(320, innerHeight * 0.35)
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
