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
  <button type="button" class="btn-secondary" @click="copy">
    <span aria-live="polite">{{ copied ? 'Copied' : 'Copy the address' }}</span>
  </button>
</template>
