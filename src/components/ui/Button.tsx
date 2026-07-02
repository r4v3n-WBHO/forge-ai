import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'ghost' | 'inverse'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  // Dark navy text on vivid forge-orange: 7.2:1 contrast (AA pass) while keeping
  // the bright brand colour. White-on-forge-500 was only 2.6:1 (a WCAG failure).
  primary:
    'bg-forge-500 text-navy-950 shadow-soft hover:bg-forge-400 hover:shadow-glow active:translate-y-px',
  outline:
    'border border-border bg-transparent text-foreground hover:bg-muted hover:border-navy-300 dark:hover:border-navy-600',
  ghost: 'bg-transparent text-foreground hover:bg-muted',
  // Theme-independent light button — reads cleanly on the always-dark
  // `contrast` sections in both light and dark mode.
  inverse: 'bg-white text-navy-900 shadow-soft hover:bg-navy-100 active:translate-y-px',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-7 text-base',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  className?: string
  children: ReactNode
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined
    to?: undefined
  }

type ButtonAsAnchor = CommonProps & {
  href: string
  to?: undefined
  target?: string
  rel?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

type ButtonAsLink = CommonProps & {
  to: string
  href?: undefined
}

export type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink

/**
 * Polymorphic button. Renders:
 *   - a `<Link>` when `to` is set (internal routes),
 *   - an `<a>` when `href` is set (anchors, mailto, external),
 *   - a `<button>` otherwise.
 */
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', fullWidth, iconLeft, iconRight, className, children, ...props },
  ref,
) {
  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    // Full-width buttons may wrap their label rather than clip on narrow phones.
    fullWidth && 'w-full whitespace-normal text-center',
    className,
  )
  const content = (
    <>
      {iconLeft}
      {children}
      {iconRight}
    </>
  )

  if ('to' in props && props.to !== undefined) {
    const { to, ...rest } = props as ButtonAsLink
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsAnchor
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...rest } = props as ButtonAsButton
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} {...rest}>
      {content}
    </button>
  )
})
