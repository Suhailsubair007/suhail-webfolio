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
  // Set large: the first part in white, the second in chrome.
  lead: ['The hardest part of a feature', 'is rarely the code.'],
  body: 'It’s knowing who it’s for, what the data really looks like, and what happens when it breaks. I work that out first, then build it end to end, from the database to the screen people tap.',
  principles: [
    { title: 'Ownership', text: 'If I build it, I see it through to production and stay with it after.' },
    { title: 'Clarity', text: 'Plain code, decisions written down, and no surprises in review.' },
    { title: 'Pragmatism', text: 'Ship the simplest thing that works, then improve it with real feedback.' },
    { title: 'Curiosity', text: 'Comfortable picking up a new tool or stack when the problem calls for it.' },
  ],
  focus: [
    { label: 'Web', value: 'Customer sites, CRM, and admin portals', href: '/work/deelo' },
    { label: 'Backend', value: 'API design, data modeling, and service migrations', href: '/work/ecloto' },
    { label: 'Mobile', value: 'React Native, Expo, and Android releases', href: '/work/deelo' },
    { label: 'Infrastructure', value: 'AWS and DigitalOcean deployments', href: '/work/ecloto' },
  ],
} as const

export const contactCta = {
  headline: ['let’s build', 'something'],
  heading: 'Open to full stack and mobile roles',
  body: 'I’m interested in teams where I can build features across the stack and help take them from design through release.',
} as const

/**
 * Hero copy. The headline is set as a poster: short lowercase words, one
 * array per line on wide screens (each word gets its own line on phones).
 */
export const hero = {
  headline: [['ideas,'], ['shipped.']],
  label: 'Suhail Subair, full stack developer',
  // The outlined band that drifts behind the portrait.
  ghost: ['Full stack', 'Web', 'Mobile', 'Backend', 'Cloud'],
  status: 'Open to roles',
  bio: [
    'Full stack developer',
    'building web, mobile',
    'and the systems behind',
    'them, from Kochi.',
  ],
  subject: '/img/subject-751.webp',
  city: 'Kochi',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
} as const
