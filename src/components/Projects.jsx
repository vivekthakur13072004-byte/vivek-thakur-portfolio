import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import ProjectVisual from './ProjectVisual'
import { projects } from '../data/portfolioData'

const patternMap = {
  'nova-ai': 'chat',
  'sentiment-analysis': 'classify',
  blockshield: 'verify',
  'superstore-python': 'analysis',
  'superstore-powerbi': 'bi',
  'hr-analytics': 'bi',
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="// 03 Projects"
          title="Selected builds"
          description="AI applications, ML/NLP systems, and BI dashboards — each solving a concrete problem end to end."
        />

        <div className="mt-14 space-y-10">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.05}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className={`glass grid grid-cols-1 items-stretch overflow-hidden rounded-3xl lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="relative flex aspect-[16/9] items-center justify-center bg-void-soft p-5 lg:aspect-auto lg:p-8">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full rounded-xl object-contain shadow-glass"
                      loading="lazy"
                    />
                  ) : (
                    <ProjectVisual accent={project.accent} pattern={patternMap[project.id]} title={project.title} />
                  )}
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="mono-label text-violet">
                    {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-ink-muted leading-relaxed">{project.description}</p>

                  {project.features && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.features.map((f) => (
                        <li
                          key={f}
                          className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="chip rounded-md px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:text-cyan"
                    >
                      <FiGithub /> GitHub
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-5 py-2.5 text-sm font-semibold text-void"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
