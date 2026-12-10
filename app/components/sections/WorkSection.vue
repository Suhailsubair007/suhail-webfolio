<script setup lang="ts">
import { gsap } from 'gsap'
import { selectedWork } from '#shared/content'

const section = useTemplateRef<HTMLElement>('section')

// Pinned stacking: as each card arrives, the one beneath recedes. Desktop
// only: on phones a card is taller than the screen, so stacking would cover
// the lower tiles before they could be read.
useGsap(section, () => {
  const cards = gsap.utils.toArray<HTMLElement>('.work-card')
  gsap.matchMedia().add('(min-width: 48rem)', () => cards.forEach((card, i) => {
    const next = cards[i + 1]
    if (!next) return
    // fromTo, not to: tweening from the computed `filter: none` starts the
    // brightness at 0, so the card would black out the moment it sticks.
    gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
      scale: 0.94,
      filter: 'brightness(0.5)',
      ease: 'none',
      scrollTrigger: {
        trigger: next.parentElement,
        start: 'top bottom',
        end: 'top top+=120',
        scrub: true,
      },
    })
  }))
})
</script>

<template>
  <section id="work" ref="section" data-sheet class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card bg-surface pb-section">
      <SectionTitle text="Work" />

      <div class="page mt-[clamp(3rem,8vh,6rem)]">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <p class="eyebrow text-fg">
            Selected work
          </p>
          <p class="micro text-fg-muted">
            {{ String(selectedWork.length).padStart(2, '0') }} projects
          </p>
        </div>

        <ol class="mt-6">
          <li
            v-for="(item, i) in selectedWork"
            :key="item.slug"
            class="card-slot mb-6 md:sticky md:mb-[12vh]"
            :style="{ top: `calc(var(--spacing-header) + ${i * 14}px)` }"
          >
            <article class="work-card origin-top rounded-card border border-line bg-ink-800 p-4 md:p-5">
              <header class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-1 pt-1 pb-5">
                <div class="flex items-end gap-4 md:gap-6">
                  <span aria-hidden="true" class="number font-display font-black tabular text-chrome">{{ String(i + 1).padStart(2, '0') }}</span>
                  <div class="pb-1.5">
                    <p class="micro text-accent">
                      {{ item.kind }} · {{ item.period }}
                    </p>
                    <h3 class="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-[-0.01em] text-fg">
                      {{ item.name }}
                    </h3>
                  </div>
                </div>

                <div class="flex flex-wrap gap-2">
                  <a
                    v-if="item.url"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pill-outline"
                  >See it live <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span></a>
                  <NuxtLink :to="`/work/${item.slug}`" class="pill-outline">
                    Case study <span aria-hidden="true">&#8594;</span>
                  </NuxtLink>
                </div>
              </header>

              <div class="bento grid gap-2 md:grid-cols-4 md:grid-rows-2">
                <NuxtLink
                  :to="`/work/${item.slug}`"
                  data-cursor="view"
                  class="bento-media relative aspect-[4/3] overflow-hidden rounded-media md:col-span-2 md:row-span-2 md:aspect-auto"
                >
                  <ProjectArt :name="item.name" :palette="item.palette" :caption="item.context" />
                  <span class="sr-only">Open the {{ item.name }} case study</span>
                </NuxtLink>

                <div class="tile md:col-span-2">
                  <p class="eyebrow text-fg">
                    The product
                  </p>
                  <p class="mt-3 font-display text-xl font-extrabold leading-tight tracking-[-0.01em] text-fg">
                    {{ item.thesis }}
                  </p>
                </div>

                <div class="tile">
                  <p class="eyebrow text-fg">
                    My part
                  </p>
                  <p class="mt-3 text-sm text-fg">
                    {{ item.contribution }}
                  </p>
                </div>

                <div class="tile">
                  <p class="eyebrow text-fg">
                    Stack
                  </p>
                  <ul class="mt-3 space-y-1 font-mono text-meta text-fg">
                    <li v-for="tech in item.stack" :key="tech">
                      {{ tech }}
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.number {
  font-size: var(--text-number);
  line-height: 0.8;
  letter-spacing: -0.05em;
}

@media (width >= 48rem) {
  .bento {
    height: clamp(26rem, 58vh, 36rem);
  }
}

.tile {
  border-radius: var(--radius-media);
  background: var(--color-ink-700);
  padding: 1.25rem;
}

/* Media zooms slowly under the pointer. */
.bento-media :deep(.art) {
  transition: transform 800ms var(--ease-out-expo);
}

.bento-media:hover :deep(.art) {
  transform: scale(1.04);
}
</style>
