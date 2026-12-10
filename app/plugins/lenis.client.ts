import type Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/*
 * Smooth scroll, with GSAP's ticker as the single clock.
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

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return

  let lenis: Lenis

  /*
   * Section snap, on pages that mark sections with [data-snap].
   *
   * One wheel gesture moves one section. A section taller than the screen
   * scrolls normally inside, but the gesture that would carry past its edge
   * stops at the edge instead; the next gesture then glides to the next
   * section (or, going up, to the last screen of the previous one).
   *
   * Events that arrive while gliding, and the trackpad momentum that trails
   * a gesture, are swallowed so a flick lands and stays. A new gesture ends
   * the hold: either the wheel went quiet for a moment, or the delta jumped
   * up (a fresh swipe on top of fading momentum). The glide lock expires on
   * a timer rather than on Lenis' onComplete, which never fires when the
   * glide is interrupted (a nav click, the keyboard, the scrollbar).
   */
  const QUIET_MS = 160
  const TOLERANCE = 30
  const ease = (t: number) => 1 - Math.pow(1 - t, 4)

  let glideUntil = 0
  let holding = false
  let lastWheel = 0
  let lastAbs = 0
  let points: number[] = []

  const snapPoints = () =>
    [...document.querySelectorAll<HTMLElement>('[data-snap]')].map(naturalTop).sort((a, b) => a - b)

  /** Starts a glide; false when there is nowhere to go (already there). */
  function glide(to: number, duration = 1.1) {
    const target = Math.min(Math.max(0, to), lenis.limit)
    if (Math.abs(target - lenis.animatedScroll) < 2) return false
    glideUntil = performance.now() + duration * 1000
    holding = true
    lenis.scrollTo(target, { duration, easing: ease, force: true })
    return true
  }

  function snapGate({ deltaY, event }: { deltaY: number, event: Event }) {
    if (event.type !== 'wheel' || !deltaY || (event as WheelEvent).ctrlKey) return true
    if (lenis.isStopped) return true

    // Lenis returns early on `false` without cancelling the event, so the
    // browser would still scroll natively; swallowed events are cancelled here.
    const swallow = () => {
      if (event.cancelable) event.preventDefault()
      return false
    }

    const now = performance.now()
    const abs = Math.abs(deltaY)
    const quiet = now - lastWheel >= QUIET_MS
    const surge = abs > 12 && abs > lastAbs * 1.8
    const newGesture = quiet || surge
    lastWheel = now
    lastAbs = abs

    if (now < glideUntil) return swallow()
    if (holding && !newGesture) return swallow()
    holding = false

    if (newGesture || !points.length) points = snapPoints()
    if (points.length < 2) return true

    const y = lenis.animatedScroll
    const vh = window.innerHeight
    let i = 0
    for (let k = 0; k < points.length; k++) {
      if (points[k]! <= y + TOLERANCE) i = k
    }
    const top = points[i]!
    const next = points[i + 1]
    const prev = points[i - 1]

    if (deltaY > 0) {
      if (next === undefined) return true
      const edge = next - vh // the last position that shows only this section
      if (y >= edge - 2) return glide(next) ? swallow() : true
      if (lenis.targetScroll + deltaY > edge) return glide(edge, 0.6) ? swallow() : true
      return true
    }

    if (y <= top + 2) {
      if (prev === undefined) return true
      return glide(Math.max(prev, top - vh)) ? swallow() : true
    }
    if (lenis.targetScroll + deltaY < top) return glide(top, 0.6) ? swallow() : true
    return true
  }

  const tick = (time: number) => lenis.raf(time * 1000)

  import('lenis').then(({ default: LenisClass }) => {
    lenis = new LenisClass({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      virtualScroll: snapGate,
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
