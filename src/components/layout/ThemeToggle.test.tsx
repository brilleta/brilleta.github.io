import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { THEME_STORAGE_KEY } from '../../hooks/useTheme'
import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
  it('bascule entre clair et sombre et mémorise le choix', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    const root = document.documentElement

    expect(root).not.toHaveClass('dark')

    await user.click(screen.getByRole('button', { name: 'Passer au thème sombre' }))
    expect(root).toHaveClass('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Passer au thème clair' }))
    expect(root).not.toHaveClass('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('reprend le thème mémorisé au chargement', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    render(<ThemeToggle />)

    expect(document.documentElement).toHaveClass('dark')
    expect(screen.getByRole('button', { name: 'Passer au thème clair' })).toBeInTheDocument()
  })
})
