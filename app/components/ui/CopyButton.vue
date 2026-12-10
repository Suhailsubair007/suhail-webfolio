<script setup lang="ts">
const props = defineProps<{ value: string }>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 2000)
  }
  catch {
    // Clipboard refused (permissions, insecure context): the address is still on the page.
  }
}

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <button type="button" class="copy-pill" @click="copy">
    <span aria-live="polite">{{ copied ? 'Copied ✓' : 'Copy the address' }}</span>
  </button>
</template>

<style scoped>
.copy-pill {
  display: inline-flex;
  align-items: center;
  height: 2.5rem;
  padding-inline: 1.25rem;
  border-radius: var(--radius-pill);
  background: var(--color-paper-ink);
  color: var(--color-paper);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition:
    transform 400ms var(--ease-out-expo),
    box-shadow 400ms var(--ease-out-expo);
}

.copy-pill:hover {
  transform: translate3d(0, -2px, 0);
  box-shadow: var(--acc-glow);
}
</style>
