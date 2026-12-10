/**
 * Which section is "current": the last one whose natural top has passed 45%
 * of the viewport. Measured against natural positions rather than with an
 * IntersectionObserver, because stacked sheets are sticky and a covered sheet
 * never actually leaves the viewport.
 */
export function useScrollSpy(ids: string[]) {
  const activeId = ref('')

  if (import.meta.server) return { activeId, lock: () => {} }

  let unlockAt = 0
  let tops: { id: string, top: number }[] = []
  let frame = 0
  let resizeObserver: ResizeObserver | undefined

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

  function measure() {
    tops = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
      .map(el => ({ id: el.id, top: naturalTop(el) }))
      .sort((a, b) => a.top - b.top)
    evaluate()
  }

  function evaluate() {
    if (Date.now() < unlockAt) return
    const line = window.scrollY + window.innerHeight * 0.45
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
    let current = ''
    for (const { id, top } of tops) {
      if (top <= line) current = id
    }
    if (atBottom && tops.length) current = tops.at(-1)!.id
    activeId.value = current
  }

  function onScroll() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(evaluate)
  }

  function lock(id: string) {
    activeId.value = id
    unlockAt = Date.now() + 1200
  }

  onMounted(() => {
    measure()
    resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onScopeDispose(() => {
    resizeObserver?.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
  })

  return { activeId, lock }
}
