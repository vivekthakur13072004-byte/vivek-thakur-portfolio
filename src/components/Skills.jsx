import { motion } from 'framer-motion'
import { FiTerminal } from 'react-icons/fi'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="// 02 Skills"
          title="The stack behind the work"
          description="Organized the way I actually reach for these tools — by task, not just by category."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <ScrollReveal key={group.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass group relative h-full overflow-hidden rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="mono-label text-cyan">{group.tag}</span>
                  <FiTerminal className="text-ink-faint transition-colors group-hover:text-violet" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {group.label}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="chip rounded-full px-3 py-1 text-xs font-medium text-ink-muted transition-colors group-hover:border-violet/40 group-hover:text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-violet/10 blur-2xl transition-opacity opacity-0 group-hover:opacity-100" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
