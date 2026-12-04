import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  accent?: string
  description?: string
  id: string
}

export function SectionHeading({ eyebrow, title, accent, description, id }: SectionHeadingProps) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-4">
      <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-widest text-accent">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl leading-tight font-bold text-foreground text-balance md:text-5xl">
        {title} {accent ? <span className="text-primary">{accent}</span> : null}
      </h2>
      {description ? <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p> : null}
    </Reveal>
  )
}
