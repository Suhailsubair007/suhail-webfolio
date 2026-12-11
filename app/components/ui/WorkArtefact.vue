<script setup lang="ts">
/**
 * The cover of a case study: a line drawing of the system the work was
 * about, not a picture of its name.
 *   deelo  — the platform: five apps and portals on one GraphQL API,
 *            which runs dispatch, pricing, payments and push, on
 *            MongoDB, Redis and AWS.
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
  <figure class="artefact relative m-0 flex flex-col gap-6 overflow-hidden bg-ink-800 p-5 sm:absolute sm:inset-0 sm:justify-between md:p-7">
    <div aria-hidden="true" class="artefact-grid pointer-events-none absolute inset-0" />

    <span v-if="caption" class="micro relative text-fg-muted">{{ caption }}</span>

    <svg
      v-if="slug === 'deelo'"
      class="relative mx-auto hidden h-full max-h-[80%] w-full sm:block"
      viewBox="0 0 1200 520"
      fill="none"
      role="img"
      aria-label="Diagram: the customer app, runner app, website, admin portal and merchant CRM all use one GraphQL API, which runs dispatch and matching, bookings and pricing, payments and wallets, and notifications by push, SMS and WhatsApp, on MongoDB, Redis and AWS."
    >
      <g class="link">
        <!-- apps → API -->
        <path d="M240 85C360 85 360 225 480 225" />
        <path d="M240 165C360 165 360 225 480 225" />
        <path d="M240 245C360 245 360 225 480 225" />
        <path d="M240 325C360 325 360 225 480 225" />
        <path d="M240 405C360 405 360 225 480 225" />
        <!-- API → modules -->
        <path d="M720 225C810 225 810 85 900 85" />
        <path d="M720 225C810 225 810 165 900 165" />
        <path d="M720 225C810 225 810 245 900 245" />
        <path d="M720 225C810 225 810 325 900 325" />
        <!-- API → data -->
        <path d="M600 280C600 340 465 340 465 400" />
        <path d="M600 280V400" />
        <path d="M600 280C600 340 735 340 735 400" />
      </g>

      <g class="node">
        <rect x="50" y="60" width="190" height="50" rx="25" />
        <rect x="50" y="140" width="190" height="50" rx="25" />
        <rect x="50" y="220" width="190" height="50" rx="25" />
        <rect x="50" y="300" width="190" height="50" rx="25" />
        <rect x="50" y="380" width="190" height="50" rx="25" />
        <rect x="900" y="60" width="250" height="50" rx="25" />
        <rect x="900" y="140" width="250" height="50" rx="25" />
        <rect x="900" y="220" width="250" height="50" rx="25" />
        <rect x="900" y="300" width="250" height="50" rx="25" />
      </g>
      <g class="node-data">
        <rect x="400" y="400" width="130" height="50" rx="25" />
        <rect x="535" y="400" width="130" height="50" rx="25" />
        <rect x="670" y="400" width="130" height="50" rx="25" />
      </g>
      <rect class="node-core" x="480" y="170" width="240" height="110" rx="28" />

      <g class="dot">
        <circle cx="360" cy="195" r="5" />
        <circle cx="360" cy="275" r="5" />
        <circle cx="810" cy="155" r="5" />
        <circle cx="810" cy="275" r="5" />
      </g>

      <g class="label">
        <text x="145" y="85" text-anchor="middle">Customer app</text>
        <text x="145" y="165" text-anchor="middle">Runner app</text>
        <text x="145" y="245" text-anchor="middle">Website</text>
        <text x="145" y="325" text-anchor="middle">Admin portal</text>
        <text x="145" y="405" text-anchor="middle">Merchant CRM</text>
        <text x="1025" y="85" text-anchor="middle">Dispatch and matching</text>
        <text x="1025" y="165" text-anchor="middle">Bookings and pricing</text>
        <text x="1025" y="245" text-anchor="middle">Payments and wallets</text>
        <text x="1025" y="325" text-anchor="middle">Push, SMS, WhatsApp</text>
        <text x="465" y="425" text-anchor="middle">MongoDB</text>
        <text x="600" y="425" text-anchor="middle">Redis</text>
        <text x="735" y="425" text-anchor="middle">AWS</text>
      </g>
      <g class="label-core">
        <text x="600" y="215" text-anchor="middle">GraphQL API</text>
        <text x="600" y="242" text-anchor="middle" class="label-sub">TypeScript · Node.js</text>
      </g>
    </svg>

    <svg
      v-else-if="slug === 'ecloto'"
      class="relative mx-auto hidden h-full max-h-[80%] w-full sm:block"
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

    <!-- Phones: the same system as stacked layers, large enough to read. -->
    <svg
      v-if="slug === 'deelo'"
      class="relative w-full sm:hidden"
      viewBox="0 0 400 636"
      fill="none"
      role="img"
      aria-label="Diagram: the customer app, runner app, website, admin portal and merchant CRM all use one GraphQL API, which runs dispatch and matching, bookings and pricing, payments and wallets, and notifications by push, SMS and WhatsApp, on MongoDB, Redis and AWS."
    >
      <rect class="group" x="4" y="4" width="392" height="146" rx="20" />
      <text class="label-group" x="22" y="28">apps and portals</text>
      <rect class="pill" x="20" y="44" width="176" height="40" rx="20" />
      <text class="label-sm" x="108" y="64" text-anchor="middle">Customer app</text>
      <rect class="pill" x="204" y="44" width="176" height="40" rx="20" />
      <text class="label-sm" x="292" y="64" text-anchor="middle">Runner app</text>
      <rect class="pill" x="20" y="94" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="77.3333" y="114" text-anchor="middle">Website</text>
      <rect class="pill" x="142.667" y="94" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="200" y="114" text-anchor="middle">Admin portal</text>
      <rect class="pill" x="265.333" y="94" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="322.667" y="114" text-anchor="middle">Merchant CRM</text>
      <path class="spine" d="M200 150V200" />
      <circle class="spine-dot" cx="200" cy="175" r="4.5" />
      <rect class="node-core" x="90" y="200" width="220" height="90" rx="26" />
      <text class="label-core-t" x="200" y="236" text-anchor="middle">GraphQL API</text>
      <text class="label-core-s" x="200" y="262" text-anchor="middle">TypeScript · Node.js</text>
      <path class="spine" d="M200 290V340" />
      <circle class="spine-dot" cx="200" cy="315" r="4.5" />
      <rect class="group" x="4" y="340" width="392" height="146" rx="20" />
      <text class="label-group" x="22" y="364">services</text>
      <rect class="pill" x="20" y="380" width="176" height="40" rx="20" />
      <text class="label-sm" x="108" y="400" text-anchor="middle">Dispatch &amp; matching</text>
      <rect class="pill" x="204" y="380" width="176" height="40" rx="20" />
      <text class="label-sm" x="292" y="400" text-anchor="middle">Bookings &amp; pricing</text>
      <rect class="pill" x="20" y="430" width="176" height="40" rx="20" />
      <text class="label-sm" x="108" y="450" text-anchor="middle">Payments &amp; wallets</text>
      <rect class="pill" x="204" y="430" width="176" height="40" rx="20" />
      <text class="label-sm" x="292" y="450" text-anchor="middle">Push, SMS, WhatsApp</text>
      <path class="spine" d="M200 486V536" />
      <circle class="spine-dot" cx="200" cy="511" r="4.5" />
      <rect class="group" x="4" y="536" width="392" height="96" rx="20" />
      <text class="label-group" x="22" y="560">data and cloud</text>
      <rect class="pill" x="20" y="576" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="77.3333" y="596" text-anchor="middle">MongoDB</text>
      <rect class="pill" x="142.667" y="576" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="200" y="596" text-anchor="middle">Redis</text>
      <rect class="pill" x="265.333" y="576" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="322.667" y="596" text-anchor="middle">AWS</text>
    </svg>
    <svg
      v-else-if="slug === 'ecloto'"
      class="relative w-full sm:hidden"
      viewBox="0 0 400 390"
      fill="none"
      role="img"
      aria-label="Diagram: web, Android and iOS clients connect to one WebSocket server, which delivers direct messages, group messages and push notifications."
    >
      <rect class="group" x="4" y="4" width="392" height="96" rx="20" />
      <text class="label-group" x="22" y="28">clients</text>
      <rect class="pill" x="20" y="44" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="77.3333" y="64" text-anchor="middle">Web</text>
      <rect class="pill" x="142.667" y="44" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="200" y="64" text-anchor="middle">Android</text>
      <rect class="pill" x="265.333" y="44" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="322.667" y="64" text-anchor="middle">iOS</text>
      <path class="spine" d="M200 100V150" />
      <circle class="spine-dot" cx="200" cy="125" r="4.5" />
      <rect class="node-core" x="90" y="150" width="220" height="90" rx="26" />
      <text class="label-core-t" x="200" y="186" text-anchor="middle">WebSocket server</text>
      <text class="label-core-s" x="200" y="212" text-anchor="middle">Bun · TypeScript</text>
      <path class="spine" d="M200 240V290" />
      <circle class="spine-dot" cx="200" cy="265" r="4.5" />
      <rect class="group" x="4" y="290" width="392" height="96" rx="20" />
      <text class="label-group" x="22" y="314">delivers</text>
      <rect class="pill" x="20" y="330" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="77.3333" y="350" text-anchor="middle">Direct chat</text>
      <rect class="pill" x="142.667" y="330" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="200" y="350" text-anchor="middle">Group chat</text>
      <rect class="pill" x="265.333" y="330" width="114.667" height="40" rx="20" />
      <text class="label-sm" x="322.667" y="350" text-anchor="middle">Push</text>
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

.link path {
  stroke: rgb(230 236 233 / 0.35);
  stroke-width: 1.5;
}

.node rect {
  stroke: rgb(230 236 233 / 0.35);
  stroke-width: 1.5;
  fill: var(--color-ink-900);
}

.node-data rect {
  stroke: rgb(107 255 184 / 0.35);
  stroke-width: 1.5;
  fill: var(--color-ink-900);
}

.node-core {
  stroke: var(--color-acc-1);
  stroke-width: 2;
  fill: rgb(107 255 184 / 0.07);
}

.group {
  stroke: rgb(230 236 233 / 0.18);
  stroke-width: 1.5;
  stroke-dasharray: 5 6;
}

.pill {
  stroke: rgb(230 236 233 / 0.35);
  stroke-width: 1.5;
  fill: var(--color-ink-900);
}

.spine {
  stroke: var(--color-acc-1);
  stroke-width: 1.5;
}

.spine-dot {
  fill: var(--color-acc-1);
}

.label-group,
.label-sm,
.label-core-t,
.label-core-s {
  font-family: var(--font-mono);
  dominant-baseline: middle;
}

.label-group {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  fill: var(--color-fg-muted);
}

.label-sm {
  font-size: 13px;
  fill: var(--color-fg-muted);
}

.label-core-t {
  font-size: 16px;
  fill: var(--color-fg);
}

.label-core-s {
  font-size: 13px;
  fill: var(--color-fg-muted);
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

.label-core text {
  fill: var(--color-fg);
  font-size: 17px;
}

.label-core .label-sub {
  fill: var(--color-fg-muted);
  font-size: 14px;
}
</style>
