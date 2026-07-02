import { useCallback, useId, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'
import { industries, type Industry } from '@/data/industries'
import { site, SECTION_IDS } from '@/data/site'

/** A single expandable industry card: header button toggles a smooth-reveal idea list. */
function IndustryCard({ industry, open, onToggle }: {
  industry: Industry
  open: boolean
  onToggle: (name: string) => void
}) {
  const Icon = industry.icon
  const panelId = `${useId()}-panel`

  return (
    <Card interactive={false} className="overflow-hidden p-0">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => onToggle(industry.name)}
          className={cn(
            'group flex w-full items-center gap-4 rounded-2xl p-6 text-left',
            'transition-colors duration-300 hover:bg-surface-2',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forge-500 focus-visible:ring-offset-2 focus-visible:ring-offset-card',
          )}
        >
          <span
            className={cn(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-forge-600',
              'transition-colors duration-300 group-hover:border-forge-300 group-hover:text-forge-500 dark:text-forge-400',
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </span>

          <span className="flex-1 font-display text-lg font-semibold leading-tight">
            {industry.name}
          </span>

          <ChevronDown
            className={cn(
              'h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ease-spring',
              open && 'rotate-180 text-forge-500',
            )}
            aria-hidden
          />
        </button>
      </h3>

      {/* grid-rows 0fr→1fr gives a smooth, overflow-safe height animation */}
      <div
        id={panelId}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-spring',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-3 px-6 pb-6 pt-1">
            {industry.ideas.map((idea) => (
              <li key={idea} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge-500/10 text-forge-600 dark:text-forge-400"
                  aria-hidden
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{idea}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  )
}

export function Industries() {
  const [openSet, setOpenSet] = useState<Set<string>>(() => new Set())

  const toggle = useCallback((name: string) => {
    setOpenSet((prev) => {
      const next = new Set(prev)
      if (next.has(name)) {
        next.delete(name)
      } else {
        next.add(name)
      }
      return next
    })
  }, [])

  return (
    <Section id={SECTION_IDS.industries} variant="muted">
      <SectionHeading
        eyebrow="Industries"
        title="Built for your industry"
        description="Tap an industry to see the automations we build for it most often."
      />

      <ul className="mt-14 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry, i) => (
          <Reveal as="li" key={industry.name} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
            <IndustryCard
              industry={industry}
              open={openSet.has(industry.name)}
              onToggle={toggle}
            />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-muted-foreground">
          Don&apos;t see your industry? We build around how your business actually works.
        </p>
        <Button variant="outline" href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
          {site.ctaLabel}
        </Button>
      </Reveal>
    </Section>
  )
}
