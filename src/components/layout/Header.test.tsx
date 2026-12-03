import { render, screen, within } from '@testing-library/react'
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

    await user.click(screen.getByRole('button', { name: 'en – Switch to English' }))

    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(nav).toHaveTextContent('Projects')
    expect(nav).toHaveTextContent('Experience')
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')

    await user.click(screen.getByRole('button', { name: 'fr – Passer en français' }))
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument()
  })

  it("met à jour le titre de l'onglet et la description avec la langue", async () => {
    const meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'en – Switch to English' }))

    expect(document.title).toBe('Aurélien Brillet — Full Stack Developer Java / React')
    expect(meta.content).toMatch(/^Portfolio of Aurélien Brillet/)
    meta.remove()
  })

  it('ouvre et ferme le menu mobile', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole('button', { name: 'Ouvrir le menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('mobile-menu')).toHaveTextContent('Contact')

    await user.keyboard('{Escape}')
    expect(document.getElementById('mobile-menu')).toBeNull()
    expect(screen.getByRole('button', { name: 'Ouvrir le menu' })).toHaveFocus()
  })

  it('referme le menu mobile quand on choisit une section', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.click(screen.getByRole('button', { name: 'Ouvrir le menu' }))
    const menu = document.getElementById('mobile-menu')!
    await user.click(within(menu).getByRole('link', { name: 'Projets' }))

    expect(document.getElementById('mobile-menu')).toBeNull()
  })
})
