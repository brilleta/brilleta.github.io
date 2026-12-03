import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useLocalize } from '../../i18n/useLocalize'
import { cn } from '../../lib/cn'
import type { Project, ProjectLink } from '../../types/content'
import { GitHubIcon } from '../ui/icons'
import { Tag } from '../ui/Tag'
import { ProjectCover } from './ProjectCover'

interface ProjectDialogProps {
  project: Project
  open: boolean
}

/**
 * Contenu de la modale d'un projet. Radix gère l'accessibilité (piège à focus, Échap,
 * aria-modal, retour du focus sur le déclencheur, blocage du scroll), motion les animations.
 * Doit être rendu dans le Dialog.Root de la carte.
 */
export function ProjectDialog({ project, open }: ProjectDialogProps) {
  const { t } = useTranslation()
  const localize = useLocalize()

  return (
    <AnimatePresence>
      {open && (
        <Dialog.Portal forceMount>
          <Dialog.Overlay asChild forceMount>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          </Dialog.Overlay>

          {/* Conteneur de centrage : il laisse passer les clics vers l'overlay (fermeture au clic extérieur). */}
          <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4 sm:p-6">
            <Dialog.Content asChild forceMount>
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                className="pointer-events-auto relative flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
              >
                <div className="overflow-y-auto overscroll-contain">
                  <ProjectCover project={project} layoutId={`project-cover-${project.id}`} />

                  <div className="space-y-8 p-7 sm:p-9">
                    <header>
                      <Dialog.Title className="text-3xl font-bold tracking-tight">
                        {project.name}
                      </Dialog.Title>
                      <Dialog.Description className="mt-2 text-lg text-accent">
                        {localize(project.tagline)}
                      </Dialog.Description>
                    </header>

                    <DialogSection title={t('projects.context')}>
                      <p className="leading-relaxed text-pretty text-muted">
                        {localize(project.context)}
                      </p>
                    </DialogSection>

                    <DialogSection title={t('projects.highlights')}>
                      <ul className="space-y-3">
                        {localize(project.highlights).map((highlight) => (
                          <li key={highlight} className="flex gap-3">
                            <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </DialogSection>

                    <DialogSection title={t('projects.stack')}>
                      <ul className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li key={tech}>
                            <Tag>{tech}</Tag>
                          </li>
                        ))}
                      </ul>
                    </DialogSection>

                    <DialogSection title={t('projects.links')}>
                      <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
                        {project.links.map((link) => (
                          <li key={link.url}>
                            <ProjectLinkButton link={link} />
                          </li>
                        ))}
                      </ul>
                    </DialogSection>
                  </div>
                </div>

                <Dialog.Close
                  aria-label={t('projects.close')}
                  className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60"
                >
                  <X className="size-5" aria-hidden />
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </div>
        </Dialog.Portal>
      )}
    </AnimatePresence>
  )
}

function DialogSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-3 font-mono text-sm font-medium tracking-wider text-accent uppercase">
        {title}
      </h3>
      {children}
    </section>
  )
}

function ProjectLinkButton({ link }: { link: ProjectLink }) {
  const { t } = useTranslation()
  const localize = useLocalize()
  const isDemo = link.kind === 'demo'
  const Icon = link.kind === 'github' ? GitHubIcon : isDemo ? ExternalLink : ArrowUpRight
  const label = localize(link.label)
  const noteId = link.note ? `note-${link.url}` : undefined

  return (
    <div className="flex max-w-xs flex-col gap-2">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (${t('common.newTab')})`}
        aria-describedby={noteId}
        className={cn(
          'inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition',
          isDemo
            ? 'bg-accent text-accent-fg hover:opacity-90'
            : 'border border-border hover:border-accent hover:text-accent',
        )}
      >
        <Icon className="size-4" aria-hidden />
        {label}
      </a>
      {link.note && (
        <p id={noteId} className="text-xs text-muted">
          {localize(link.note)}
        </p>
      )}
    </div>
  )
}
