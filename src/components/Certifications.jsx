import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="// 05 Certifications"
          title="Credentials & training"
          description="Workshops and certifications that back the skills above."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass relative flex items-center gap-4 overflow-hidden rounded-2xl p-5"
              >
                {/* ticket notch */}
                <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-void" />
                <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-void" />
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/30 text-violet">
                  <FiAward />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug text-ink">
                    {cert.title}
                  </h3>
                  <p className="mono-label mt-1 text-ink-faint">{cert.issuer}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
