import type { NavItem } from '../types/portfolio'

export const site = {
  // The title search results show. Name first: name searches are the ones
  // this site has to win; role and city cover the long-tail searches.
  title: 'Suhail Subair — Full Stack Developer in Kochi, India',
  shortTitle: 'Suhail Subair',
  // Joins a page name to the site name in a tab title: "Deelo · Suhail Subair".
  titleSeparator: ' · ',
  // The home tab's tag, after the name: the role people search for.
  tabTag: 'Full Stack Developer',
  description:
    'Suhail Subair is a full stack developer in Kochi, India, building with TypeScript, Next.js, React Native and GraphQL. Open to startup and product roles.',
  locale: 'en_IN',
  themeColor: '#040807',
  ogImage: '/og-2.jpg',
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

// In page order, so the bar reads top to bottom from left to right.
export const navigation: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Practice', href: '#practice' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]
