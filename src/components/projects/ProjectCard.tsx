import * as Dialog from '@radix-ui/react-dialog'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocalize } from '../../i18n/useLocalize'
import { cn } from '../../lib/cn'
import type { Project } from '../../types/content'
import { BentoCard } from '../bento/BentoCard'
import { Tag } from '../ui/Tag'
import { ProjectCover } from './ProjectCover'
import { ProjectDialog } from './ProjectDialog'

const MAX_CARD_TAGS = 6

interface ProjectCardProps {
  project: Project
  delay?: number
}

/** Carte d'un projet ; toute la carte ouvre la modale de détail (le titre porte le bouton). */
export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const { t } = useTranslation()
  const localize = useLocalize()
  const [open, setOpen] = useState(false)
  const featured = project.featured === true

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <BentoCard delay={delay} className={cn(featured && 'sm:col-span-2 lg:col-span-3')}>
        <article className={cn('flex h-full flex-col', featured && 'lg:flex-row')}>
          <ProjectCover
            project={project}
            layoutId={`project-cover-${project.id}`}
            className={cn('shrink-0', featured && 'lg:w-[55%] lg:self-center')}
          />

          <div className="flex flex-1 flex-col gap-5 p-7 sm:p-9">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                <Dialog.Trigger className="text-left after:absolute after:inset-0 after:rounded-3xl">
                  {project.name}
                </Dialog.Trigger>
              </h3>
              <p className="mt-1 text-accent">{localize(project.tagline)}</p>
            </div>

            <p className="text-pretty text-muted">{localize(project.summary)}</p>

            <ul className="flex flex-wrap gap-2">
              {project.stack.slice(0, MAX_CARD_TAGS).map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
              {project.stack.length > MAX_CARD_TAGS && (
                <li>
                  <Tag>+{project.stack.length - MAX_CARD_TAGS}</Tag>
                </li>
              )}
            </ul>

            <span
              aria-hidden
              className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent"
            >
              {t('projects.openDetails')}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </article>
      </BentoCard>

      <ProjectDialog project={project} open={open} />
    </Dialog.Root>
  )
}
