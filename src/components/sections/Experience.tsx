import { Briefcase, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { experiences } from '../../data/experiences'
import { useLocale, useLocalize } from '../../i18n/useLocalize'
import { formatPeriod } from '../../lib/dates'
import type { Experience as ExperienceItem } from '../../types/content'
import { BentoCard } from '../bento/BentoCard'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

export function Experience() {
  const { t } = useTranslation()
  const jobs = experiences.filter((item) => item.kind === 'job')
  const education = experiences.filter((item) => item.kind === 'education')

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <SectionHeading
        id="experience-title"
        eyebrow={t('experience.eyebrow')}
        title={t('experience.title')}
      />

      <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
        <Briefcase className="size-5 text-accent" aria-hidden />
        {t('experience.jobsTitle')}
      </h3>
      <Timeline items={jobs} />

      <h3 className="mt-16 mb-6 flex items-center gap-2 text-xl font-semibold">
        <GraduationCap className="size-5 text-accent" aria-hidden />
        {t('experience.educationTitle')}
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {education.map((item, index) => (
          <li key={item.id}>
            <EducationCard item={item} delay={index * 0.08} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Frise verticale : la ligne se dessine au fil du défilement. */
function Timeline({ items }: { items: ExperienceItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden
        className="absolute top-3 bottom-3 left-[11px] w-0.5 rounded-full bg-border"
      />
      <motion.div
        aria-hidden
        style={{ scaleY: reduceMotion ? 1 : progress }}
        className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top rounded-full bg-linear-to-b from-accent-2 to-accent"
      />
      <ol className="space-y-6">
        {items.map((item, index) => (
          <li key={item.id} className="relative pl-10 sm:pl-12">
            <TimelineDot current={!item.end} />
            <JobCard item={item} delay={index * 0.05} />
          </li>
        ))}
      </ol>
    </div>
  )
}

function TimelineDot({ current }: { current: boolean }) {
  return (
    <span aria-hidden className="absolute top-7 left-0 grid size-6 place-items-center">
      {current && (
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/50 motion-reduce:animate-none" />
      )}
      <span className="relative size-6 rounded-full border-4 border-bg bg-accent shadow-[0_0_0_1px_var(--border)]" />
    </span>
  )
}

function JobCard({ item, delay }: { item: ExperienceItem; delay: number }) {
  const { t } = useTranslation()
  const locale = useLocale()
  const localize = useLocalize()
  const achievements = localize(item.achievements)
  const current = !item.end

  return (
    <BentoCard delay={delay} className="p-6 sm:p-8">
      <article>
        <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h4 className="text-lg font-semibold">{localize(item.role)}</h4>
            <p className="text-accent">{item.organization}</p>
          </div>
          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
            <p className="font-mono text-sm whitespace-nowrap text-muted">
              {formatPeriod(item.start, item.end, locale, t('experience.present'))}
            </p>
            {current && (
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-emerald-700 dark:text-emerald-300">
                {t('experience.current')}
              </span>
            )}
          </div>
        </header>

        <p className="mt-4 text-pretty text-muted">{localize(item.description)}</p>

        {achievements.length > 0 && (
          <ul className="mt-4 space-y-2">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}

        {item.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        )}
      </article>
    </BentoCard>
  )
}

function EducationCard({ item, delay }: { item: ExperienceItem; delay: number }) {
  const { t } = useTranslation()
  const locale = useLocale()
  const localize = useLocalize()

  return (
    <BentoCard delay={delay} className="h-full p-6">
      <article className="flex h-full flex-col gap-3">
        <p className="font-mono text-sm text-muted">
          {formatPeriod(item.start, item.end, locale, t('experience.present'))}
        </p>
        <h4 className="font-semibold text-pretty">{localize(item.role)}</h4>
        <p className="mt-auto text-sm text-accent">{item.organization}</p>
      </article>
    </BentoCard>
  )
}
