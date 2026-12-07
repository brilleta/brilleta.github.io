import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Projects } from './Projects'

const PROJECT_NAME = 'Mais si ! Le film là !'

describe('Projects', () => {
  it('affiche la carte du projet avec son résumé et sa stack', () => {
    render(<Projects />)

    expect(screen.getByRole('heading', { name: 'Ce que je construis' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: PROJECT_NAME })).toBeInTheDocument()
    expect(screen.getByText('Spring Boot')).toBeInTheDocument()
  })

  it('ouvre la modale de détail au clic', async () => {
    const user = userEvent.setup()
    render(<Projects />)

    await user.click(screen.getByRole('button', { name: PROJECT_NAME }))

    const dialog = await screen.findByRole('dialog', { name: PROJECT_NAME })
    expect(within(dialog).getByText('Points forts')).toBeInTheDocument()
    expect(within(dialog).getByText(/outbox transactionnel/)).toBeInTheDocument()

    const demo = within(dialog).getByRole('link', { name: 'Voir la démo (nouvel onglet)' })
    expect(demo).toHaveAttribute('href', 'https://lefilmla.brilleta.dpdns.org/')
    expect(demo).toHaveAttribute('rel', 'noopener noreferrer')
    // Hébergé sur un VPS toujours actif : plus d'avertissement de démarrage lent.
    expect(demo).not.toHaveAccessibleDescription()

    expect(
      within(dialog).getByRole('link', { name: 'Code du back (nouvel onglet)' }),
    ).toHaveAttribute('href', 'https://github.com/brilleta/le-film-la-back')
  })

  // jsdom ne mesure pas la mise en page : la couverture partagée (layoutId) n'y termine jamais
  // sa transition de sortie, donc la modale fermée reste dans le DOM. On vérifie ici l'état
  // fermé ; le retrait du DOM et le retour du focus sont vérifiés dans un vrai Chrome.
  it('se ferme avec Échap', async () => {
    const user = userEvent.setup()
    render(<Projects />)
    const trigger = screen.getByRole('button', { name: PROJECT_NAME })

    await user.click(trigger)
    const dialog = await screen.findByRole('dialog')
    await user.keyboard('{Escape}')

    await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'))
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('se ferme avec le bouton Fermer', async () => {
    const user = userEvent.setup()
    render(<Projects />)
    const trigger = screen.getByRole('button', { name: PROJECT_NAME })

    await user.click(trigger)
    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'Fermer' }))

    await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'closed'))
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})
