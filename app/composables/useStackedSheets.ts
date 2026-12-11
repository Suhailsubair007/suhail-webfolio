import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Stacked sheets: every [data-sheet] section is sticky, pinned by its bottom
 * edge, so the section after it slides up and over it. As the next sheet
 * arrives, the covered one recedes a little (scale .97, 70% brightness).
 *
 * A sheet taller than the viewport cannot simply stick at top: 0 — the rest
 * of its content would never scroll into view — so its top is set to
 * min(0, viewport − height): it scrolls normally, then holds once its last
 * line is on screen.
 */
export function useStackedSheets(root: Readonly<Ref<HTMLElement | null>>) {
  let observer: ResizeObserver | undefined
  let ctx: gsap.Context | undefined
  let onResize: (() => void) | undefined

  function place(sheets: HTMLElement[]) {
    for (const sheet of sheets) {
      sheet.style.top = `${Math.min(0, window.innerHeight - sheet.offsetHeight)}px`
    }
  }

  onMounted(() => {
    if (!root.value) return
    const sheets = [...root.value.querySelectorAll<HTMLElement>('[data-sheet]')]
    const update = () => {
      place(sheets)
      ScrollTrigger.refresh()
    }

    place(sheets)
    observer = new ResizeObserver(update)
    for (const sheet of sheets) observer.observe(sheet)
    onResize = update
    window.addEventListener('resize', onResize)

    if (prefersReducedMotion()) return
    gsap.registerPlugin(ScrollTrigger)

    ctx = gsap.context(() => {
      for (const sheet of sheets) {
        const next = sheet.nextElementSibling as HTMLElement | null
        const inner = sheet.querySelector<HTMLElement>('[data-sheet-inner]')
        if (!next || !inner) continue
        // Explicit start: from `filter: none` GSAP would begin at brightness 0.
        gsap.fromTo(inner, { scale: 1, filter: 'brightness(1)' }, {
          scale: 0.97,
          filter: 'brightness(0.7)',
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            // Only once the next sheet is genuinely covering this one.
            start: 'top 55%',
            end: 'top top',
            scrub: true,
          },
        })
      }
    }, root.value)
  })

  onUnmounted(() => {
    observer?.disconnect()
    if (onResize) window.removeEventListener('resize', onResize)
    ctx?.revert()
  })
}
