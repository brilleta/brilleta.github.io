import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import type { Locale } from '../types/content'
import { en } from './en'
import { fr } from './fr'

export const LOCALES: readonly Locale[] = ['fr', 'en']
export const LANGUAGE_STORAGE_KEY = 'lang'

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng
}
i18n.on('languageChanged', syncHtmlLang)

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
