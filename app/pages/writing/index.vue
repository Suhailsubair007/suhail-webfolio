<script setup lang="ts">
import { posts, profile, site } from '#shared/content'

const { public: { siteUrl } } = useRuntimeConfig()

const title = `Writing on Full Stack Development${site.titleSeparator}${profile.name}`
const description = `Notes by ${profile.name}, a full stack developer in Kochi, India, on TypeScript, GraphQL, MongoDB, React Native, Bun and AWS, from building real products.`

usePageSeo({
  title,
  tabTitle: `Writing${site.titleSeparator}${site.shortTitle}`,
  description,
  path: '/writing',
  breadcrumbs: [
    { name: profile.name, path: '/' },
    { name: 'Writing', path: '/writing' },
  ],
  jsonLd: [{
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${siteUrl}/writing#blog`,
    'name': `${profile.name} — Writing`,
    'description': description,
    'url': `${siteUrl}/writing`,
    'inLanguage': site.lang,
    'author': personRef(siteUrl),
    'publisher': personRef(siteUrl),
    'isPartOf': { '@id': websiteId(siteUrl) },
    'blogPost': posts.map(post => ({
      '@type': 'BlogPosting',
      'headline': post.title,
      'description': post.description,
      'url': `${siteUrl}/writing/${post.slug}`,
      'datePublished': post.publishedAt,
      'dateModified': post.updatedAt ?? post.publishedAt,
      'author': personRef(siteUrl),
    })),
  }],
})
</script>

<template>
  <div class="pt-[calc(var(--spacing-header)+2rem)]">
    <div class="page">
      <NuxtLink to="/" class="micro group inline-flex h-10 items-center gap-2 text-fg-muted transition-colors hover:text-fg">
        <span aria-hidden="true" class="transition-transform duration-[400ms] ease-[var(--ease-out-expo)] group-hover:-translate-x-1">&#8592;</span>
        Back to the index
      </NuxtLink>

      <header class="mt-10 md:mt-16">
        <p class="eyebrow text-accent">
          {{ posts.length }} notes
        </p>
        <h1 class="page-title mt-6 font-display font-black lowercase text-chrome">
          writing
        </h1>
        <p class="mt-10 max-w-bio border-t border-line pt-8 text-body text-fg">
          Notes from building products as a full stack developer: the problems behind the features, and the TypeScript, React Native and AWS details that solved them.
        </p>
      </header>

      <ol class="mt-section border-t border-line">
        <li v-for="post in posts" :key="post.slug">
          <NuxtLink
            :to="`/writing/${post.slug}`"
            class="post-row group grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <span class="micro text-fg-muted md:col-span-3">
              <PostDate :iso="post.publishedAt" /> · {{ post.minutes }} min read
            </span>
            <div class="md:col-span-8">
              <h2 class="font-display text-2xl font-extrabold tracking-[-0.02em] text-fg">
                {{ post.title }}
              </h2>
              <span class="mt-3 block max-w-[64ch] text-fg-muted">{{ post.description }}</span>
              <span class="micro mt-4 block text-accent">{{ post.tags.join(' · ') }}</span>
            </div>
            <span aria-hidden="true" class="post-arrow hidden size-11 shrink-0 items-center justify-center justify-self-end rounded-pill border border-line text-lg text-fg md:inline-flex">&#8599;</span>
          </NuxtLink>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.page-title {
  font-size: clamp(3.5rem, 12vw, 11rem);
  line-height: 0.86;
  letter-spacing: -0.055em;
  padding: 0 0.12em 0.16em 0;
  margin-bottom: -0.1em;
}

.post-arrow {
  transition:
    transform 400ms var(--ease-out-expo),
    border-color 250ms var(--ease-out-quint);
}

.post-row:hover .post-arrow,
.post-row:focus-visible .post-arrow {
  transform: rotate(45deg);
  border-color: var(--color-acc-1);
}
</style>
