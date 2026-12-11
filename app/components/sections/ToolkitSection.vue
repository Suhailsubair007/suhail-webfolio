<script setup lang="ts">
import { specimen } from '#shared/content'

/*
 * The toolkit as an index rather than a logo wall: tools grouped by what
 * they are for, each with where it was actually used.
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

        <div class="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(item, i) in groups" :key="item.group" v-reveal="{ delay: Math.min(i, 3) * 60 }">
            <h3 class="micro text-fg-muted">
              {{ item.group }}
            </h3>
            <ul class="mt-4 border-t border-line">
              <li
                v-for="tool in item.tools"
                :key="tool.name"
                class="flex items-center gap-3 border-b border-line py-3"
              >
                <span
                  aria-hidden="true"
                  class="logo"
                  :style="{ '--logo': `url(/img/stack/${tool.logo}.svg)` }"
                />
                <span class="font-medium text-fg">{{ tool.name }}</span>
                <span class="ml-auto text-right text-sm text-fg-muted">{{ tool.usedAt }}</span>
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
  aspect-ratio: 1;
  background: var(--color-fg-muted);
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}
</style>
