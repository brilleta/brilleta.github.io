import { BrainCircuit, Check, Cloud, Monitor, Server, Users, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'
import { skillGroups } from '../../data/skills'
import { useLocalize } from '../../i18n/useLocalize'
import { cn } from '../../lib/cn'
import { BentoCard } from '../bento/BentoCard'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'

const GROUP_ICONS: Record<string, LucideIcon> = {
  backend: Server,
  frontend: Monitor,
  cloud: Cloud,
  ai: BrainCircuit,
  lead: Users,
}

export function About() {
  const { t } = useTranslation()
  const localize = useLocalize()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <SectionHeading id="about-title" eyebrow={t('about.eyebrow')} title={t('about.title')} />

      <div className="grid gap-4 lg:grid-cols-3">
        <BentoCard className="p-7 sm:p-9 lg:col-span-2">
          <div className="space-y-4 text-lg leading-relaxed text-pretty">
            {localize(profile.bio).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </BentoCard>

        <BentoCard delay={0.1} className="p-7">
          <h3 className="font-mono text-sm font-medium tracking-wider text-accent uppercase">
            {t('about.keyFactsTitle')}
          </h3>
          <ul className="mt-5 space-y-4">
            {localize(profile.keyFacts).map((fact) => (
              <li key={fact} className="flex gap-3 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>

      <h3 className="mt-16 mb-6 text-xl font-semibold">{t('about.skillsTitle')}</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = GROUP_ICONS[group.id] ?? Server
          const isLast = index === skillGroups.length - 1
          return (
            // La dernière carte s'élargit pour combler la ligne incomplète.
            <li
              key={group.id}
              className={cn(
                isLast && skillGroups.length % 2 === 1 && 'sm:col-span-2 lg:col-span-1',
                isLast && skillGroups.length % 3 === 2 && 'lg:col-span-2',
              )}
            >
              <BentoCard delay={index * 0.06} className="h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h4 className="font-semibold">{localize(group.label)}</h4>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const label = typeof skill === 'string' ? skill : localize(skill)
                    return (
                      <li key={label}>
                        <Tag>{label}</Tag>
                      </li>
                    )
                  })}
                </ul>
              </BentoCard>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
