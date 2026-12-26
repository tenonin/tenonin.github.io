import { useEffect, useRef } from 'react'

// O nome é desenhado em blocos de baixa resolução; perto do cursor, os blocos ganham resolução.
const TILE = 40
const LEVELS = [1, 4, 8]
export default function NameCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1, raf = 0, dead = false, t0 = performance.now()
    let sets: HTMLCanvasElement[] = []
    let px = -999, py = -999, tx = -999, ty = -999, inside = false
    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 2)
      W = cv.clientWidth
      const words = W < 700 ? ['Lucas', 'Andrade', 'Tenório'] : ['Lucas Andrade', 'Tenório']
      const probe = document.createElement('canvas').getContext('2d')!
      const css = getComputedStyle(cv)
      const font = (s: number) => `800 ${s}px "Archivo Variable", sans-serif`
      probe.font = font(100)
      const widest = Math.max(...words.map(w => probe.measureText(w).width))
      const size = Math.min((W / widest) * 98, W < 700 ? 110 : 178)
      const lh = size * 0.94
      H = Math.ceil(lh * words.length + size * 0.2)
      cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr
      sets = LEVELS.map(f => {
        const c = document.createElement('canvas'), k = f === 1 ? dpr : 1 / f
        c.width = Math.ceil(W * k); c.height = Math.ceil(H * k)
        const x = c.getContext('2d')!; x.scale(k, k); x.fillStyle = css.color; x.font = font(size); x.textBaseline = 'alphabetic'
        words.forEach((w, i) => x.fillText(w, -size * 0.04, lh * (i + 1) - size * 0.1))
        return c
      })
    }
    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H)
      const intro = still ? 1 : Math.min((now - t0) / 1500, 1)
      const sweep = intro < 1 ? intro * (W + 400) - 200 : null
      for (let y = 0; y < H; y += TILE) for (let x = 0; x < W; x += TILE) {
        const cx = x + TILE / 2, cy = y + TILE / 2
        const d = sweep !== null ? Math.abs(cx - sweep) : Math.hypot(cx - px, cy - py)
        const n = still ? 0 : d < 110 ? 0 : d < 210 ? 1 : 2
        const s = sets[n], f = LEVELS[n], k = f === 1 ? dpr : 1 / f
        ctx.imageSmoothingEnabled = n === 0
        ctx.drawImage(s, x * k, y * k, TILE * k, TILE * k, x, y, TILE, TILE)
      }
    }
    const loop = (now: number) => {
      if (dead) return
      px += (tx - px) * 0.18; py += (ty - py) * 0.18
      draw(now)
      if (now - t0 < 1600 || Math.hypot(tx - px, ty - py) > 0.5) raf = requestAnimationFrame(loop); else raf = 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop) }
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top
      if (!inside) { px = tx; py = ty; inside = true }
      kick()
    }
    const leave = () => { inside = false; tx = ty = px = py = -999; kick() }
    const redo = () => { build(); draw(performance.now()) }
    document.fonts.load('800 100px "Archivo Variable"').finally(() => { if (!dead) { build(); t0 = performance.now(); kick() } })
    const ro = new ResizeObserver(() => { if (cv.clientWidth !== W && W) redo() }); ro.observe(cv)
    const mq = matchMedia('(prefers-color-scheme: dark)'); mq.addEventListener('change', redo)
    cv.addEventListener('pointermove', move); cv.addEventListener('pointerleave', leave)
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); mq.removeEventListener('change', redo); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerleave', leave) }
  }, [])
  return <canvas ref={ref} className="name" aria-hidden="true" />
}
