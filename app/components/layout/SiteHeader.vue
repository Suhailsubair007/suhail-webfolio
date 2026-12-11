<script setup lang="ts">
import { navigation, profile } from '#shared/content'

const route = useRoute()
const isHome = computed(() => route.path === '/')
const homePrefix = computed(() => (isHome.value ? '' : '/'))

const sectionIds = navigation.map(item => item.href.replace('#', ''))
const { activeId, lock } = useScrollSpy(sectionIds)

const currentSection = computed(() => (isHome.value ? activeId.value : ''))
const menuOpen = ref(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')

function closeMenu(returnFocus = false) {
  menuOpen.value = false
  if (returnFocus) menuButton.value?.focus()
}

function onNavigate(href: string) {
  lock(href.replace('#', ''))
  closeMenu()
}

function isActive(href: string) {
  return currentSection.value === href.slice(1)
}

// The bar slides away while scrolling down and returns on any scroll up.
// Away from the very top it comes back over a frosted backdrop, so its text
// never sits on top of a section's own text.
const hidden = ref(false)
const solid = ref(false)
let lastY = 0

function onScroll() {
  const y = window.scrollY
  solid.value = y > 24
  const delta = y - lastY
  if (Math.abs(delta) < 6) return
  hidden.value = delta > 0 && y > 120 && !menuOpen.value
  lastY = y
}

onMounted(() => {
  lastY = window.scrollY
  solid.value = lastY > 24
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div @keydown.esc="menuOpen && closeMenu(true)">
    <!-- The backdrop is a sibling, not a child: anything inside the blended
         bar would be blended too and could not darken what is behind it. -->
    <div
      aria-hidden="true"
      class="header-backdrop pointer-events-none fixed inset-x-0 top-0 z-[49] h-[var(--spacing-header)]"
      :class="{ 'is-on': solid || menuOpen, 'is-hidden': hidden }"
    />

    <!-- Difference blending keeps the bar legible over dark field and paper
         sheets alike. Wide screens only: on phones the dark backdrop is
         always behind the bar once scrolled, and blending a fixed layer costs
         a repaint of everything under it on every frame of a swipe. -->
    <header
      class="site-header fixed inset-x-0 top-0 z-50 md:mix-blend-difference"
      :class="{ 'is-hidden': hidden }"
      @focusin="hidden = false"
    >
      <div class="page flex h-[var(--spacing-header)] items-center justify-between gap-6">
        <a
          :href="`${homePrefix}#top`"
          class="text-sm font-semibold tracking-[-0.01em] text-white"
          @click="onNavigate('#top')"
        >
          {{ profile.name }}
        </a>

        <nav aria-label="Sections" class="hidden md:block">
          <ul class="flex items-center gap-9">
            <li v-for="item in navigation" :key="item.href">
              <a
                :href="`${homePrefix}${item.href}`"
                :aria-current="isActive(item.href) ? 'true' : undefined"
                class="nav-link relative inline-flex h-11 items-center text-sm text-white"
                :class="{ 'is-active': isActive(item.href) }"
                @click="onNavigate(item.href)"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref="menuButton"
          type="button"
          class="inline-flex h-10 items-center rounded-pill border border-white/40 px-4 text-sm text-white md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          @click="menuOpen = !menuOpen"
        >
          {{ menuOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </header>

    <Transition name="sheet">
      <nav
        v-show="menuOpen"
        id="mobile-nav"
        aria-label="Sections"
        class="fixed inset-x-0 top-[var(--spacing-header)] bottom-0 z-40 bg-surface px-[var(--spacing-gutter)] pt-6 pb-[max(2rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <ul class="flex flex-col">
          <li v-for="item in navigation" :key="item.href" class="border-b border-line">
            <a
              :href="`${homePrefix}${item.href}`"
              :aria-current="isActive(item.href) ? 'true' : undefined"
              class="flex min-h-20 items-center justify-between font-display text-5xl font-black lowercase tracking-[-0.04em]"
              :class="isActive(item.href) ? 'text-acc-1' : 'text-fg'"
              @click="onNavigate(item.href)"
            >
              {{ item.label }}
              <span aria-hidden="true" class="font-sans text-xl font-normal text-fg-muted">&#8594;</span>
            </a>
          </li>
        </ul>
        <a :href="`mailto:${profile.email}`" class="btn-primary mt-10">
          Email me
        </a>
      </nav>
    </Transition>
  </div>
</template>

<style scoped>
.text-5xl {
  font-size: clamp(2.75rem, 12vw, 3.5rem);
  line-height: 1;
}

.site-header {
  transition: transform 450ms var(--ease-out-expo);
}

.site-header.is-hidden,
.header-backdrop.is-hidden {
  transform: translate3d(0, -100%, 0);
}

/* Solid on phones; frosted only where a mouse or trackpad scrolls, since a
   backdrop blur re-samples the page under it on every frame. */
.header-backdrop {
  border-bottom: 1px solid var(--color-line);
  background: rgb(4 8 7 / 0.97);
  opacity: 0;
  transition:
    opacity 300ms var(--ease-out-quint),
    transform 450ms var(--ease-out-expo);
}

.header-backdrop.is-on {
  opacity: 1;
}

@media (hover: hover) and (pointer: fine) {
  .header-backdrop {
    background: rgb(4 8 7 / 0.9);
    -webkit-backdrop-filter: blur(14px) saturate(140%);
    backdrop-filter: blur(14px) saturate(140%);
  }
}

/* Underline: grows from the left on hover, stays while the section is in view. */
.nav-link::after {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 0.6rem;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 400ms var(--ease-out-expo);
}

.nav-link.is-active::after {
  transform: scaleX(1);
}

@media (hover: hover) and (pointer: fine) {
  .nav-link:hover::after,
  .nav-link:focus-visible::after {
    transform: scaleX(1);
  }
}

.sheet-enter-active,
.sheet-leave-active {
  transition:
    opacity 450ms var(--ease-out-expo),
    transform 450ms var(--ease-out-expo);
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
  transform: translate3d(0, 1rem, 0);
}
</style>
