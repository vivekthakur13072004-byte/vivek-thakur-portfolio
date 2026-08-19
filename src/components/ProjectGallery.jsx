import { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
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

// Renders the real screenshot when a project has one; otherwise falls back
// to the generated "app window" mockup graphic.
function ProjectThumb({ project, fit = 'cover', className = '' }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      />
    )
  }
  return <ProjectVisual accent={project.accent} pattern={patternMap[project.id]} title={project.title} />
}

// Lightbox is used in custom-render mode below so it can show either a real
// screenshot or the generated ProjectVisual, instead of requiring a fixed
// image `src` URL up front.

export default function ProjectGallery() {
  const [index, setIndex] = useState(-1)

  const slides = projects.map((p) => ({ title: p.title }))

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="// 04 Gallery"
          title="Project gallery"
          description="A closer look — click any tile to preview."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.06}>
              <motion.button
                onClick={() => setIndex(i)}
                whileHover={{ scale: 1.02 }}
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl glass text-left"
              >
                <div className="absolute inset-0 bg-void-soft transition-transform duration-500 group-hover:scale-110">
                  <ProjectThumb project={project} fit="cover" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-void/90 via-void/10 to-transparent p-5">
                  <span className="mono-label text-cyan">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold text-ink">
                    {project.title}
                  </h3>
                </div>
              </motion.button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides.map((s) => ({ title: s.title, src: '' }))}
        render={{
          slide: ({ slide }) => {
            const project = projects.find((p) => p.title === slide.title)
            return (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
                <div className="flex aspect-[16/9] w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl bg-void-soft p-4">
                  <ProjectThumb project={project} fit="contain" />
                </div>
                <p className="font-display text-lg font-semibold text-white">{slide.title}</p>
              </div>
            )
          },
        }}
      />
    </section>
  )
}
