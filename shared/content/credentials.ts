import type { Achievement, EducationItem } from '../types/portfolio'

export const education: EducationItem[] = [
  {
    id: 'cusat',
    institution: 'School of Engineering, CUSAT',
    degree: 'B.Tech',
    field: 'Information Technology',
    location: 'Kochi, Kerala',
    period: 'Nov 2020 — Apr 2024',
    startDate: '2020-11',
    endDate: '2024-04',
    note: 'First Class Distinction',
  },
]

/** Certifications and courses, newest first. */
export const achievements: Achievement[] = [
  {
    title: 'Claude Code in Action — Anthropic',
    logo: 'anthropic',
    description: 'Using Claude Code in real development work, including Claude Skills.',
    year: '2026',
    credentialId: 'jdccrrn4p45w',
  },
  {
    title: 'Claude Code 101 — Anthropic',
    logo: 'anthropic',
    description: 'Certificate of completion for Anthropic’s introduction to Claude Code.',
    year: '2026',
    credentialId: 'n6vpxpjcvq5d',
  },
  {
    title: 'Introduction to Front-End Development — Meta',
    logo: 'meta',
    description:
      'Certified course covering HTML, CSS, Bootstrap, version control and React basics.',
    year: '2024',
  },
  {
    title: 'Introduction to Machine Learning — Kaggle',
    logo: 'kaggle',
    description:
      'Foundations in data preprocessing, feature engineering, model selection and evaluation.',
    year: '2023',
  },
]
