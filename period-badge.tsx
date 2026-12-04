import { CalendarDays } from 'lucide-react'

export function PeriodBadge({ period }: { period: string }) {
  const [start, end] = period.split(/\s*[–-]\s*/)
  const isCurrent = end?.toLowerCase() === 'present'

  return (
    <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium whitespace-nowrap text-foreground/90 tabular-nums">
      <CalendarDays className="size-3.5 text-primary" aria-hidden="true" />
      <span>{start}</span>
      {end ? (
        <>
          <span className="h-px w-3 bg-primary/60" aria-hidden="true" />
          <span className="sr-only">to</span>
          {isCurrent ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {end}
            </span>
          ) : (
            <span>{end}</span>
          )}
        </>
      ) : null}
    </span>
  )
}
