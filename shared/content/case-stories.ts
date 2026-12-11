/**
 * The long form of each role, for its case-study page (/work/<slug>). Only
 * those pages read this file; the home page keeps its own shorter copy in
 * experience.ts and work.ts.
 *
 * Written for a recruiter or hiring manager reading in under a minute from
 * the top: the claim, four numbers, the facts, then the systems in depth for
 * whoever keeps reading.
 */
export interface CaseStory {
  /** Kicker over the title. */
  kicker: string
  /** Role, company and place, under the title. */
  roleLine: string
  /** The one-sentence claim a recruiter should leave with. */
  headline: string
  metrics: { value: string, label: string }[]
  /** "The brief": what the product is and where I came in. */
  brief: string[]
  facts: { label: string, value: string }[]
  /** The surfaces I worked on. */
  surfaces: { name: string, note: string }[]
  systems: {
    /** Short area label, e.g. "Mobile". */
    area: string
    title: string
    problem: string
    built: string[]
    outcome: string
    stack: string[]
    /** Slug of a related post, if one goes deeper. */
    post?: string
  }[]
  practices: { title: string, text: string }[]
  timeline: { when: string, what: string }[]
  stackByLayer: { layer: string, items: string }[]
}

export const caseStories: Record<string, CaseStory> = {
  deelo: {
    kicker: 'Full-time · Oct 2025 – present',
    roleLine: 'Full Stack Developer, Product and Engineering · Deelo Business Services · Kottayam, Kerala',
    headline:
      'I joined Deelo to build its Android app on my own. A year later I work across the whole platform: the apps, the TypeScript backend, dispatch, payments and the AWS it runs on.',
    metrics: [
      { value: '3 mo', label: 'to build the Android app solo and take it to Google Play' },
      { value: '1,000+', label: 'automated backend tests in Jest, plus hundreds on the runner app' },
      { value: 'Zero', label: 'records lost migrating the production backend to TypeScript' },
      { value: '2', label: 'junior developers mentored through reviews and sprint planning' },
    ],
    brief: [
      'Deelo is a location-based services platform in Kerala. Customers book everyday help, from errands to parcel delivery and laundry pickup, and the platform finds a verified runner nearby to do it. When I arrived it had an iOS app and a basic onboarding portal, and it needed an Android app.',
      'I built that app on my own, part-time, in about three months and took it to Google Play. In January 2026 I joined full-time, and my scope grew with the product: the customer and runner apps, the Next.js website, the onboarding, admin and merchant portals, and the backend they all share. I work directly with the CTO on architecture and requirements.',
    ],
    facts: [
      { label: 'Role', value: 'Full Stack Developer, Product and Engineering' },
      { label: 'Period', value: 'Oct 2025 – present · full-time since Jan 2026' },
      { label: 'Location', value: 'Kottayam, Kerala' },
      { label: 'Team', value: 'Work with the CTO; mentor two developers' },
      { label: 'Platforms', value: 'Android, iOS, web, admin and merchant portals' },
    ],
    surfaces: [
      { name: 'Customer app', note: 'React Native, Expo' },
      { name: 'Runner app', note: 'React Native, Expo' },
      { name: 'Customer website', note: 'Next.js' },
      { name: 'Provider onboarding portal', note: 'React' },
      { name: 'Admin dashboard', note: 'React, Chart.js' },
      { name: 'Merchant CRM and admin', note: 'React' },
      { name: 'Platform backend', note: 'TypeScript, Apollo GraphQL' },
      { name: 'Cloud infrastructure', note: 'AWS' },
    ],
    systems: [
      {
        area: 'Mobile',
        title: 'The Android app, from zero to Google Play',
        problem:
          'Deelo had an iOS app, and Android customers had nothing. The new app had to match the existing product and run on the existing APIs, and it was mine to build end to end.',
        built: [
          'Built the app in React Native and Expo: navigation, sign-in with Firebase and OTP, maps, and the booking flows on the existing APIs.',
          'Wired push notifications through Firebase Cloud Messaging and device tokens, so customers and runners hear about bookings the moment they change.',
          'Own the release pipeline: EAS builds, testing tracks, production releases and updates on Google Play Console.',
          'Started the move to native Kotlin in Android Studio.',
        ],
        outcome: 'Beta in January 2026 and live on Google Play by February, about three months after the first commit.',
        stack: ['React Native', 'Expo', 'EAS Build', 'Firebase Auth', 'FCM', 'Google Maps', 'Play Console'],
        post: 'expo-eas-google-play-release',
      },
      {
        area: 'Backend',
        title: 'Rebuilding the backend without losing a record',
        problem:
          'The backend was legacy JavaScript on Node.js and GraphQL, holding live production data. Each new feature was harder to add safely than the last.',
        built: [
          'Moved it to a service-based TypeScript architecture on Node.js, Apollo GraphQL and MongoDB.',
          'Redesigned the data models and split business logic into modules with clear boundaries.',
          'Migrated the production records to the new models while the existing apps kept working.',
          'Grew the Jest suite past 1,000 backend tests, with regression tests guarding behaviour that must not change.',
        ],
        outcome: 'Completed with no data loss. New business lines now arrive as modules, not patches.',
        stack: ['TypeScript', 'Node.js', 'Apollo GraphQL', 'MongoDB', 'Jest'],
        post: 'node-to-typescript-graphql-migration',
      },
      {
        area: 'Location',
        title: 'Location‑aware dispatch',
        problem:
          'A booking only works if the right person nearby accepts it quickly. Matching has to respect service areas, verification, availability and the type of job.',
        built: [
          'Divided regions into microzones and clusters, with zone detection from the customer’s coordinates.',
          'Filtered candidates with Redis geo queries: active, verified, available and enabled for the requested service.',
          'Built ring-based assignment: the nearest runners are offered the job first, then the radius widens, with priorities and acceptance deadlines.',
          'Supported three dispatch modes: broadcast, direct assignment by an admin, and roster-based shifts.',
        ],
        outcome: 'One matching core behind on-demand services and parcel delivery across Kottayam and Ernakulam.',
        stack: ['Redis Geo', 'MongoDB', 'Google Maps', 'Routing', 'FCM'],
        post: 'mongodb-service-area-matching',
      },
      {
        area: 'Payments',
        title: 'Bookings, pricing and payments',
        problem:
          'Every booking moves money between a customer, a runner and the platform, with fees and taxes in between, and the numbers have to reconcile.',
        built: [
          'Modelled the booking lifecycle: fixed-price and negotiated, instant and scheduled, with acceptance, check-in, check-out and live tracking.',
          'Redesigned the pricing engine: service charges, platform commission, taxes, technology fees and runner payouts, all configurable.',
          'Integrated Razorpay and Cashfree alongside cash on delivery and partial payments.',
          'Separated wallet balances from a financial ledger, so every movement of money has its own record.',
        ],
        outcome: 'Operations can change prices and payouts through configuration, and every transaction leaves a record.',
        stack: ['Razorpay', 'Cashfree', 'GraphQL', 'MongoDB'],
      },
      {
        area: 'Messaging',
        title: 'Reaching people on WhatsApp and SMS',
        problem:
          'OTPs, booking updates and order alerts only work if they land where people actually look, and for Deelo’s customers and runners that means SMS and WhatsApp as much as app notifications.',
        built: [
          'OTP sign-in and phone verification over SMS through Message Central.',
          'Integrated the WhatsApp Business API for booking and order updates.',
          'Set up WhatsApp automation on AiSensy, with templated messages for customers and runners.',
          'All of it alongside FCM push notifications in the apps, from the same backend events.',
        ],
        outcome: 'Every important update reaches people on push, SMS or WhatsApp, whichever they use.',
        stack: ['Message Central', 'WhatsApp Business API', 'AiSensy', 'FCM'],
      },
      {
        area: 'Product',
        title: 'A platform built to keep growing',
        problem:
          'Deelo grew from a services marketplace into parcel logistics, a local shops marketplace and laundry pickup, each with its own users and workflows.',
        built: [
          'Parcel delivery with pickups, multiple drop-offs, runner tracking and geographic boundaries.',
          'Deelo Shops: merchant onboarding, catalogues, inventory, a shared media library, orders and fulfilment.',
          'Laundry: nearby shops, service catalogues, and runner pickup and return.',
          'Merchant CRM and admin portals, next to the main admin dashboard with Chart.js reporting.',
        ],
        outcome: 'Each new line of business shipped on the same backend and apps instead of becoming a separate product to maintain.',
        stack: ['Next.js', 'React', 'React Native', 'GraphQL', 'Chart.js'],
      },
      {
        area: 'Cloud',
        title: 'Shipping and running it on AWS',
        problem: 'In a small team, the person who writes a change also deploys it and keeps it running.',
        built: [
          'Deploy and maintain services on EC2 behind Nginx, with Docker and CI/CD from GitHub.',
          'Designed private S3 storage with signed-URL uploads straight from the apps.',
          'Transactional email on SES, and monitoring with CloudWatch.',
          'Redis caching, scheduled jobs, background processing and rate limiting.',
        ],
        outcome: 'I own a change from the pull request to production, and the debugging after it.',
        stack: ['AWS EC2', 'S3', 'SES', 'CloudWatch', 'Docker', 'Nginx', 'Redis'],
        post: 's3-presigned-uploads',
      },
    ],
    practices: [
      {
        title: 'Design before code',
        text: 'Data models and TypeScript interfaces come first, with the next requirement in mind, before any implementation starts.',
      },
      {
        title: 'Change with a safety net',
        text: 'More than a thousand tests on the backend, and regression tests on anything a migration must not change.',
      },
      {
        title: 'Leading the work',
        text: 'I review code, mentor two junior developers, plan sprints and architecture with the CTO, and helped bring a developer onto the team.',
      },
      {
        title: 'AI-assisted, fundamentals first',
        text: 'Claude Code, Codex and Cursor help me read large codebases, plan changes and write tests faster. The engineering judgement stays mine.',
      },
    ],
    timeline: [
      { when: 'Oct 2025', what: 'Started part-time, building the Android app on my own.' },
      { when: 'Jan 2026', what: 'Joined full-time; Android beta released.' },
      { when: 'Feb 2026', what: 'Live on Google Play.' },
      { when: '2026', what: 'Backend migrated to TypeScript; dispatch, pricing and payments rebuilt.' },
      { when: '2026', what: 'Parcel logistics, Deelo Shops, laundry and the merchant CRM.' },
      { when: 'Mid 2026', what: 'Mentoring two developers; helped hire onto the team.' },
      { when: 'Now', what: 'Planning a multi-tenant enterprise operations platform on Fastify, Docker and AWS ECS.' },
    ],
    stackByLayer: [
      { layer: 'Mobile', items: 'React Native, Expo, EAS Build, NativeWind, Kotlin (migration)' },
      { layer: 'Web', items: 'Next.js, React, Redux Toolkit, React Query, Tailwind CSS, Chart.js' },
      { layer: 'Backend', items: 'Node.js, TypeScript, Apollo GraphQL, Express, REST' },
      { layer: 'Data', items: 'MongoDB, Redis (geo queries and caching)' },
      { layer: 'Auth and messaging', items: 'Firebase Auth, JWT, OAuth, OTP via Message Central, FCM, WhatsApp Business API, AiSensy' },
      { layer: 'Payments', items: 'Razorpay, Cashfree, wallets and ledgers' },
      { layer: 'Cloud', items: 'AWS EC2, S3, SES, CloudWatch, Nginx, Docker, CI/CD' },
      { layer: 'Quality', items: 'Jest, regression testing, code review' },
    ],
  },

  ecloto: {
    kicker: 'Full-time · Apr – Dec 2025',
    roleLine: 'Full Stack Developer · Ecloto Designs, for Orgface Apps · Kochi, Kerala',
    headline:
      'In my first engineering role I built Orgface’s backend from scratch, then its real-time chat and notifications, and became the team’s primary developer across Android, iOS and web.',
    metrics: [
      { value: '10+', label: 'backend modules designed and built from scratch' },
      { value: '3', label: 'platforms, Android, iOS and web, from one React Native codebase' },
      { value: '9 mo', label: 'from the first API to the team’s primary developer' },
    ],
    brief: [
      'Orgface is a professional network that puts messaging and professional presence in one app: people, organisations and communities each get a profile, members and a way to talk. It is a product of Orgface Apps, built by a four-person team at Ecloto Designs under the CTO.',
      'When I joined, half of the interface ran on placeholder data. My job was the backend behind it, starting with authentication. Over nine months that grew into more than ten backend modules, the chat system, push notifications and the production servers, and, as the team changed, most of the integration and frontend work as well.',
    ],
    facts: [
      { label: 'Role', value: 'Full Stack Developer' },
      { label: 'Period', value: 'Apr – Dec 2025' },
      { label: 'Location', value: 'Kochi, Kerala' },
      { label: 'Team', value: 'CTO, product designer and two developers' },
      { label: 'Platforms', value: 'Android, iOS and web from one codebase' },
    ],
    surfaces: [
      { name: 'Backend and REST APIs', note: 'Bun.js, TypeScript' },
      { name: 'Real-time messaging', note: 'Bun WebSockets' },
      { name: 'Push notifications', note: 'Firebase Cloud Messaging' },
      { name: 'Android, iOS and web app', note: 'React Native, Expo' },
      { name: 'Profile management', note: 'Redesigned screens' },
      { name: 'Production servers', note: 'DigitalOcean, Cloudflare' },
    ],
    systems: [
      {
        area: 'Backend',
        title: 'A backend from scratch',
        problem:
          'The first screens existed, running on placeholder data. Everything behind them, from accounts to profiles, organisations and communities, still had to be designed and built.',
        built: [
          'Designed the TypeScript interfaces and MongoDB models first, and reviewed them with the CTO before writing any implementation.',
          'Built more than ten modules in Bun.js and TypeScript: authentication, users, professional profiles, organisations, communities and subcommunities, directories, notes, work experience and communication.',
          'Added permissions and management roles for organisations and communities.',
          'Built handle-based routing, so a community is reached by a readable handle rather than a database ID.',
        ],
        outcome: 'The backend the whole product runs on, held to the CTO’s review standard from the first model.',
        stack: ['Bun.js', 'TypeScript', 'MongoDB', 'REST APIs'],
      },
      {
        area: 'Real time',
        title: 'Chat and notifications on every device',
        problem: 'Messaging was the heart of the product, and people use it from several devices at once.',
        built: [
          'Built one-to-one and group messaging on Bun’s native WebSocket server, without an extra framework.',
          'Added device registration and multi-device sessions, so an account knows every phone and browser it is signed in on.',
          'Built WhatsApp-style push notifications through Firebase Cloud Messaging on Android, iOS and web.',
          'Ran Firebase Authentication alongside the backend’s own sessions.',
        ],
        outcome: 'Messages and notifications delivered across all three platforms from one backend.',
        stack: ['Bun WebSockets', 'FCM', 'Firebase Auth', 'MongoDB'],
        post: 'bun-websocket-chat',
      },
      {
        area: 'Mobile and web',
        title: 'One codebase, three platforms',
        problem:
          'The client was a React Native monorepo serving Android, iOS and web, with shared packages, Bun workspaces and file-based routing.',
        built: [
          'Picked up React Native and Expo on the job, and debugged on emulators and real devices.',
          'Connected the existing screens to the real APIs and redesigned profile management.',
          'Worked across Bun workspaces and shared packages without breaking the other apps.',
          'Prepared builds with EAS and got hands-on with Google Play Console.',
        ],
        outcome: 'Moved from backend developer to shipping features end to end on every platform.',
        stack: ['React Native', 'Expo', 'Bun workspaces', 'EAS Build'],
      },
      {
        area: 'Infrastructure',
        title: 'Running it in production',
        problem: 'A small team has no separate operations function: the developers run the servers too.',
        built: [
          'Deployed on DigitalOcean over SSH, behind Nginx and Caddy, with PM2 keeping services up.',
          'Set up Cloudflare for DNS and CDN, and R2 for files, with signed-URL uploads straight from the client.',
          'Sent transactional email through Postmark.',
          'Integrated Google Cloud services and Google Maps.',
        ],
        outcome: 'I learned the whole path from a commit to a running service.',
        stack: ['DigitalOcean', 'Nginx', 'Caddy', 'PM2', 'Cloudflare R2', 'Postmark'],
      },
    ],
    practices: [
      {
        title: 'Reviewed design, then code',
        text: 'Every model and interface went through a design review with the CTO before implementation. It is still how I start a feature.',
      },
      {
        title: 'No dependency without a reason',
        text: 'Native fetch rather than Axios, and a written justification for any new library. Fewer moving parts, fewer surprises.',
      },
      {
        title: 'Nothing hardcoded',
        text: 'Constants, enums, shared interfaces and utilities, and consistent naming, so the code reads the same everywhere.',
      },
      {
        title: 'Agile, every day',
        text: 'Daily scrums, Jira sprints and architecture reviews, in a team small enough that every decision was visible.',
      },
    ],
    timeline: [
      { when: 'Apr 2025', what: 'Joined; first module was authentication and user management.' },
      { when: 'Mid 2025', what: 'Profiles, organisations and communities; real-time chat.' },
      { when: 'Mid 2025', what: 'Cross-platform push notifications and multi-device sessions.' },
      { when: 'Late 2025', what: 'Primary developer across the backend, API integration and frontend.' },
      { when: 'Dec 2025', what: 'Built a small app on the Shopify Minis SDK; moved on to Deelo.' },
    ],
    stackByLayer: [
      { layer: 'Languages', items: 'TypeScript, JavaScript' },
      { layer: 'Backend', items: 'Bun.js, REST APIs, Bun native WebSockets' },
      { layer: 'Client', items: 'React Native, Expo, Bun workspaces monorepo, file-based routing' },
      { layer: 'Data', items: 'MongoDB, schema design, TypeScript interfaces' },
      { layer: 'Auth and push', items: 'Firebase Auth, FCM, device and session management' },
      { layer: 'Infrastructure', items: 'DigitalOcean, Nginx, Caddy, PM2, Cloudflare DNS, CDN and R2, Postmark' },
      { layer: 'Practice', items: 'Git, Jira, Postman, Figma, Scrum, architecture reviews' },
    ],
  },
}
