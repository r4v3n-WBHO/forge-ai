import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/lib/reveal'
import { whyPillars } from '@/data/why'
import { SECTION_IDS } from '@/data/site'

export function WhyForgeAI() {
  return (
    <Section id={SECTION_IDS.why} variant="default">
      <SectionHeading
        eyebrow="Why Forge AI"
        title="Why businesses choose Forge AI"
        description="We are a long-term technology partner, not just another AI agency."
      />

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {whyPillars.map((pillar, index) => {
          const Icon = pillar.icon
          const delay = ((index % 3) + 1) as 1 | 2 | 3

          return (
            <Reveal
              key={pillar.title}
              delay={delay}
              className="flex flex-col items-start gap-5"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-forge-500/10 text-forge-600 ring-1 ring-inset ring-forge-500/20 dark:bg-forge-500/15 dark:text-forge-400">
                <Icon className="h-6 w-6" aria-hidden />
              </span>

              <div className="flex flex-col gap-3">
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
