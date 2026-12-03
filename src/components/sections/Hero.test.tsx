import { render, screen, within } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it("présente l'identité, la photo et la disponibilité", () => {
    render(<Hero />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aurélien Brillet')
    expect(screen.getByText('Développeur Full Stack')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: "Portrait d'Aurélien Brillet" })).toBeInTheDocument()
    expect(screen.getByText('Disponible immédiatement')).toBeInTheDocument()
  })

  it('ouvre LinkedIn et GitHub dans un nouvel onglet, de façon sûre', () => {
    render(<Hero />)

    const linkedin = screen.getByRole('link', { name: 'LinkedIn (nouvel onglet)' })
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/brilleta/')
    expect(linkedin).toHaveAttribute('target', '_blank')
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer')

    expect(screen.getByRole('link', { name: 'GitHub (nouvel onglet)' })).toHaveAttribute(
      'href',
      'https://github.com/brilleta',
    )
  })

  it('mène au projet vedette et aux sections projets et contact', () => {
    render(<Hero />)

    const featured = screen.getByText('Mais si ! Le film là !').closest('a')
    expect(featured).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: /Voir mes projets/ })).toHaveAttribute(
      'href',
      '#projects',
    )
    expect(screen.getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '#contact')
  })

  it("annonce directement les années d'expérience aux lecteurs d'écran", () => {
    render(<Hero />)

    const card = screen.getByText("ans d'expérience").closest('div')!.parentElement!
    expect(within(card).getByText('6', { selector: '.sr-only' })).toBeInTheDocument()
  })
})
