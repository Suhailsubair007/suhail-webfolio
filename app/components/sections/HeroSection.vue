<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hero, profile } from '#shared/content'

/*
 * The depth sandwich, back to front:
 *   1. field   — green-black ground, a soft glow and grain
 *   2. ghost   — an outlined band of disciplines, drifting behind the subject
 *   3. title   — the chrome headline
 *   4. subject — the transparent cut-out, standing in front of the headline
 *   5. corners — micro-copy and the call to action
 */

// Every letter gets a global index so the rise staggers across the whole headline.
const lines = (() => {
  let index = 0
  return hero.headline.map(words =>
    words.map(word => [...word].map(char => ({ char, index: index++ }))),
  )
})()

// The portrait is the largest thing on the first screen, so it is preloaded
// at high priority; on a slow connection it would otherwise queue behind
// the scripts. Two widths: small screens at 1× take the lighter one.
const SUBJECT_SIZES = '(min-width: 48rem) 32rem, 21rem'
const subjectSet = (ext: 'avif' | 'webp') => `/img/subject-480.${ext} 480w, /img/subject-751.${ext} 751w`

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
usePauseOffscreen(section)
const title = useTemplateRef<HTMLElement>('title')
const subjectScroll = useTemplateRef<HTMLElement>('subjectScroll')
const subjectCursor = useTemplateRef<HTMLElement>('subjectCursor')

let ctx: gsap.Context | undefined
let removePointer: (() => void) | undefined

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!section.value || !title.value || !subjectScroll.value || !subjectCursor.value) return

  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    const scrub = {
      trigger: section.value,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }

    // The headline travels at 0.6× page speed as the hero leaves.
    gsap.to(title.value, {
      y: () => (section.value?.offsetHeight ?? 0) * 0.4,
      ease: 'none',
      scrollTrigger: { ...scrub, invalidateOnRefresh: true },
    })

    // The subject grows and softens as it goes.
    gsap.to(subjectScroll.value, {
      scale: 1.08,
      filter: 'blur(6px)',
      ease: 'none',
      scrollTrigger: scrub,
    })
  }, section.value)

  // Cursor parallax: ±6° of turn and ±12px of travel, eased toward the pointer.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const el = subjectCursor.value
    gsap.set(el, { transformPerspective: 1200 })
    const to = {
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }),
      rotationY: gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: 'power3.out' }),
      rotationX: gsap.quickTo(el, 'rotationX', { duration: 0.9, ease: 'power3.out' }),
    }

    const onPointer = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1
      const ny = (event.clientY / window.innerHeight) * 2 - 1
      to.x(nx * 12)
      to.y(ny * 12)
      to.rotationY(nx * 6)
      to.rotationX(-ny * 6)
    }

    window.addEventListener('pointermove', onPointer, { passive: true })
    removePointer = () => window.removeEventListener('pointermove', onPointer)
  }
})

onUnmounted(() => {
  ctx?.revert()
  removePointer?.()
})
</script>

<template>
  <section
    id="top"
    ref="section"
    data-snap
    class="hero relative isolate overflow-hidden bg-surface md:h-svh md:min-h-[44rem]"
  >
    <!-- 1. Field -->
    <div aria-hidden="true" class="hero-field absolute inset-0 -z-20" />

    <!-- 2. Ghost word -->
    <div aria-hidden="true" class="hero-ghost pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden select-none overflow-hidden md:block">
      <!-- Two identical runs, so the loop at -50% is seamless. -->
      <div class="ghost-track flex w-max">
        <p v-for="run in 2" :key="run" class="flex shrink-0 items-center font-display font-black uppercase">
          <template v-for="word in hero.ghost" :key="word">
            <span class="ghost-word">{{ word }}</span>
            <span class="ghost-star">&#10022;</span>
          </template>
        </p>
      </div>
    </div>

    <div class="page relative flex h-full flex-col pt-[calc(var(--spacing-header)+1.5rem)] md:pt-[calc(var(--spacing-header)+2.5rem)]">
      <!-- Top-right note -->
      <a
        href="#contact"
        class="eyebrow group order-last text-fg mt-6 self-start md:order-none md:mt-0 md:self-end"
      >
        <TypeIn :text="hero.status" :delay="700" />
        <span aria-hidden="true" class="arrow-diag -ml-1 inline-block text-accent">&#8599;</span>
      </a>

      <!-- 3. Title -->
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
          <span v-for="(letters, w) in words" :key="w" class="hero-word">
            <span
              v-for="letter in letters"
              :key="letter.index"
              class="hero-letter"
              :class="letter.char === '.' ? 'hero-stop' : 'text-chrome'"
              :style="{ '--i': letter.index }"
            >{{ letter.char }}</span>
          </span>
        </span>
      </h1>

      <!-- 4. Subject -->
      <div class="hero-subject pointer-events-none relative z-20 mx-auto mt-4 w-fit md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
        <div ref="subjectScroll" class="origin-bottom">
          <div ref="subjectCursor">
            <!-- AVIF first (half the bytes), WebP for the rest. Preloaded in
                 useHead above, so it starts before the scripts. -->
            <picture>
              <source type="image/avif" :srcset="subjectSet('avif')" :sizes="SUBJECT_SIZES">
              <source type="image/webp" :srcset="subjectSet('webp')" :sizes="SUBJECT_SIZES">
              <img
                src="/img/subject-751.webp"
                :alt="`Portrait of ${profile.name}`"
                width="751"
                height="1100"
                fetchpriority="high"
                decoding="async"
                class="subject-img h-[min(58svh,30rem)] w-auto md:h-[min(72svh,46rem)]"
              >
            </picture>
          </div>
        </div>
      </div>

      <!-- 5. Corners -->
      <div class="relative z-30 mt-2 flex flex-col gap-8 pb-10 md:absolute md:inset-x-[var(--spacing-gutter)] md:bottom-8 md:mt-0 md:flex-row md:items-end md:justify-between md:pb-0">
        <p class="micro max-w-[32ch] text-fg">
          <TypeIn
            v-for="(line, i) in hero.bio"
            :key="line"
            :text="line"
            :delay="800 + i * 220"
            class="block"
          />
        </p>

        <div class="flex flex-col items-start gap-4 md:items-end">
          <p class="micro text-fg-muted">
            <LocalTime :city="hero.city" :time-zone="hero.timeZone" :zone-label="hero.timeZoneLabel" />
          </p>
          <a :href="`mailto:${profile.email}`" class="pill-glow hero-cta">
            Say hello <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-field {
  background:
    linear-gradient(to bottom, transparent 70%, var(--color-ink-900)),
    radial-gradient(38% 46% at 50% 78%, rgb(31 212 127 / 0.16), transparent 70%),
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

/* Outlined, not filled: the band reads as texture behind the portrait. */
.hero-ghost {
  font-size: 15vw;
  line-height: 0.8;
  letter-spacing: -0.04em;
  white-space: nowrap;
  transform: translateY(10%);
  /* Dissolves before the section edge, so the crop never reads as a hard line. */
  mask-image: linear-gradient(to bottom, #000 40%, transparent 88%);
}

.ghost-word {
  color: transparent;
  -webkit-text-stroke: 1.5px rgb(230 236 233 / 0.24);
}

.ghost-star {
  margin-inline: 0.28em;
  font-size: 0.26em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgb(31 212 127 / 0.55);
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

.hero-letter {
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

.arrow-diag {
  transition: transform 400ms var(--ease-out-expo);
}

.group:hover .arrow-diag {
  transform: rotate(45deg);
}

/* Intro: letters rise out of their masks, the subject arrives, the CTA
   glows on last. Pure CSS from the first frame. */
@media (prefers-reduced-motion: no-preference) {
  .hero-letter {
    animation: letter-rise 1.1s var(--ease-out-expo) both;
    animation-delay: calc(var(--i) * 35ms);
  }

  .subject-img {
    animation: subject-in 1.1s var(--ease-out-expo) 0.3s both;
  }

  .hero-cta {
    animation: fade-in 700ms var(--ease-out-expo) 1.2s both;
  }

  .ghost-track {
    animation: ghost-drift 60s linear infinite;
  }

  [data-offscreen] .ghost-track {
    animation-play-state: paused;
  }
}

@keyframes ghost-drift {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes letter-rise {
  from {
    transform: translate3d(0, 110%, 0);
  }
}

@keyframes subject-in {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
}
</style>
