<script setup lang="ts">
import { gsap } from 'gsap'
import { experience, selectedWork } from '#shared/content'

/*
 * Selected work as an editorial index: one chapter per project, its name set
 * at display size.
 */
const projects = selectedWork.map((item) => {
  const role = experience.find(entry => entry.id === item.slug)
  return {
    ...item,
    company: role?.company.replace(/ Private Limited$/, '') ?? item.context,
    role: role?.role ?? item.kind,
  }
})

const section = useTemplateRef<HTMLElement>('section')

// Each name rises out of its mask as the chapter scrolls in.
useGsap(section, () => {
  for (const name of gsap.utils.toArray<HTMLElement>('.name-inner')) {
    gsap.from(name, {
      yPercent: 105,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: name, start: 'top 88%', once: true },
    })
  }
})
</script>

<template>
  <section id="work" ref="section" data-sheet data-snap class="sheet">
    <div data-sheet-inner class="overflow-clip rounded-t-card bg-surface pt-[clamp(4rem,12vh,8rem)] pb-section">
      <div class="page">
        <SectionHead title="work" subtitle="Selected work" index="04">
          <template #aside>
            {{ String(projects.length).padStart(2, '0') }} projects
          </template>
        </SectionHead>

        <ol class="work-list border-b border-line">
          <li
            v-for="(item, i) in projects"
            :key="item.slug"
            class="work-row relative border-t border-line first:border-t-0"
            data-cursor="view"
          >
            <div class="flex items-baseline justify-between gap-6 pt-6">
              <span class="micro tabular text-fg-muted">{{ String(i + 1).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}</span>
              <span class="micro text-accent">{{ item.kind }} · {{ item.period }}</span>
            </div>

            <h3 class="mt-6 md:mt-8">
              <!-- Stretched link: the whole chapter opens the case study. -->
              <NuxtLink
                :to="`/work/${item.slug}`"
                class="name-link flex items-end justify-between gap-6 after:absolute after:inset-0"
              >
                <span class="name-mask block overflow-hidden">
                  <span class="name-inner block font-display font-black text-chrome">{{ item.name }}</span>
                </span>
                <span aria-hidden="true" class="row-arrow mb-[1.2vw] hidden size-16 shrink-0 items-center justify-center rounded-pill border border-line text-2xl text-fg md:inline-flex">&#8599;</span>
                <span class="sr-only">, case study</span>
              </NuxtLink>
            </h3>

            <div class="mt-8 grid gap-10 pb-10 md:mt-12 md:grid-cols-12 md:gap-8 md:pb-14">
              <dl class="grid grid-cols-2 content-start gap-x-6 gap-y-6 md:col-span-5">
                <div>
                  <dt class="micro text-fg-muted">
                    Company
                  </dt>
                  <dd class="mt-2 text-fg">
                    {{ item.company }}
                  </dd>
                </div>
                <div>
                  <dt class="micro text-fg-muted">
                    Role
                  </dt>
                  <dd class="mt-2 text-fg">
                    {{ item.role }}
                  </dd>
                </div>
                <div class="col-span-2">
                  <dt class="micro text-fg-muted">
                    Stack
                  </dt>
                  <dd class="mt-2 text-fg">
                    {{ item.stack.join(' · ') }}
                  </dd>
                </div>
              </dl>

              <div class="md:col-span-6 md:col-start-7">
                <p class="text-2xl leading-snug font-medium tracking-[-0.02em] text-fg">
                  {{ item.thesis }}
                </p>
                <ul class="mt-7 grid gap-x-8 border-t border-line sm:grid-cols-2">
                  <li
                    v-for="point in item.highlights"
                    :key="point.lead"
                    class="border-b border-line py-4"
                  >
                    <span class="flex items-center gap-2.5 font-medium text-fg">
                      <span aria-hidden="true" class="size-1.5 shrink-0 bg-acc-1" />
                      {{ point.lead }}
                    </span>
                    <span class="mt-1.5 block text-sm leading-relaxed text-fg-muted">{{ point.text }}</span>
                  </li>
                </ul>
                <a
                  v-if="item.url"
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="live-link micro relative z-10 mt-8 inline-flex items-center gap-2 text-fg"
                >Visit {{ item.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') }} <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span></a>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The mask carries the size so its em units match the name. The negative
   margin gives back the extra room the name keeps below itself. */
.name-mask {
  font-size: clamp(3.25rem, 9.5vw, 10rem);
  margin-bottom: -0.16em;
}

.name-inner {
  line-height: 0.86;
  letter-spacing: -0.05em;
  /* Room for descenders (the g in Orgface) and the last letter's overhang,
     inside the mask and inside the chrome fill, which only paints the
     element's own box. */
  padding: 0 0.12em 0.24em 0;
  transition: transform 700ms var(--ease-out-expo);
}

.row-arrow {
  transition:
    transform 600ms var(--ease-out-expo),
    background-color 300ms var(--ease-out-quint),
    border-color 300ms var(--ease-out-quint),
    color 300ms var(--ease-out-quint);
}

.work-row {
  transition: opacity 500ms var(--ease-out-quint);
}

.live-link {
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 1px;
  padding-bottom: 0.3em;
  transition: background-size 400ms var(--ease-out-expo);
}

.live-link:hover {
  background-position: 100% 100%;
  background-size: 0% 1px;
}

/* Keyboard users get the same emphasis as a hover. */
.work-row:focus-within .name-inner {
  transform: translate3d(0.06em, 0, 0);
}

@media (hover: hover) and (pointer: fine) {
  /* Hovering one chapter quiets the others. */
  .work-list:hover .work-row:not(:hover) {
    opacity: 0.32;
  }

  .work-row:hover .name-inner {
    transform: translate3d(0.06em, 0, 0);
  }

  .work-row:hover .row-arrow {
    transform: rotate(45deg);
    background-color: var(--color-acc-1);
    border-color: var(--color-acc-1);
    color: var(--color-ink-900);
  }
}
</style>
