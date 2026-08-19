import ScrollReveal from './ScrollReveal'
import AnimatedCounter from './AnimatedCounter'
import { achievements } from '../data/portfolioData'

export default function Achievements() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="glass grid grid-cols-2 gap-8 rounded-3xl p-8 sm:p-10 lg:grid-cols-4">
            {achievements.map((item) => (
              <div key={item.label} className="text-center">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
                <p className="mono-label mt-2 text-ink-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
