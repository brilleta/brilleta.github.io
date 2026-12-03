import { formatMonth, formatPeriod } from './dates'

describe('formatMonth', () => {
  it('formate un mois selon la langue', () => {
    expect(formatMonth('2023-04', 'fr')).toBe('avr. 2023')
    expect(formatMonth('2023-04', 'en')).toBe('Apr 2023')
  })

  it('laisse une année seule telle quelle', () => {
    expect(formatMonth('2021', 'fr')).toBe('2021')
  })
})

describe('formatPeriod', () => {
  it('affiche une période terminée', () => {
    expect(formatPeriod('2023-04', '2026-07', 'fr', "aujourd'hui")).toBe('avr. 2023 – juil. 2026')
  })

  it('affiche une période en cours', () => {
    expect(formatPeriod('2026-10', undefined, 'en', 'present')).toBe('Oct 2026 – present')
  })

  it("n'affiche qu'une date quand le début et la fin sont identiques", () => {
    expect(formatPeriod('2021', '2021', 'fr', "aujourd'hui")).toBe('2021')
  })
})
