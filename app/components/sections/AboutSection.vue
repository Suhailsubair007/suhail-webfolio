<script setup lang="ts">
import { about, hero, profile } from '#shared/content'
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

        <h3 v-reveal class="about-lead mt-[clamp(2.5rem,7vh,5rem)] max-w-[18ch] font-display font-black tracking-[-0.035em] text-fg">
          {{ about.lead[0] }} <span class="text-chrome">{{ about.lead[1] }}</span>
        </h3>

        <div v-reveal="{ delay: 80 }" class="mt-12 grid md:mt-16 md:grid-cols-12 md:gap-8">
          <div class="md:col-span-5 md:col-start-8">
            <p class="text-body text-fg-muted">
              {{ about.body }}
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="pill-outline">
                Resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
              </a>
              <a :href="`mailto:${profile.email}`" class="pill-outline">
                Email me <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>
        </div>

        <div class="mt-16 md:mt-24">
          <p class="eyebrow text-fg">
            How I work
          </p>
          <dl class="mt-6 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="(item, i) in about.principles"
              :key="item.title"
              v-reveal="{ delay: i * 60 }"
              class="border-b border-line py-6 sm:pr-6 lg:border-b-0"
              :class="{ 'lg:border-l lg:pl-6': i > 0 }"
            >
              <dt class="font-display text-xl font-extrabold tracking-[-0.01em] text-fg uppercase">
                {{ item.title }}
              </dt>
              <dd class="mt-3 text-fg-muted">
                {{ item.text }}
              </dd>
            </div>
          </dl>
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
  font-size: clamp(2.5rem, 1.2rem + 5.2vw, 6.25rem);
  line-height: 0.95;
}
</style>
