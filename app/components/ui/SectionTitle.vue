<script setup lang="ts">
import { gsap } from 'gsap'

/**
 * A giant section title (ABOUT / PRACTICE / WORK), cropped by the top edge of
 * its section so only the lower part shows, and revealed from the bottom
 * with a scrubbed clip-path as it scrolls in.
 */
withDefaults(
  defineProps<{
    text: string
    tone?: 'chrome' | 'ink'
  }>(),
  { tone: 'chrome' },
)

const el = useTemplateRef<HTMLElement>('el')

useGsap(el, () => {
  gsap.fromTo(
    el.value,
    { clipPath: 'inset(100% 0 0 0)' },
    {
      clipPath: 'inset(0% 0 0 0)',
      ease: 'none',
      scrollTrigger: {
        trigger: el.value,
        start: 'top 95%',
        end: 'top 35%',
        scrub: true,
      },
    },
  )
})
</script>

<template>
  <h2
    ref="el"
    class="section-title -mt-[0.28em] text-center font-display font-black uppercase"
    :class="tone === 'chrome' ? 'text-chrome' : 'text-paper-ink'"
  >
    {{ text }}
  </h2>
</template>

<style scoped>
.section-title {
  font-size: var(--text-section);
  line-height: var(--text-section--line-height);
  letter-spacing: var(--text-section--letter-spacing);
  white-space: nowrap;
}
</style>
