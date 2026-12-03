export type Locale = 'fr' | 'en'

/** Une valeur déclinée dans chaque langue du site. */
export type Localized<T = string> = Record<Locale, T>

export interface Profile {
  name: string
  initials: string
  title: Localized
  location: Localized
  availability: Localized
  availabilityDetail: Localized
  tagline: Localized
  bio: Localized<string[]>
  keyFacts: Localized<string[]>
  yearsOfExperience: number
  /** Chemins relatifs à la racine du site (dossier public/), servis en plusieurs tailles. */
  photo?: { src: string; srcSet: string }
}

export interface SkillGroup {
  id: string
  label: Localized
  /** Une chaîne pour un nom propre (Java, React…), un Localized pour une compétence à traduire. */
  skills: (string | Localized)[]
}

export interface ProjectLink {
  kind: 'github' | 'demo' | 'other'
  label: Localized
  url: string
  /** Précision affichée sous le lien (ex. délai de démarrage d'un hébergement gratuit). */
  note?: Localized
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

export interface SocialLink {
  kind: 'linkedin' | 'github'
  label: string
  url: string
}
