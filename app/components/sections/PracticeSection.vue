<script setup lang="ts">
import { about, achievements, education } from '#shared/content'
</script>

<template>
  <section id="practice" data-sheet class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card bg-paper pb-section text-paper-ink">
      <SectionTitle text="Practice" tone="ink" />

      <div class="page mt-[clamp(3rem,8vh,6rem)]">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <p class="eyebrow text-paper-ink">
            What I build
          </p>
          <p class="micro text-paper-ink/60">
            {{ String(about.focus.length).padStart(2, '0') }} disciplines
          </p>
        </div>

        <ol class="mt-6 border-t border-paper-ink/15">
          <li v-for="(item, i) in about.focus" :key="item.label" v-reveal="{ delay: i * 60 }">
            <NuxtLink
              :to="item.href"
              class="practice-row group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-paper-ink/15 py-6 md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:py-9"
            >
              <span class="row-start-1 font-mono text-sm tabular text-paper-ink/50">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="row-title col-start-2 row-start-1 font-display font-extrabold uppercase">{{ item.label }}</span>
              <span class="col-start-2 text-paper-ink/70 md:col-start-3 md:row-start-1">{{ item.value }}</span>
              <span
                aria-hidden="true"
                class="row-arrow col-start-3 row-start-1 inline-flex size-11 items-center justify-center justify-self-end rounded-pill border border-paper-ink/20 text-lg md:col-start-4"
              >&#8599;</span>
              <span class="sr-only">See it in the case study</span>
            </NuxtLink>
          </li>
        </ol>

        <div class="mt-16 grid gap-12 md:grid-cols-2">
          <div v-reveal>
            <h3 class="eyebrow text-paper-ink">
              Education
            </h3>
            <div v-for="item in education" :key="item.id" class="mt-5 border-t border-paper-ink/15 pt-5">
              <p class="font-display text-xl font-extrabold uppercase tracking-[-0.01em]">
                {{ item.degree }}, {{ item.field }}
              </p>
              <p class="mt-2 text-paper-ink/70">
                {{ item.institution }} · {{ item.location }}
              </p>
              <p class="mt-3 font-mono text-meta text-paper-ink/55">
                <time :datetime="item.startDate">{{ item.period }}</time>
                <template v-if="item.note">
                  · {{ item.note }}
                </template>
              </p>
            </div>
          </div>

          <div v-reveal="{ delay: 80 }">
            <h3 class="eyebrow text-paper-ink">
              Courses
            </h3>
            <ul class="mt-5 border-t border-paper-ink/15">
              <li
                v-for="item in achievements"
                :key="item.title"
                class="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-b border-paper-ink/15 py-5"
              >
                <time class="font-mono text-meta tabular text-paper-ink/55">{{ item.year }}</time>
                <div>
                  <p class="font-medium">
                    {{ item.title }}
                  </p>
                  <p class="mt-1 text-sm text-paper-ink/70">
                    {{ item.description }}
                  </p>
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
.row-title {
  font-size: clamp(1.5rem, 1rem + 2.4vw, 2.75rem);
  line-height: 1;
  letter-spacing: -0.02em;
}

.row-arrow {
  transition:
    transform 400ms var(--ease-out-expo),
    background-color 250ms var(--ease-out-quint),
    color 250ms var(--ease-out-quint);
}

.practice-row:hover .row-arrow,
.practice-row:focus-visible .row-arrow {
  transform: rotate(45deg);
  background: var(--color-paper-ink);
  color: var(--color-paper);
}

.practice-row :deep(*) {
  transition: color 250ms var(--ease-out-quint);
}
</style>
