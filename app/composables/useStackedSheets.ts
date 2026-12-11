import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Where sheets stack. Keep in step with the `sheet` utility in main.css. */
const STACK_QUERY = '(min-width: 48rem) and (hover: hover) and (pointer: fine)'

/**
 * Stacked sheets: every [data-sheet] section is sticky, pinned by its bottom
 * edge, so the section after it slides up and over it. As the next sheet
 * arrives, the covered one recedes a little: it scales to .97 while a black
 * shade fades up over it. Both are compositor-only (transform and opacity);
 * a CSS filter here would repaint the whole tall section on every frame.
 *
 * A sheet taller than the viewport cannot simply stick at top: 0 — the rest
 * of its content would never scroll into view — so its top is set to
 * min(0, viewport − height): it scrolls normally, then holds once its last
 * line is on screen.
 *
 * Desktop only (STACK_QUERY). On touch screens the sections scroll in normal
 * flow, and nothing here runs.
 */
export function useStackedSheets(root: Readonly<Ref<HTMLElement | null>>) {
  let ctx: gsap.Context | undefined
  let observer: ResizeObserver | undefined
  let frame = 0
  let lastWidth = 0
  let mq: MediaQueryList | undefined
  const shades: HTMLElement[] = []

  function sheets() {
    return root.value ? [...root.value.querySelectorAll<HTMLElement>('[data-sheet]')] : []
  }

  function place() {
    for (const sheet of sheets()) {
      sheet.style.top = `${Math.min(0, window.innerHeight - sheet.offsetHeight)}px`
    }
  }

  // One re-measure per frame at most, however many observers fire.
  function schedule() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      place()
      ScrollTrigger.refresh()
    })
  }

  // A change of height alone is a browser bar showing or hiding, not a new
  // layout: ignore it rather than re-pin the sheets mid-scroll.
  function onResize() {
    if (window.innerWidth === lastWidth) return
    lastWidth = window.innerWidth
    schedule()
  }

  function setup() {
    const list = sheets()
    lastWidth = window.innerWidth
    place()

    observer = new ResizeObserver(schedule)
    for (const sheet of list) observer.observe(sheet)
    window.addEventListener('resize', onResize)

    if (prefersReducedMotion()) return
    gsap.registerPlugin(ScrollTrigger)

    ctx = gsap.context(() => {
      for (const sheet of list) {
        const next = sheet.nextElementSibling as HTMLElement | null
        const inner = sheet.querySelector<HTMLElement>('[data-sheet-inner]')
        if (!next || !inner) continue

        if (getComputedStyle(inner).position === 'static') inner.style.position = 'relative'
        const shade = document.createElement('div')
        shade.className = 'sheet-shade'
        shade.setAttribute('aria-hidden', 'true')
        inner.append(shade)
        shades.push(shade)

        // Only once the next sheet is genuinely covering this one.
        const scrollTrigger = { trigger: next, start: 'top 55%', end: 'top top', scrub: true }
        gsap.fromTo(inner, { scale: 1 }, { scale: 0.97, ease: 'none', scrollTrigger })
        gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.3, ease: 'none', scrollTrigger })
      }
    }, root.value!)
  }

  function teardown() {
    cancelAnimationFrame(frame)
    observer?.disconnect()
    observer = undefined
    window.removeEventListener('resize', onResize)
    ctx?.revert()
    ctx = undefined
    shades.splice(0).forEach(shade => shade.remove())
    for (const sheet of sheets()) sheet.style.top = ''
  }

  function onQueryChange() {
    teardown()
    if (mq?.matches) setup()
    ScrollTrigger.refresh()
  }

  onMounted(() => {
    if (!root.value) return
    mq = window.matchMedia(STACK_QUERY)
    mq.addEventListener('change', onQueryChange)
    if (mq.matches) setup()
  })

  onUnmounted(() => {
    mq?.removeEventListener('change', onQueryChange)
    teardown()
  })
}
