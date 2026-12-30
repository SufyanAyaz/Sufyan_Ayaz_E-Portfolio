import { useEffect } from 'react'
import Lenis from 'lenis'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
let lenis = null

// Eases mouse-wheel scrolling. Touch and trackpads keep their native feel.
export function useSmoothScroll() {
  useEffect(() => {
    if (still()) return
    lenis = new Lenis({ autoRaf: true, lerp: 0.11 })
    return () => { lenis.destroy(); lenis = null }
  }, [])
}
export const toTop = () => {
  lenis?.scrollTo(0, { immediate: true, force: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
}

// Run a state change as a soft crossfade where the browser supports it.
export function softly(update, kind = 'swap') {
  if (!document.startViewTransition || still()) return update()
  document.documentElement.dataset.move = kind
  const move = document.startViewTransition(update)
  move.finished.finally(() => delete document.documentElement.dataset.move)
}

// Sections drift in gently the first time they are reached.
export function useReveal(route) {
  useEffect(() => {
    const items = [...document.querySelectorAll('.drift')]
    if (still() || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px' })
    for (const el of items) {
      if (el.getBoundingClientRect().top > innerHeight * 0.92) { el.classList.add('wait'); io.observe(el) }
    }
    return () => io.disconnect()
  }, [route])
}
