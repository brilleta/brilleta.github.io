import { useTranslation } from 'react-i18next'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { profile } from './data/profile'
import { useLocalize } from './i18n/useLocalize'

function App() {
  const { t } = useTranslation()
  const localize = useLocalize()

  return (
    <div id="top" className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('skipLink')}
      </a>
      <Header />
      {/* Contenu provisoire : remplacé par le hero bento à l'étape 3. */}
      <main
        id="main"
        className="mx-auto grid w-full max-w-6xl flex-1 place-items-center px-4 sm:px-6"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 bg-linear-to-r from-accent-2 to-accent bg-clip-text text-xl font-medium text-transparent">
            {localize(profile.title)}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
