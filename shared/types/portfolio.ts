export type SocialIcon = 'github' | 'linkedin' | 'mail' | 'phone'

export interface SocialLink {
  label: string
  href: string
  handle: string
  icon: SocialIcon
}

export interface ExperienceBullet {
  title: string
  description: string
}

export interface ExperienceItem {
  id: string
  company: string
  companyUrl?: string
  role: string
  location: string
  period: string
  startDate: string
  endDate: string | null
  current: boolean
  summary: string
  bullets: ExperienceBullet[]
  stack: string[]
}

export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectItem {
  id: string
  name: string
  kind: string
  period: string
  tagline: string
  description: string
  features: string[]
  stack: string[]
  links: ProjectLink[]
  featured: boolean
  image?: string
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  period: string
  startDate: string
  endDate: string
  note?: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface Achievement {
  title: string
  description: string
  year: string
  /** The issuer's credential ID, shown under the description when present. */
  credentialId?: string
  /** A verification link; the title links to it when present. */
  url?: string
  /** The issuer's mark, public/img/stack/<logo>.svg (single-colour, 24×24). */
  logo?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface CaseStudy {
  slug: string
  kind: 'role' | 'project'
  title: string
  subtitle: string
  period: string
  summary: string
  stack: string[]
  sections: ExperienceBullet[]
  links: ProjectLink[]
  location?: string
  /** Search-result title, without the site name. */
  seoTitle: string
  /** Search-result snippet. */
  seoDescription: string
  /** Long-form body copy, one string per paragraph. */
  overview: string[]
}

export interface Post {
  slug: string
  title: string
  /** Search-result snippet and the summary on the writing index. */
  description: string
  /** ISO date, YYYY-MM-DD. */
  publishedAt: string
  /** ISO date of the last meaningful edit, if any. */
  updatedAt?: string
  tags: string[]
  /** Slug of the case study the post comes out of, if any. */
  caseStudy?: string
  /** Estimated reading time. */
  minutes: number
}
