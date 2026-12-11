<script setup lang="ts">
import { about, education, experience, profile } from '#shared/content'

const [current, previous] = experience
const degree = education[0]

// The quick-scan panel a recruiter reads first. Availability is stated here
// and nowhere else in the page body.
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
  <section id="about" data-sheet class="sheet">
    <div data-sheet-inner class="relative overflow-clip bg-surface pt-[clamp(4rem,12vh,8rem)] pb-section">
      <div class="page">
        <SectionHead title="about" :subtitle="`${profile.name} · ${profile.role}`">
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
          </template>
        </SectionHead>

        <div class="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-7">
            <h3 v-reveal class="about-lead max-w-[20ch] font-display font-black tracking-[-0.035em] text-fg">
              {{ about.lead[0] }} {{ about.lead[1] }}
            </h3>
            <div v-reveal="{ delay: 80 }" class="mt-8 max-w-[60ch] space-y-5 text-body text-fg-muted md:mt-10">
              <p v-for="para in about.intro" :key="para">
                {{ para }}
              </p>
            </div>
            <div v-reveal="{ delay: 140 }" class="mt-9 flex flex-wrap items-center gap-3">
              <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="btn-primary">
                Download resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
              </a>
              <a :href="`mailto:${profile.email}`" class="btn-secondary text-fg">
                Email me
              </a>
            </div>
          </div>

          <dl v-reveal="{ delay: 120 }" class="facts self-start rounded-card border border-line lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
            <div v-for="fact in facts" :key="fact.label" class="fact grid gap-1 px-6 py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt class="micro pt-1 text-fg-muted">
                {{ fact.label }}
              </dt>
              <dd>
                <span class="block font-medium text-fg">{{ fact.value }}</span>
                <span v-if="fact.note" class="mt-1 block text-sm text-fg-muted">{{ fact.note }}</span>
              </dd>
            </div>
          </dl>
        </div>

        <!-- Why hire me: each claim points at the work that backs it. -->
        <div class="mt-16 md:mt-24">
          <h3 class="eyebrow text-fg">
            Why hire me
          </h3>
          <ul class="mt-6 grid gap-x-12 border-t border-line md:grid-cols-2">
            <li
              v-for="(item, i) in about.strengths"
              :key="item.title"
              v-reveal="{ delay: (i % 2) * 60 }"
              class="border-b border-line py-7"
            >
              <h4 class="font-display text-xl font-extrabold tracking-[-0.01em] text-fg">
                {{ item.title }}
              </h4>
              <p class="mt-2 max-w-[52ch] text-fg-muted">
                {{ item.text }}
              </p>
              <NuxtLink
                :to="item.proof.href"
                class="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-line underline-offset-4 hover:decoration-current"
              >
                {{ item.proof.label }} <span aria-hidden="true" class="arrow">&#8594;</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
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
