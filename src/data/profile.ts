import type { Profile } from '../types/content'

export const profile: Profile = {
  name: 'Aurélien Brillet',
  initials: 'AB',
  title: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' },
  location: { fr: 'Lille, France', en: 'Lille, France' },
  availability: { fr: 'Disponible immédiatement', en: 'Available now' },
  availabilityDetail: {
    fr: 'Consultant chez Neosoft, pour une nouvelle mission',
    en: 'Consultant at Neosoft, open to a new assignment',
  },
  tagline: {
    fr: "Je conçois des applications web industrielles qui intègrent de l'IA, du besoin métier jusqu'à la production.",
    en: 'I build industrial web applications powered by AI, from business needs all the way to production.',
  },
  bio: {
    fr: [
      "Développeur Full Stack depuis 6 ans, je conçois des solutions web industrielles qui intègrent de l'IA : contrôle qualité par vision, lecture OCR de pièces, jumeau numérique.",
      "Au fil des projets, mon rôle s'est élargi à la gestion d'applications, à l'encadrement d'équipe et au pilotage produit. À l'aise en microservices et dans le cloud, j'aime transformer un besoin métier en solution durable.",
    ],
    en: [
      'A Full Stack Developer for 6 years, I build industrial web solutions powered by AI: computer-vision quality control, OCR reading of parts, digital twins.',
      'Over the years my role grew into application ownership, team leadership and product management. Comfortable with microservices and the cloud, I enjoy turning business needs into solutions that last.',
    ],
  },
  keyFacts: {
    fr: [
      'Application déployée en production sur un site industriel aéronautique',
      "Encadrement d'une équipe de 4 développeurs et 2 ingénieurs IA",
      "Du recueil du besoin client jusqu'à la livraison des versions",
    ],
    en: [
      'Application deployed to production on an aerospace industrial site',
      'Led a team of 4 developers and 2 AI engineers',
      'From gathering client needs to shipping releases',
    ],
  },
  yearsOfExperience: 6,
  // Photo dans public/ (et non importée) pour être préchargée depuis index.html : c'est l'élément LCP.
  photo: {
    src: `${import.meta.env.BASE_URL}images/aurelien-720.webp`,
    srcSet: `${import.meta.env.BASE_URL}images/aurelien-360.webp 360w, ${import.meta.env.BASE_URL}images/aurelien-720.webp 720w`,
  },
}
