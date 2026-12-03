import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('assemble le header, le hero et la section À propos', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'aurelien.dev' })).toHaveAttribute('href', '#top')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aurélien Brillet')
    expect(
      screen.getByRole('region', { name: 'Du besoin métier à la production' }),
    ).toHaveAttribute('id', 'about')
  })

  it("propose un lien d'évitement vers le contenu principal", () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Aller au contenu' })).toHaveAttribute('href', '#main')
  })
})
