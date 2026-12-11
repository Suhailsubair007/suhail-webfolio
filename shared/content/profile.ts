import type { SocialLink } from '../types/portfolio'

export const profile = {
  name: 'Suhail Subair',
  role: 'Full Stack Developer',
  tagline:
    'I build marketplace features at Deelo across Next.js, React Native, and a TypeScript backend. Based in Kochi, India.',
  location: 'Kochi, India',
  availability: 'Open to remote, hybrid, and on-site roles',
  email: 'suhailsubair04@gmail.com',
  phone: '+91-7736417357',
  resumeUrl: '/resume.pdf',
  avatar: '/img/portrait.webp',
  currentCompany: {
    name: 'Deelo Business Services Private Limited',
    url: 'https://deelo.in/',
    role: 'Full Stack Developer',
  },
} as const

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Suhailsubair007',
    handle: 'Suhailsubair007',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/suhail-subair/',
    handle: 'suhail-subair',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    href: 'mailto:suhailsubair04@gmail.com',
    handle: 'suhailsubair04@gmail.com',
    icon: 'mail',
  },
]

export const about = {
  // Set large, in two parts.
  lead: ['I build products end to end,', 'and keep them running.'],
  intro: [
    'I’m Suhail, a full stack developer in Kochi. At Deelo I build the marketplace: the Next.js website, the React Native Android app, the CRM and admin portals, and the TypeScript and GraphQL backend behind them.',
    'Before that I worked on Orgface at Ecloto Designs, building REST APIs and real-time chat for web, Android and iOS. I do my best work owning a feature from the first data model to the release, and I’m looking for a team where I can keep doing that.',
  ],
  // The case for hiring: each point links to the work that proves it.
  strengths: [
    {
      title: 'The whole stack',
      text: 'Next.js and React Native on the front, TypeScript services in the middle, and the AWS or DigitalOcean setup they run on.',
      proof: { label: 'The Deelo case study', href: '/work/deelo' },
    },
    {
      title: 'Shipped to real users',
      text: 'Took Deelo’s Android app through its Google Play release and keep a live marketplace running for customers and providers.',
      proof: { label: 'How the Play Store release went', href: '/writing/expo-eas-google-play-release' },
    },
    {
      title: 'Backend depth',
      text: 'Migrated a legacy Node.js backend to TypeScript, GraphQL and MongoDB, data models and existing records included.',
      proof: { label: 'Notes on the migration', href: '/writing/node-to-typescript-graphql-migration' },
    },
    {
      title: 'A good teammate',
      text: 'Review code, mentor junior developers, and plan sprints and architecture with the CTO.',
      proof: { label: 'What I own at Deelo', href: '/work/deelo' },
    },
  ],
  // Each discipline names where it was done, rather than every card
  // pretending to open a page of its own.
  focus: [
    { label: 'Web', value: 'Customer sites, CRM, and admin portals', where: 'Deelo', href: '/work/deelo' },
    { label: 'Backend', value: 'API design, data modeling, and service migrations', where: 'Orgface', href: '/work/ecloto' },
    { label: 'Mobile', value: 'React Native, Expo, and Android releases', where: 'Deelo', href: '/work/deelo' },
    { label: 'Infrastructure', value: 'AWS and DigitalOcean deployments', where: 'Orgface', href: '/work/ecloto' },
  ],
} as const

export const contactCta = {
  headline: ['need a full', 'stack dev?'],
  heading: 'Open to full stack and mobile roles',
  body: 'I’m interested in teams where I can build features across the stack and help take them from design through release.',
} as const

/**
 * Hero copy. The headline is set as a poster: short lowercase words, one
 * array per line on wide screens (each word gets its own line on phones).
 */
export const hero = {
  headline: [['whole'], ['stack.']],
  label: 'Suhail Subair, full stack developer in Kochi, India',
  status: 'Open to roles',
  bio: 'I build the web app, the Android app and the backend behind them. Currently the whole marketplace at Deelo, from Kochi.',
  subject: '/img/subject-751.webp',
  city: 'Kochi',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
} as const
