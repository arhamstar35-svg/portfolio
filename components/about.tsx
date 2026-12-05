import { GraduationCap, Languages, Target } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { about, education } from '@/lib/portfolio-data'

export function About() {
  const degree = education[0]

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading id="about-title" eyebrow="About me" title="Health, seen through" accent="people & policy" />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="glass flex flex-col gap-6 rounded-3xl p-8 md:p-10">
            {about.summary.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted-foreground text-pretty">
                {paragraph}
              </p>
            ))}
            <blockquote className="border-l-2 border-primary pl-6 text-2xl leading-snug font-semibold tracking-tight text-foreground text-balance md:text-3xl">
              <span className="text-primary">{'“'}</span>
              {about.quote}
              <span className="text-primary">{'”'}</span>
            </blockquote>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={100} className="glass flex flex-col gap-3 rounded-3xl p-7">
              <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
                <GraduationCap className="size-4 text-primary" aria-hidden="true" />
                Education
              </h3>
              <p className="leading-relaxed text-foreground">{degree.degree}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {degree.institution} · {degree.period}
              </p>
            </Reveal>

            <Reveal delay={200} className="glass flex flex-col gap-3 rounded-3xl p-7">
              <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Target className="size-4 text-primary" aria-hidden="true" />
                Career goal
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{about.careerGoal}</p>
            </Reveal>

            <Reveal delay={300} className="glass flex flex-col gap-3 rounded-3xl p-7">
              <h3 className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Languages className="size-4 text-primary" aria-hidden="true" />
                Languages
              </h3>
              <ul className="flex flex-col gap-1.5">
                {about.languages.map((lang) => (
                  <li key={lang.name} className="flex justify-between gap-4 text-sm">
                    <span className="text-foreground">{lang.name}</span>
                    <span className="text-right text-muted-foreground">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal className="flex flex-col gap-4">
          <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Interests</h3>
          <ul className="flex flex-wrap gap-3">
            {about.interests.map((interest) => (
              <li key={interest} className="glass rounded-full px-5 py-2.5 text-sm text-foreground">
                {interest}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
