import { profile } from '#shared/content/profile'

/**
 * Shared pieces of the structured data (schema.org JSON-LD).
 *
 * The full Person is described once, on the home page, under a stable @id.
 * Every other page points back to it by that @id (with the name and URL
 * repeated, for parsers that do not follow references across pages), so
 * search engines read the whole site as one person's work.
 */
export function personId(siteUrl: string) {
  return `${siteUrl}/#person`
}

export function personRef(siteUrl: string) {
  return {
    '@type': 'Person',
    '@id': personId(siteUrl),
    'name': profile.name,
    'url': `${siteUrl}/`,
  }
}

export function websiteId(siteUrl: string) {
  return `${siteUrl}/#website`
}
