import leFilmLaCover from '../assets/projects/le-film-la.webp'
import type { Project } from '../types/content'

export const projects: Project[] = [
  {
    id: 'le-film-la',
    name: 'Mais si ! Le film là !',
    featured: true,
    images: [
      {
        src: leFilmLaCover,
        alt: {
          fr: "Page d'accueil de Mais si ! Le film là ! : une barre de recherche avec les modes Classique et IA",
          en: 'Home page of Mais si ! Le film là !: a search bar with Classic and AI modes',
        },
      },
    ],
    tagline: {
      fr: 'Décris-le mal, on le trouve quand même.',
      en: 'Describe it badly, we will still find it.',
    },
    summary: {
      fr: "Recherche de films et de séries, en mode classique ou par IA à partir d'une description approximative.",
      en: 'Movie and TV search, either classic or AI-powered from a rough description.',
    },
    context: {
      fr: "Projet personnel full-stack : un front React et une API Spring Boot. Claude propose des candidats à partir d'une description floue, chacun est vérifié sur TMDB avant d'être renvoyé.",
      en: 'A full-stack side project: a React front end and a Spring Boot API. Claude suggests candidates from a fuzzy description, and each one is checked against TMDB before being returned.',
    },
    highlights: {
      fr: [
        'Recherche IA avec Spring AI (Claude), résultats vérifiés sur TMDB',
        'Événements Kafka via un outbox transactionnel, consommateur idempotent et Dead Letter Topic',
        'Traces OpenTelemetry de bout en bout, jusque dans Kafka, visibles dans Grafana',
        'Authentification JWT en cookie httpOnly, CSRF, accès IA accordé par un administrateur',
        "Tests d'intégration avec Testcontainers (PostgreSQL et Kafka)",
      ],
      en: [
        'AI search with Spring AI (Claude), results checked against TMDB',
        'Kafka events through a transactional outbox, idempotent consumer and Dead Letter Topic',
        'End-to-end OpenTelemetry traces, through Kafka, visible in Grafana',
        'JWT authentication in an httpOnly cookie, CSRF, AI access granted by an admin',
        'Integration tests with Testcontainers (PostgreSQL and Kafka)',
      ],
    },
    stack: [
      'React',
      'TypeScript',
      'TanStack',
      'Tailwind CSS',
      'Java 21',
      'Spring Boot',
      'Spring AI',
      'PostgreSQL',
      'Kafka',
      'OpenTelemetry',
      'Docker',
    ],
    links: [
      {
        kind: 'demo',
        label: { fr: 'Voir la démo', en: 'Live demo' },
        url: 'https://le-film-la.onrender.com/',
        note: {
          fr: "Hébergement gratuit : le premier chargement peut prendre jusqu'à une minute.",
          en: 'Free hosting: the first load can take up to a minute.',
        },
      },
      {
        kind: 'github',
        label: { fr: 'Code du front', en: 'Front-end code' },
        url: 'https://github.com/brilleta/le-film-la',
      },
      {
        kind: 'github',
        label: { fr: 'Code du back', en: 'Back-end code' },
        url: 'https://github.com/brilleta/le-film-la-back',
      },
    ],
  },
]
