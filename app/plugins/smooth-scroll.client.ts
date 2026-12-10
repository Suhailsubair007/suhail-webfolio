/**
 * Document offset of an element at its natural position. Stacked sheets are
 * sticky, and a stuck sheet reports where it is pinned rather than where it
 * lives, so stickiness is switched off for the measurement and restored in
 * the same frame.
 */
function naturalTop(el: HTMLElement) {
  if (getComputedStyle(el).position !== 'sticky') {
    return el.getBoundingClientRect().top + window.scrollY
  }
  const { position, top: pinnedTop } = el.style
  el.style.position = 'static'
  const top = el.getBoundingClientRect().top + window.scrollY
  el.style.position = position
  el.style.top = pinnedTop
  return top
}

const LAND_GAP = 24

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToId(id: string) {
  const target = document.getElementById(id)
  if (!target) return false

  // Stop a little short, so a sheet's rounded top edge stays in view. The
  // bar hides while scrolling down, so it needs no offset of its own.
  const top = Math.max(0, naturalTop(target) - LAND_GAP)

  const lenis = (useNuxtApp() as { $lenis?: { scrollTo: (t: number, o?: object) => void } }).$lenis
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(top, { duration: 1.05 })
  }
  else {
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })

  return true
}

export default defineNuxtPlugin(() => {
  function onClick(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]')
    if (!(anchor instanceof HTMLAnchorElement)) return

    const id = anchor.getAttribute('href')?.slice(1)
    if (!id) return

    if (scrollToId(id)) {
      event.preventDefault()
      // Keep Vue Router's entries in history.state; replacing it with null
      // makes the router warn and lose its saved scroll position.
      history.replaceState({ ...history.state }, '', `#${id}`)
    }
  }

  document.addEventListener('click', onClick)
})
