import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © {YEAR} {profile.name}
        </p>
        <p>{t('footer.builtWith')}</p>
      </div>
    </footer>
  )
}
