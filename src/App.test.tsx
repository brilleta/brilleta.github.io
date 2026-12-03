import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('affiche le nom et le titre', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aurélien Brillet')
    expect(screen.getByText('Développeur Full Stack')).toBeInTheDocument()
  })

  it("propose un lien d'évitement vers le contenu principal", () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'Aller au contenu' })).toHaveAttribute('href', '#main')
  })
})
