<script setup lang="ts">
import { contactCta, profile } from '#shared/content'
</script>

<template>
  <section id="contact" data-snap class="relative overflow-clip rounded-t-card bg-paper text-paper-ink">
    <div class="page pt-section pb-16">
      <p class="eyebrow text-paper-ink">
        Contact
      </p>

      <h2 v-reveal class="contact-headline mt-6 font-display font-black lowercase text-paper-ink">
        <span v-for="(line, i) in contactCta.headline" :key="i" class="block" :class="{ 'text-right': i > 0 }">{{ line }}</span>
      </h2>

      <div class="mt-[clamp(3rem,8vh,6rem)] grid gap-10 border-t border-paper-ink/15 pt-10 md:grid-cols-2">
        <div v-reveal>
          <p class="eyebrow text-paper-ink">
            {{ contactCta.heading }}
          </p>
          <p class="mt-4 max-w-bio text-body text-paper-ink/80">
            {{ contactCta.body }}
          </p>
          <p class="micro mt-6 text-paper-ink/60">
            {{ profile.availability }}
          </p>
        </div>

        <div v-reveal="{ delay: 80 }" class="flex flex-col items-start gap-6 md:items-end">
          <a
            :href="`mailto:${profile.email}`"
            class="email font-display font-extrabold tracking-[-0.03em] break-all"
          >{{ profile.email }}</a>
          <div class="flex flex-wrap items-center gap-3">
            <CopyButton :value="profile.email" />
            <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="pill-paper">
              Resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-headline {
  font-size: clamp(4.5rem, 14.5vw, 15rem);
  line-height: var(--text-hero--line-height);
  letter-spacing: var(--text-hero--letter-spacing);
}

@media (width < 48rem) {
  .contact-headline {
    font-size: 17vw;
  }
}

.email {
  font-size: clamp(1.5rem, 1rem + 2.2vw, 2.75rem);
  line-height: 1.1;
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 100% 2px;
  padding-bottom: 0.1em;
  transition: background-size 400ms var(--ease-out-expo);
}

.email:hover {
  background-size: 0% 2px;
  background-position: 100% 100%;
}

.pill-paper {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 2.5rem;
  padding-inline: 1.1rem;
  border: 1px solid rgb(10 15 13 / 0.25);
  border-radius: var(--radius-pill);
  font-size: var(--text-micro);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition:
    transform 400ms var(--ease-out-expo),
    border-color 250ms var(--ease-out-quint);
}

.pill-paper:hover {
  transform: translate3d(0, -2px, 0);
  border-color: var(--color-paper-ink);
}
</style>
