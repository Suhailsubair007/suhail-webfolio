<script setup lang="ts">
/**
 * The running head every home section opens with: an optional mark (About
 * uses the portrait), the section name set small in display type with a
 * one-line subtitle under it, an optional aside on the right, and a hairline
 * beneath.
 */
withDefaults(
  defineProps<{
    title: string
    subtitle: string
    tone?: 'dark' | 'paper'
    /** Id for the heading, so the section can be labelled by it. */
    headingId?: string
  }>(),
  { tone: 'dark', headingId: undefined },
)
</script>

<template>
  <header
    v-reveal
    class="flex flex-wrap items-center justify-between gap-6 border-b pb-6"
    :class="tone === 'paper' ? 'border-paper-ink/15' : 'border-line'"
  >
    <div class="flex items-center gap-4">
      <span v-if="$slots.mark" class="relative shrink-0">
        <slot name="mark" />
      </span>
      <div>
        <h2
          :id="headingId"
          class="font-display text-2xl leading-none font-black tracking-[-0.03em] lowercase"
          :class="tone === 'paper' ? 'text-paper-ink' : 'text-fg'"
        >
          {{ title }}
        </h2>
        <p class="mt-2 text-sm" :class="tone === 'paper' ? 'text-paper-ink/65' : 'text-fg-muted'">
          {{ subtitle }}
        </p>
      </div>
    </div>
    <div v-if="$slots.aside" class="text-sm" :class="tone === 'paper' ? 'text-paper-ink/65' : 'text-fg-muted'">
      <slot name="aside" />
    </div>
  </header>
</template>
