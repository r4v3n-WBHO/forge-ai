import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Centres content and applies the shared max-width + responsive gutters.
 * Every section places its content inside a Container.
 */
export function Container({
  as,
  className,
  children,
}: {
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  const Tag = as ?? 'div'
  return (
    <Tag className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8', className)}>
      {children}
    </Tag>
  )
}
