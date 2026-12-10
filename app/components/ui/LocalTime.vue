<script setup lang="ts">
/**
 * Live local time, e.g. "KOCHI 23:44 IST". Rendered only after mount: the
 * page is prerendered, so a server-side time would be stale and would not
 * match the client during hydration.
 */
const props = defineProps<{
  city: string
  timeZone: string
  zoneLabel: string
}>()

const parts = ref<{ hours: string, minutes: string } | null>(null)
let timer: ReturnType<typeof setInterval> | undefined

function update() {
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: props.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())

  parts.value = {
    hours: formatted.find(part => part.type === 'hour')?.value ?? '--',
    minutes: formatted.find(part => part.type === 'minute')?.value ?? '--',
  }
}

onMounted(() => {
  update()
  timer = setInterval(update, 10_000)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <span class="tabular inline-flex items-baseline gap-2">
    <span>{{ city }}</span>
    <time v-if="parts" class="font-mono text-fg">
      {{ parts.hours }}<span class="blink" aria-hidden="true">:</span><span class="sr-only">:</span>{{ parts.minutes }}
    </time>
    <span v-else class="font-mono text-fg" aria-hidden="true">--:--</span>
    <span>{{ zoneLabel }}</span>
  </span>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .blink {
    animation: blink 1s steps(1) infinite;
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>
