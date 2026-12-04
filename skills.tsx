import { BarChart3, Palette, Search, Users, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillGroups } from '@/lib/portfolio-data'

const icons: Record<string, LucideIcon> = {
  search: Search,
  chart: BarChart3,
  palette: Palette,
  users: Users,
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills & tools"
          title="Methods, tools and"
          accent="craft"
          description="The research methods, analysis software, design tools and professional skills I use across evaluation and development projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon] ?? Search
            return (
              <Reveal key={group.title} delay={index * 100} className="glass group flex flex-col gap-6 rounded-3xl p-8 transition-colors hover:border-primary/30">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold text-foreground">{group.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-sm text-foreground/90 transition-colors group-hover:border-primary/20"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
