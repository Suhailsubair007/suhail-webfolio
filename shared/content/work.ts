export interface WorkItem {
  slug: string
  name: string
  context: string
  period: string
  /** One line on what I owned: the first thing a hiring manager reads. */
  thesis: string
  /** Condensed, verb-led wins: a bold lead and a short line of proof. */
  highlights: { lead: string, text: string }[]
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
    name: 'Deelo',
    context: 'Deelo Business Services · Full-time',
    period: 'Jan 2026 — Present',
    thesis:
      'Building Deelo’s services marketplace end to end: web, Android, CRM, admin portals and the backend behind them.',
    highlights: [
      { lead: 'Shipped to Google Play', text: 'Took the React Native Android app through its Play Store release.' },
      { lead: 'Rebuilt the backend', text: 'Moved legacy Node.js to TypeScript, GraphQL and MongoDB, existing records included.' },
      { lead: 'Location matching', text: 'Pairs each customer with providers whose service area covers them.' },
      { lead: 'Reviewer and mentor', text: 'Review code, mentor junior developers, and plan architecture with the CTO.' },
    ],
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
      'Built the real-time core of Orgface, a professional network on web, Android and iOS.',
    highlights: [
      { lead: 'Real-time chat', text: 'Direct and group messaging over WebSockets.' },
      { lead: 'APIs and data models', text: 'Designed the schemas and REST APIs in TypeScript and Bun.' },
      { lead: 'Push on every platform', text: 'Notifications across web, Android and iOS.' },
      { lead: 'Ran production', text: 'DigitalOcean, Nginx, Cloudflare DNS and R2, and Postmark email.' },
    ],
    stack: ['TypeScript', 'Bun.js', 'WebSockets', 'React Native', 'DigitalOcean'],
    url: 'https://orgface.com/',
    kind: 'Full-time',
    palette: ['#3f4d7a', '#080a14'],
  },
]
