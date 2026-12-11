<script setup lang="ts">
import type { NuxtError } from '#app'
import { site } from '#shared/content'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

useHead({
  // Error pages are never worth indexing, whatever status the host sends.
  meta: [{ name: 'robots', content: 'noindex' }],
  title: `${isNotFound.value ? 'Page not found' : 'Something went wrong'}${site.titleSeparator}${site.shortTitle}`,
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface">
    <main class="page flex flex-1 flex-col justify-center py-section">
      <p class="eyebrow text-fg">
        Error {{ error.statusCode }}
      </p>

      <h1 class="error-title mt-6 font-display font-black lowercase text-fg">
        {{ isNotFound ? 'page not found' : 'something broke' }}
      </h1>

      <p class="mt-8 max-w-bio text-body text-fg-muted">
        {{ isNotFound
          ? 'The link may be out of date, or the page may have moved.'
          : 'An unexpected error occurred. Trying again usually helps.' }}
      </p>

      <div class="mt-10">
        <button type="button" class="btn-primary" @click="clearError({ redirect: '/' })">
          Back home <span aria-hidden="true" class="arrow">&#8594;</span>
        </button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.error-title {
  font-size: clamp(3.5rem, 12vw, 11rem);
  line-height: 0.86;
  letter-spacing: -0.055em;
  padding-bottom: 0.08em;
}
</style>
