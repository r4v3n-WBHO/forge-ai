import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Container } from './Container'

type SectionVariant = 'default' | 'muted' | 'contrast'

const variantClasses: Record<SectionVariant, string> = {
  default: 'bg-background text-foreground',
  muted: 'bg-surface-2 text-foreground',
  // A dark navy band regardless of light/dark mode — used to create rhythm.
  contrast: 'bg-navy-950 text-navy-50',
}

/**
 * Standard vertical page section with consistent spacing and an optional
 * background variant. Content is wrapped in a Container unless `container`
 * is false (for full-bleed layouts that manage their own container).
 */
export function Section({
  id,
  variant = 'default',
  className,
  containerClassName,
  container = true,
  children,
}: {
  id?: string
  variant?: SectionVariant
  className?: string
  containerClassName?: string
  container?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        'relative scroll-mt-24 py-20 sm:py-24 lg:py-28',
        variantClasses[variant],
        className,
      )}
    >
      {container ? <Container className={containerClassName}>{children}</Container> : children}
    </section>
  )
}
