<script setup lang="ts">
import { caseStories, caseStudies, findCaseStudy, postsFor, profile, selectedWork, site } from '#shared/content'

const route = useRoute()
const slug = computed(() => String(route.params.slug))

const study = computed(() => findCaseStudy(slug.value))

if (!study.value || !caseStories[study.value.slug]) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Case study not found',
    fatal: true,
  })
}

const entry = study.value!
const work = selectedWork.find(item => item.slug === entry.slug)
const others = caseStudies.filter(item => item.slug !== entry.slug)
const related = postsFor(entry.slug)
const story = caseStories[entry.slug]!
const otherLinks = others.map(other => ({
  slug: other.slug,
  name: selectedWork.find(item => item.slug === other.slug)?.name ?? other.title,
}))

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
  <CaseStoryLayout
    :story="story"
    :name="name"
    :work="work"
    :links="entry.links"
    :related="related"
    :others="otherLinks"
  />
</template>
