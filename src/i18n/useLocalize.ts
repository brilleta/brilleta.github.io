import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import type { Locale, Localized } from '../types/content'

/** Langue active, ramenée à une locale supportée. */
export function useLocale(): Locale {
  const { i18n } = useTranslation()
  return i18n.resolvedLanguage === 'en' ? 'en' : 'fr'
}

/** Renvoie une fonction qui extrait la valeur d'un contenu bilingue dans la langue active. */
export function useLocalize() {
  const locale = useLocale()
  return useCallback(<T>(value: Localized<T>): T => value[locale], [locale])
}
