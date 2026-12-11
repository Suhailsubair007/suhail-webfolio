<script setup lang="ts">
import { contactCta, profile } from '#shared/content'
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="relative overflow-clip rounded-t-card bg-paper text-paper-ink">
    <div class="page pt-[clamp(4rem,12vh,8rem)] pb-16">
      <SectionHead title="contact" :subtitle="contactCta.heading" tone="paper" heading-id="contact-title" />

      <p v-reveal class="contact-headline mt-[clamp(3rem,8vh,5rem)] font-display font-black lowercase text-paper-ink">
        <span v-for="(line, i) in contactCta.headline" :key="i" class="block" :class="{ 'text-right': i > 0 }">{{ line }}</span>
      </p>

      <div class="mt-[clamp(3rem,8vh,6rem)] grid gap-10 border-t border-paper-ink/15 pt-10 md:grid-cols-2">
        <p v-reveal class="max-w-bio text-body text-paper-ink/80">
          {{ contactCta.body }}
        </p>

        <div v-reveal="{ delay: 80 }" class="flex flex-col items-start gap-6 md:items-end">
          <a
            :href="`mailto:${profile.email}`"
            class="email font-display font-extrabold tracking-[-0.03em] break-all"
          >{{ profile.email }}</a>
          <CopyButton :value="profile.email" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-headline {
  font-size: clamp(3.5rem, 10vw, 10.5rem);
  line-height: var(--text-hero--line-height);
  letter-spacing: var(--text-hero--letter-spacing);
}

@media (width < 48rem) {
  .contact-headline {
    font-size: 13vw;
  }
}

/* The underline retracts on hover rather than appearing. */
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
</style>
