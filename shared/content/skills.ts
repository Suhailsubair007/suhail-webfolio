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
 * public/img/stack/<logo>.svg (single-colour, 24×24).
 */
export const specimen: { name: string, group: string, logo: string, usedAt: string }[] = [
  { name: 'TypeScript', group: 'Language', logo: 'typescript', usedAt: 'Deelo, Orgface' },
  { name: 'JavaScript', group: 'Language', logo: 'javascript', usedAt: 'Deelo’s legacy backend' },
  { name: 'React', group: 'Web', logo: 'react', usedAt: 'Deelo portals' },
  { name: 'Next.js', group: 'Web', logo: 'nextjs', usedAt: 'Deelo website' },
  { name: 'Nuxt', group: 'Web', logo: 'nuxt', usedAt: 'This site' },
  { name: 'React Native', group: 'Mobile', logo: 'react-native', usedAt: 'Deelo, Orgface' },
  { name: 'Expo', group: 'Mobile', logo: 'expo', usedAt: 'Deelo Android build' },
  { name: 'Play Console', group: 'Mobile', logo: 'google-play-console', usedAt: 'Deelo release' },
  { name: 'Node.js', group: 'Backend', logo: 'nodejs', usedAt: 'Deelo' },
  { name: 'Bun.js', group: 'Backend', logo: 'bun', usedAt: 'Orgface' },
  { name: 'GraphQL', group: 'Backend', logo: 'graphql', usedAt: 'Deelo API' },
  { name: 'REST APIs', group: 'Backend', logo: 'rest-api', usedAt: 'Orgface' },
  { name: 'WebSockets', group: 'Backend', logo: 'websockets', usedAt: 'Orgface chat' },
  { name: 'MongoDB', group: 'Database', logo: 'mongodb', usedAt: 'Deelo' },
  { name: 'PostgreSQL', group: 'Database', logo: 'postgresql', usedAt: 'Workshop SaaS' },
  { name: 'Redis', group: 'Database', logo: 'redis', usedAt: 'Caching' },
  { name: 'Firebase', group: 'Database', logo: 'firebase', usedAt: 'Push notifications' },
  { name: 'AWS', group: 'Infrastructure', logo: 'aws', usedAt: 'Deelo: EC2, S3, SES' },
  { name: 'DigitalOcean', group: 'Infrastructure', logo: 'digitalocean', usedAt: 'Orgface' },
  { name: 'Docker', group: 'Infrastructure', logo: 'docker', usedAt: 'Workshop SaaS' },
  { name: 'Nginx', group: 'Infrastructure', logo: 'nginx', usedAt: 'Orgface' },
  { name: 'Cloudflare', group: 'Infrastructure', logo: 'cloudflare', usedAt: 'Orgface: DNS, R2' },
]
