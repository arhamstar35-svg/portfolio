import { ArrowUp, Mail } from 'lucide-react'
import { LinkedInIcon } from '@/components/brand-icons'
import { LinkButton } from '@/components/link-button'
import { profile } from '@/lib/portfolio-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{profile.name}</span> · {profile.location}
        </p>
        <div className="flex items-center gap-2">
          <LinkButton href={`mailto:${profile.email}`} variant="glass" size="icon" aria-label="Email Zoha">
            <Mail />
          </LinkButton>
          <LinkButton href={profile.linkedin} external variant="linkedin" size="icon" aria-label="LinkedIn profile (opens in a new tab)">
            <LinkedInIcon />
          </LinkButton>
          <LinkButton href="#top" variant="glass" size="icon" aria-label="Back to top">
            <ArrowUp />
          </LinkButton>
        </div>
      </div>
    </footer>
  )
}
