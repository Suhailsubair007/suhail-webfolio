import type { NavItem } from '../types/portfolio'

export const site = {
  // The title search results show. Name first: name searches are the ones
  // this site has to win; role and city cover the long-tail searches.
  title: 'Suhail Subair — Full Stack Developer in Kochi, India',
  shortTitle: 'Suhail Subair',
  // Joins a page name to the site name in a tab title: "Deelo · Suhail Subair".
  titleSeparator: ' · ',
  // The home tab cycles through these once after load, then rests on the last.
  // The last one is what a crawler that runs scripts reads as the title, so
  // it carries the role people search for.
  tabTags: ['Web · Mobile · Cloud', 'Product Engineer', 'Full Stack Developer'],
  description:
    'Suhail Subair is a full stack developer in Kochi, India, building with TypeScript, Next.js, React Native and GraphQL. Open to startup and product roles.',
  locale: 'en_IN',
  themeColor: '#040807',
  ogImage: '/og.png',
  ogImageAlt: 'Suhail Subair — Full Stack Developer, Kochi, India',
  keywords: [
    'Suhail Subair',
    'Full Stack Developer',
    'React Native Developer',
    'Next.js',
    'TypeScript',
    'Node.js',
    'GraphQL',
    'MongoDB',
    'AWS',
    'Kochi',
    'Kerala',
    'India',
  ],
  /** Last change to the home page and case studies, for sitemap lastmod. */
  contentUpdatedAt: '2026-12-11',
  /** Language of the pages, as a BCP 47 tag for <html lang>. */
  lang: 'en-IN',
} as const

export const navigation: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Practice', href: '#practice' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
