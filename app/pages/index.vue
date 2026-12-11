<script setup lang="ts">
import { education, experience, profile, site, skills, socials } from '#shared/content'

const { public: { siteUrl } } = useRuntimeConfig()

// Same form as the home canonical and the sitemap loc: origin with its trailing slash.
const homeUrl = `${siteUrl}/`
const [firstName, ...rest] = profile.name.split(' ')
const degree = education[0]

// The one full description of the person; every other page refers to it by @id.
// The phone number is left out on purpose: scrapers harvest it and search
// engines do not need it.
const personLd = {
  '@type': 'Person',
  '@id': personId(siteUrl),
  'name': profile.name,
  'givenName': firstName,
  'familyName': rest.join(' '),
  'jobTitle': profile.role,
  'description': site.description,
  'email': `mailto:${profile.email}`,
  'url': homeUrl,
  'image': {
    '@type': 'ImageObject',
    'url': `${siteUrl}${profile.avatar}`,
    'caption': `Portrait of ${profile.name}`,
  },
  'address': {
    '@type': 'PostalAddress',
    'addressLocality': 'Kochi',
    'addressRegion': 'Kerala',
    'addressCountry': 'IN',
  },
  'sameAs': socials
    .filter(social => social.href.startsWith('http'))
    .map(social => social.href),
  'worksFor': {
    '@type': 'Organization',
    'name': profile.currentCompany.name,
    'url': profile.currentCompany.url,
  },
  'hasOccupation': {
    '@type': 'Occupation',
    'name': profile.role,
    'occupationLocation': { '@type': 'City', 'name': 'Kochi' },
    'skills': skills.flatMap(group => group.items).join(', '),
  },
  'alumniOf': degree && {
    '@type': 'CollegeOrUniversity',
    'name': degree.institution,
    'address': degree.location,
  },
  'knowsAbout': [...new Set([
    ...skills.flatMap(group => group.items),
    ...experience.flatMap(role => role.stack),
  ])],
}

// ProfilePage is the page type search engines expect for a person's own site.
const profilePageLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${homeUrl}#profile`,
  'url': homeUrl,
  'name': site.title,
  'description': site.description,
  'inLanguage': site.lang,
  'dateModified': site.contentUpdatedAt,
  'isPartOf': { '@id': websiteId(siteUrl) },
  'mainEntity': personLd,
}

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId(siteUrl),
  'name': site.shortTitle,
  'alternateName': site.title,
  'url': homeUrl,
  'description': site.description,
  'inLanguage': site.lang,
  'publisher': { '@id': personId(siteUrl) },
}

const root = useTemplateRef<HTMLElement>('root')
useStackedSheets(root)

usePageSeo({
  title: site.title,
  tabTitle: `${site.shortTitle}${site.titleSeparator}${site.tabTag}`,
  description: site.description,
  path: '/',
  ogType: 'profile',
  jsonLd: [profilePageLd, websiteLd],
})
</script>

<template>
  <div ref="root">
    <HeroSection />
    <AboutSection />
    <PracticeSection />
    <WorkSection />
    <ToolkitSection />
    <ContactSection />
  </div>
</template>
