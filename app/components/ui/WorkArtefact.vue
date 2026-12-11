<script setup lang="ts">
/**
 * The cover of a case study: a line drawing of the system the work was
 * about, not a picture of its name.
 *   deelo  — service-area matching: the customer falls inside one
 *            provider's boundary, and that provider is the match.
 *   ecloto — Orgface's real-time core: three clients on one WebSocket
 *            server, fanning out to direct chat, group chat and push.
 */
defineProps<{
  slug: string
  caption?: string
  label: string
}>()
</script>

<template>
  <figure class="artefact absolute inset-0 m-0 flex flex-col justify-between overflow-hidden bg-ink-800 p-5 md:p-7">
    <div aria-hidden="true" class="artefact-grid pointer-events-none absolute inset-0" />

    <span v-if="caption" class="micro relative text-fg-muted">{{ caption }}</span>

    <svg
      v-if="slug === 'deelo'"
      class="relative mx-auto h-full max-h-[80%] w-full"
      viewBox="0 0 1200 520"
      fill="none"
      role="img"
      aria-label="Diagram: three provider service areas; the customer's location falls inside one of them, which makes that provider the match."
    >
      <g class="area">
        <path d="M140 120 330 80 430 190 380 330 210 360 110 250Z" />
        <path d="M820 90 1030 130 1090 280 980 400 840 340 800 200Z" />
      </g>
      <path class="area-match" d="M470 140 680 110 790 230 760 390 560 420 440 300Z" />

      <g class="provider">
        <rect x="259" y="214" width="12" height="12" />
        <rect x="944" y="234" width="12" height="12" />
      </g>
      <rect class="provider-match" x="594" y="224" width="12" height="12" />

      <path class="match-link" d="M640 300 600 230" />
      <circle class="pin-ring" cx="640" cy="300" r="18" />
      <circle class="pin" cx="640" cy="300" r="7" />

      <g class="label">
        <text x="170" y="396">service area</text>
        <text x="279" y="224">provider</text>
        <text x="964" y="244">provider</text>
        <text x="614" y="222">provider · match</text>
        <text x="664" y="320">customer</text>
        <text x="960" y="432">service area</text>
        <text x="470" y="98" class="label-match">covers the customer</text>
      </g>
    </svg>

    <svg
      v-else-if="slug === 'ecloto'"
      class="relative mx-auto h-full max-h-[80%] w-full"
      viewBox="0 0 1200 520"
      fill="none"
      role="img"
      aria-label="Diagram: web, Android and iOS clients connect to one WebSocket server, which delivers direct messages, group messages and push notifications."
    >
      <g class="link">
        <path d="M220 150C350 150 350 260 480 260" />
        <path d="M220 260H480" />
        <path d="M220 370C350 370 350 260 480 260" />
        <path d="M720 260C810 260 810 178 900 178" />
        <path d="M720 260H900" />
        <path d="M720 260C810 260 810 398 900 398" />
      </g>

      <g class="node">
        <rect x="60" y="122" width="160" height="56" rx="28" />
        <rect x="60" y="232" width="160" height="56" rx="28" />
        <rect x="60" y="342" width="160" height="56" rx="28" />
        <rect x="900" y="150" width="200" height="56" rx="28" />
        <rect x="900" y="232" width="200" height="56" rx="28" />
        <rect x="900" y="370" width="200" height="56" rx="28" />
      </g>
      <rect class="node-core" x="480" y="200" width="240" height="120" rx="28" />

      <g class="dot">
        <circle cx="350" cy="205" r="5" />
        <circle cx="350" cy="260" r="5" />
        <circle cx="810" cy="219" r="5" />
        <circle cx="810" cy="329" r="5" />
      </g>

      <g class="label">
        <text x="140" y="150" text-anchor="middle">Web</text>
        <text x="140" y="260" text-anchor="middle">Android</text>
        <text x="140" y="370" text-anchor="middle">iOS</text>
        <text x="1000" y="178" text-anchor="middle">Direct chat</text>
        <text x="1000" y="260" text-anchor="middle">Group chat</text>
        <text x="1000" y="398" text-anchor="middle">Push</text>
      </g>
      <g class="label-core">
        <text x="600" y="255" text-anchor="middle">WebSocket server</text>
        <text x="600" y="282" text-anchor="middle" class="label-sub">Bun · TypeScript</text>
      </g>
    </svg>

    <figcaption class="relative max-w-[48ch] text-sm text-fg-muted">
      {{ label }}
    </figcaption>
  </figure>
</template>

<style scoped>
.artefact-grid {
  opacity: 0.06;
  background-image:
    linear-gradient(to right, #fff 1px, transparent 1px),
    linear-gradient(to bottom, #fff 1px, transparent 1px);
  background-size: 2.5rem 2.5rem;
  mask-image: radial-gradient(80% 80% at 50% 50%, #000, transparent);
}

.area path {
  stroke: rgb(230 236 233 / 0.3);
  stroke-width: 1.5;
  stroke-dasharray: 6 6;
}

.area-match {
  stroke: var(--color-acc-1);
  stroke-width: 2;
  fill: rgb(107 255 184 / 0.07);
}

.provider rect {
  fill: var(--color-fg-muted);
}

.provider-match {
  fill: var(--color-acc-1);
}

.pin {
  fill: var(--color-fg);
}

.pin-ring {
  stroke: var(--color-fg);
  stroke-width: 1.5;
  opacity: 0.5;
}

.link path {
  stroke: rgb(230 236 233 / 0.35);
  stroke-width: 1.5;
}

.match-link {
  stroke: var(--color-acc-1);
  stroke-width: 1.5;
  stroke-dasharray: 4 5;
}

.node rect {
  stroke: rgb(230 236 233 / 0.35);
  stroke-width: 1.5;
  fill: var(--color-ink-900);
}

.node-core {
  stroke: var(--color-acc-1);
  stroke-width: 2;
  fill: rgb(107 255 184 / 0.07);
}

.dot circle {
  fill: var(--color-acc-1);
}

.label text,
.label-core text {
  font-family: var(--font-mono);
  font-size: 15px;
  letter-spacing: 0.02em;
  fill: var(--color-fg-muted);
  dominant-baseline: middle;
}

.label text:not([text-anchor]) {
  dominant-baseline: auto;
}

.label .label-match {
  fill: var(--color-acc-1);
}

.label-core text {
  fill: var(--color-fg);
  font-size: 17px;
}

.label-core .label-sub {
  fill: var(--color-fg-muted);
  font-size: 14px;
}
</style>
