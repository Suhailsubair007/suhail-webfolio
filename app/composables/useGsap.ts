import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function prefersReducedMotion() {
  return import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Runs GSAP setup after mount inside a gsap.context scoped to `scope`, and
 * reverts it on unmount. Skipped entirely under reduced motion, so every
 * scroll effect falls back to the static layout.
 */
export function useGsap(
  scope: Readonly<Ref<HTMLElement | null>>,
  setup: (self: gsap.Context) => void,
) {
  let ctx: gsap.Context | undefined

  onMounted(() => {
    if (prefersReducedMotion() || !scope.value) return
    gsap.registerPlugin(ScrollTrigger)
    ctx = gsap.context(setup, scope.value)
  })

  onUnmounted(() => ctx?.revert())
}
