<script setup lang="ts">
/**
 * Micro-copy that types itself in, one character at a time. Pure CSS, so it
 * runs from the first frame without waiting for hydration. Screen readers get
 * the whole string once; the per-character spans are hidden from them.
 */
const props = withDefaults(
  defineProps<{
    text: string
    /** Delay before the first character, in ms. */
    delay?: number
    /** Gap between characters, in ms. */
    step?: number
  }>(),
  { delay: 0, step: 15 },
)

const chars = computed(() => [...props.text])
</script>

<template>
  <span class="type-in">
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <span
        v-for="(char, i) in chars"
        :key="i"
        class="type-char"
        :style="{ animationDelay: `${delay + i * step}ms` }"
      >{{ char }}</span>
    </span>
  </span>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .type-char {
    animation: type-on 1ms linear both;
  }
}

@keyframes type-on {
  from {
    opacity: 0;
  }
}
</style>
