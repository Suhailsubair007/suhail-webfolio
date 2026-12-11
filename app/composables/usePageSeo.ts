import { site } from '#shared/content/site'

export interface Crumb {
  name: string
  /** Site path, such as /writing. */
  path: string
}

interface PageSeoOptions {
  /** The full title, used where there is room: search results and link previews. */
  title: string
  /** A short title for the browser tab; may change over time. Falls back to `title`. */
  tabTitle?: MaybeRefOrGetter<string>
  description: string
  path: string
  ogType?: 'website' | 'profile' | 'article'
  /** For ogType article: Open Graph article:* tags. */
  article?: {
    publishedTime?: string
    modifiedTime?: string
    tags?: readonly string[]
  }
  /** The trail from home to this page, home first and this page last. */
  breadcrumbs?: Crumb[]
  jsonLd?: Record<string, unknown>[]
}

// Crawlers that run scripts read the title after hydration, so they keep the
// full title rather than a short or changing tab title.
const CRAWLER = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview/i

export function usePageSeo(options: PageSeoOptions) {
  const { public: { siteUrl } } = useRuntimeConfig()
  // Home canonicalises to the origin with its trailing slash, matching the sitemap loc exactly.
  const url = `${siteUrl}${options.path}`
  const image = `${siteUrl}${site.ogImage}`

  // The server-rendered HTML always carries the full title: it is what search
  // results and link previews show. The tab title only takes over in a
  // visitor's browser once the page is running.
  const showTabTitle = ref(false)
  onMounted(() => {
    showTabTitle.value = options.tabTitle !== undefined && !CRAWLER.test(navigator.userAgent)
  })

  useSeoMeta({
    title: () => (showTabTitle.value ? toValue(options.tabTitle) : undefined) ?? options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.ogType ?? 'website',
    ogUrl: url,
    ogSiteName: site.shortTitle,
    ogLocale: site.locale,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: site.ogImageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image,
    twitterImageAlt: site.ogImageAlt,
    articlePublishedTime: options.article?.publishedTime,
    articleModifiedTime: options.article?.modifiedTime,
    articleAuthor: options.article ? [`${siteUrl}/`] : undefined,
    articleTag: options.article?.tags ? [...options.article.tags] : undefined,
  })

  const nodes = [...(options.jsonLd ?? [])]
  if (options.breadcrumbs?.length) {
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': options.breadcrumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        'position': i + 1,
        'name': crumb.name,
        'item': `${siteUrl}${crumb.path}`,
      })),
    })
  }

  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: nodes.map((node, i) => ({
      key: `ld-${i}`,
      type: 'application/ld+json',
      innerHTML: JSON.stringify(node),
    })),
  })
}
