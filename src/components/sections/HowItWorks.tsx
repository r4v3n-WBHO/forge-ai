import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/lib/reveal'
import { processSteps } from '@/data/steps'
import { SECTION_IDS } from '@/data/site'

const stagger = [1, 2, 3, 4] as const

export function HowItWorks() {
  return (
    <Section id={SECTION_IDS.howItWorks} variant="default">
      <SectionHeading
        eyebrow="How it works"
        title="From idea to ROI in four steps"
        description="A clear, low-risk process that starts with your business case and ends with measurable results."
      />

      <ol className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {processSteps.map((step, index) => {
          const Icon = step.icon
          const isLast = index === processSteps.length - 1

          return (
            <Reveal
              as="li"
              key={step.step}
              delay={stagger[index] ?? 4}
              className="relative flex"
            >
              {/* Connector arrow — desktop only, sits in the gutter between cards. */}
              {!isLast ? (
                <span
                  aria-hidden
                  className="absolute -right-5 top-[4.25rem] z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-forge-500 shadow-soft lg:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              ) : null}

              <Card className="flex w-full flex-col gap-5 transition-colors duration-300 hover:border-forge-300 dark:hover:border-forge-500/40">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-4xl font-bold leading-none text-forge-500/70">
                    {step.step}
                  </span>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forge-50 text-forge-600 dark:bg-forge-500/10 dark:text-forge-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
