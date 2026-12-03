import { motion } from 'motion/react'
import { useLocalize } from '../../i18n/useLocalize'
import { cn } from '../../lib/cn'
import type { Project } from '../../types/content'

interface ProjectCoverProps {
  project: Project
  /** Identifiant partagé entre la carte et la modale : motion anime le passage de l'une à l'autre. */
  layoutId: string
  className?: string
}

/**
 * Visuel 16/9 d'un projet : capture d'écran dans une fenêtre de navigateur stylisée,
 * sur fond dégradé. Le ratio est le même partout pour que la transition carte → modale
 * soit une simple mise à l'échelle, sans déformation.
 */
export function ProjectCover({ project, layoutId, className }: ProjectCoverProps) {
  const localize = useLocalize()
  const image = project.images?.[0]

  return (
    <motion.div
      layoutId={layoutId}
      className={cn(
        'relative aspect-video overflow-hidden bg-linear-to-br from-accent-2 via-accent to-fuchsia-500',
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(255_255_255/0.35),transparent_55%)]"
      />
      {image ? (
        <div className="absolute inset-x-[7%] top-[9%] bottom-0 overflow-hidden rounded-t-xl bg-surface shadow-2xl ring-1 ring-white/25">
          <div aria-hidden className="flex h-[7%] min-h-3 items-center gap-1 bg-surface-muted px-2">
            <span className="size-1.5 rounded-full bg-red-400" />
            <span className="size-1.5 rounded-full bg-amber-400" />
            <span className="size-1.5 rounded-full bg-emerald-400" />
          </div>
          <img
            src={image.src}
            alt={localize(image.alt)}
            loading="lazy"
            className="h-[93%] w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="relative grid h-full place-items-center p-8 text-center text-2xl font-bold text-white">
          {project.name}
        </div>
      )}
    </motion.div>
  )
}
