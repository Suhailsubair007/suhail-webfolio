/**
 * Document offset of an element at its natural position. Stacked sheets are
 * sticky, and a stuck sheet reports where it is pinned rather than where it
 * lives, so stickiness is switched off for the measurement and restored in
 * the same frame.
 */
export function naturalTop(el: HTMLElement) {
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
