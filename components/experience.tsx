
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
    <ol className="relative flex flex-col gap-8 border-l border-white/15 pl-8 md:pl-10">
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.organization}
          delay={index * 80}
          className="relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#11151D] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:border-cyan-400/40 hover:bg-[#151B25] hover:shadow-[0_12px_35px_rgba(0,229,255,0.08)]"
        >
          <span
            className="absolute top-8 -left-[2.3rem] size-3 rounded-full bg-[#00E5FF] ring-4 ring-[#080B10] shadow-[0_0_14px_rgba(0,229,255,0.55)] md:-left-[2.8rem]"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-1">
            <h4 className="text-[22px] font-bold text-foreground">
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
            <p className="text-base text-gray-400">{item.location}</p>
          </div>

          <ul className="flex flex-col gap-3">
            {item.roles.map((role) => (
              <li
                key={role.title}
                className="flex flex-col gap-2 text-[18px] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="font-medium text-gray-100">{role.title}</span>
                {role.period ? <PeriodBadge period={role.period} /> : null}
              </li>
            ))}
          </ul>

          {item.highlights.length > 0 ? (
            <ul className="flex flex-col gap-2 border-t border-white/10 pt-4">
              {item.highlights.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-[20px] leading-relaxed text-gray-300"
                >
                  <span
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#00E5FF]"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}

          {item.gallery && item.gallery.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
              {item.gallery.map((image) => (
                <li key={image.src}>
                  <figure className="flex flex-col gap-2">
                    <a
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] transition-colors hover:border-primary/50"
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
                    <figcaption className="text-base leading-relaxed text-gray-400 text-pretty">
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
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24 bg-gradient-to-b from-[#090D14] via-[#0B1019] to-[#080B11] px-4 py-24 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & achievements"
          title="Work, leadership and"
          accent="recognition"
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <h3 className="flex items-center gap-2 text-base uppercase tracking-[0.2em] text-gray-300">
              <BadgeCheck className="size-4 text-primary" aria-hidden="true" />
              Work experience
            </h3>
            <Timeline items={experience} />
          </div>

          <div className="flex flex-col gap-8">
            <h3 className="flex items-center gap-2 text-base uppercase tracking-[0.2em] text-gray-300">
              <HeartHandshake className="size-4 text-[#A855F7]" aria-hidden="true" />
              Leadership & volunteering
            </h3>
            <Timeline items={leadership} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#121722] p-8 shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-cyan-400/30">
            <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <Award className="size-5 text-primary" aria-hidden="true" />
              Licenses & certifications
            </h3>

            <ul className="flex flex-col">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col gap-2 border-b border-white/10 py-4 last:border-0 last:pb-0"
                >
                  <span className="text-[18px] leading-relaxed text-white text-pretty">
                    {cert.title}
                  </span>

                  <span className="text-base text-gray-400">
                    {cert.issuer} · {cert.date}
                  </span>

                  {cert.description ? (
                    <p className="text-base leading-relaxed text-gray-300">
                      {cert.description}
                    </p>
                  ) : null}

                  {cert.certificateId ? (
                    <p className="text-sm text-gray-400">
                      Certificate ID: {cert.certificateId}
                    </p>
                  ) : null}

                  {cert.signatory ? (
                    <p className="text-sm text-gray-400">
                      Signatory: {cert.signatory}
                    </p>
                  ) : null}

                  {cert.note ? (
                    <p className="text-sm leading-relaxed text-gray-400">
                      {cert.note}
                    </p>
                  ) : null}

                  {cert.image ? (
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-primary/50"
                    >
                      <Image
                        src={cert.image}
                        alt="UNICEF Certificate of Completion for Prevention of Sexual Exploitation and Abuse"
                        width={1261}
                        height={893}
                        sizes="(min-width: 1024px) 500px, 90vw"
                        className="h-auto w-full"
                      />
                      <span className="sr-only">View full certificate (opens in a new tab)</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={100}
            className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#171421] p-8 shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-purple-400/30"
          >
            <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <Sparkles className="size-5 text-[#A855F7]" aria-hidden="true" />
              Achievements
            </h3>

            <ul className="flex flex-col gap-3">
              {achievements.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[18px] leading-relaxed text-gray-200"
                >
                  <span
                    className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-[#A855F7]"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="flex flex-col gap-6">
          <h3 className="flex items-center gap-2 text-base uppercase tracking-[0.2em] text-gray-300">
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
                  className="group flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-[#121722] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#17202C] hover:shadow-[0_12px_35px_rgba(0,229,255,0.08)]"
                >
                  <div className="flex items-center justify-between text-base">
                    <span className="text-primary">{pub.year}</span>
                    <ArrowUpRight
                      className="size-4 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-lg leading-snug font-semibold text-white text-pretty">
                    {pub.title}
                  </p>

                  <div className="mt-auto flex flex-col gap-1 text-base text-gray-400">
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
