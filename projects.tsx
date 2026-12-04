'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { projects, type Project } from '@/lib/portfolio-data'

const INITIAL_COUNT = 6

function LinkIcon({ href }: { href: string }) {
  if (href.includes('linkedin.com')) return <LinkedInIcon className="size-3.5 text-linkedin" />
  if (href.includes('github.com')) return <GitHubIcon className="size-3.5" />
  return <ArrowUpRight className="size-3.5" aria-hidden="true" />
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      className="card-hover group flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-7 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="rounded-md bg-primary/10 px-2.5 py-1 font-semibold text-primary ring-1 ring-primary/25">
          {project.client}
        </span>
        <span className="font-mono text-muted-foreground">{project.period}</span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl leading-snug font-bold text-foreground text-balance transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden="true" />
          {project.location}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>

      <ul className="flex flex-col gap-2">
        {project.contributions.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Methods and tools">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent ring-1 ring-accent/20">
            {tag}
          </li>
        ))}
      </ul>

      {project.links.length > 0 ? (
        <div className="flex flex-wrap gap-2 border-t border-border pt-5">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground [&_svg]:text-current"
            >
              <LinkIcon href={link.href} />
              {link.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      ) : null}
    </Reveal>
  )
}

export function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT)

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Evaluations &"
          accent="field research"
          description="Evaluations and assessments across WASH, child health, education and social protection — including published UNICEF reports."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {projects.length > INITIAL_COUNT ? (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="glass mx-auto inline-flex h-11 items-center gap-2 rounded-lg px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            {showAll ? 'Show fewer projects' : `Show all ${projects.length} projects`}
            <ChevronDown className={`size-4 transition-transform ${showAll ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </section>
  )
}
