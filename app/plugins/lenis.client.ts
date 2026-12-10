import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/*
 * Smooth scroll, with GSAP's ticker as the single clock.
 *
 * Lenis is driven from gsap.ticker rather than its own requestAnimationFrame
 * loop, and every Lenis scroll event updates ScrollTrigger, so scrubbed
 * animations and the smoothed scroll position never drift apart.
 */
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger)

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
    syncTouch: false,
  })

  document.documentElement.style.scrollBehavior = 'auto'

  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  nuxtApp.provide('lenis', lenis)

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    })
  }
})
