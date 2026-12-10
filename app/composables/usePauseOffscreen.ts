/**
 * Marks an element with `data-offscreen` while it is out of view, so looping
 * CSS animations inside it can pause (`[data-offscreen] … { animation-play-
 * state: paused }`) instead of running off screen and costing battery.
 */
export function usePauseOffscreen(target: Readonly<Ref<HTMLElement | null>>) {
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const el = target.value
    if (!el || !('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute('data-offscreen', !entry?.isIntersecting)
    })
    observer.observe(el)
  })

  onUnmounted(() => observer?.disconnect())
}
