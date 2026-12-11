import { about, caseStudies, education, experience, posts, profile, selectedWork, skills, socials } from '#shared/content'
import { site } from '#shared/content/site'

/**
 * /llms.txt: a plain-Markdown summary of the site for AI assistants and
 * answer engines (see llmstxt.org). Built from the same content as the
 * pages, so it never drifts from them.
 */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const nameOf = (slug: string, fallback: string) => selectedWork.find(item => item.slug === slug)?.name ?? fallback

  const lines = [
    `# ${profile.name}`,
    '',
    `> ${site.description}`,
    '',
    ...about.intro.flatMap(para => [para, '']),
    `- Role: ${profile.role}`,
    `- Location: ${profile.location}`,
    `- Availability: ${profile.availability}`,
    `- Email: ${profile.email}`,
    `- Resume: ${siteUrl}${profile.resumeUrl}`,
    ...socials.filter(social => social.href.startsWith('http')).map(social => `- ${social.label}: ${social.href}`),
    '',
    '## Experience',
    '',
    ...experience.map(role => `- ${role.role}, ${role.company} (${role.period}): ${role.summary}`),
    ...education.map(item => `- ${item.degree} ${item.field}, ${item.institution} (${item.period})${item.note ? `, ${item.note}` : ''}`),
    '',
    '## Skills',
    '',
    ...skills.map(group => `- ${group.category}: ${group.items.join(', ')}`),
    '',
    '## Case studies',
    '',
    ...caseStudies.map(entry => `- [${nameOf(entry.slug, entry.title)}](${siteUrl}/work/${entry.slug}): ${entry.seoDescription}`),
    '',
    '## Writing',
    '',
    ...posts.map(post => `- [${post.title}](${siteUrl}/writing/${post.slug}): ${post.description}`),
    '',
  ]

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return lines.join('\n')
})
