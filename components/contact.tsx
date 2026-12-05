import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { LinkedInIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/portfolio-data'

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-foreground">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
        <span className="truncate text-foreground">{value}</span>
      </span>
      {href ? (
        <ArrowUpRight
          className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (!href) {
    return <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border p-4">{content}</div>
  }

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-primary/40 hover:bg-secondary/40"
    >
      {content}
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  )
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Let's raise health standards,"
          accent="together"
          description="Open to research, evaluation and development opportunities — and to connecting with like-minded professionals."
        />

        <Reveal className="glass grid gap-3 rounded-3xl p-6 sm:grid-cols-2 md:p-8">
          <ContactRow icon={<Mail className="size-5 text-primary" />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <ContactRow
            icon={<Phone className="size-5 text-primary" />}
            label="Phone"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
          />
          <ContactRow
            icon={<LinkedInIcon className="size-5 text-linkedin" />}
            label="LinkedIn"
            value="in/zoha-noman-300537243"
            href={profile.linkedin}
            external
          />
          <ContactRow icon={<MapPin className="size-5 text-primary" />} label="Location" value={profile.location} />
        </Reveal>
      </div>
    </section>
  )
}
