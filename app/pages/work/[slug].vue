<script setup lang="ts">
import { caseStudies, findCaseStudy, postsFor, profile, selectedWork, site } from '#shared/content'

const route = useRoute()
const slug = computed(() => String(route.params.slug))

const study = computed(() => findCaseStudy(slug.value))

if (!study.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Case study not found',
    fatal: true,
  })
}

const entry = study.value!
const work = selectedWork.find(item => item.slug === entry.slug)
const index = caseStudies.findIndex(item => item.slug === entry.slug)
const others = caseStudies.filter(item => item.slug !== entry.slug)
const related = postsFor(entry.slug)

const { public: { siteUrl } } = useRuntimeConfig()
const path = `/work/${entry.slug}`
const title = `${entry.seoTitle}${site.titleSeparator}${profile.name}`
const name = work?.name ?? entry.title

usePageSeo({
  title,
  tabTitle: `${name}${site.titleSeparator}${site.shortTitle}`,
  description: entry.seoDescription,
  path,
  ogType: 'article',
  article: { modifiedTime: site.contentUpdatedAt, tags: entry.stack },
  breadcrumbs: [
    { name: profile.name, path: '/' },
    { name: `${name} case study`, path },
  ],
  jsonLd: [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${siteUrl}${path}#article`,
    'headline': entry.seoTitle,
    'description': entry.seoDescription,
    'url': `${siteUrl}${path}`,
    'mainEntityOfPage': `${siteUrl}${path}`,
    'inLanguage': site.lang,
    'dateModified': site.contentUpdatedAt,
    'image': `${siteUrl}${site.ogImage}`,
    'author': personRef(siteUrl),
    'publisher': personRef(siteUrl),
    'isPartOf': { '@id': websiteId(siteUrl) },
    'keywords': entry.stack.join(', '),
    'about': entry.kind === 'role'
      ? {
          '@type': 'Organization',
          'name': entry.title,
          'url': entry.links[0]?.href,
        }
      : {
          '@type': 'SoftwareApplication',
          'name': entry.title,
          'applicationCategory': 'BusinessApplication',
        },
  }],
})
</script>

<template>
  <article class="pt-[calc(var(--spacing-header)+2rem)]">
    <div class="page">
      <NuxtLink to="/#work" class="micro group inline-flex h-10 items-center gap-2 text-fg-muted transition-colors hover:text-fg">
        <span aria-hidden="true" class="transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-x-1">&#8592;</span>
        Back to the index
      </NuxtLink>

      <header class="mt-10 md:mt-16">
        <div class="flex items-end gap-4 md:gap-6">
          <span aria-hidden="true" class="number font-display font-black tabular text-chrome">{{ String(index + 1).padStart(2, '0') }}</span>
          <p class="micro pb-2 text-accent">
            {{ work?.kind ?? entry.subtitle }} · {{ entry.period }}
          </p>
        </div>

        <h1 class="case-title mt-6 font-display font-black text-chrome">
          {{ work?.name ?? entry.title }}
        </h1>

        <div class="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p class="max-w-bio text-body text-fg">
            {{ entry.summary }}
          </p>
          <div v-if="entry.links.length" class="flex flex-wrap gap-2">
            <a
              v-for="link in entry.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              class="pill-outline"
            >{{ link.label }} <span aria-hidden="true">&#8599;</span><span class="sr-only">(opens in a new tab)</span></a>
          </div>
        </div>
      </header>

      <div
        v-if="work"
        class="relative mt-12 aspect-[4/3] overflow-hidden rounded-card border border-line md:aspect-[21/9]"
      >
        <ProjectArt :name="work.name" :palette="work.palette" :caption="work.context" />
      </div>

      <dl class="mt-12 grid gap-8 border-y border-line py-8 sm:grid-cols-3">
        <div>
          <dt class="eyebrow text-fg">
            Role
          </dt>
          <dd class="mt-3 text-fg">
            {{ entry.subtitle }}
          </dd>
        </div>
        <div>
          <dt class="eyebrow text-fg">
            {{ entry.location ? 'Where' : 'When' }}
          </dt>
          <dd class="mt-3 text-fg">
            {{ entry.location ? `${entry.title} · ${entry.location}` : entry.period }}
          </dd>
        </div>
        <div>
          <dt class="eyebrow text-fg">
            Stack
          </dt>
          <dd class="mt-3 font-mono text-meta leading-relaxed text-fg">
            {{ entry.stack.join(' / ') }}
          </dd>
        </div>
      </dl>

      <section v-if="entry.overview.length" class="mt-section grid gap-8 md:grid-cols-12" aria-labelledby="overview-title">
        <h2 id="overview-title" class="eyebrow text-fg md:col-span-3">
          Overview
        </h2>
        <div class="max-w-[64ch] space-y-5 text-body text-fg-muted md:col-span-9">
          <p v-for="para in entry.overview" :key="para">
            {{ para }}
          </p>
        </div>
      </section>

      <section class="mt-section" aria-labelledby="scope-title">
        <h2 id="scope-title" class="eyebrow text-fg">
          {{ entry.kind === 'role' ? 'Key contributions' : 'Project scope' }}
        </h2>
        <ol class="mt-6 border-t border-line">
          <li
            v-for="(item, i) in entry.sections"
            :key="item.title"
            v-reveal="{ delay: Math.min(i, 5) * 50 }"
            class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-line py-7 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.2fr)] md:py-9"
          >
            <span class="font-mono text-sm tabular text-fg-muted">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="font-display text-2xl font-extrabold uppercase tracking-[-0.01em] text-fg">
              {{ item.title }}
            </h3>
            <p v-if="item.description" class="col-start-2 text-fg-muted md:col-start-auto">
              {{ item.description }}
            </p>
          </li>
        </ol>
      </section>

      <section v-if="related.length" class="mt-section" aria-labelledby="related-title">
        <h2 id="related-title" class="eyebrow text-fg">
          Related writing
        </h2>
        <ul class="mt-6 border-t border-line">
          <li v-for="post in related" :key="post.slug">
            <NuxtLink
              :to="`/writing/${post.slug}`"
              class="more-row group flex items-center justify-between gap-6 border-b border-line py-6"
            >
              <span>
                <span class="block text-xl font-medium tracking-[-0.02em] text-fg">{{ post.title }}</span>
                <span class="micro mt-2 block text-fg-muted">{{ post.minutes }} min read</span>
              </span>
              <span aria-hidden="true" class="more-arrow inline-flex size-11 shrink-0 items-center justify-center rounded-pill border border-line text-lg text-fg">&#8599;</span>
            </NuxtLink>
          </li>
        </ul>
      </section>

      <nav aria-label="More work" class="mt-section">
        <p class="eyebrow text-fg">
          More work
        </p>
        <ul class="mt-6 border-t border-line">
          <li v-for="other in others" :key="other.slug">
            <NuxtLink
              :to="`/work/${other.slug}`"
              class="more-row group flex items-center justify-between gap-6 border-b border-line py-6"
            >
              <span class="font-display text-2xl font-extrabold tracking-[-0.03em] text-fg">
                {{ selectedWork.find(item => item.slug === other.slug)?.name ?? other.title }}
              </span>
              <span aria-hidden="true" class="more-arrow inline-flex size-11 shrink-0 items-center justify-center rounded-pill border border-line text-lg text-fg">&#8599;</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.number {
  font-size: var(--text-number);
  line-height: 0.8;
  letter-spacing: -0.05em;
}

.case-title {
  font-size: clamp(3.25rem, 11vw, 10rem);
  line-height: 0.86;
  letter-spacing: -0.055em;
  /* Room for descenders and the last letter inside the chrome fill, which
     only paints the element's own box; the margin gives the height back. */
  padding: 0 0.12em 0.24em 0;
  margin-bottom: -0.16em;
}

.more-arrow {
  transition:
    transform 400ms var(--ease-out-expo),
    border-color 250ms var(--ease-out-quint);
}

.more-row:hover .more-arrow,
.more-row:focus-visible .more-arrow {
  transform: rotate(45deg);
  border-color: var(--color-acc-1);
}
</style>
