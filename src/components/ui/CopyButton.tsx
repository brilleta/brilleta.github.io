import { Check, Copy, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

type CopyState = 'idle' | 'copied' | 'failed'

/** Copie un texte dans le presse-papiers et annonce le résultat (aria-live). */
export function CopyButton({ text }: { text: string }) {
  const { t } = useTranslation()
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timeout = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timeout)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const Icon = state === 'copied' ? Check : state === 'failed' ? X : Copy
  const label =
    state === 'copied'
      ? t('contact.copied')
      : state === 'failed'
        ? t('contact.copyFailed')
        : t('contact.copy')

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
    >
      <Icon className="size-4" aria-hidden />
      <span aria-live="polite">{label}</span>
    </button>
  )
}
