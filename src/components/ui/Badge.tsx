import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'neutral' | 'forge' | 'success' | 'outline'

const variants: Record<BadgeVariant, string> = {
  neutral: 'bg-muted text-muted-foreground',
  forge: 'bg-forge-500/10 text-forge-600 dark:text-forge-400',
  success: 'bg-success-500/12 text-success-700 dark:text-success-400',
  outline: 'border border-border text-muted-foreground',
}

/**
 * Small pill label. Used for difficulty levels, tags, and eyebrow chips.
 */
export function Badge({
  variant = 'neutral',
  className,
  children,
}: {
  variant?: BadgeVariant
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
