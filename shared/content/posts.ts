import type { Post } from '../types/portfolio'

/**
 * The writing index, newest first. Each post's body is Markdown in
 * content/posts/<slug>.md, turned into HTML at build time.
 *
 * To add a post: write the .md file, add an entry here, and it appears on
 * /writing, in the sitemap, the RSS feed and llms.txt.
 */
export const posts: Post[] = [
  {
    slug: 'mongodb-service-area-matching',
    title: 'Matching customers to nearby providers with MongoDB service areas',
    description:
      'Why radius search fails a services marketplace, and how to match providers by service area with GeoJSON polygons, $geoIntersects and $geoNear in MongoDB.',
    publishedAt: '2026-12-11',
    tags: ['MongoDB', 'Geospatial', 'Node.js', 'TypeScript'],
    caseStudy: 'deelo',
    minutes: 5,
  },
  {
    slug: 'node-to-typescript-graphql-migration',
    title: 'Migrating a legacy Node.js backend to TypeScript and GraphQL',
    description:
      'A step-by-step approach to moving a JavaScript backend on MongoDB to TypeScript and GraphQL: measure the real data, rerunnable migrations, and slice-by-slice cutover.',
    publishedAt: '2026-12-11',
    tags: ['TypeScript', 'GraphQL', 'MongoDB', 'Node.js'],
    caseStudy: 'deelo',
    minutes: 5,
  },
  {
    slug: 'bun-websocket-chat',
    title: 'Building direct and group chat with Bun WebSockets',
    description:
      'How to build real-time chat on Bun’s built-in WebSocket pub/sub: conversations as topics, auth before upgrade, save-then-broadcast, reconnects, and push.',
    publishedAt: '2026-12-11',
    tags: ['Bun', 'WebSockets', 'TypeScript', 'Real-time'],
    caseStudy: 'ecloto',
    minutes: 5,
  },
  {
    slug: 'expo-eas-google-play-release',
    title: 'Releasing a React Native app on Google Play with Expo and EAS',
    description:
      'A first-release checklist for Expo apps on Google Play: package name, signing, version codes with EAS, the first manual upload, store forms, and testing tracks.',
    publishedAt: '2026-12-11',
    tags: ['React Native', 'Expo', 'Android', 'Google Play'],
    caseStudy: 'deelo',
    minutes: 4,
  },
  {
    slug: 's3-presigned-uploads',
    title: 'Direct-to-S3 file uploads with presigned URLs',
    description:
      'Keep file uploads off your API: presigned PUT and POST requests with the AWS SDK v3, size limits, server-chosen keys, verification, CORS and cleanup.',
    publishedAt: '2026-12-11',
    tags: ['AWS', 'S3', 'Node.js', 'TypeScript'],
    caseStudy: 'deelo',
    minutes: 4,
  },
]

export function findPost(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug)
}

/** Posts that come out of a case study, for its "Related writing" list. */
export function postsFor(caseStudySlug: string): Post[] {
  return posts.filter(post => post.caseStudy === caseStudySlug)
}
