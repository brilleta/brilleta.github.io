import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

const SECTIONS = ['about', 'projects', 'experience', 'contact'] as const

export function Header() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  // Échap ferme le menu mobile et rend le focus au bouton.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const links = (onNavigate?: () => void) =>
    SECTIONS.map((id) => (
      <li key={id}>
        <a
          href={`#${id}`}
          onClick={onNavigate}
          className="block rounded-full px-3 py-1.5 text-muted transition hover:bg-surface-muted hover:text-fg"
        >
          {t(`nav.${id}`)}
        </a>
      </li>
    ))

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="font-mono text-lg font-semibold tracking-tight">
          aurelien<span className="text-accent">.dev</span>
        </a>

        <nav aria-label={t('nav.label')} className="hidden md:block">
          <ul className="flex gap-1 text-sm">{links()}</ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="grid size-9 place-items-center rounded-full border border-border bg-surface text-fg transition hover:border-accent hover:text-accent md:hidden"
          >
            {menuOpen ? (
              <X className="size-4" aria-hidden />
            ) : (
              <Menu className="size-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t('nav.label')}
          className="border-t border-border/60 md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-base">
            {links(() => setMenuOpen(false))}
          </ul>
        </nav>
      )}
    </header>
  )
}
