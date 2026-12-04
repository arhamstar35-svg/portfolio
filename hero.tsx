import { ArrowRight, MapPin, Send } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons'
import { LinkButton } from '@/components/link-button'
import { ProfilePortrait } from '@/components/profile-portrait'
import { profile } from '@/lib/portfolio-data'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-light relative overflow-hidden px-4 pt-36 pb-24 md:pt-44 md:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col gap-8">
          <p
            className="animate-rise flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-foreground"
            style={{ animationDelay: '0ms' }}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.currentRole} at {profile.currentOrg}
          </p>

          <div className="flex flex-col gap-6">
            <h1
              id="hero-title"
              className="animate-rise flex flex-col gap-3 text-balance"
              style={{ animationDelay: '100ms' }}
            >
              <span className="text-lg font-medium text-muted-foreground md:text-xl">{"Hi, I'm"}</span>
              <span className="text-6xl leading-none font-bold tracking-tight text-foreground sm:text-7xl md:text-8xl">
                {profile.name}
              </span>
            </h1>
            <p
              className="animate-rise text-xl leading-snug font-semibold text-primary text-pretty md:text-2xl"
              style={{ animationDelay: '200ms' }}
            >
              {profile.headline}
            </p>
            <p className="animate-rise max-w-xl leading-relaxed text-muted-foreground text-pretty" style={{ animationDelay: '300ms' }}>
              {profile.intro}
            </p>
          </div>

          <div className="animate-rise flex flex-wrap gap-3" style={{ animationDelay: '400ms' }}>
            <LinkButton href="#projects">
              View Projects
              <ArrowRight />
            </LinkButton>
            <LinkButton href="#contact" variant="glass">
              <Send />
              Contact Me
            </LinkButton>
          </div>

          <div className="animate-rise flex flex-wrap items-center gap-x-6 gap-y-3 text-sm" style={{ animationDelay: '500ms' }}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
            >
              <LinkedInIcon className="size-4 text-primary" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
              >
                <GitHubIcon className="size-4" />
                GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : null}
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="animate-rise" style={{ animationDelay: '250ms' }}>
          <ProfilePortrait />
        </div>
      </div>

      <div className="relative mx-auto mt-24 max-w-6xl border-t border-border pt-8">
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">Contributed to work for</p>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {profile.workedWith.map((org) => (
            <li key={org} className="text-xl font-semibold tracking-tight text-foreground/45 transition-colors hover:text-foreground">
              {org}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
