<script setup lang="ts">
import { about, education, experience, hero, profile } from '#shared/content'

const [current, previous] = experience
const degree = education[0]

// The quick-scan panel a recruiter reads first.
const facts = [
  current && { label: 'Currently', value: `${current.role}, ${shortName(current.company)}`, note: current.period },
  previous && { label: 'Previously', value: `${previous.role}, ${shortName(previous.company)}`, note: previous.period },
  degree && { label: 'Education', value: `${degree.degree} ${degree.field}, CUSAT`, note: degree.note },
  { label: 'Based in', value: profile.location, note: profile.availability },
].filter(Boolean) as { label: string, value: string, note?: string }[]

/** "Deelo Business Services Private Limited" → "Deelo". */
function shortName(company: string) {
  return company.split(' ')[0]
}
</script>

<template>
  <section id="about" data-sheet data-snap class="sheet">
    <div data-sheet-inner class="relative overflow-clip bg-surface pt-[clamp(4rem,12vh,8rem)] pb-section">
      <div class="page">
        <SectionHead title="about" :subtitle="profile.role">
          <template #mark>
            <picture>
              <source type="image/avif" srcset="/img/avatar-112.avif">
              <img
                src="/img/avatar-112.webp"
                alt=""
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                class="size-14 rounded-full border border-line bg-ink-700 object-cover object-top"
              >
            </picture>
            <span aria-hidden="true" class="live-dot absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-surface bg-acc-2" />
          </template>
          <template #aside>
            <LocalTime :city="hero.city" :time-zone="hero.timeZone" :zone-label="hero.timeZoneLabel" />
          </template>
        </SectionHead>

        <div class="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-7">
            <h3 v-reveal class="about-lead max-w-[20ch] font-display font-black tracking-[-0.035em] text-fg">
              {{ about.lead[0] }} <span class="text-chrome">{{ about.lead[1] }}</span>
            </h3>
            <div v-reveal="{ delay: 80 }" class="mt-8 max-w-[60ch] space-y-5 text-body text-fg-muted md:mt-10">
              <p v-for="para in about.intro" :key="para">
                {{ para }}
              </p>
            </div>
            <div v-reveal="{ delay: 140 }" class="mt-9 flex flex-wrap items-center gap-3">
              <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="pill-glow">
                Download resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
              </a>
              <a :href="`mailto:${profile.email}`" class="pill-outline">
                Email me <span aria-hidden="true">&#8599;</span>
              </a>
              <a href="#work" class="pill-outline">
                See my work <span aria-hidden="true">&#8595;</span>
              </a>
            </div>
          </div>

          <dl v-reveal="{ delay: 120 }" class="facts self-start rounded-3xl border border-line lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
            <div v-for="fact in facts" :key="fact.label" class="fact grid gap-1 px-6 py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt class="eyebrow pt-1 text-fg-muted">
                {{ fact.label }}
              </dt>
              <dd>
                <span class="block font-medium text-fg">{{ fact.value }}</span>
                <span v-if="fact.note" class="mt-1 block text-sm text-fg-muted">{{ fact.note }}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div class="mt-16 md:mt-24">
          <p class="eyebrow text-fg">
            Why hire me
          </p>
          <ul class="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            <li
              v-for="(item, i) in about.strengths"
              :key="item.title"
              v-reveal="{ delay: i * 60 }"
              class="border-b border-line py-6 sm:pr-6 lg:border-b-0"
              :class="{ 'lg:border-l lg:pl-6': i > 0 }"
            >
              <span class="font-mono text-xs text-acc-2">{{ String(i + 1).padStart(2, '0') }}</span>
              <h4 class="mt-3 font-display text-xl font-extrabold tracking-[-0.01em] text-fg">
                {{ item.title }}
              </h4>
              <p class="mt-3 text-fg-muted">
                {{ item.text }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* The availability dot breathes: a soft ring that grows and fades. */
.live-dot::after {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: inherit;
  border: 2px solid var(--color-acc-2);
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .live-dot::after {
    animation: live-ring 2.4s var(--ease-out-quint) infinite;
  }
}

@keyframes live-ring {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }

  100% {
    transform: scale(2.4);
    opacity: 0;
  }
}

.about-lead {
  font-size: clamp(2.25rem, 1.1rem + 3.6vw, 4.75rem);
  line-height: 0.98;
}

.facts {
  background: rgb(255 255 255 / 0.02);
}

.fact + .fact {
  border-top: 1px solid var(--color-line);
}
</style>
