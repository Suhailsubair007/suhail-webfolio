<script setup lang="ts">
import { findCaseStudy, findPost, posts, profile, selectedWork, site } from '#shared/content'

const route = useRoute()

// Post bodies are Markdown, turned into HTML strings at build time (see the
// markdown plugin in nuxt.config.ts). Each one is its own chunk.
const bodies = import.meta.glob<string>('../../../content/posts/*.md', { import: 'default' })

const post = findPost(String(route.params.slug))
const loadBody = post && bodies[`../../../content/posts/${post.slug}.md`]

if (!post || !loadBody) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const study = post.caseStudy ? findCaseStudy(post.caseStudy) : undefined
const studyName = study && (selectedWork.find(item => item.slug === study.slug)?.name ?? study.title)
const others = posts.filter(item => item.slug !== post.slug).slice(0, 3)

const { public: { siteUrl } } = useRuntimeConfig()
const path = `/writing/${post.slug}`
const modified = post.updatedAt ?? post.publishedAt

usePageSeo({
  title: `${post.title}${site.titleSeparator}${profile.name}`,
  tabTitle: `${post.title}${site.titleSeparator}${site.shortTitle}`,
  description: post.description,
  path,
  ogType: 'article',
  article: { publishedTime: post.publishedAt, modifiedTime: modified, tags: post.tags },
  breadcrumbs: [
    { name: profile.name, path: '/' },
    { name: 'Writing', path: '/writing' },
    { name: post.title, path },
  ],
  jsonLd: [{
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${siteUrl}${path}#post`,
    'headline': post.title,
    'description': post.description,
    'url': `${siteUrl}${path}`,
    'mainEntityOfPage': `${siteUrl}${path}`,
    'datePublished': post.publishedAt,
    'dateModified': modified,
    'inLanguage': site.lang,
    'image': `${siteUrl}${site.ogImage}`,
    'author': personRef(siteUrl),
    'publisher': personRef(siteUrl),
    'isPartOf': { '@id': `${siteUrl}/writing#blog` },
    'keywords': post.tags.join(', '),
    'timeRequired': `PT${post.minutes}M`,
  }],
})

const html = await loadBody()
</script>

<template>
  <article class="pt-[calc(var(--spacing-header)+2rem)]">
    <div class="page">
      <NuxtLink to="/writing" class="micro group inline-flex h-10 items-center gap-2 text-fg-muted transition-colors hover:text-fg">
        <span aria-hidden="true" class="transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-x-1">&#8592;</span>
        All writing
      </NuxtLink>

      <header class="mx-auto mt-10 max-w-[46rem] md:mt-16">
        <p class="micro text-accent">
          <PostDate :iso="post.publishedAt" /> · {{ post.minutes }} min read
        </p>
        <h1 class="post-title mt-6 font-display font-extrabold text-fg">
          {{ post.title }}
        </h1>
        <p class="mt-6 text-body text-fg-muted">
          {{ post.description }}
        </p>
        <p class="micro mt-6 border-b border-line pb-8 text-fg-muted">
          By <NuxtLink to="/" class="text-fg underline decoration-line underline-offset-4 hover:decoration-current">{{ profile.name }}</NuxtLink>
          · {{ post.tags.join(' · ') }}
        </p>
      </header>

      <!-- eslint-disable-next-line vue/no-v-html -- HTML built at compile time from our own Markdown -->
      <div class="post-body mx-auto mt-10 max-w-[46rem]" v-html="html" />

      <aside class="mx-auto mt-section max-w-[46rem] rounded-card border border-line p-6 md:p-8" aria-label="About the author">
        <p class="eyebrow text-fg">
          About the author
        </p>
        <p class="mt-4 text-body text-fg">
          I’m {{ profile.name }}, a {{ profile.role.toLowerCase() }} in {{ profile.location }}. I build web and mobile products end to end, from the data model to the release.
          <template v-if="study">
            This post comes out of my work on
            <NuxtLink :to="`/work/${study.slug}`" class="underline decoration-line underline-offset-4 hover:decoration-current">{{ studyName }}</NuxtLink>.
          </template>
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a :href="`mailto:${profile.email}`" class="pill-glow">
            Email me <span aria-hidden="true">&#8599;</span>
          </a>
          <NuxtLink to="/#work" class="pill-outline">
            See my work <span aria-hidden="true">&#8594;</span>
          </NuxtLink>
        </div>
      </aside>

      <nav v-if="others.length" aria-label="More writing" class="mt-section">
        <p class="eyebrow text-fg">
          More writing
        </p>
        <ul class="mt-6 border-t border-line">
          <li v-for="other in others" :key="other.slug">
            <NuxtLink
              :to="`/writing/${other.slug}`"
              class="more-row group flex items-center justify-between gap-6 border-b border-line py-6"
            >
              <span class="text-xl font-medium tracking-[-0.02em] text-fg">{{ other.title }}</span>
              <span aria-hidden="true" class="more-arrow inline-flex size-11 shrink-0 items-center justify-center rounded-pill border border-line text-lg text-fg">&#8599;</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.post-title {
  font-size: clamp(2.25rem, 1.4rem + 3.4vw, 4rem);
  line-height: 1.02;
  letter-spacing: -0.035em;
}

/* Long-form type for the Markdown body. */
.post-body {
  font-size: var(--text-body);
  line-height: 1.75;
  color: var(--color-fg-muted);
}

.post-body :deep(> * + *) {
  margin-top: 1.25em;
}

.post-body :deep(h2) {
  margin-top: 2.4em;
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-fg);
}

.post-body :deep(h3) {
  margin-top: 2em;
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-fg);
}

.post-body :deep(strong) {
  font-weight: 600;
  color: var(--color-fg);
}

.post-body :deep(a) {
  color: var(--color-fg);
  text-decoration: underline;
  text-decoration-color: var(--color-acc-2);
  text-underline-offset: 0.2em;
}

.post-body :deep(a:hover) {
  color: var(--color-acc-1);
}

.post-body :deep(ul),
.post-body :deep(ol) {
  padding-left: 1.4em;
}

.post-body :deep(ul) {
  list-style: disc;
}

.post-body :deep(ol) {
  list-style: decimal;
}

.post-body :deep(li + li) {
  margin-top: 0.5em;
}

.post-body :deep(li::marker) {
  color: var(--color-acc-2);
}

.post-body :deep(:not(pre) > code) {
  padding: 0.1em 0.35em;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-ink-800);
  font-family: var(--font-mono);
  font-size: 0.85em;
  color: var(--color-fg);
}

.post-body :deep(pre) {
  overflow-x: auto;
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-media);
  background: var(--color-ink-800);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.65;
  color: var(--color-fg);
}

.post-body :deep(blockquote) {
  padding-left: 1.2em;
  border-left: 2px solid var(--color-acc-2);
  color: var(--color-fg);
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
