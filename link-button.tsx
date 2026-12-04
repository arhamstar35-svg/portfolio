import { cva, type VariantProps } from 'class-variance-authority'
import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const linkButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-primary/90',
        glass: 'glass text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary',
        linkedin: 'glass text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary [&_svg]:text-linkedin',
        ghost: 'text-muted-foreground hover:text-primary',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 px-4',
        icon: 'size-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  },
)

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof linkButtonVariants> & { external?: boolean }

export function LinkButton({ className, variant, size, external, ...props }: LinkButtonProps) {
  return (
    <a
      className={cn(linkButtonVariants({ variant, size }), className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    />
  )
}
