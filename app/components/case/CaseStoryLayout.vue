<script setup lang="ts">
import type { CaseStory, WorkItem } from '#shared/content'
import { posts, profile } from '#shared/content'
import type { Post, ProjectLink } from '#shared/types/portfolio'

/*
 * A role's case study, ordered for how it is read: the claim, four numbers
 * and the facts above the fold for a recruiter's first minute; then the
 * systems in depth, how I work, and the timeline for whoever keeps going.
 */
const props = defineProps<{
  story: CaseStory
  name: string
  work?: WorkItem
  links: ProjectLink[]
  related: Post[]
  others: { slug: string, name: string }[]
}>()

const postTitle = (slug: string) => posts.find(post => post.slug === slug)?.title
const metricCols = computed(() => (props.story.metrics.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'))
</script>

<template>
  <article class="pt-[calc(var(--spacing-header)+2rem)]">
    <div class="page">
      <NuxtLink to="/#work" class="group inline-flex h-10 items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
        <span aria-hidden="true" class="transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-x-1">&#8592;</span>
        All work
      </NuxtLink>

      <!-- The claim -->
      <header class="mt-10 md:mt-16">
        <p class="micro text-accent">
          {{ story.kicker }}
        </p>
        <h1 class="case-title mt-6 font-display font-black text-fg">
          {{ name }}
        </h1>
        <p class="mt-5 text-fg-muted">
          {{ story.roleLine }}
        </p>

        <div class="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:items-end">
          <p class="headline text-fg lg:col-span-8">
            {{ story.headline }}
          </p>
          <div class="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="btn-primary">
              Resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
            </a>
            <a
              v-for="link in links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary text-fg"
            >{{ link.label }} <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span></a>
          </div>
        </div>
      </header>

      <!-- Four numbers -->
      <dl class="mt-12 grid grid-cols-2 border-t border-l border-line" :class="metricCols">
        <div
          v-for="(metric, i) in story.metrics"
          :key="metric.label"
          v-reveal="{ delay: i * 60 }"
          class="flex flex-col-reverse justify-end gap-3 border-r border-b border-line p-5 md:p-7"
        >
          <dt class="max-w-[26ch] text-sm leading-relaxed text-fg-muted">
            {{ metric.label }}
          </dt>
          <dd class="metric font-display font-black text-fg">
            {{ metric.value }}
          </dd>
        </div>
      </dl>

      <!-- The system, drawn -->
      <div
        v-if="work"
        class="relative mt-12 overflow-hidden rounded-card border border-line sm:aspect-[4/3] md:aspect-[21/9]"
      >
        <WorkArtefact :slug="work.slug" :caption="work.context" :label="work.thesis" />
      </div>

      <!-- The brief and the facts -->
      <section class="mt-section grid gap-12 lg:grid-cols-12 lg:gap-8" aria-labelledby="brief-title">
        <div class="lg:col-span-7">
          <h2 id="brief-title" class="eyebrow text-fg">
            The brief
          </h2>
          <div class="mt-6 max-w-[62ch] space-y-5 text-body text-fg-muted">
            <p v-for="para in story.brief" :key="para">
              {{ para }}
            </p>
          </div>
        </div>

        <dl class="facts self-start rounded-card border border-line lg:col-span-5 xl:col-span-4 xl:col-start-9">
          <div v-for="fact in story.facts" :key="fact.label" class="fact grid gap-1 px-6 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
            <dt class="micro pt-1 text-fg-muted">
              {{ fact.label }}
            </dt>
            <dd class="text-fg">
              {{ fact.value }}
            </dd>
          </div>
        </dl>
      </section>

      <!-- What I work on -->
      <section class="mt-section" aria-labelledby="surfaces-title">
        <h2 id="surfaces-title" class="eyebrow text-fg">
          What I worked on
        </h2>
        <ul class="mt-6 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="surface in story.surfaces"
            :key="surface.name"
            class="border-r border-b border-line px-5 py-5"
          >
            <span class="flex items-center gap-2.5 font-medium text-fg">
              <span aria-hidden="true" class="size-1.5 shrink-0 bg-acc-1" />
              {{ surface.name }}
            </span>
            <span class="mt-1 block pl-4 text-sm text-fg-muted">{{ surface.note }}</span>
          </li>
        </ul>
      </section>

      <!-- Systems in depth -->
      <section class="mt-section" aria-labelledby="systems-title">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <h2 id="systems-title" class="eyebrow text-fg">
            Key systems
          </h2>
          <p class="text-sm text-fg-muted">
            The problem, what I built, and how it turned out.
          </p>
        </div>

        <div class="mt-6 border-t border-line">
          <article
            v-for="system in story.systems"
            :key="system.title"
            class="grid gap-8 border-b border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-8"
          >
            <header class="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <p class="micro text-accent">
                {{ system.area }}
              </p>
              <h3 class="system-title mt-4 font-display font-extrabold text-fg">
                {{ system.title }}
              </h3>
              <p class="mt-5 font-mono text-xs leading-relaxed text-fg-muted">
                {{ system.stack.join(' · ') }}
              </p>
              <NuxtLink
                v-if="system.post && postTitle(system.post)"
                :to="`/writing/${system.post}`"
                class="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg underline decoration-line underline-offset-4 hover:decoration-current"
              >
                Read the write-up <span aria-hidden="true" class="arrow">&#8594;</span>
                <span class="sr-only">: {{ postTitle(system.post) }}</span>
              </NuxtLink>
            </header>

            <div class="lg:col-span-7 lg:col-start-6">
              <p class="micro text-fg-muted">
                The problem
              </p>
              <p class="mt-3 text-body text-fg">
                {{ system.problem }}
              </p>

              <p class="micro mt-9 text-fg-muted">
                What I built
              </p>
              <ul class="mt-3 border-t border-line">
                <li
                  v-for="point in system.built"
                  :key="point"
                  class="flex gap-3 border-b border-line py-4 text-fg-muted"
                >
                  <span aria-hidden="true" class="mt-[0.6em] size-1.5 shrink-0 bg-acc-1" />
                  <span>{{ point }}</span>
                </li>
              </ul>

              <p class="outcome mt-9 border-l-2 border-acc-2 pl-5 text-lg font-medium text-fg">
                {{ system.outcome }}
              </p>
            </div>
          </article>
        </div>
      </section>

      <!-- How I work and the timeline, on paper -->
      <section class="mt-section grid gap-12 rounded-card bg-paper p-6 text-paper-ink md:grid-cols-12 md:gap-10 md:p-12" aria-label="How I work and timeline">
        <div class="md:col-span-7">
          <h2 class="eyebrow text-paper-ink">
            How I work
          </h2>
          <ul class="mt-6 border-t border-paper-ink/15">
            <li v-for="practice in story.practices" :key="practice.title" class="border-b border-paper-ink/15 py-5">
              <h3 class="font-display text-xl font-extrabold tracking-[-0.01em] text-paper-ink">
                {{ practice.title }}
              </h3>
              <p class="mt-2 max-w-[56ch] text-paper-ink/75">
                {{ practice.text }}
              </p>
            </li>
          </ul>
        </div>

        <div class="md:col-span-5">
          <h2 class="eyebrow text-paper-ink">
            Timeline
          </h2>
          <ol class="timeline mt-6">
            <li v-for="(step, i) in story.timeline" :key="i" class="relative grid grid-cols-[5.5rem_1fr] gap-4 pb-6 last:pb-0">
              <span
                v-if="i < story.timeline.length - 1"
                aria-hidden="true"
                class="rail absolute top-[1.1em] bottom-[-0.6em] w-px bg-paper-ink/20"
              />
              <span class="micro pt-1 text-paper-ink/65">{{ step.when }}</span>
              <span class="relative pl-5 text-paper-ink">
                <span aria-hidden="true" class="absolute top-[0.55em] left-0 size-2 rounded-full bg-paper-ink" />
                {{ step.what }}
              </span>
            </li>
          </ol>
        </div>
      </section>

      <!-- Stack by layer -->
      <section class="mt-section" aria-labelledby="stack-title">
        <h2 id="stack-title" class="eyebrow text-fg">
          Stack by layer
        </h2>
        <dl class="mt-6 border-t border-line">
          <div
            v-for="row in story.stackByLayer"
            :key="row.layer"
            class="grid gap-2 border-b border-line py-4 md:grid-cols-12 md:gap-8"
          >
            <dt class="micro pt-1 text-fg-muted md:col-span-3">
              {{ row.layer }}
            </dt>
            <dd class="text-fg md:col-span-9">
              {{ row.items }}
            </dd>
          </div>
        </dl>
      </section>

      <section v-if="related.length" class="mt-section" aria-labelledby="related-title">
        <h2 id="related-title" class="eyebrow text-fg">
          Related writing
        </h2>
        <ul class="mt-6 border-t border-line">
          <li v-for="post in related" :key="post.slug">
            <NuxtLink
              :to="`/writing/${post.slug}`"
              class="group flex items-center justify-between gap-6 border-b border-line py-6"
            >
              <span>
                <span class="block text-xl font-medium tracking-[-0.02em] text-fg">{{ post.title }}</span>
                <span class="mt-2 block text-sm text-fg-muted">{{ post.minutes }} min read</span>
              </span>
              <span aria-hidden="true" class="arrow shrink-0 text-xl text-fg-muted">&#8594;</span>
            </NuxtLink>
          </li>
        </ul>
      </section>

      <!-- Hiring call -->
      <section class="mt-section border-t border-line pt-12" aria-labelledby="hire-title">
        <h2 id="hire-title" class="hire font-display font-black lowercase text-fg">
          hiring for a role like this?
        </h2>
        <div class="mt-8 flex flex-wrap gap-3">
          <a :href="`mailto:${profile.email}`" class="btn-primary">Email me</a>
          <a :href="profile.resumeUrl" target="_blank" rel="noopener noreferrer" class="btn-secondary text-fg">
            Resume <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>

      <nav v-if="others.length" aria-label="More work" class="mt-section">
        <p class="eyebrow text-fg">
          More work
        </p>
        <ul class="mt-6 border-t border-line">
          <li v-for="other in others" :key="other.slug">
            <NuxtLink
              :to="`/work/${other.slug}`"
              class="group flex items-center justify-between gap-6 border-b border-line py-6"
            >
              <span class="font-display text-2xl font-extrabold tracking-[-0.03em] text-fg">{{ other.name }}</span>
              <span aria-hidden="true" class="arrow shrink-0 text-xl text-fg-muted">&#8594;</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.case-title {
  font-size: clamp(3.25rem, 11vw, 10rem);
  line-height: 0.86;
  letter-spacing: -0.055em;
  /* Room for descenders inside the line box; the margin gives it back. */
  padding: 0 0.12em 0.24em 0;
  margin-bottom: -0.16em;
}

.headline {
  font-size: clamp(1.375rem, 1.1rem + 1.1vw, 2.125rem);
  line-height: 1.25;
  letter-spacing: -0.02em;
  font-weight: 500;
  text-wrap: balance;
}

.metric {
  font-size: clamp(2.5rem, 1.6rem + 3vw, 4.25rem);
  line-height: 0.9;
  letter-spacing: -0.045em;
}

.system-title {
  font-size: clamp(1.625rem, 1.2rem + 1.4vw, 2.375rem);
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.facts {
  background: rgb(255 255 255 / 0.02);
}

.fact + .fact {
  border-top: 1px solid var(--color-line);
}

/* A thin rule joins the timeline's dots: the date column, the gap, then
   half a dot. */
.rail {
  left: calc(5.5rem + 1rem + 0.25rem);
  transform: translateX(-50%);
}

.hire {
  font-size: clamp(2.25rem, 1.2rem + 4.5vw, 5.5rem);
  line-height: 0.92;
  letter-spacing: -0.045em;
}
</style>
