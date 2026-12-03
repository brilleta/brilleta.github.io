import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import type { Locale } from '../types/content'
import { en } from './en'
import { fr } from './fr'

export const LOCALES: readonly Locale[] = ['fr', 'en']
export const LANGUAGE_STORAGE_KEY = 'lang'

// À chaque changement de langue : attribut lang, titre de l'onglet et description de la page.
const syncDocument = (lng: string) => {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title')
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}
i18n.on('languageChanged', syncDocument)

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { fr: { translation: fr }, en: { translation: en } },
    supportedLngs: LOCALES,
    nonExplicitSupportedLngs: true,
    fallbackLng: 'fr',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
    },
  })

export default i18n
