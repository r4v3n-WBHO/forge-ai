import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Forge AI wordmark: a rounded "spark" mark (the forge) beside the name.
 * `variant="onDark"` renders the wordmark in light text for dark backgrounds.
 */
export function BrandLogo({
  className,
  variant = 'auto',
  showText = true,
}: {
  className?: string
  variant?: 'auto' | 'onDark'
  showText?: boolean
}) {
  // Unique per instance — the logo renders in both the header and footer, and
  // SVG gradient ids must be document-unique.
  const gradientId = useId()
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 shadow-soft dark:bg-navy-800">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
          role="img"
        >
          {/* Upward spark / flame — the "forge" */}
          <path
            d="M12 2.5c1.8 3.2 4.4 4.7 4.4 8.2a4.4 4.4 0 0 1-8.8 0c0-1.3.5-2.3 1.2-3.2.3 1 .9 1.6 1.7 1.9-.2-2.6.7-5 1.5-6.9Z"
            fill={`url(#${gradientId})`}
          />
          <circle cx="12" cy="12.6" r="2" fill="#FFD9B0" />
          <defs>
            <linearGradient id={gradientId} x1="12" y1="2.5" x2="12" y2="15" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF9433" />
              <stop offset="1" stopColor="#FF7A00" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {showText ? (
        <span
          className={cn(
            'font-display text-lg font-bold tracking-tight',
            variant === 'onDark' ? 'text-white' : 'text-foreground',
          )}
        >
          Forge <span className="text-forge-500">AI</span>
        </span>
      ) : null}
    </span>
  )
}
