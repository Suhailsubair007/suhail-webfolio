import { posts, profile } from '#shared/content'
import { site } from '#shared/content/site'

/** RSS 2.0 feed of the writing, linked from every page's <head>. */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString()
  const latest = posts.map(post => post.updatedAt ?? post.publishedAt).sort().at(-1) ?? site.contentUpdatedAt

  const items = posts
    .map((post) => {
      const url = `${siteUrl}/writing/${post.slug}`
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${rfc822(post.publishedAt)}</pubDate>
      <dc:creator>${escapeXml(profile.name)}</dc:creator>
${post.tags.map(tag => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`
    })
    .join('\n')

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(`${profile.name} — Writing`)}</title>
    <link>${siteUrl}/writing</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(`Notes on full stack development by ${profile.name}, ${profile.role.toLowerCase()} in ${profile.location}.`)}</description>
    <language>${site.lang.toLowerCase()}</language>
    <lastBuildDate>${rfc822(latest)}</lastBuildDate>
${items}
  </channel>
</rss>
`
})
