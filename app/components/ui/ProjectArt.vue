<script setup lang="ts">
/**
 * Typographic cover for a project, until real screenshots exist: the
 * project's own two-stop palette, a faint grid and the name set large.
 * Colour comes from the content; the chrome around it stays monochrome.
 */
const props = defineProps<{
  name: string
  palette: [string, string]
  caption?: string
}>()

const background = computed(() =>
  `radial-gradient(90% 80% at 20% 15%, rgb(255 255 255 / 0.16), transparent 55%), linear-gradient(150deg, ${props.palette[0]}, ${props.palette[1]})`,
)
</script>

<template>
  <div class="art absolute inset-0 flex flex-col justify-between overflow-hidden p-5 md:p-7" :style="{ background }">
    <div aria-hidden="true" class="art-grid pointer-events-none absolute inset-0" />
    <span v-if="caption" class="micro relative text-white/70">{{ caption }}</span>
    <p class="art-name relative font-display font-black lowercase text-white">
      {{ name }}
    </p>
  </div>
</template>

<style scoped>
.art-grid {
  opacity: 0.08;
  background-image:
    linear-gradient(to right, #fff 1px, transparent 1px),
    linear-gradient(to bottom, #fff 1px, transparent 1px);
  background-size: 2.5rem 2.5rem;
  mask-image: radial-gradient(80% 80% at 30% 30%, #000, transparent);
}

.art-name {
  font-size: clamp(2.25rem, 5vw, 4.5rem);
  line-height: 0.88;
  letter-spacing: -0.05em;
}
</style>
