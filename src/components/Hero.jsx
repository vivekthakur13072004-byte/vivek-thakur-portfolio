import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile, achievements } from '../data/portfolioData'
import { scrollToSection } from '../utils/scrollTo'

const typingSequence = profile.roles.flatMap((role) => [role, 2000])

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-32 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="mono-label inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-violet">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" />
            Open to Data Science &amp; AI/ML roles
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            {profile.name}
          </h1>

          <div className="mt-3 font-display text-xl font-medium text-ink-muted sm:text-2xl">
            <TypeAnimation
              sequence={typingSequence}
              wrapper="span"
              speed={50}
              className="text-violet"
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              download
              className="flex items-center gap-2 rounded-lg bg-violet px-6 py-3 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-violet-dark"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold text-ink transition-colors hover:text-violet"
            >
              <FiGithub /> View GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold text-ink transition-colors hover:text-violet"
            >
              <FiLinkedin /> Connect
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold text-ink transition-colors hover:text-violet"
            >
              <FiMail /> Contact Me
            </button>
          </div>

          <div className="mt-8 text-sm text-ink-faint">{profile.location}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="glass overflow-hidden rounded-2xl">
            <div className="aspect-[4/5] w-full overflow-hidden bg-void-soft">
              <img
                src="/profile.jpg"
                alt="Vivek Rajendra Thakur"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 divide-x divide-ink/10 border-t border-ink/10">
              <div className="px-3 py-4 text-center">
                <p className="font-display text-lg font-bold text-ink">6.87</p>
                <p className="mono-label mt-1 text-ink-faint">CGPA</p>
              </div>
              <div className="px-3 py-4 text-center">
                <p className="font-display text-lg font-bold text-ink">{achievements[0].value}+</p>
                <p className="mono-label mt-1 text-ink-faint">Projects</p>
              </div>
              <div className="px-3 py-4 text-center">
                <p className="font-display text-lg font-bold text-ink">{achievements[1].value}+</p>
                <p className="mono-label mt-1 text-ink-faint">Certs</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
