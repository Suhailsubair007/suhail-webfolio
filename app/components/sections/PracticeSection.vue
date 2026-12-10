<script setup lang="ts">
import { about, achievements, education, specimen } from '#shared/content'

/*
 * Practice, on paper: the four disciplines as an even grid of cards that
 * share hairlines, each with the tools it is built with; then education
 * and certifications side by side. A card turns to ink when pointed at.
 */
const disciplines = about.focus.map((item, i) => ({
  ...item,
  n: String(i + 1).padStart(2, '0'),
  tools: specimen.filter(tool => tool.group === item.label),
}))

// Titles are stored as "Name — Issuer"; the issuer gets its own tag.
const certifications = achievements.map((item) => {
  const [name, issuer] = item.title.split(' — ')
  return { ...item, name: name ?? item.title, issuer }
})

const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <section id="practice" data-sheet data-snap class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card bg-paper pt-[clamp(4rem,12vh,8rem)] pb-section text-paper-ink">
      <div class="page">
        <SectionHead title="practice" subtitle="What I build" index="03" tone="paper">
          <template #aside>
            {{ pad(disciplines.length) }} disciplines
          </template>
        </SectionHead>

        <!-- Disciplines -->
        <ul class="mt-10 grid border-t border-l border-paper-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(item, i) in disciplines"
            :key="item.label"
            v-reveal="{ delay: i * 70 }"
            class="cell border-r border-b border-paper-ink/15"
          >
            <NuxtLink
              :to="item.href"
              class="card group flex h-full flex-col p-6 md:p-7"
            >
              <span class="flex items-start justify-between">
                <span class="font-mono text-sm tabular opacity-50">{{ item.n }}</span>
                <span
                  aria-hidden="true"
                  class="card-arrow inline-flex size-10 items-center justify-center rounded-pill border border-current/20 text-base"
                >&#8599;</span>
              </span>

              <span class="mt-auto pt-8 sm:pt-14">
                <span class="card-title block font-display font-black">{{ item.label }}</span>
                <span class="mt-3 block max-w-[28ch] leading-relaxed opacity-70">{{ item.value }}</span>
              </span>

              <span class="mt-7 flex items-center gap-3 border-t border-current/15 pt-5">
                <span
                  v-for="tool in item.tools.slice(0, 5)"
                  :key="tool.name"
                  :title="tool.name"
                  aria-hidden="true"
                  class="logo"
                  :style="{ '--logo': `url(/img/stack/${tool.logo}.svg)` }"
                />
                <span v-if="item.tools.length > 5" class="micro opacity-50">+{{ item.tools.length - 5 }}</span>
                <span class="sr-only">Built with {{ item.tools.map(t => t.name).join(', ') }}. See it in the case study.</span>
              </span>
            </NuxtLink>
          </li>
        </ul>

        <!-- Education and certifications -->
        <div class="mt-[clamp(4rem,10vh,6.5rem)] grid gap-14 md:grid-cols-12 md:gap-10">
          <div v-reveal class="md:col-span-5">
            <div class="flex items-baseline justify-between gap-4">
              <h3 class="eyebrow text-paper-ink">
                Education
              </h3>
              <span class="micro text-paper-ink/50">{{ pad(education.length) }}</span>
            </div>

            <article
              v-for="item in education"
              :key="item.id"
              class="mt-5 rounded-media border border-paper-ink/15 bg-paper-ink/[0.025] p-6 md:p-7"
            >
              <p class="micro text-paper-ink/55">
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
              <p v-if="item.note" class="micro mt-7 inline-flex items-center gap-2 rounded-pill border border-paper-ink/15 px-3.5 py-2">
                <span aria-hidden="true" class="size-1.5 rounded-full bg-acc-2" />
                {{ item.note }}
              </p>
            </article>
          </div>

          <div v-reveal="{ delay: 80 }" class="md:col-span-7">
            <div class="flex items-baseline justify-between gap-4">
              <h3 class="eyebrow text-paper-ink">
                Certifications
              </h3>
              <span class="micro text-paper-ink/50">{{ pad(certifications.length) }}</span>
            </div>

            <ul class="mt-5 border-t border-paper-ink/15">
              <li
                v-for="item in certifications"
                :key="item.title"
                class="cert grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-paper-ink/15 py-5 sm:grid-cols-[2.75rem_minmax(0,1fr)_auto]"
              >
                <span aria-hidden="true" class="cert-mark flex size-11 items-center justify-center rounded-[0.625rem] border border-paper-ink/15 bg-paper-ink/[0.03]">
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
                <div class="col-start-2 flex flex-wrap items-center gap-3 sm:col-start-3 sm:flex-col sm:items-end sm:gap-2">
                  <span class="micro inline-flex items-center gap-2 rounded-pill border border-paper-ink/15 px-3 py-1.5">
                    <template v-if="item.issuer">{{ item.issuer }} ·</template>
                    <time class="tabular">{{ item.year }}</time>
                  </span>
                  <span v-if="item.credentialId" class="font-mono text-[0.6875rem] text-paper-ink/45">ID {{ item.credentialId }}</span>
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
/* Tall, airy cards in the grid; on a phone, where they stack, compact. */
@media (width >= 40rem) {
  .card {
    min-height: clamp(17rem, 34vh, 21rem);
  }
}

.card {
  transition:
    background-color 350ms var(--ease-out-quint),
    color 350ms var(--ease-out-quint);
}

/* Titles size to their card, so "Infrastructure" fits as well as "Web". */
.cell {
  container-type: inline-size;
}

.card-title {
  font-size: clamp(1.75rem, 9cqi, 2.75rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
}

.card-arrow {
  transition:
    transform 450ms var(--ease-out-expo),
    background-color 300ms var(--ease-out-quint),
    border-color 300ms var(--ease-out-quint),
    color 300ms var(--ease-out-quint);
}

/* Logos are single-colour SVGs used as masks, so they follow the text. */
.logo {
  display: block;
  flex-shrink: 0;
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

.cert-mark {
  transition:
    background-color 300ms var(--ease-out-quint),
    color 300ms var(--ease-out-quint),
    border-color 300ms var(--ease-out-quint);
}

@media (hover: hover) and (pointer: fine) {
  .cert:hover .cert-mark {
    border-color: var(--color-paper-ink);
    background-color: var(--color-paper-ink);
    color: var(--color-paper);
  }
}

.card:hover,
.card:focus-visible {
  background-color: var(--color-paper-ink);
  color: var(--color-paper);
}

.card:hover .card-arrow,
.card:focus-visible .card-arrow {
  transform: rotate(45deg);
  border-color: var(--color-acc-1);
  background-color: var(--color-acc-1);
  color: var(--color-paper-ink);
}
</style>
