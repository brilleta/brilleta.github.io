import { act, render, screen } from '@testing-library/react'
import i18n from '../../i18n'
import { Experience } from './Experience'

describe('Experience', () => {
  it('affiche les postes du plus récent au plus ancien, avec leurs dates', () => {
    render(<Experience />)

    const roles = screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)
    expect(roles.slice(0, 4)).toEqual([
      'Consultant développeur Full Stack',
      "Responsable d'applications",
      'Développeur Full Stack',
      'Développeur en alternance',
    ])
    expect(screen.getByText("oct. 2026 – aujourd'hui")).toBeInTheDocument()
    expect(screen.getByText('avr. 2023 – juil. 2026')).toBeInTheDocument()
    expect(screen.getByText('En poste')).toBeInTheDocument()
  })

  it('affiche les diplômes', () => {
    render(<Experience />)

    expect(screen.getByRole('heading', { name: 'Formation' })).toBeInTheDocument()
    expect(screen.getByText(/Licence professionnelle/)).toBeInTheDocument()
    expect(screen.getAllByText('Université de Lille')).toHaveLength(2)
  })

  it('traduit les intitulés et les dates en anglais', async () => {
    render(<Experience />)

    await act(() => i18n.changeLanguage('en'))

    expect(screen.getByText('Application Owner')).toBeInTheDocument()
    expect(screen.getByText('Oct 2026 – present')).toBeInTheDocument()
  })
})
