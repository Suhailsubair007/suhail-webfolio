/**
 * A tab title with a tag that changes once after load:
 * "Suhail Subair · Full Stack Developer" → … → "Suhail Subair · Product Engineer".
 *
 * The server renders the final tag, so search engines and visitors without
 * JavaScript only see that. The cycle runs once, never loops, and is skipped
 * for reduced motion or a tab that opens in the background.
 */
export function useTabTag(name: string, tags: readonly string[], stepMs = 1600) {
  const last = tags.length - 1
  const index = ref(last)
  const timers: ReturnType<typeof setTimeout>[] = []

  onMounted(() => {
    if (last < 1 || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    index.value = 0
    for (let i = 1; i <= last; i++) {
      timers.push(setTimeout(() => (index.value = i), stepMs * i))
    }
  })

  onUnmounted(() => timers.forEach(clearTimeout))

  return computed(() => `${name} · ${tags[index.value]}`)
}
