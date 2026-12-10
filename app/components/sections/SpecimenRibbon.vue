<script setup lang="ts">
import { specimen } from '#shared/content'

/*
 * The toolkit, one screen tall: the heading, then four rows of tool cards
 * drifting sideways, each row the other way from the one above it. A row
 * holds still while it is pointed at. On desktop the hero snaps straight
 * here on the first scroll (see plugins/lenis.client.ts).
 */
type Tool = (typeof specimen)[number]

const pick = (...groups: string[]) => specimen.filter(tool => groups.includes(tool.group))

// Each row is repeated until it is long enough to cover a wide screen, then
// doubled, so sliding it by half its width loops without a seam.
const MIN_PER_ROW = 8
const rows = [
  pick('Language', 'Web'),
  pick('Mobile', 'Backend'),
  pick('Database', 'Infrastructure'),
  pick('Tools', 'AI'),
].map((tools) => {
  const run: Tool[] = []
  while (run.length < MIN_PER_ROW) run.push(...tools)
  return { run, seconds: run.length * 3.6 }
})

const section = useTemplateRef<HTMLElement>('section')
usePauseOffscreen(section)
</script>

<template>
  <section
    id="toolkit"
    ref="section"
    aria-labelledby="toolkit-label"
    data-snap
    class="toolkit flex flex-col overflow-clip border-b border-line bg-surface md:h-svh"
  >
    <div class="page flex flex-wrap items-end justify-between gap-6 pt-[clamp(3.5rem,9vh,6rem)]">
      <div>
        <h2 id="toolkit-label" class="eyebrow text-fg">
          Toolkit
        </h2>
        <p class="toolkit-title mt-4 font-display font-black lowercase text-chrome">
          what i build with.
        </p>
      </div>
      <p class="micro text-fg-muted">
        {{ specimen.length }} tools · drifting
      </p>
    </div>

    <!-- The readable list; the moving rows below repeat it for show. -->
    <ul class="sr-only">
      <li v-for="tool in specimen" :key="tool.name">
        {{ tool.name }} ({{ tool.group }})
      </li>
    </ul>

    <div aria-hidden="true" class="rows mt-[clamp(2rem,5vh,3.5rem)] flex min-h-0 flex-1 flex-col gap-3 pb-[clamp(2rem,6vh,4rem)]">
      <div v-for="(row, r) in rows" :key="r" class="row relative min-h-0 flex-1">
        <div
          class="track flex h-full w-max"
          :class="{ 'is-reverse': r % 2 === 1 }"
          :style="{ '--seconds': `${row.seconds}s` }"
        >
          <template v-for="copy in 2" :key="copy">
            <div
              v-for="(tool, i) in row.run"
              :key="`${copy}-${i}`"
              class="tile mr-3 flex h-full shrink-0 flex-col justify-between rounded-media border border-line bg-ink-800 p-4 text-fg"
            >
              <span class="flex items-start justify-between gap-3">
                <span class="logo" :style="{ '--logo': `url(/img/stack/${tool.logo}.svg)` }" />
                <span class="micro text-[0.625rem] opacity-60">{{ tool.group }}</span>
              </span>
              <span class="tile-name font-medium">{{ tool.name }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.toolkit-title {
  font-size: clamp(2.5rem, 1rem + 4.4vw, 5rem);
  line-height: 0.9;
  letter-spacing: -0.045em;
}

/* The rows fade out at both screen edges instead of being cut. */
.rows {
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

/* Phones have no fixed height to share out, so each row sets its own. */
.row {
  height: 6.25rem;
}

@media (width >= 48rem) {
  .row {
    height: auto;
  }
}

.track {
  animation: drift var(--seconds) linear infinite;
}

.track.is-reverse {
  animation-direction: reverse;
}

.row:hover .track,
[data-offscreen] .track {
  animation-play-state: paused;
}

.tile {
  width: clamp(11rem, 16vw, 17rem);
  transition:
    background-color 350ms var(--ease-out-quint),
    border-color 350ms var(--ease-out-quint),
    color 350ms var(--ease-out-quint);
}

.tile-name {
  font-size: clamp(1rem, 0.6rem + 0.8vw, 1.375rem);
  letter-spacing: -0.01em;
  line-height: 1.1;
}

/* Logos are single-colour SVGs used as masks, so they take any fill. */
.logo {
  display: block;
  flex-shrink: 0;
  width: clamp(1.75rem, 2.4vw, 2.5rem);
  aspect-ratio: 1;
  background: var(--chrome);
  -webkit-mask: var(--logo) center / contain no-repeat;
  mask: var(--logo) center / contain no-repeat;
}

@media (hover: hover) and (pointer: fine) {
  .tile:hover {
    border-color: var(--color-paper);
    background-color: var(--color-paper);
    color: var(--color-paper-ink);
  }

  .tile:hover .logo {
    background: var(--color-paper-ink);
  }
}

@keyframes drift {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

/* Without motion the rows stay put and can be swiped instead. */
@media (prefers-reduced-motion: reduce) {
  .track {
    animation: none;
  }

  .row {
    overflow-x: auto;
    scrollbar-width: none;
  }
}
</style>
