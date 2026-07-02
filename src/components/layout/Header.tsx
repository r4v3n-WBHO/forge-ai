import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, CalendarClock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks, site, SECTION_IDS } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { BrandLogo } from './BrandLogo'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the mobile menu is open: lock body scroll and close on Escape,
  // returning focus to the toggle button.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'glass border-b border-border' : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Forge AI home" className="rounded-md" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button href={site.bookingUrl} target="_blank" rel="noopener noreferrer" size="sm">
            {site.ctaLabel}
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel — only in the DOM when open, so hidden links are never
          tabbable and it's fully removed from assistive tech when closed. */}
      {open ? (
        <div id="mobile-menu" className="glass animate-fade-in border-b border-border lg:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4 sm:px-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <Button
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              fullWidth
              className="mt-2"
              iconLeft={<CalendarClock className="h-4 w-4" />}
              onClick={() => setOpen(false)}
            >
              {site.ctaLabel}
            </Button>
            <a
              href={`#${SECTION_IDS.contact}`}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-center text-sm text-muted-foreground"
            >
              or email {site.email}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
