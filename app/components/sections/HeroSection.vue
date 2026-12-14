<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hero, profile } from '#shared/content'

/*
 * Back to front:
 *   1. field   — green-black ground with a faint glow and grain
 *   2. title   — the chrome headline
 *   3. subject — the transparent cut-out, standing in front of the headline
 *   4. corners — the status, a short bio and the call to action
 *
 * Two pieces of motion only: the words rise out of their masks, and the
 * portrait settles in. With a mouse or trackpad, the headline also drifts a
 * little slower than the page as the hero leaves.
 */

// Each word gets an index so the rise staggers word by word.
const lines = (() => {
  let index = 0
  return hero.headline.map(words =>
    words.map(word => ({ index: index++, letters: [...word] })),
  )
})()

// The portrait is the largest thing on the first screen, so it is preloaded
// at high priority; on a slow connection it would otherwise queue behind
// the scripts. Two widths: small screens at 1× take the lighter one.
const SUBJECT_SIZES = '(min-width: 48rem) 37rem, 21rem'
const subjectSet = (ext: 'avif' | 'webp') => `/img/hero-480.${ext} 480w, /img/hero-720.${ext} 720w, /img/hero-1008.${ext} 1008w`

useHead({
  link: [{
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imagesrcset: subjectSet('avif'),
    imagesizes: SUBJECT_SIZES,
    fetchpriority: 'high',
  }],
})

const section = useTemplateRef<HTMLElement>('section')
const title = useTemplateRef<HTMLElement>('title')

let ctx: gsap.Context | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Mouse and trackpad only: on a phone the hero is short and scroll-linked
  // work only competes with the swipe.
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  if (!section.value || !title.value) return

  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    // The headline travels at 0.7× page speed as the hero leaves.
    gsap.to(title.value, {
      y: () => (section.value?.offsetHeight ?? 0) * 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
  }, section.value)
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <section
    id="top"
    ref="section"
    class="hero relative isolate overflow-hidden bg-surface md:h-svh md:min-h-[44rem]"
  >
    <!-- 1. Field -->
    <div aria-hidden="true" class="hero-field absolute inset-0 -z-20" />

    <div class="page relative flex h-full flex-col pt-[calc(var(--spacing-header)+1.5rem)] md:pt-[calc(var(--spacing-header)+2.5rem)]">
      <!-- Status -->
      <a
        href="#contact"
        class="group order-last mt-6 inline-flex items-center gap-2.5 self-start text-sm font-medium text-fg md:order-none md:mt-0 md:self-end"
      >
        <span aria-hidden="true" class="live-dot" />
        {{ hero.status }}
        <span aria-hidden="true" class="arrow text-fg-muted">&#8594;</span>
      </a>

      <!-- 2. Title -->
      <!-- The page's one heading. The poster letters are decoration; the
           heading's text is who this is, which is what screen readers announce
           and what search engines read as the page's main topic. -->
      <h1
        ref="title"
        class="hero-title relative z-10 mt-4 font-display font-black lowercase md:mt-6"
      >
        <span class="sr-only">{{ hero.label }}: {{ hero.headline.flat().join(' ') }}</span>
        <span
          v-for="(words, l) in lines"
          :key="l"
          aria-hidden="true"
          class="hero-line"
        >
          <span v-for="word in words" :key="word.index" class="hero-word">
            <span class="hero-word-inner" :style="{ '--w': word.index }">
              <span
                v-for="(char, c) in word.letters"
                :key="c"
                :class="char === '.' ? 'hero-stop' : 'text-chrome'"
              >{{ char }}</span>
            </span>
          </span>
        </span>
      </h1>

      <!-- 3. Subject -->
      <div class="hero-subject pointer-events-none relative z-20 mx-auto mt-4 w-fit md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
        <!-- AVIF first (half the bytes), WebP for the rest. Preloaded in
             useHead above, so it starts before the scripts. -->
        <picture>
          <source type="image/avif" :srcset="subjectSet('avif')" :sizes="SUBJECT_SIZES">
          <source type="image/webp" :srcset="subjectSet('webp')" :sizes="SUBJECT_SIZES">
          <img
            src="/img/hero-1008.webp"
            :alt="`Portrait of ${profile.name}`"
            width="1008"
            height="1259"
            fetchpriority="high"
            decoding="async"
            class="subject-img h-[min(58svh,26rem)] w-auto md:h-[min(72svh,46rem)]"
          >
        </picture>
      </div>

      <!-- 4. Corners -->
      <div class="relative z-30 mt-2 flex flex-col gap-8 pb-10 md:absolute md:inset-x-[var(--spacing-gutter)] md:bottom-8 md:mt-0 md:flex-row md:items-end md:justify-between md:pb-0">
        <p class="max-w-[34ch] text-sm leading-relaxed text-fg">
          {{ hero.bio }}
        </p>

        <a :href="`mailto:${profile.email}`" class="btn-primary self-start md:self-auto">
          Email me
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-field {
  background:
    linear-gradient(to bottom, transparent 70%, var(--color-ink-900)),
    radial-gradient(38% 46% at 50% 78%, rgb(31 212 127 / 0.06), transparent 70%),
    radial-gradient(70% 60% at 50% 0%, rgb(12 24 20 / 0.9), transparent 70%),
    var(--color-ink-900);
}

/* Fine grain, so the field reads as a surface rather than a flat fill. */
.hero-field::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Headline. 19vw on phones, where each word takes its own line. */
.hero-title {
  font-size: 19vw;
  line-height: var(--text-hero--line-height);
  letter-spacing: var(--text-hero--letter-spacing);
}

.hero-line {
  display: block;
}

.hero-line:last-child {
  text-align: right;
}

/* Each word is its own mask. The padding keeps descenders inside the mask;
   the negative margin gives the space back so the leading stays at .86. */
.hero-word {
  display: block;
  overflow: hidden;
  padding-bottom: 0.14em;
  margin-bottom: -0.14em;
}

.hero-word-inner {
  display: inline-block;
}

/* The full stop is the one spot of colour in the headline. */
.hero-stop {
  color: var(--color-acc-1);
}

@media (width >= 48rem) {
  .hero-title {
    font-size: var(--text-hero);
  }

  .hero-word {
    display: inline-block;
  }

  .hero-word + .hero-word {
    margin-left: 0.22em;
  }
}

/* The cut-out fades into the ground instead of ending on a hard edge. */
.subject-img {
  mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
}

/* Words rise out of their masks; the subject settles in. Pure CSS from the
   first frame, transform only, so the headline is painted immediately. */
@media (prefers-reduced-motion: no-preference) {
  .hero-word-inner {
    animation: word-rise 1s var(--ease-out-expo) both;
    animation-delay: calc(var(--w) * 120ms);
  }

  .subject-img {
    animation: subject-in 1.1s var(--ease-out-expo) 0.2s both;
  }
}

@keyframes word-rise {
  from {
    transform: translate3d(0, 110%, 0);
  }
}

@keyframes subject-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}
</style>
