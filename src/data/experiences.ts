import type { Experience } from '../types/content'

/** Parcours, du plus récent au plus ancien. Dates au format AAAA-MM (ou AAAA pour un diplôme). */
export const experiences: Experience[] = [
  {
    id: 'neosoft',
    kind: 'job',
    organization: 'Neosoft',
    role: { fr: 'Consultant développeur Full Stack', en: 'Full Stack Developer Consultant' },
    start: '2026-10',
    description: {
      fr: 'ESN. Disponible pour une nouvelle mission.',
      en: 'IT consulting firm. Available for a new assignment.',
    },
    achievements: { fr: [], en: [] },
    stack: [],
  },
  {
    id: 'buawei-lead',
    kind: 'job',
    organization: 'Buawei',
    role: { fr: "Responsable d'applications", en: 'Application Owner' },
    start: '2023-04',
    end: '2026-07',
    description: {
      fr: "Responsable d'une application et de son équipe (4 développeurs, 2 ingénieurs IA), au sein d'une équipe globale de 13 développeurs et 8 ingénieurs IA.",
      en: 'Owner of an application and its team (4 developers, 2 AI engineers), within a wider team of 13 developers and 8 AI engineers.',
    },
    achievements: {
      fr: [
        "Lecteur Universel : conception et pilotage de bout en bout d'une application de lecture OCR de pièces pour un industriel de l'aéronautique, déployée en production, en Edge et sur AWS (Terraform)",
        'Jumeau numérique : PoC de visualisation du parcours produit avec React Flow, TanStack Query, Zustand et shadcn/ui, démontré au client',
        'Évolutions de POKAIOK : recueil des besoins clients, rédaction et priorisation des tickets, planification des versions',
      ],
      en: [
        'Universal Reader: end-to-end design and delivery of an OCR app reading machined parts for an aerospace manufacturer, deployed to production, at the edge and on AWS (Terraform)',
        'Digital twin: proof of concept visualizing the product journey with React Flow, TanStack Query, Zustand and shadcn/ui, demoed to the client',
        'POKAIOK evolutions: gathering client needs, writing and prioritizing tickets, planning releases',
      ],
    },
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Python',
      'PostgreSQL',
      'AWS',
      'Terraform',
    ],
  },
  {
    id: 'buawei-fullstack',
    kind: 'job',
    organization: 'Buawei',
    role: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
    start: '2021-09',
    end: '2024-04',
    description: {
      fr: "Développement multi-projets dans une équipe de 8 développeurs, avec la code review des contributions de l'équipe.",
      en: "Multi-project development in a team of 8 developers, including code review of the team's contributions.",
    },
    achievements: {
      fr: [
        "AIManager : application d'annotation d'images (Fabric.js) pour entraîner, évaluer et certifier des modèles d'IA",
        'Refonte du front de POKAIOK : migration de JSP et jQuery vers React et Redux',
        'Contrôle qualité des pneumatiques pour un constructeur automobile : lecture automatique des TIN',
        'Outil Python (SDK Docker) de mise à jour de systèmes industriels hors ligne, en ligne de commande et en web',
      ],
      en: [
        'AIManager: image annotation app (Fabric.js) to train, evaluate and certify AI models',
        'POKAIOK front-end overhaul: migration from JSP and jQuery to React and Redux',
        'Tire quality control for a car manufacturer: automatic reading of TIN codes',
        'Python tool (Docker SDK) to update offline industrial systems, through a CLI and a web UI',
      ],
    },
    stack: [
      'Java',
      'Spring Boot',
      'React',
      'Redux',
      'TypeScript',
      'Python',
      'Docker',
      'PostgreSQL',
    ],
  },
  {
    id: 'buawei-apprentice',
    kind: 'job',
    organization: 'Buawei',
    role: { fr: 'Développeur en alternance', en: 'Apprentice Developer' },
    start: '2020-10',
    end: '2021-08',
    description: {
      fr: 'POKAIOK : contrôle qualité par vision par ordinateur sur des lignes de production automobile.',
      en: 'POKAIOK: computer-vision quality control on car production lines.',
    },
    achievements: {
      fr: [
        'Interface de supervision grand écran déployée sur un site de production, générée à partir de templates JSON',
        "Migration d'un microservice de détection d'objets de Flask vers FastAPI, avec un gain de performances",
        'BlurService : floutage en temps réel des personnes dans un flux vidéo, sur Edge TPU',
      ],
      en: [
        'Large-screen monitoring interface deployed on a production site, rendered from JSON templates',
        'Migrated an object-detection microservice from Flask to FastAPI, with a performance gain',
        'BlurService: real-time blurring of people in a video stream, on an Edge TPU',
      ],
    },
    stack: ['Java', 'Spring Boot', 'JSP', 'jQuery', 'Python', 'FastAPI'],
  },
  {
    id: 'lp',
    kind: 'education',
    organization: 'Université de Lille',
    role: {
      fr: 'Licence professionnelle Sciences, Technologies, Santé',
      en: "Professional Bachelor's degree in Science, Technology and Health",
    },
    start: '2021',
    end: '2021',
    description: { fr: '', en: '' },
    achievements: { fr: [], en: [] },
    stack: [],
  },
  {
    id: 'dut',
    kind: 'education',
    organization: 'Université de Lille',
    role: {
      fr: 'Diplôme universitaire de technologie (DUT)',
      en: 'University Diploma in Technology (DUT)',
    },
    start: '2020',
    end: '2020',
    description: { fr: '', en: '' },
    achievements: { fr: [], en: [] },
    stack: [],
  },
]
