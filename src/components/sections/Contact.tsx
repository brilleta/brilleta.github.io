import { ArrowUpRight, Eye, Mail, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState, type ComponentType, type SVGProps } from 'react'
import { useTranslation } from 'react-i18next'
import { revealEmail } from '../../data/contact'
import { socialLinks } from '../../data/links'
import { BentoCard } from '../bento/BentoCard'
import { CopyButton } from '../ui/CopyButton'
import { GitHubIcon, LinkedInIcon } from '../ui/icons'
import { SectionHeading } from '../ui/SectionHeading'

const SOCIAL_ICONS = { github: GitHubIcon, linkedin: LinkedInIcon }

export function Contact() {
  const { t } = useTranslation()

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6"
    >
      <SectionHeading
        id="contact-title"
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <EmailCard />
        <div className="grid gap-4">
          {socialLinks.map((link, index) => (
            <SocialCard
              key={link.kind}
              href={link.url}
              label={link.label}
              text={t(link.kind === 'github' ? 'contact.githubText' : 'contact.linkedinText')}
              Icon={SOCIAL_ICONS[link.kind]}
              delay={0.08 * (index + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function EmailCard() {
  const { t } = useTranslation()
  const [email, setEmail] = useState<string | null>(null)

  return (
    <BentoCard className="p-7 sm:p-9">
      <div className="flex h-full flex-col gap-8">
        <div>
          <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
            <Mail className="size-6" aria-hidden />
          </span>
          <h3 className="mt-5 text-xl font-semibold">{t('contact.emailTitle')}</h3>
          <p className="mt-2 max-w-md text-pretty text-muted">{t('contact.intro')}</p>
        </div>

        <div className="mt-auto">
          <AnimatePresence mode="wait" initial={false}>
            {email === null ? (
              <motion.div key="hidden" exit={{ opacity: 0, y: -8 }}>
                <button
                  type="button"
                  onClick={() => setEmail(revealEmail())}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
                >
                  <Eye className="size-4" aria-hidden />
                  {t('contact.reveal')}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="visible"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <p className="font-mono text-base [overflow-wrap:anywhere] select-all sm:text-xl">
                  {email}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:opacity-90"
                  >
                    <Send className="size-4" aria-hidden />
                    {t('contact.write')}
                  </a>
                  <CopyButton text={email} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </BentoCard>
  )
}

interface SocialCardProps {
  href: string
  label: string
  text: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  delay: number
}

function SocialCard({ href, label, text, Icon, delay }: SocialCardProps) {
  const { t } = useTranslation()

  return (
    <BentoCard delay={delay} className="p-7">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} (${t('common.newTab')})`}
        className="flex h-full items-center gap-5 after:absolute after:inset-0"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent">
          <Icon className="size-6" />
        </span>
        <span className="flex-1">
          <span className="block text-lg font-semibold">{label}</span>
          <span className="block text-sm text-muted">{text}</span>
        </span>
        <ArrowUpRight
          className="size-5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden
        />
      </a>
    </BentoCard>
  )
}
