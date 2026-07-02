import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Send,
  Sparkles,
  Wand2,
} from 'lucide-react'
import { site, SECTION_IDS } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/lib/reveal'

const TRUST_POINTS = [
  'Hundreds of hours saved',
  'Measurable ROI',
  'No hype - just results',
]

/**
 * Bespoke landing hero. Two-column layout on large screens (copy left,
 * automation-workflow illustration right), stacked on mobile. All motion is
 * lightweight (CSS only) and the decorative background/illustration are
 * aria-hidden so the section reads cleanly to assistive tech.
 */
export function Hero() {
  return (
    <section
      id={SECTION_IDS.top}
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      {/* Decorative background: soft radial glows + faint grid. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-navy opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-24 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-forge-500/10 blur-3xl" />
        <div className="absolute -right-40 top-24 h-[30rem] w-[30rem] rounded-full bg-navy-500/10 blur-3xl dark:bg-navy-400/10" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---------- Left: copy ---------- */}
          <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-soft">
                <Sparkles className="h-4 w-4 text-forge-500" aria-hidden />
                Practical AI automation - South Africa
              </span>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                AI Automation That Saves Time, Cuts Costs, and Delivers{' '}
                <span className="text-gradient">Real ROI</span>.
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
                We build custom AI systems that eliminate repetitive work,
                automate business processes, and help your team focus on what
                matters most.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  size="lg"
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  iconRight={<ArrowRight className="h-5 w-5" aria-hidden />}
                >
                  {site.ctaLabel}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  href={`#${SECTION_IDS.integrations}`}
                >
                  See Real AI Builds
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{site.ctaBlurb}</p>
            </Reveal>

            <Reveal delay={4}>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground lg:justify-start">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-success-600 dark:text-success-500"
                      aria-hidden
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* ---------- Right: workflow illustration ---------- */}
          <Reveal delay={2} className="lg:pl-4">
            <WorkflowIllustration />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Decorative automation-workflow visual (pure SVG/CSS, no libraries).        */
/* -------------------------------------------------------------------------- */

const FLOW_NODES = [
  { icon: Mail, label: 'New enquiry', tone: 'navy' as const },
  { icon: Wand2, label: 'AI reads & categorises', tone: 'forge' as const },
  { icon: Send, label: 'Draft reply ready', tone: 'navy' as const },
]

const TONE_STYLES = {
  navy: 'bg-navy-500/10 text-navy-700 dark:bg-navy-400/15 dark:text-navy-200',
  forge: 'bg-forge-500/12 text-forge-600 dark:text-forge-400',
} as const

function WorkflowIllustration() {
  return (
    <div
      aria-hidden
      className="relative mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
    >
      {/* window chrome dots for a premium product feel */}
      <div className="mb-5 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-forge-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
        <span className="ml-3 text-xs font-medium text-muted-foreground">
          Email automation
        </span>
      </div>

      <div className="relative">
        {/* Animated connector line running down the flow */}
        <svg
          className="absolute left-[1.375rem] top-0 -z-0 h-full w-4"
          viewBox="0 0 8 300"
          preserveAspectRatio="none"
          fill="none"
        >
          <line
            x1="4"
            y1="0"
            x2="4"
            y2="300"
            stroke="currentColor"
            className="text-border"
            strokeWidth="2"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          <line
            x1="4"
            y1="0"
            x2="4"
            y2="300"
            stroke="currentColor"
            className="animate-pulse-line text-forge-500"
            strokeWidth="2"
            strokeDasharray="60 240"
            strokeLinecap="round"
          />
        </svg>

        <ul className="relative z-10 space-y-3">
          {FLOW_NODES.map((node) => {
            const Icon = node.icon
            return (
              <li
                key={node.label}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-3 shadow-soft"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${TONE_STYLES[node.tone]}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {node.label}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Green result chip, gently floating */}
      <div className="mt-5 flex justify-end">
        <span className="animate-float inline-flex items-center gap-2 rounded-full border border-success-200 bg-success-50 px-4 py-2 text-sm font-semibold text-success-700 shadow-soft dark:border-success-800 dark:bg-success-900/40 dark:text-success-300">
          <Clock className="h-4 w-4" />
          Saved 8 hrs / week
        </span>
      </div>
    </div>
  )
}
