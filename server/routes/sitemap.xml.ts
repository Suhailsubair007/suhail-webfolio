import { caseStudies, posts, profile } from '#shared/content'
import { site } from '#shared/content/site'

interface Entry {
  path: string
  lastmod: string
  image?: { loc: string, title: string }
}

// Google ignores <changefreq> and <priority>, so only <lastmod> is given, and
// it has to be accurate per page for Google to keep trusting it.
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)

  const latestPost = posts
    .map(post => post.updatedAt ?? post.publishedAt)
    .sort()
    .at(-1) ?? site.contentUpdatedAt

  const entries: Entry[] = [
    {
      path: '/',
      lastmod: site.contentUpdatedAt,
      // The portrait, so image search can tie the face to the name.
      image: { loc: `${siteUrl}${profile.avatar}`, title: `${profile.name}, ${profile.role}` },
    },
    ...caseStudies.map(entry => ({ path: `/work/${entry.slug}`, lastmod: site.contentUpdatedAt })),
    { path: '/writing', lastmod: latestPost },
    ...posts.map(post => ({ path: `/writing/${post.slug}`, lastmod: post.updatedAt ?? post.publishedAt })),
  ]

  const urls = entries
    .map(entry => [
      '  <url>',
      `    <loc>${escapeXml(`${siteUrl}${entry.path}`)}</loc>`,
      `    <lastmod>${entry.lastmod}</lastmod>`,
      ...(entry.image
        ? [
            '    <image:image>',
            `      <image:loc>${escapeXml(entry.image.loc)}</image:loc>`,
            '    </image:image>',
          ]
        : []),
      '  </url>',
    ].join('\n'))
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`
})
