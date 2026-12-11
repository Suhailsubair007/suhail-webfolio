<script setup lang="ts">
import { about, achievements, education, specimen } from '#shared/content'

/*
 * Practice, on paper: the four disciplines as an even grid of cells that
 * share hairlines, each with the tools it is built with, where the work was
 * done and a link to that case study; then education and certifications
 * side by side.
 */
const disciplines = about.focus.map(item => ({
  ...item,
  tools: specimen.filter(tool => tool.group === item.label && !tool.toolkitOnly),
}))

// Titles are stored as "Name — Issuer"; the issuer gets its own tag.
const certifications = achievements.map((item) => {
  const [name, issuer] = item.title.split(' — ')
  return { ...item, name: name ?? item.title, issuer }
})
</script>

<template>
  <section id="practice" data-sheet class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card bg-paper pt-[clamp(4rem,12vh,8rem)] pb-section text-paper-ink">
      <div class="page">
        <SectionHead title="practice" subtitle="What I build" tone="paper" />

        <!-- Disciplines -->
        <ul class="mt-10 grid border-t border-l border-paper-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(item, i) in disciplines"
            :key="item.label"
            v-reveal="{ delay: i * 70 }"
            class="cell flex flex-col border-r border-b border-paper-ink/15 p-6 md:p-7"
          >
            <h3 class="card-title font-display font-black text-paper-ink">
              {{ item.label }}
            </h3>
            <p class="mt-3 mb-8 max-w-[28ch] leading-relaxed text-paper-ink/70">
              {{ item.value }}
            </p>
            <ul class="mt-auto flex items-center gap-3" :aria-label="`${item.label} tools`">
              <li
                v-for="tool in item.tools"
                :key="tool.name"
                :title="tool.name"
              >
                <span
                  aria-hidden="true"
                  class="logo"
                  :style="{ '--logo': `url(/img/stack/${tool.logo}.svg)` }"
                />
                <span class="sr-only">{{ tool.name }}</span>
              </li>
            </ul>
            <p class="mt-5 flex items-center justify-between gap-3 border-t border-paper-ink/15 pt-5 text-sm">
              <span class="text-paper-ink/65">At {{ item.where }}</span>
              <NuxtLink
                :to="item.href"
                class="group inline-flex items-center gap-1.5 font-medium underline decoration-paper-ink/30 underline-offset-4 hover:decoration-paper-ink"
              >
                Case study <span aria-hidden="true" class="arrow">&#8594;</span>
                <span class="sr-only">: {{ item.label }} at {{ item.where }}</span>
              </NuxtLink>
            </p>
          </li>
        </ul>

        <!-- Education and certifications -->
        <div class="mt-[clamp(4rem,10vh,6.5rem)] grid gap-14 md:grid-cols-12 md:gap-10">
          <div v-reveal class="md:col-span-5">
            <h3 class="eyebrow text-paper-ink">
              Education
            </h3>

            <article
              v-for="item in education"
              :key="item.id"
              class="mt-5 rounded-card border border-paper-ink/15 bg-paper-ink/[0.025] p-6 md:p-7"
            >
              <p class="micro text-paper-ink/65">
                <time :datetime="item.startDate">{{ item.period }}</time>
              </p>
              <p class="mt-6 font-display text-[clamp(2.25rem,1.5rem+2vw,3.25rem)] leading-none font-black tracking-[-0.03em] uppercase">
                {{ item.degree }}
              </p>
              <p class="mt-2 text-lg font-medium">
                {{ item.field }}
              </p>
              <p class="mt-1 text-paper-ink/65">
                {{ item.institution }} · {{ item.location }}
              </p>
              <p v-if="item.note" class="mt-6 text-sm text-paper-ink/80">
                {{ item.note }}
              </p>
            </article>
          </div>

          <div v-reveal="{ delay: 80 }" class="md:col-span-7">
            <h3 class="eyebrow text-paper-ink">
              Certifications
            </h3>

            <ul class="mt-5 border-t border-paper-ink/15">
              <li
                v-for="item in certifications"
                :key="item.title"
                class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-paper-ink/15 py-5 sm:grid-cols-[2.75rem_minmax(0,1fr)_auto]"
              >
                <span aria-hidden="true" class="flex size-11 items-center justify-center rounded-pill border border-paper-ink/15 bg-paper-ink/[0.03]">
                  <span
                    v-if="item.logo"
                    class="cert-logo"
                    :style="{ '--logo': `url(/img/stack/${item.logo}.svg)` }"
                  />
                  <span v-else class="font-display text-lg font-black">{{ (item.issuer ?? item.name).charAt(0) }}</span>
                </span>
                <div class="self-center">
                  <p class="font-medium">
                    <a
                      v-if="item.url"
                      :href="item.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="underline decoration-paper-ink/30 underline-offset-4 hover:decoration-paper-ink"
                    >{{ item.name }}<span class="sr-only"> (opens in a new tab)</span></a>
                    <template v-else>
                      {{ item.name }}
                    </template>
                  </p>
                  <p class="mt-1 text-sm leading-relaxed text-paper-ink/65">
                    {{ item.description }}
                  </p>
                </div>
                <div class="col-start-2 flex flex-wrap items-center gap-3 text-sm sm:col-start-3 sm:flex-col sm:items-end sm:gap-1">
                  <span class="text-paper-ink/80">
                    <template v-if="item.issuer">{{ item.issuer }} · </template>
                    <time class="tabular">{{ item.year }}</time>
                  </span>
                  <span v-if="item.credentialId" class="font-mono text-xs text-paper-ink/65">ID {{ item.credentialId }}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Tall, airy cells in the grid; on a phone, where they stack, compact. */
@media (width >= 40rem) {
  .cell {
    min-height: clamp(15rem, 30vh, 19rem);
  }
}

/* Titles size to their cell, so "Infrastructure" fits as well as "Web". */
.cell {
  container-type: inline-size;
}

.card-title {
  font-size: clamp(1.75rem, 9cqi, 2.75rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}

/* Logos are single-colour SVGs used as masks, so they follow the text. */
.logo {
  display: block;
  width: 1.375rem;
  aspect-ratio: 1;
  background: currentColor;
  opacity: 0.75;
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}

.cert-logo {
  display: block;
  width: 1.25rem;
  aspect-ratio: 1;
  background: currentColor;
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}
</style>
