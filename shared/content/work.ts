export interface WorkItem {
  slug: string
  name: string
  context: string
  period: string
  thesis: string
  contribution: string
  stack: string[]
  url?: string
  image?: string
  /** Kicker on the work card. */
  kind: 'Full-time' | 'Self-initiated'
  /** Two stops for the card artwork. Colour comes from the content, not the chrome. */
  palette: [string, string]
}

export const selectedWork: WorkItem[] = [
  {
    slug: 'deelo',
    name: 'Deelo Marketplace',
    context: 'Deelo · Full-time',
    period: 'Jan 2026 — Present',
    thesis:
      'A marketplace that helps customers find nearby service providers.',
    contribution:
      'I built the location matching logic, migrated the backend to TypeScript services, and released the Android app on Google Play.',
    stack: ['TypeScript', 'GraphQL', 'React Native', 'MongoDB', 'AWS'],
    url: 'https://deelo.in/',
    kind: 'Full-time',
    palette: ['#1f6b55', '#04110d'],
  },
  {
    slug: 'ecloto',
    name: 'Orgface',
    context: 'Ecloto Designs · Full-time',
    period: 'Apr — Dec 2025',
    thesis:
      'A professional networking platform with real-time messaging across web, Android and iOS.',
    contribution:
      'I designed the data models and REST APIs, built direct and group chat over WebSockets, and added push notifications.',
    stack: ['TypeScript', 'Bun.js', 'WebSockets', 'React Native', 'DigitalOcean'],
    url: 'https://orgface.com/',
    kind: 'Full-time',
    palette: ['#3f4d7a', '#080a14'],
  },
]
