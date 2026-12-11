<script setup lang="ts">
import { specimen } from '#shared/content'

/*
 * The toolkit as a spec sheet: one ruled row per group, the group name in a
 * left column and its tools in an aligned grid, each with where it was used.
 * Rows only take the height their tools need, so short groups leave no holes.
 */
const groups = [...new Set(specimen.map(tool => tool.group))].map(group => ({
  group,
  tools: specimen.filter(tool => tool.group === group),
}))
</script>

<template>
  <section id="toolkit" aria-labelledby="toolkit-title" data-sheet class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card border-t border-line bg-ink-800 pt-[clamp(4rem,10vh,6rem)] pb-[clamp(4rem,10vh,6rem)]">
      <div class="page">
        <SectionHead title="toolkit" subtitle="The tools I use, and where I used them" heading-id="toolkit-title" />

        <div class="mt-4 border-b border-line">
          <div
            v-for="item in groups"
            :key="item.group"
            v-reveal
            class="grid gap-y-5 border-t border-line py-6 first:border-t-0 lg:grid-cols-[11rem_1fr] lg:gap-x-8"
          >
            <h3 class="micro pt-0.5 text-fg-muted">
              {{ item.group }}
            </h3>
            <ul class="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              <li v-for="tool in item.tools" :key="tool.name" class="flex min-w-0 items-start gap-3">
                <span
                  aria-hidden="true"
                  class="logo"
                  :style="{ '--logo': `url(/img/stack/${tool.logo}.svg)` }"
                />
                <span class="min-w-0">
                  <span class="block text-sm font-medium leading-snug text-fg">{{ tool.name }}</span>
                  <span class="mt-0.5 block text-xs leading-snug text-fg-muted">{{ tool.usedAt }}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Logos are single-colour SVGs used as masks, so they take the text colour. */
.logo {
  display: block;
  flex-shrink: 0;
  width: 1.125rem;
  margin-top: 0.0625rem;
  aspect-ratio: 1;
  background: var(--color-fg-muted);
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}
</style>
