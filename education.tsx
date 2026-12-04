import { ArrowUpRight, BookOpen, GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { education, upcomingEducation } from '@/lib/portfolio-data'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading id="education-title" eyebrow="Education" title="Academic" accent="foundations" />

        {upcomingEducation ? (
          <Reveal className="gradient-ring rounded-3xl p-px">
            <div className="flex flex-col gap-3 rounded-3xl bg-card px-8 py-7 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary">Next chapter</p>
                  <h3 className="text-xl font-bold text-foreground">
                    {upcomingEducation.degree} — {upcomingEducation.institution}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {upcomingEducation.program ?? '[Add programme name]'} · {upcomingEducation.period}
              </p>
            </div>
          </Reveal>
        ) : null}

        {education.map((item) => (
          <Reveal key={item.degree} className="glass grid gap-10 rounded-3xl p-8 md:p-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <p className="text-sm text-primary">{item.period}</p>
                <h3 className="text-3xl leading-tight font-bold text-foreground text-balance md:text-4xl">{item.degree}</h3>
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-foreground/90 underline-offset-4 hover:text-primary hover:underline"
                >
                  {item.institution}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>

              <div className="flex flex-col gap-2 rounded-2xl border border-border bg-secondary/40 p-5">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <BookOpen className="size-3.5 text-primary" aria-hidden="true" />
                  Thesis
                </p>
                <p className="text-lg leading-snug font-semibold text-foreground text-pretty">{item.thesis}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Academic background</h4>
              <ul className="grid gap-x-6 sm:grid-cols-2">
                {item.coursework.map((course) => (
                  <li key={course} className="flex items-center gap-3 border-b border-border py-3 text-sm text-foreground/90">
                    <span className="size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
