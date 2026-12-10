<script setup lang="ts">
import { gsap } from 'gsap'
import { specimen } from '#shared/content'

/*
 * The toolkit as a specimen strip in two rows: square tiles, one logo each.
 * As the page scrolls, the top row drifts left to right and the bottom row
 * right to left, slowly, with a little lag so it eases rather than snaps.
 * In each row the tile nearest the centre of the viewport inverts to paper.
 */
const half = Math.ceil(specimen.length / 2)
const rows = [
  specimen.slice(0, half).map((tile, i) => ({ ...tile, n: i + 1 })),
  specimen.slice(half).map((tile, i) => ({ ...tile, n: half + i + 1 })),
]

const section = useTemplateRef<HTMLElement>('section')
const tracks = useTemplateRef<HTMLElement[]>('tracks')
const active = ref<number[]>([-1, -1])

function pickActive() {
  const centre = window.innerWidth / 2
  active.value = (tracks.value ?? []).map((track) => {
    let best = -1
    let bestDistance = Infinity
    ;[...track.children].forEach((tile, i) => {
      const rect = tile.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - centre)
      if (distance < bestDistance) {
        bestDistance = distance
        best = i
      }
    })
    return best
  })
}

useGsap(section, () => {
  const [top, bottom] = tracks.value ?? []
  if (!top || !bottom) return

  // How far a row has to travel for every tile to pass through view.
  const overflow = (track: HTMLElement) => Math.max(0, track.scrollWidth - window.innerWidth)
  const scrollTrigger = (onUpdate?: () => void) => ({
    trigger: section.value,
    start: 'top bottom',
    end: 'bottom top',
    // A number rather than `true`: the row catches up over 1.5s, which reads
    // as a slow glide instead of tracking every wheel tick.
    scrub: 1.5,
    invalidateOnRefresh: true,
    onUpdate,
  })

  gsap.fromTo(top, { x: () => -overflow(top) }, { x: 0, ease: 'none', scrollTrigger: scrollTrigger(pickActive) })
  gsap.fromTo(bottom, { x: 0 }, { x: () => -overflow(bottom), ease: 'none', scrollTrigger: scrollTrigger() })
  pickActive()
})
</script>

<template>
  <section
    ref="section"
    aria-labelledby="toolkit-label"
    class="overflow-clip border-y border-line bg-surface py-10 md:py-14"
  >
    <div class="page flex items-baseline justify-between gap-6">
      <h2 id="toolkit-label" class="eyebrow text-fg">
        Toolkit
      </h2>
      <p class="micro hidden text-fg-muted sm:block">
        {{ specimen.length }} specimens · scroll
      </p>
    </div>

    <div class="mt-6 flex flex-col gap-3">
      <ul
        v-for="(row, r) in rows"
        :key="r"
        ref="tracks"
        class="ribbon-track flex w-max gap-3 px-[var(--spacing-gutter)]"
      >
        <li
          v-for="(tile, i) in row"
          :key="tile.name"
          class="tile relative flex shrink-0 flex-col justify-between rounded-media border p-3"
          :class="i === active[r] ? 'is-active border-paper bg-paper text-paper-ink' : 'border-line bg-ink-800 text-fg'"
        >
          <div class="flex items-start justify-between gap-2">
            <span class="font-mono text-[0.625rem] tabular opacity-60">{{ String(tile.n).padStart(2, '0') }}</span>
            <span class="min-w-0 truncate font-mono text-[0.625rem] uppercase opacity-60">{{ tile.group }}</span>
          </div>
          <span
            aria-hidden="true"
            class="logo"
            :class="{ 'logo-chrome': i !== active[r] }"
            :style="{ '--logo': `url(/img/stack/${tile.logo}.svg)` }"
          />
          <span class="micro text-current">{{ tile.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ribbon-track {
  will-change: transform;
}

.tile {
  width: clamp(7.5rem, 10vw, 9.5rem);
  aspect-ratio: 1;
  transition:
    background-color 400ms var(--ease-out-quint),
    border-color 400ms var(--ease-out-quint),
    color 400ms var(--ease-out-quint);
}

.tile .micro {
  color: inherit;
  font-size: 0.625rem;
}

/* Logos are single-colour SVGs used as masks, so they take any fill: the
   chrome gradient on dark tiles, plain ink on the active paper tile. */
.logo {
  display: block;
  width: clamp(2.25rem, 3.4vw, 3rem);
  aspect-ratio: 1;
  background: currentColor;
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}

.logo-chrome {
  background: var(--chrome);
}

/* Without motion the rows don't travel, so let them be swiped instead. */
@media (prefers-reduced-motion: reduce) {
  .ribbon-track {
    width: auto;
    overflow-x: auto;
    scrollbar-width: none;
  }
}
</style>
