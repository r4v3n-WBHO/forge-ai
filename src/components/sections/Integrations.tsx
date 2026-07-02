import { Clock, TrendingUp } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/lib/reveal'
import { integrations, type Difficulty } from '@/data/integrations'
import { SECTION_IDS } from '@/data/site'

type BadgeVariant = 'neutral' | 'forge' | 'success' | 'outline'

/** Map how involved a build is to a Badge tone: quick wins read green. */
const difficultyVariant: Record<Difficulty, BadgeVariant> = {
  Low: 'success',
  Medium: 'forge',
  High: 'outline',
}

export function Integrations() {
  return (
    <Section id={SECTION_IDS.integrations} variant="default">
      <SectionHeading
        eyebrow="Real AI builds"
        title="AI builds that pay for themselves"
        description="A few of the automations we build most often — with the time and money they typically save."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {integrations.map((item, index) => {
          const Icon = item.icon
          return (
            <Reveal
              key={item.title}
              delay={((index % 4) + 1) as 1 | 2 | 3 | 4}
              className="h-full"
            >
              <Card interactive className="flex h-full flex-col">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forge-500/10 text-forge-600 transition-colors duration-300 group-hover:bg-forge-500/15 dark:text-forge-400">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>

                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-border pt-4">
                  <dl className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0 text-forge-500" aria-hidden />
                      <dt className="sr-only">Time saved</dt>
                      <dd>{item.timeSaved}</dd>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-success-700 dark:text-success-400">
                      <TrendingUp className="h-4 w-4 shrink-0" aria-hidden />
                      <dt className="sr-only">Annual savings</dt>
                      <dd>{item.annualSavings}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Effort</span>
                    <Badge variant={difficultyVariant[item.difficulty]}>
                      {item.difficulty}
                    </Badge>
                  </div>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
