import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { socialLinks } from '../../data/links'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { heroStack } from '../../data/skills'
import { useLocalize } from '../../i18n/useLocalize'
import { cn } from '../../lib/cn'
import { BentoCard } from '../bento/BentoCard'
import { BentoGrid } from '../bento/BentoGrid'
import { AnimatedNumber } from '../ui/AnimatedNumber'
import { GitHubIcon, LinkedInIcon } from '../ui/icons'
import { Tag } from '../ui/Tag'

const SOCIAL_ICONS = { github: GitHubIcon, linkedin: LinkedInIcon }

export function Hero() {
  const { t } = useTranslation()
  const localize = useLocalize()
  const featured = projects.find((project) => project.featured)

  return (
    <section aria-labelledby="hero-title" className="relative isolate">
      <HeroBackdrop />

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 sm:pt-16">
        <BentoGrid>
          {/* Identité */}
          <BentoCard className="p-7 sm:col-span-2 sm:p-9 lg:row-span-2">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-sm text-muted">{t('hero.greeting')}</p>
                <h1
                  id="hero-title"
                  className="mt-2 text-4xl font-bold tracking-tight text-balance sm:text-5xl"
                >
                  {profile.name}
                </h1>
                <p className="mt-3 bg-linear-to-r from-accent-2 to-accent bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
                  {localize(profile.title)}
                </p>
                <p className="mt-5 max-w-md text-pretty text-muted">{localize(profile.tagline)}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
                >
                  {t('hero.ctaProjects')}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
                >
                  {t('hero.ctaContact')}
                </a>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <MapPin className="size-4" aria-hidden />
                  {localize(profile.location)}
                </span>
              </div>
            </div>
          </BentoCard>

          {/* Photo */}
          <BentoCard delay={0.08} className="min-h-72 lg:row-span-2">
            <div className="absolute inset-0 bg-linear-to-br from-accent-2 via-accent to-fuchsia-500" />
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.35),transparent_55%)]"
            />
            {profile.photo && (
              <img
                src={profile.photo.src}
                srcSet={profile.photo.srcSet}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                alt={t('hero.photoAlt')}
                width={640}
                height={640}
                fetchPriority="high"
                className="absolute inset-x-0 bottom-0 mx-auto h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
              />
            )}
          </BentoCard>

          {/* Disponibilité */}
          <BentoCard delay={0.16} className="p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <span className="relative flex size-3">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-3 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-lg font-semibold">{localize(profile.availability)}</p>
                <p className="mt-1 text-sm text-muted">{localize(profile.availabilityDetail)}</p>
              </div>
            </div>
          </BentoCard>

          {/* Expérience */}
          <BentoCard delay={0.24} className="p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <p className="text-6xl font-bold tracking-tighter">
                <AnimatedNumber value={profile.yearsOfExperience} />
              </p>
              <div>
                <p className="font-semibold">{t('hero.experienceUnit')}</p>
                <p className="mt-1 text-sm text-muted">{t('hero.experienceDetail')}</p>
              </div>
            </div>
          </BentoCard>

          {/* Stack */}
          <BentoCard delay={0.1} className="py-6 sm:col-span-2">
            <div className="flex h-full flex-col justify-between gap-6">
              <h2 className="px-6 font-semibold">{t('hero.stackTitle')}</h2>
              <div className="space-y-3">
                <StackMarquee items={heroStack.slice(0, 6)} />
                <StackMarquee items={heroStack.slice(6)} reverse />
              </div>
            </div>
          </BentoCard>

          {/* Projet vedette */}
          {featured && (
            <BentoCard delay={0.18} className="p-6">
              <a
                href="#projects"
                className="flex h-full flex-col justify-between gap-4 after:absolute after:inset-0"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                    {t('hero.featured')}
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden
                  />
                </div>
                <div>
                  <p className="text-lg font-semibold">{featured.name}</p>
                  <p className="mt-1 text-sm text-muted">{localize(featured.tagline)}</p>
                </div>
              </a>
            </BentoCard>
          )}

          {/* Liens */}
          <BentoCard delay={0.26} className="p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <h2 className="font-semibold">{t('hero.linksTitle')}</h2>
              <ul className="flex flex-col gap-2">
                {socialLinks.map((link) => {
                  const Icon = SOCIAL_ICONS[link.kind]
                  return (
                    <li key={link.kind}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} (${t('common.newTab')})`}
                        className="flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm font-medium transition hover:border-accent hover:text-accent"
                      >
                        <Icon className="size-4" />
                        {link.label}
                        <ArrowUpRight className="ml-auto size-4 text-muted" aria-hidden />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  )
}

/** Halo lumineux et quadrillage discret derrière la grille. */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)] bg-size-[48px_48px] opacity-50" />
      <m.div
        className="absolute -top-48 left-1/2 h-112 w-240 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/** Défilement infini des technologies ; liste statique si l'utilisateur limite les animations. */
function StackMarquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:mask-none motion-reduce:px-6">
      <div
        className={cn(
          'flex w-max animate-marquee gap-2 group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap',
          reverse && '[animation-direction:reverse]',
        )}
      >
        <ul className="flex gap-2 motion-reduce:flex-wrap">
          {items.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
        <ul aria-hidden className="flex gap-2 motion-reduce:hidden">
          {items.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
