import type Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/*
 * Smooth scroll, with GSAP's ticker as the single clock. Smoothing only: the
 * wheel is never captured or snapped, so every gesture scrolls as far as the
 * visitor pushed it.
 *
 * Lenis is driven from gsap.ticker rather than its own requestAnimationFrame
 * loop, and every Lenis scroll event updates ScrollTrigger, so scrubbed
 * animations and the smoothed scroll position never drift apart.
 *
 * Only for a mouse or trackpad: touch screens keep their native scrolling
 * (Lenis does not smooth touch here anyway), so phones never download it.
 * Elsewhere it is imported after start-up, outside the entry bundle; until
 * it arrives the page simply scrolls natively.
 */
export default defineNuxtPlugin((nuxtApp) => {
  gsap.registerPlugin(ScrollTrigger)
  // Mobile browsers resize the viewport whenever their address bar shows or
  // hides. Recalculating every trigger then, mid-swipe, makes the page jump.
  ScrollTrigger.config({ ignoreMobileResize: true })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return

  let lenis: Lenis

  const tick = (time: number) => lenis.raf(time * 1000)

  import('lenis').then(({ default: LenisClass }) => {
    lenis = new LenisClass({
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
    })

    document.documentElement.style.scrollBehavior = 'auto'
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    nuxtApp.provide('lenis', lenis)
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
    })
  }
})
