import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Rounded surface card. Set `interactive` for a subtle hover lift (used for
 * clickable/expandable cards). Compose freely with padding via `className`.
 */
export function Card({
  as,
  interactive = false,
  className,
  children,
  ...rest
}: {
  as?: ElementType
  interactive?: boolean
  className?: string
  children: ReactNode
} & Record<string, unknown>) {
  const Tag = as ?? 'div'
  return (
    <Tag
      className={cn(
        'rounded-2xl border border-border bg-card p-6 shadow-soft',
        interactive &&
          'group cursor-pointer transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-forge-300 hover:shadow-card dark:hover:border-forge-500/40',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
