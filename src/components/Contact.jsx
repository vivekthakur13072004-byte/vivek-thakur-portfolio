import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiPhone } from 'react-icons/fi'
import ScrollReveal from './ScrollReveal'
import { profile } from '../data/portfolioData'

const buttons = [
  {
    key: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: FiMail,
    external: false,
    variant: 'filled',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: 'View Profile',
    href: profile.linkedin,
    icon: FiLinkedin,
    external: true,
    variant: 'outline',
  },
  {
    key: 'github',
    label: 'GitHub',
    value: 'View Profile',
    href: profile.github,
    icon: FiGithub,
    external: true,
    variant: 'outline',
  },
  {
    key: 'mobile',
    label: 'Mobile',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    icon: FiPhone,
    external: false,
    variant: 'outline',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      {/* faint navy-on-navy grid texture, kept very subtle */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <ScrollReveal>
          <span className="mono-label text-gold">Let&apos;s Connect</span>

          <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Open to Data
            <br />
            Analyst &amp; Data
            <br />
            Engineering roles
          </h2>

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-400">
            Feel free to reach out for internship, fresher, analytics, BI or data pipeline
            opportunities.
          </p>

          <p className="mono-label mt-5 text-slate-500">
            {profile.name} · Data Analyst | Data Scientist | Python Developer
            <br />
            {profile.location}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mx-auto mt-12 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {buttons.map((btn) => {
              const Icon = btn.icon
              const isFilled = btn.variant === 'filled'
              return (
                <motion.a
                  key={btn.key}
                  href={btn.href}
                  target={btn.external ? '_blank' : undefined}
                  rel={btn.external ? 'noopener noreferrer' : undefined}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`flex items-center gap-4 rounded-2xl px-6 py-5 text-left transition-colors ${
                    isFilled
                      ? 'bg-emerald-600 hover:bg-emerald-500'
                      : 'border border-white/15 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-lg ${
                      isFilled ? 'bg-white/15 text-white' : 'bg-white/10 text-white'
                    }`}
                  >
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold text-white">
                      {btn.label}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-300">
                      {btn.value}
                    </span>
                  </span>
                </motion.a>
              )
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
