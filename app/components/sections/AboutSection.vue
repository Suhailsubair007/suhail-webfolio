<script setup lang="ts">
import { about, profile } from '#shared/content'
</script>

<template>
  <section id="about" data-sheet class="sheet">
    <div data-sheet-inner class="relative overflow-clip bg-surface pt-[clamp(4rem,12vh,8rem)] pb-section">
      <SectionTitle text="About" />

      <div class="page mt-[clamp(3rem,8vh,6rem)]">
        <p class="eyebrow text-fg">
          About me
        </p>

        <h3 v-reveal class="about-lead mt-8 max-w-[18ch] font-display font-black tracking-[-0.035em] text-fg">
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
.about-lead {
  font-size: clamp(2.5rem, 1.2rem + 5.2vw, 6.25rem);
  line-height: 0.95;
}
</style>
