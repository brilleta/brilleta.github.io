import { act, render, screen } from '@testing-library/react'
import i18n from '../../i18n'
import { About } from './About'

describe('About', () => {
  it('affiche la bio, les points clés et les groupes de compétences', () => {
    render(<About />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Du besoin métier à la production',
    )
    expect(screen.getByText(/Développeur Full Stack depuis 6 ans/)).toBeInTheDocument()
    expect(screen.getByText(/4 développeurs et 2 ingénieurs IA/)).toBeInTheDocument()
    for (const group of ['Back-end', 'Front-end', 'Cloud & DevOps', 'IA & vision']) {
      expect(screen.getByRole('heading', { name: group })).toBeInTheDocument()
    }
    expect(screen.getByText("Encadrement d'équipe")).toBeInTheDocument()
  })

  it('traduit le contenu quand la langue change', async () => {
    render(<About />)

    await act(() => i18n.changeLanguage('en'))

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'From business needs to production',
    )
    expect(screen.getByText(/A Full Stack Developer for 6 years/)).toBeInTheDocument()
    expect(screen.getByText('Team leadership')).toBeInTheDocument()
  })
})
