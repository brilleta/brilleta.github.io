import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { useEffect, useRef } from 'react'

interface AnimatedNumberProps {
  value: number
  duration?: number
}

/**
 * Compte de 0 jusqu'à la valeur quand le nombre devient visible. La valeur animée est une
 * MotionValue rendue directement dans le DOM, sans re-render React à chaque image.
 * Les lecteurs d'écran lisent directement la valeur finale.
 */
export function AnimatedNumber({ value, duration = 1.2 }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration, ease: 'easeOut' })
    return () => controls.stop()
  }, [inView, reduceMotion, value, duration, count])

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span aria-hidden>{rounded}</motion.span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
