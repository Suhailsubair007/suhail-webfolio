<script setup lang="ts">
import { hero, profile, socials } from '#shared/content'

const route = useRoute()
const isHome = computed(() => route.path === '/')
const year = new Date().getFullYear()
</script>

<template>
  <!-- On the home page the footer continues the paper Contact sheet; elsewhere it is its own sheet. -->
  <footer
    class="bg-paper text-paper-ink"
    :class="{ 'mt-section rounded-t-card': !isHome }"
  >
    <div class="page flex flex-col gap-5 border-t border-paper-ink/15 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between">
      <p class="text-sm">
        © {{ year }} {{ profile.name }}
        <span class="block text-paper-ink/65 md:inline md:before:mx-2 md:before:content-['·']">Built with Nuxt, set in Archivo and Instrument Sans.</span>
      </p>

      <ul class="flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <NuxtLink to="/writing" class="nav-underline relative inline-flex h-8 items-center text-sm">
            Writing
          </NuxtLink>
        </li>
        <li v-for="social in socials" :key="social.label">
          <a
            :href="social.href"
            :target="social.href.startsWith('http') ? '_blank' : undefined"
            :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
            class="nav-underline relative inline-flex h-8 items-center text-sm"
          >
            {{ social.label }}<span v-if="social.href.startsWith('http')" class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>

      <p class="text-sm">
        <LocalTime :city="hero.city" :time-zone="hero.timeZone" :zone-label="hero.timeZoneLabel" />
      </p>
    </div>
  </footer>
</template>

<style scoped>
.nav-underline::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 0.35rem;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 400ms var(--ease-out-expo);
}

.nav-underline:hover::after,
.nav-underline:focus-visible::after {
  transform: scaleX(1);
}

/* LocalTime's digits default to the dark-field foreground; on paper they take the ink. */
footer :deep(time),
footer :deep(.font-mono) {
  color: inherit;
}
</style>
