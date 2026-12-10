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
 * appearance). The logo comes from public/img/stack/<logo>.svg
 * (single-colour, 24×24).
 */
export const specimen: { name: string, group: string, logo: string }[] = [
  { name: 'TypeScript', group: 'Language', logo: 'typescript' },
  { name: 'JavaScript', group: 'Language', logo: 'javascript' },
  { name: 'Kotlin', group: 'Language', logo: 'kotlin' },
  { name: 'React', group: 'Web', logo: 'react' },
  { name: 'Next.js', group: 'Web', logo: 'nextjs' },
  { name: 'Nuxt', group: 'Web', logo: 'nuxt' },
  { name: 'React Native', group: 'Mobile', logo: 'react-native' },
  { name: 'Expo', group: 'Mobile', logo: 'expo' },
  { name: 'Play Console', group: 'Mobile', logo: 'google-play-console' },
  { name: 'Node.js', group: 'Backend', logo: 'nodejs' },
  { name: 'Bun.js', group: 'Backend', logo: 'bun' },
  { name: 'Express', group: 'Backend', logo: 'express' },
  { name: 'GraphQL', group: 'Backend', logo: 'graphql' },
  { name: 'REST APIs', group: 'Backend', logo: 'rest-api' },
  { name: 'WebSockets', group: 'Backend', logo: 'websockets' },
  { name: 'MongoDB', group: 'Database', logo: 'mongodb' },
  { name: 'PostgreSQL', group: 'Database', logo: 'postgresql' },
  { name: 'Redis', group: 'Database', logo: 'redis' },
  { name: 'Firebase', group: 'Database', logo: 'firebase' },
  { name: 'AWS', group: 'Infrastructure', logo: 'aws' },
  { name: 'DigitalOcean', group: 'Infrastructure', logo: 'digitalocean' },
  { name: 'Docker', group: 'Infrastructure', logo: 'docker' },
  { name: 'Nginx', group: 'Infrastructure', logo: 'nginx' },
  { name: 'Cloudflare', group: 'Infrastructure', logo: 'cloudflare' },
  { name: 'GitHub', group: 'Tools', logo: 'github' },
  { name: 'Figma', group: 'Tools', logo: 'figma' },
  { name: 'Canva', group: 'Tools', logo: 'canva' },
  { name: 'Claude', group: 'AI', logo: 'claude' },
  { name: 'ChatGPT', group: 'AI', logo: 'chatgpt' },
]
