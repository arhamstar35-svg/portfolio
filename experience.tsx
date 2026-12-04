import Image from 'next/image'
import { ArrowUpRight, Award, BadgeCheck, FileText, HeartHandshake, Sparkles } from 'lucide-react'
import { PeriodBadge } from '@/components/period-badge'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import {
  achievements,
  certifications,
  experience,
  leadership,
  publications,
  type Experience as ExperienceItem,
} from '@/lib/portfolio-data'

function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative flex flex-col gap-10 border-l border-border pl-8 md:pl-10">
      {items.map((item, index) => (
        <Reveal as="li" key={item.organization} delay={index * 80} className="relative flex flex-col gap-4">
          <span
            className="absolute top-1.5 -left-[2.3rem] size-3 rounded-full bg-primary ring-4 ring-background md:-left-[2.8rem]"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <h4 className="text-xl font-bold text-foreground">
              {item.orgUrl ? (
                <a
                  href={item.orgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                  {item.organization}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                item.organization
              )}
            </h4>
            <p className="text-sm text-muted-foreground">{item.location}</p>
          </div>
          <ul className="flex flex-col gap-3">
            {item.roles.map((role) => (
              <li
                key={role.title}
                className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="font-medium text-foreground">{role.title}</span>
                {role.period ? <PeriodBadge period={role.period} /> : null}
              </li>
            ))}
          </ul>
          {item.highlights.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
          {item.gallery && item.gallery.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3">
              {item.gallery.map((image) => (
                <li key={image.src}>
                  <figure className="flex flex-col gap-2">
                    <a
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 260px, 45vw"
                        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="sr-only">View full size (opens in a new tab)</span>
                    </a>
                    <figcaption className="text-xs leading-relaxed text-muted-foreground text-pretty">
                      {image.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>
      ))}
    </ol>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & achievements"
          title="Work, leadership and"
          accent="recognition"
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <BadgeCheck className="size-4 text-primary" aria-hidden="true" />
              Work experience
            </h3>
            <Timeline items={experience} />
          </div>
          <div className="flex flex-col gap-8">
            <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <HeartHandshake className="size-4 text-primary" aria-hidden="true" />
              Leadership & volunteering
            </h3>
            <Timeline items={leadership} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="glass flex flex-col gap-6 rounded-3xl p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <Award className="size-5 text-primary" aria-hidden="true" />
              Licenses & certifications
            </h3>
            <ul className="flex flex-col">
              {certifications.map((cert) => (
                <li key={cert.title} className="flex flex-col gap-1 border-b border-border py-4 last:border-0 last:pb-0">
                  <span className="text-foreground text-pretty">{cert.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {cert.issuer} · {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="glass flex flex-col gap-6 rounded-3xl p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
              Achievements
            </h3>
            <ul className="flex flex-col gap-3">
              {achievements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-6">
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <FileText className="size-4 text-primary" aria-hidden="true" />
            Publications
          </h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {publications.map((pub) => (
              <li key={pub.title}>
                <a
                  href={pub.href ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex h-full flex-col gap-4 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary">{pub.year}</span>
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-lg leading-snug font-semibold text-foreground text-pretty">{pub.title}</p>
                  <div className="mt-auto flex flex-col gap-0.5 text-xs text-muted-foreground">
                    <span>{pub.venue}</span>
                    <span>{pub.authors}</span>
                  </div>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
