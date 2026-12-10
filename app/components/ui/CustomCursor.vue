<script setup lang="ts">
import { gsap } from 'gsap'

/**
 * Desktop cursor: a 10px dot that trails the pointer, grows into a 64px
 * "VIEW" disc over project media ([data-cursor="view"]) and swells slightly
 * over links. Difference blending keeps it visible on dark and paper alike.
 * Fine pointers only, and never under reduced motion; the native cursor is
 * hidden only while this one is active.
 */
const dot = useTemplateRef<HTMLElement>('dot')
const enabled = ref(false)
const mode = ref<'default' | 'link' | 'view'>('default')

let cleanup: (() => void) | undefined

onMounted(() => {
  const ok = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!ok) return
  enabled.value = true

  nextTick(() => {
    const el = dot.value
    if (!el) return
    document.documentElement.classList.add('has-cursor')

    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      x(event.clientX)
      y(event.clientY)
      const target = event.target as Element | null
      if (target?.closest('[data-cursor="view"]')) mode.value = 'view'
      else if (target?.closest('a, button, [role="button"]')) mode.value = 'link'
      else mode.value = 'default'
    }
    const onLeave = () => el.classList.add('is-hidden')
    const onEnter = () => el.classList.remove('is-hidden')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.documentElement.addEventListener('pointerenter', onEnter)

    cleanup = () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.removeEventListener('pointerenter', onEnter)
      document.documentElement.classList.remove('has-cursor')
    }
  })
})

onUnmounted(() => cleanup?.())
</script>

<template>
  <div
    v-if="enabled"
    ref="dot"
    aria-hidden="true"
    class="cursor pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
    :class="`is-${mode}`"
  >
    <span class="cursor-disc">
      <span class="cursor-label">View</span>
    </span>
  </div>
</template>

<style scoped>
.cursor {
  transition: opacity 200ms;
}

.cursor.is-hidden {
  opacity: 0;
}

.cursor-disc {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border-radius: 999px;
  background: #fff;
  transform: scale(calc(10 / 64));
  transition: transform 450ms var(--ease-out-expo);
}

.is-link .cursor-disc {
  transform: scale(calc(28 / 64));
}

.is-view .cursor-disc {
  transform: scale(1);
}

.cursor-label {
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #000;
  opacity: 0;
  transition: opacity 200ms;
}

.is-view .cursor-label {
  opacity: 1;
}
</style>

<style>
html.has-cursor,
html.has-cursor * {
  cursor: none !important;
}
</style>
