import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { revealEmail } from '../../data/contact'
import { Contact } from './Contact'

describe('Contact', () => {
  it("n'affiche pas l'adresse email avant le clic", () => {
    const { container } = render(<Contact />)

    expect(container.textContent).not.toContain('@')
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it("révèle l'adresse et propose de l'écrire au clic", async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: 'Afficher mon email' }))

    const email = revealEmail()
    expect(email).toMatch(/^[\w.]+@gmail\.com$/)
    expect(await screen.findByText(email)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Écrire un email' })).toHaveAttribute(
      'href',
      `mailto:${email}`,
    )
  })

  it("copie l'adresse dans le presse-papiers", async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: 'Afficher mon email' }))
    await user.click(await screen.findByRole('button', { name: "Copier l'adresse" }))

    expect(await navigator.clipboard.readText()).toBe(revealEmail())
    expect(screen.getByRole('button', { name: 'Copié !' })).toBeInTheDocument()
  })

  it('ouvre LinkedIn et GitHub dans un nouvel onglet', () => {
    render(<Contact />)

    expect(screen.getByRole('link', { name: 'LinkedIn (nouvel onglet)' })).toHaveAttribute(
      'target',
      '_blank',
    )
    expect(screen.getByRole('link', { name: 'GitHub (nouvel onglet)' })).toHaveAttribute(
      'href',
      'https://github.com/brilleta',
    )
  })
})
