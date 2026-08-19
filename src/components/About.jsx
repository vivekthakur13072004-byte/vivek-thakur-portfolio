import { FiTarget, FiCheckCircle } from 'react-icons/fi'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import AuroraBackground from './AuroraBackground'
import { about, education, languages, strengths } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <AuroraBackground />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="// 01 About"
          title="Turning data into decisions"
          description="A quick look at who I am, what I focus on, and where I studied."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-8">
            <ScrollReveal delay={0.05}>
              <div className="glass rounded-2xl p-8 sm:p-10">
                <FiTarget className="text-2xl text-violet" />
                <div className="mt-5 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                  {about.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="glass rounded-2xl p-8 sm:p-10">
                <span className="mono-label text-violet">Strengths &amp; Languages</span>
                <ul className="mt-5 space-y-3">
                  {strengths.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-ink-muted">
                      <FiCheckCircle className="mt-1 flex-shrink-0 text-violet" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span key={l} className="chip rounded-full px-3 py-1 text-xs font-medium text-ink-muted">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15}>
            <div className="glass h-full rounded-2xl p-8 sm:p-10">
              <span className="mono-label text-violet">Education</span>
              <ol className="mt-6 space-y-8 border-l border-ink/10 pl-6">
                {education.map((item) => (
                  <li key={item.degree} className="relative">
                    <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-violet bg-white" />
                    <h3 className="font-display text-base font-semibold text-ink">{item.degree}</h3>
                    <p className="mt-1 text-sm text-ink-muted">{item.school}</p>
                    <span className="mono-label mt-2 inline-block text-violet">{item.score}</span>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
