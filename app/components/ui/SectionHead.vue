<script setup lang="ts">
/**
 * A small running head for a section: a round mark, the section name set
 * small in display type with a one-line subtitle under it, an aside on the
 * right, and a hairline beneath. Replaces the old giant section titles.
 *
 * The mark defaults to the section's number in a ring; pass the `mark` slot
 * for something else (About uses the portrait). `aside` fills the right.
 */
withDefaults(
  defineProps<{
    title: string
    subtitle: string
    index?: string
    tone?: 'dark' | 'paper'
  }>(),
  { index: '', tone: 'dark' },
)
</script>

<template>
  <header
    v-reveal
    class="flex flex-wrap items-center justify-between gap-6 border-b pb-6"
    :class="tone === 'paper' ? 'border-paper-ink/15' : 'border-line'"
  >
    <div class="flex items-center gap-4">
      <span class="relative shrink-0">
        <slot name="mark">
          <span
            class="flex size-14 items-center justify-center rounded-full border font-mono text-sm tabular"
            :class="tone === 'paper' ? 'border-paper-ink/20 text-paper-ink' : 'border-line text-fg'"
          >{{ index }}</span>
          <span
            aria-hidden="true"
            class="absolute top-0.5 right-0.5 size-2.5 rounded-full border-2 bg-acc-2"
            :class="tone === 'paper' ? 'border-paper' : 'border-surface'"
          />
        </slot>
      </span>
      <div>
        <h2
          class="font-display text-2xl leading-none font-black tracking-[-0.03em] lowercase"
          :class="tone === 'paper' ? 'text-paper-ink' : 'text-chrome'"
        >
          {{ title }}
        </h2>
        <p class="micro mt-2" :class="tone === 'paper' ? 'text-paper-ink/60' : 'text-fg-muted'">
          {{ subtitle }}
        </p>
      </div>
    </div>
    <div class="micro" :class="tone === 'paper' ? 'text-paper-ink/60' : 'text-fg-muted'">
      <slot name="aside" />
    </div>
  </header>
</template>
