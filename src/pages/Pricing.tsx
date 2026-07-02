import { Helmet } from 'react-helmet-async'
import { ArrowRight, Check, CalendarClock } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'
import { site, SECTION_IDS } from '@/data/site'
import { pricingTiers, pricingIncludes, pricingNote } from '@/data/pricing'

export default function Pricing() {
  return (
    <>
      <Helmet>
        <title>Pricing — Forge AI</title>
        <meta
          name="description"
          content="Simple, ROI-based pricing for AI automation: a fixed build fee plus an optional monthly care plan, quoted against the time and money it saves. Most builds pay for themselves within months."
        />
      </Helmet>

      {/* Hero + tiers */}
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Pricing"
          title="Simple, ROI-based pricing"
          description="A fixed build fee plus an optional monthly care plan — every quote anchored to the time and money it saves. You get an exact, fixed price after your free assessment, before any work begins."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} delay={((i % 3) + 1) as 1 | 2 | 3} className="h-full">
              <Card
                className={cn(
                  'flex h-full flex-col',
                  tier.featured && 'ring-2 ring-forge-500 md:-translate-y-2',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-foreground">{tier.name}</h2>
                  {tier.featured ? <Badge variant="forge">Most popular</Badge> : null}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{tier.tagline}</p>

                <div className="mt-5">
                  <p className="font-display text-3xl font-bold tracking-tight text-foreground">
                    {tier.buildFrom}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">once-off build</p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    + care plan {tier.careFrom}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{tier.scope}</p>

                <div className="mt-5 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Example builds
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {tier.builds.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-forge-600 dark:text-forge-400" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-1 flex-col justify-end">
                  <p className="mb-3 text-xs text-muted-foreground">Best for: {tier.bestFor}</p>
                  <Button
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                    variant={tier.featured ? 'primary' : 'outline'}
                    iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}
                  >
                    {site.ctaLabel}
                  </Button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground">
          {pricingNote}
        </p>
      </Section>

      {/* What's included */}
      <Section variant="muted">
        <SectionHeading
          eyebrow="Included with every build"
          title="No surprises, no lock-in"
          description="Whatever the size of the project, every engagement includes the essentials."
        />
        <Reveal className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {pricingIncludes.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-soft">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-500/12 text-success-700 dark:text-success-400">
                <Check className="h-4 w-4" aria-hidden />
              </span>
              <span className="text-sm text-foreground">{item}</span>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* CTA */}
      <Section variant="contrast" className="overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center"
        >
          <div className="h-72 w-72 rounded-full bg-forge-500/20 blur-[120px] sm:h-96 sm:w-96" />
        </div>
        <Reveal className="relative z-10 mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Not sure which fits your business?
          </h2>
          <p className="mt-4 text-lg text-navy-200">
            Book a free assessment and we&apos;ll map your best opportunity, the likely ROI, and a
            fixed price — no obligation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              iconLeft={<CalendarClock className="h-5 w-5" aria-hidden />}
            >
              {site.ctaLabel}
            </Button>
            <Button variant="inverse" size="lg" to={`/#${SECTION_IDS.roi}`}>
              Try the ROI calculator
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
