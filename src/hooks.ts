import { useEffect, useState } from 'react'
import type React from 'react'

export type Theme = 'light' | 'dark'

const readTheme = (): Theme => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* storage blocked */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void }
    if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      doc.startViewTransition(() => setTheme(next))
    } else {
      setTheme(next)
    }
  }

  return { theme, toggle }
}

/** Adds `.in` to every `.reveal` element once it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? h.scrollTop / max : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return p
}

export function useClock(timeZone: string) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone, hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15_000)
    return () => clearInterval(id)
  })
  return t
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

const finePointer = () =>
  typeof window !== 'undefined' &&
  matchMedia('(pointer: fine)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches

/** 3D tilt + glare position for a card. Spread the returned handlers on the element. */
export function tilt(max = 8) {
  return {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      if (!finePointer()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
      el.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    },
  }
}

/** Element drifts toward the cursor while hovered. */
export function magnetic(strength = 0.3) {
  return {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      if (!finePointer()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      e.currentTarget.style.transform = ''
    },
  }
}

/** Global pointer position as CSS vars (--px/--py) for the spotlight + custom cursor. */
export function usePointer() {
  useEffect(() => {
    if (!finePointer()) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const ring = document.querySelector<HTMLElement>('.cursor-ring')
    const dot = document.querySelector<HTMLElement>('.cursor-dot')
    let tx = innerWidth / 2, ty = innerHeight / 2, rx = tx, ry = ty, raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      root.style.setProperty('--px', `${tx}px`)
      root.style.setProperty('--py', `${ty}px`)
      if (dot) dot.style.transform = `translate(${tx}px, ${ty}px)`
      const t = e.target as HTMLElement
      root.classList.toggle('cursor-hover', !!t.closest('a, button, .tilt'))
    }
    const loop = () => {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    addEventListener('pointermove', move)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); root.classList.remove('has-cursor') }
  }, [])
}

/** Counts up from 0 to `to` once the element is visible. */
export function useCountUp(to: number, ms = 1600) {
  const [n, setN] = useState(0)
  const [el, setEl] = useState<HTMLElement | null>(null)
  useEffect(() => {
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / ms)
        setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [el, to, ms])
  return [n, setEl] as const
}

/** Cycles through words every `ms`. */
export function useRotator(count: number, ms = 2600) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % count), ms)
    return () => clearInterval(id)
  }, [count, ms])
  return i
}
