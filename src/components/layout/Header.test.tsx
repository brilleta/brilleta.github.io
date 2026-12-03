import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LANGUAGE_STORAGE_KEY } from '../../i18n'
import { Header } from './Header'

describe('Header', () => {
  it('affiche la navigation en français par défaut', () => {
    render(<Header />)
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })

    expect(nav).toHaveTextContent('Projets')
    expect(nav).toHaveTextContent('Parcours')
  })

  it("bascule en anglais, met à jour l'attribut lang et mémorise la langue", async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Switch to English' }))

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(nav).toHaveTextContent('Projects')
    expect(nav).toHaveTextContent('Experience')
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')

    await user.click(screen.getByRole('button', { name: 'Passer en français' }))
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument()
  })
})
