import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Grille bento : 1 colonne sur mobile, 2 sur tablette, 4 sur desktop, trous comblés automatiquement. */
export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'grid grid-flow-row-dense grid-cols-1 gap-4 sm:auto-rows-[minmax(11rem,auto)] sm:grid-cols-2 lg:grid-cols-4',
        className,
      )}
    >
      {children}
    </div>
  )
}
