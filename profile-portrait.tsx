import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

export function ProfilePortrait() {
  return (
    <figure className="relative mx-auto w-full max-w-sm">
      <div className="gradient-ring rounded-full p-px">
        <div className="rounded-full bg-background p-3">
          <div className="relative aspect-square overflow-hidden rounded-full bg-card ring-1 ring-border">
            {profile.profileImage ? (
              <Image
                src={profile.profileImage}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 384px, 80vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
                <span className="text-8xl font-bold tracking-tight text-gradient" aria-hidden="true">
                  ZN
                </span>
                <span className="flex items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-xs text-muted-foreground">
                  <ImageIcon className="size-3.5" aria-hidden="true" />
                  Profile photo placeholder
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <figcaption className="glass absolute bottom-2 -left-2 flex items-center gap-3 rounded-xl px-4 py-3 sm:-left-6">
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="font-mono text-[11px] uppercase tracking-widest text-accent">Focus</span>
          <span className="text-sm font-medium text-foreground">Public health research & evaluation</span>
        </span>
      </figcaption>
    </figure>
  )
}
