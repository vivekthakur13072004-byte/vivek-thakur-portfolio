import ScrollReveal from './ScrollReveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <ScrollReveal className={align === 'center' ? 'text-center' : ''}>
      <span className="mono-label text-violet">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-ink-muted ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  )
}
