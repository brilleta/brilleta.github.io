import 'i18next'
import type { Translation } from './fr'

// Clés de traduction typées : t('nav.about') est vérifié à la compilation.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: Translation }
  }
}
