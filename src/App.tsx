import { LazyMotion, MotionConfig } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Hero } from './components/sections/Hero'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'

// Moteur d'animation chargé à part, après le premier affichage (voir lib/motionFeatures).
const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

function App() {
  const { t } = useTranslation()

  return (
    // reducedMotion="user" : si le système demande moins d'animations, motion coupe les déplacements.
    // LazyMotion strict : seuls les composants légers `m` sont autorisés (pas `motion.div`).
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div id="top" className="flex min-h-svh flex-col">
          <a
            href="#main"
            className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t('skipLink')}
          </a>
          <Header />
          <main id="main" className="flex-1">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
