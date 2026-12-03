import { useTranslation } from 'react-i18next'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

const SECTIONS = ['about', 'projects', 'experience', 'contact'] as const

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          aria-label={t('nav.home')}
          className="font-mono text-lg font-semibold tracking-tight"
        >
          aurelien<span className="text-accent">.dev</span>
        </a>

        <nav aria-label={t('nav.label')} className="hidden md:block">
          <ul className="flex gap-1 text-sm">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="rounded-full px-3 py-1.5 text-muted transition hover:bg-surface-muted hover:text-fg"
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
