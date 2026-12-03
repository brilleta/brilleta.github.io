import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { MotionGlobalConfig } from 'motion/react'
import { afterEach, beforeEach } from 'vitest'
import i18n from '../i18n'

// Les animations motion s'appuient sur requestAnimationFrame, que jsdom ne cadence pas comme
// un navigateur : on les termine instantanément pour tester l'état final (ex. sortie de modale).
MotionGlobalConfig.skipAnimations = true

// jsdom ne fournit pas IntersectionObserver, utilisé par motion (whileInView, useInView).
class IntersectionObserverStub {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = []
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
globalThis.IntersectionObserver ??=
  IntersectionObserverStub as unknown as typeof IntersectionObserver

beforeEach(async () => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  await i18n.changeLanguage('fr')
})

afterEach(() => {
  cleanup()
})
