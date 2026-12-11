import type { SkillGroup } from '../types/portfolio'

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript'],
  },
  {
    category: 'Web and mobile',
    items: ['React', 'Next.js', 'React Native', 'Expo', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Bun.js', 'GraphQL', 'REST APIs', 'WebSockets'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Infrastructure',
    items: ['AWS', 'DigitalOcean', 'Docker', 'Nginx', 'Cloudflare R2', 'Firebase', 'CI/CD'],
  },
]

export const topSkills: string[] = [
  'TypeScript',
  'React Native',
  'React',
  'Node.js',
  'GraphQL',
]

/**
 * The toolkit: one entry per tool, grouped by `group` (in order of first
 * appearance), with where it was used. The logo comes from
 * public/img/stack/<logo>.svg (single-colour, 24×24). Entries marked
 * `toolkitOnly` appear in the Toolkit index but not on the Practice cards.
 */
export const specimen: { name: string, group: string, logo: string, usedAt: string, toolkitOnly?: boolean }[] = [
  { name: 'TypeScript', group: 'Language', logo: 'typescript', usedAt: 'Deelo, Orgface' },
  { name: 'JavaScript', group: 'Language', logo: 'javascript', usedAt: 'Deelo’s legacy backend' },
  { name: 'Kotlin', group: 'Language', logo: 'kotlin', usedAt: 'Deelo native Android', toolkitOnly: true },

  { name: 'React', group: 'Web', logo: 'react', usedAt: 'Deelo portals' },
  { name: 'Next.js', group: 'Web', logo: 'nextjs', usedAt: 'Deelo website' },
  { name: 'Nuxt', group: 'Web', logo: 'nuxt', usedAt: 'This site' },
  { name: 'Redux Toolkit', group: 'Web', logo: 'redux', usedAt: 'Deelo portals', toolkitOnly: true },
  { name: 'React Query', group: 'Web', logo: 'react-query', usedAt: 'Deelo portals', toolkitOnly: true },
  { name: 'Tailwind CSS', group: 'Web', logo: 'tailwind', usedAt: 'Deelo web, this site', toolkitOnly: true },
  { name: 'Chart.js', group: 'Web', logo: 'chartjs', usedAt: 'Deelo admin reporting', toolkitOnly: true },

  { name: 'React Native', group: 'Mobile', logo: 'react-native', usedAt: 'Deelo, Orgface' },
  { name: 'Expo', group: 'Mobile', logo: 'expo', usedAt: 'Deelo Android build' },
  { name: 'Play Console', group: 'Mobile', logo: 'google-play-console', usedAt: 'Deelo release' },
  { name: 'EAS Build', group: 'Mobile', logo: 'eas-build', usedAt: 'Deelo, Orgface', toolkitOnly: true },
  { name: 'NativeWind', group: 'Mobile', logo: 'nativewind', usedAt: 'Deelo apps', toolkitOnly: true },

  { name: 'Node.js', group: 'Backend', logo: 'nodejs', usedAt: 'Deelo' },
  { name: 'Bun.js', group: 'Backend', logo: 'bun', usedAt: 'Orgface' },
  { name: 'GraphQL', group: 'Backend', logo: 'graphql', usedAt: 'Deelo API' },
  { name: 'REST APIs', group: 'Backend', logo: 'rest-api', usedAt: 'Deelo, Orgface' },
  { name: 'WebSockets', group: 'Backend', logo: 'websockets', usedAt: 'Orgface chat' },
  { name: 'Apollo GraphQL', group: 'Backend', logo: 'apollo', usedAt: 'Deelo API server', toolkitOnly: true },
  { name: 'Express', group: 'Backend', logo: 'express', usedAt: 'Deelo', toolkitOnly: true },

  { name: 'MongoDB', group: 'Database', logo: 'mongodb', usedAt: 'Deelo, Orgface' },
  { name: 'PostgreSQL', group: 'Database', logo: 'postgresql', usedAt: 'Workshop SaaS' },
  { name: 'Redis', group: 'Database', logo: 'redis', usedAt: 'Deelo: geo queries, caching' },

  { name: 'Firebase Auth', group: 'Auth and payments', logo: 'firebase', usedAt: 'Deelo, Orgface' },
  { name: 'JWT', group: 'Auth and payments', logo: 'jwt', usedAt: 'Deelo API', toolkitOnly: true },
  { name: 'OAuth', group: 'Auth and payments', logo: 'oauth', usedAt: 'Deelo sign-in', toolkitOnly: true },
  { name: 'Razorpay', group: 'Auth and payments', logo: 'razorpay', usedAt: 'Deelo payments', toolkitOnly: true },
  { name: 'Cashfree', group: 'Auth and payments', logo: 'cashfree', usedAt: 'Deelo payments', toolkitOnly: true },

  { name: 'FCM', group: 'Messaging', logo: 'fcm', usedAt: 'Deelo, Orgface push', toolkitOnly: true },
  { name: 'Message Central', group: 'Messaging', logo: 'message-central', usedAt: 'Deelo OTP and SMS', toolkitOnly: true },
  { name: 'WhatsApp Business API', group: 'Messaging', logo: 'whatsapp', usedAt: 'Deelo updates', toolkitOnly: true },
  { name: 'AiSensy', group: 'Messaging', logo: 'aisensy', usedAt: 'Deelo WhatsApp automation', toolkitOnly: true },
  { name: 'Postmark', group: 'Messaging', logo: 'postmark', usedAt: 'Orgface email', toolkitOnly: true },

  { name: 'AWS', group: 'Infrastructure', logo: 'aws', usedAt: 'Deelo: EC2, S3, SES, CloudWatch' },
  { name: 'DigitalOcean', group: 'Infrastructure', logo: 'digitalocean', usedAt: 'Orgface' },
  { name: 'Docker', group: 'Infrastructure', logo: 'docker', usedAt: 'Deelo' },
  { name: 'Nginx', group: 'Infrastructure', logo: 'nginx', usedAt: 'Deelo, Orgface' },
  { name: 'Cloudflare', group: 'Infrastructure', logo: 'cloudflare', usedAt: 'Orgface: DNS, R2' },
  { name: 'Caddy', group: 'Infrastructure', logo: 'caddy', usedAt: 'Orgface', toolkitOnly: true },
  { name: 'PM2', group: 'Infrastructure', logo: 'pm2', usedAt: 'Orgface', toolkitOnly: true },
  { name: 'CI/CD', group: 'Infrastructure', logo: 'github-actions', usedAt: 'Deelo, from GitHub', toolkitOnly: true },

  { name: 'Jest', group: 'Testing and workflow', logo: 'jest', usedAt: 'Deelo: 1,000+ tests', toolkitOnly: true },
  { name: 'Git', group: 'Testing and workflow', logo: 'git', usedAt: 'Deelo, Orgface', toolkitOnly: true },
  { name: 'Postman', group: 'Testing and workflow', logo: 'postman', usedAt: 'Orgface API testing', toolkitOnly: true },
  { name: 'Jira', group: 'Testing and workflow', logo: 'jira', usedAt: 'Orgface sprints', toolkitOnly: true },
  { name: 'Figma', group: 'Testing and workflow', logo: 'figma', usedAt: 'Orgface design handoff', toolkitOnly: true },
]
