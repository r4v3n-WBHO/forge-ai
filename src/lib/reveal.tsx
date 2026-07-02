import {
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from 'react'
import { cn } from './utils'

/**
 * Attaches an IntersectionObserver to an element and adds the `is-visible`
 * class the first time it scrolls into view. Pairs with the `[data-reveal]`
 * CSS in index.css. Zero-dependency, GPU-friendly scroll animation.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  threshold?: number
  rootMargin?: string
  once?: boolean
}) {
  const ref = useRef<T>(null)
  const { threshold = 0.15, rootMargin = '0px 0px -8% 0px', once = true } =
    options ?? {}

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Reduced-motion users: show immediately, skip observing.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return ref
}

type RevealProps<E extends ElementType> = {
  as?: E
  children: ReactNode
  className?: string
  /** Stagger index 1–5 → applies a small transition delay. */
  delay?: 1 | 2 | 3 | 4 | 5
} & Omit<React.ComponentPropsWithoutRef<E>, 'as' | 'children' | 'className'>

/**
 * Literal class names (not template-built) so Tailwind's content scanner keeps
 * the `.reveal-delay-*` rules in the production CSS instead of purging them.
 */
const DELAY_CLASS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'reveal-delay-1',
  2: 'reveal-delay-2',
  3: 'reveal-delay-3',
  4: 'reveal-delay-4',
  5: 'reveal-delay-5',
}

/**
 * Wrapper that reveals its children on scroll. Renders a <div> by default;
 * pass `as` to render a different element (e.g. `as="li"`, `as="section"`).
 */
export function Reveal<E extends ElementType = 'div'>({
  as,
  children,
  className,
  delay,
  ...rest
}: RevealProps<E>) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={cn(delay && DELAY_CLASS[delay], className)}
      {...rest}
    >
      {children}
    </Tag>
  )
}
