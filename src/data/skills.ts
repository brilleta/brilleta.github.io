import type { SkillGroup } from '../types/content'

/** Technologies qui défilent dans la carte « stack » du hero. */
export const heroStack = [
  'Java',
  'Spring Boot',
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Kafka',
  'AWS',
  'Terraform',
  'Docker',
  'GitLab CI',
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: { fr: 'Back-end', en: 'Back-end' },
    skills: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'PostgreSQL', 'Apache Kafka'],
  },
  {
    id: 'frontend',
    label: { fr: 'Front-end', en: 'Front-end' },
    skills: [
      'React',
      'TypeScript',
      'TanStack Query',
      'Zustand',
      'Redux',
      'shadcn/ui',
      'React Flow',
    ],
  },
  {
    id: 'cloud',
    label: { fr: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    skills: ['AWS', 'Terraform', 'Docker', 'GitLab CI', 'Linux', 'OpenTelemetry'],
  },
  {
    id: 'ai',
    label: { fr: 'IA & vision', en: 'AI & vision' },
    skills: [
      { fr: 'Vision par ordinateur', en: 'Computer vision' },
      'OCR',
      { fr: "Détection d'objets", en: 'Object detection' },
      'Spring AI',
    ],
  },
  {
    id: 'lead',
    label: { fr: 'Pilotage & équipe', en: 'Leadership & delivery' },
    skills: [
      { fr: "Encadrement d'équipe", en: 'Team leadership' },
      'Code review',
      { fr: 'Gestion de projet', en: 'Project management' },
      { fr: 'Recueil du besoin', en: 'Requirements gathering' },
      { fr: "Tutorat d'alternants", en: 'Mentoring apprentices' },
    ],
  },
]
