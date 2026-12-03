import { motion } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface BentoCardProps {
  children: ReactNode
  className?: string
  /** Délai d'apparition, pour décaler les cartes les unes après les autres. */
  delay?: number
}

/**
 * Carte de la grille bento : apparition au scroll, léger soulèvement au survol
 * et halo lumineux qui suit le pointeur (variables CSS, sans re-render React).
 */
export function BentoCard({ children, className, delay = 0 }: BentoCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    const card = ref.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={trackPointer}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--accent) 14%, transparent), transparent 60%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}
