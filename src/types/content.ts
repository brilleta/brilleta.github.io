export type Locale = 'fr' | 'en'

/** Une valeur déclinée dans chaque langue du site. */
export type Localized<T = string> = Record<Locale, T>

export interface Profile {
  name: string
  initials: string
  title: Localized
  location: Localized
  availability: Localized
  bio: Localized
  yearsOfExperience: number
  photo?: string
}

export interface SkillGroup {
  id: string
  label: Localized
  skills: string[]
}

export interface ProjectLink {
  kind: 'github' | 'demo' | 'other'
  label: Localized
  url: string
}

export interface Project {
  id: string
  name: string
  tagline: Localized
  summary: Localized
  context: Localized
  highlights: Localized<string[]>
  stack: string[]
  links: ProjectLink[]
  images?: { src: string; alt: Localized }[]
  featured?: boolean
}

export interface Experience {
  id: string
  kind: 'job' | 'education'
  organization: string
  role: Localized
  start: string // AAAA-MM
  end?: string // AAAA-MM, absent = en cours
  description: Localized
  achievements: Localized<string[]>
  stack: string[]
}

export interface ContactLink {
  kind: 'email' | 'linkedin' | 'github' | 'other'
  label: string
  url: string
}
