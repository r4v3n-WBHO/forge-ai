import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/lib/reveal'
import { trustCards } from '@/data/trust'
import { SECTION_IDS } from '@/data/site'

const CARD_DELAYS = [1, 2, 3] as const

export function Trust() {
  return (
    <Section id={SECTION_IDS.results} variant="muted">
      <SectionHeading
        eyebrow="Practical AI, real results"
        title="Practical AI. Real Business Results."
        description="Every automation we build is measured against one thing: the value it creates for your business."
      />

      <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
        {trustCards.map((card, index) => {
          const Icon = card.icon
          return (
            <Reveal
              key={card.title}
              as="li"
              delay={CARD_DELAYS[index] ?? 3}
              className="h-full"
            >
              <Card className="flex h-full flex-col gap-5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forge-500/10 text-forge-600 dark:text-forge-400">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
