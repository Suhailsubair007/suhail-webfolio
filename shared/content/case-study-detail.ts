/**
 * Search copy and long-form overviews for the case studies, keyed by slug.
 *
 * `seoTitle` is the page title search results show (the site name is added
 * after it), so it leads with the product and the stack people search for.
 * `seoDescription` is the result snippet: 140–160 characters reads best.
 * `overview` is the body copy under the header, one string per paragraph.
 */
export interface CaseStudyDetail {
  seoTitle: string
  seoDescription: string
  overview: string[]
}

export const caseStudyDetail: Record<string, CaseStudyDetail> = {
  deelo: {
    seoTitle: 'Deelo: Next.js, React Native & GraphQL Marketplace',
    seoDescription:
      'Case study: building Deelo’s services marketplace with Next.js, a React Native Android app, a TypeScript and GraphQL backend on MongoDB, and AWS.',
    overview: [
      'Deelo is a services marketplace that connects customers with providers near them. As a full stack developer on the team, I work on every surface of it: the Next.js website customers find it through, the React Native Android app they book from, the portal providers use to onboard, and the CRM and admin portals the operations team runs the business on.',
      'Behind those apps is a TypeScript backend. I migrated the original Node.js services to TypeScript with a GraphQL API over MongoDB, redesigning the data models along the way and moving the existing records across to them. Location matching is part of that backend too: each provider has a service boundary, and the matching logic finds the providers whose boundary covers the customer’s location.',
      'I took the Android app through its Google Play release with Expo, and started its migration to native Kotlin. On AWS I maintain the EC2 deployments, designed the file upload flow on S3, and run transactional email through SES. Day to day I also review code, mentor junior developers, and plan sprint priorities and architecture with the CTO.',
    ],
  },
  ecloto: {
    seoTitle: 'Orgface: Real-Time Chat with Bun, WebSockets & React Native',
    seoDescription:
      'Case study: data models, REST APIs and real-time direct and group chat over WebSockets for Orgface, a professional networking app on web, Android and iOS.',
    overview: [
      'Orgface is Ecloto Designs’ professional networking product, available on the web, Android and iOS. As a full stack developer I worked across its backend services, real-time messaging and the shared React Native app. On the backend I designed the database schemas and built the REST APIs in TypeScript and Bun.js, inside a monorepo.',
      'A big part of my work was messaging: direct and group chat over WebSockets, with push notifications so people hear about new messages when the app is closed. On the client side I integrated those APIs into the shared React Native codebase and redesigned core screens such as profile management.',
      'I also looked after how it ran. Services were deployed on DigitalOcean behind Nginx and Caddy, kept alive with PM2, with Cloudflare handling DNS and R2 storing files, and Postmark sending transactional email.',
    ],
  },
}
