<script setup lang="ts">
/** A date such as "11 Dec 2026" in a <time> element. Formatted in UTC so the server and browser agree. */
const props = defineProps<{ iso: string }>()

const label = computed(() =>
  new Date(`${props.iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }),
)
</script>

<template>
  <time :datetime="iso">{{ label }}</time>
</template>
