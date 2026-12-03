import { useTranslation } from 'react-i18next'
import { useLocale } from '../../i18n/useLocalize'

export function LangToggle() {
  const { t, i18n } = useTranslation()
  const next = useLocale() === 'fr' ? 'en' : 'fr'

  return (
    <button
      type="button"
      onClick={() => void i18n.changeLanguage(next)}
      // Le nom accessible commence par le texte visible, « en » ou « fr » (WCAG 2.5.3).
      aria-label={`${next} – ${t('language.switch')}`}
      title={t('language.switch')}
      className="grid h-9 min-w-9 place-items-center rounded-full border border-border bg-surface px-2.5 font-mono text-xs font-semibold tracking-wide text-fg uppercase transition hover:border-accent hover:text-accent"
    >
      {next}
    </button>
  )
}
