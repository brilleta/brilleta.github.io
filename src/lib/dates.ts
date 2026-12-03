import type { Locale } from '../types/content'

/** « 2023-04 » → « avr. 2023 » / « Apr 2023 » ; « 2021 » reste « 2021 ». */
export function formatMonth(value: string, locale: Locale) {
  if (/^\d{4}$/.test(value)) return value
  const [year, month] = value.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(
    new Date(year, month - 1, 1),
  )
}

/** Période affichée : « avr. 2023 – juil. 2026 », « oct. 2026 – aujourd'hui » ou « 2021 ». */
export function formatPeriod(
  start: string,
  end: string | undefined,
  locale: Locale,
  present: string,
) {
  if (end === start) return formatMonth(start, locale)
  return `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : present}`
}
