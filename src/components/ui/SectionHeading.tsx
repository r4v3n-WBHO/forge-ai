import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/lib/reveal'

/**
 * Consistent section header: optional eyebrow label, a heading, and an
 * optional supporting paragraph. Reveals on scroll. Centered by default.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  as: Heading = 'h2',
  className,
  titleClassName,
  descriptionClassName,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}) {
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Heading
        className={cn(
          'text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem]',
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'text-base leading-relaxed text-muted-foreground sm:text-lg',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
