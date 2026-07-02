import { useEffect, useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { site, SECTION_IDS } from '@/data/site'

/**
 * Sticky bottom booking bar for mobile only. Appears once the hero has scrolled
 * away, and hides again while the final CTA section is on screen so the ask
 * isn't duplicated. Not rendered when hidden, so it's never tabbable off-screen.
 */
export function MobileCtaBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // "Past the hero" tracks the hero's actual height rather than a magic
      // pixel value, so the reveal point is correct across viewports.
      const hero = document.getElementById(SECTION_IDS.top)
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > 600
      const contact = document.getElementById(SECTION_IDS.contact)
      let contactVisible = false
      if (contact) {
        const rect = contact.getBoundingClientRect()
        contactVisible = rect.top < window.innerHeight && rect.bottom > 0
      }
      // Also step aside once the footer is on screen, so the bar never floats
      // over the footer's legal row at the bottom of the page.
      const footer = document.getElementById('site-footer')
      const footerVisible = footer ? footer.getBoundingClientRect().top < window.innerHeight : false
      setShow(pastHero && !contactVisible && !footerVisible)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  if (!show) return null

  return (
    <div className="animate-fade-in fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="glass border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <Button
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          fullWidth
          size="lg"
          iconLeft={<CalendarClock className="h-4 w-4" aria-hidden />}
        >
          {site.ctaLabel}
        </Button>
      </div>
    </div>
  )
}
