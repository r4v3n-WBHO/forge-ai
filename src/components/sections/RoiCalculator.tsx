import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { computeRoi, ROI_DEFAULTS, ROI_LIMITS, type RoiInputs } from '@/lib/roi'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { site, SECTION_IDS } from '@/data/site'
import { pricingAnchor } from '@/data/pricing'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/lib/reveal'
import { ArrowRight, Clock, Coins, TrendingUp, Users, Wallet, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/** A single labelled range control, styled with the forge accent. */
function SliderField({
  id,
  label,
  icon: Icon,
  value,
  displayValue,
  min,
  max,
  step,
  ariaValueText,
  help,
  onChange,
}: {
  id: string
  label: string
  icon: LucideIcon
  value: number
  displayValue: string
  min: number
  max: number
  step: number
  ariaValueText: string
  help?: string
  onChange: (value: number) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forge-500/10 text-forge-700 dark:text-forge-400">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          {label}
        </label>
        <span className="shrink-0 rounded-lg bg-card px-3 py-1 text-base font-semibold tabular-nums text-foreground shadow-soft ring-1 ring-border sm:text-sm">
          {displayValue}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={ariaValueText}
        aria-describedby={help ? `${id}-help` : undefined}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      {help ? (
        <p id={`${id}-help`} className="text-xs text-muted-foreground">
          {help}
        </p>
      ) : null}
    </div>
  )
}

/** A single labelled output row inside the results panel. */
function ResultRow({
  label,
  value,
  accent = false,
}: {
  label: ReactNode
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3 last:border-b-0">
      <span className="min-w-0 text-sm text-navy-200">{label}</span>
      <span
        className={
          accent
            ? 'shrink-0 text-lg font-semibold tabular-nums text-success-400'
            : 'shrink-0 text-lg font-semibold tabular-nums text-white'
        }
      >
        {value}
      </span>
    </div>
  )
}

export function RoiCalculator() {
  const [inputs, setInputs] = useState<RoiInputs>(ROI_DEFAULTS)
  const results = useMemo(() => computeRoi(inputs), [inputs])

  const update =
    <K extends keyof RoiInputs>(field: K) =>
    (value: number) =>
      setInputs((prev) => ({ ...prev, [field]: value }))

  // Plain-language descriptor so a non-technical user knows whether their
  // automation estimate is sensible.
  const autoDescriptor =
    inputs.automationPct <= 40 ? 'Conservative' : inputs.automationPct <= 60 ? 'Typical' : 'Ambitious'

  // Abbreviate large ZAR values so the hero figure never overflows its tile.
  const compactZar = (v: number) => (v >= 1_000_000 ? `R${(v / 1_000_000).toFixed(1)}m` : formatCurrency(v))

  // Payback: graceful display at the extremes (never a scary huge number).
  const paybackDisplay = !Number.isFinite(results.paybackMonths)
    ? '—'
    : results.paybackMonths < 1
      ? '< 1 month'
      : results.paybackMonths > 24
        ? '24+ months'
        : `${formatNumber(results.paybackMonths, { decimals: 1 })} months`

  // ROI: floored at 0 (never discouraging-negative) and capped (never a fantasy %).
  const roiDisplay =
    results.roiPct >= 300 ? '300%+' : `${Math.max(0, Math.round(results.roiPct))}%`

  return (
    <Section id={SECTION_IDS.roi} variant="muted">
      <SectionHeading
        eyebrow="ROI Calculator"
        title="See what automation is worth to you"
        description="Adjust the sliders to match your business — the estimate updates instantly."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
        {/* Inputs */}
        <Reveal className="flex flex-col justify-center rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-6">
            <SliderField
              id="roi-employees"
              label="Employees affected"
              icon={Users}
              value={inputs.employees}
              displayValue={formatNumber(inputs.employees)}
              min={ROI_LIMITS.employees.min}
              max={ROI_LIMITS.employees.max}
              step={ROI_LIMITS.employees.step}
              ariaValueText={`${formatNumber(inputs.employees)} employees`}
              help="People who spend time on the repetitive work you'd like to automate — not your whole company."
              onChange={update('employees')}
            />
            <SliderField
              id="roi-hourly-wage"
              label="Average hourly wage"
              icon={Wallet}
              value={inputs.hourlyWage}
              displayValue={`${formatCurrency(inputs.hourlyWage)}/hr`}
              min={ROI_LIMITS.hourlyWage.min}
              max={ROI_LIMITS.hourlyWage.max}
              step={ROI_LIMITS.hourlyWage.step}
              ariaValueText={`${formatCurrency(inputs.hourlyWage)} per hour`}
              help="Rough hourly cost of those people (salary + overhead). Quick guess: monthly salary ÷ 160."
              onChange={update('hourlyWage')}
            />
            <SliderField
              id="roi-hours-wasted"
              label="Hours wasted per week (per person)"
              icon={Clock}
              value={inputs.hoursWastedPerWeek}
              displayValue={`${inputs.hoursWastedPerWeek} hrs`}
              min={ROI_LIMITS.hoursWastedPerWeek.min}
              max={ROI_LIMITS.hoursWastedPerWeek.max}
              step={ROI_LIMITS.hoursWastedPerWeek.step}
              ariaValueText={`${inputs.hoursWastedPerWeek} hours per week`}
              help="Per person, on repetitive manual tasks. Most owners estimate 5–10 hrs."
              onChange={update('hoursWastedPerWeek')}
            />
            <SliderField
              id="roi-automation-pct"
              label="How much of that can be automated?"
              icon={TrendingUp}
              value={inputs.automationPct}
              displayValue={`${inputs.automationPct}% · ${autoDescriptor}`}
              min={ROI_LIMITS.automationPct.min}
              max={ROI_LIMITS.automationPct.max}
              step={ROI_LIMITS.automationPct.step}
              ariaValueText={`${inputs.automationPct} percent — ${autoDescriptor}`}
              help="Not sure? Most businesses land around 45–55% — the repetitive, rule-based steps like invoicing, data entry, report generation and inbox triage."
              onChange={update('automationPct')}
            />
          </div>
        </Reveal>

        {/* Results */}
        <Reveal
          delay={2}
          className="flex flex-col rounded-2xl bg-navy-900 p-6 text-white shadow-card ring-1 ring-white/10 sm:p-8"
        >
          {/* Hero figures: payback + value of time reclaimed */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-sm text-navy-200">Payback period</p>
              <p className="mt-1 text-3xl font-bold leading-tight tabular-nums text-white sm:text-4xl">
                {paybackDisplay}
              </p>
            </div>
            <div className="min-w-0 rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-sm text-navy-200">Annual value of reclaimed time</p>
              <p className="mt-1 text-3xl font-bold leading-tight tabular-nums text-success-400 sm:text-4xl">
                {compactZar(results.annualValue)}
              </p>
            </div>
          </div>

          {/* Supporting figures */}
          <dl className="mt-6 flex flex-col">
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-navy-300" aria-hidden /> Hours reclaimed per year
                </span>
              }
              value={`${formatNumber(results.hoursReclaimedPerYear)} hrs`}
            />
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-navy-300" aria-hidden /> Estimated first-year ROI
                </span>
              }
              value={roiDisplay}
              accent
            />
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-navy-300" aria-hidden /> Typical build investment
                </span>
              }
              value={formatCurrency(results.implementationCost)}
            />
          </dl>

          <p className="mt-6 flex items-start gap-2 text-xs text-navy-300">
            <Coins className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>
              Estimates only. Based on 46 working weeks a year and assumes ~65% of reclaimed time is
              redeployed to higher-value work — it's freed-up capacity, not headcount cuts. Your
              assessment confirms the exact scope and a fixed price.
            </span>
          </p>

          {results.netFirstYear < 0 ? (
            <p className="mt-4 rounded-lg bg-white/5 p-3 text-xs text-navy-200 ring-1 ring-white/10">
              At this scale a focused pilot or bundling a few more processes changes the maths — let&apos;s
              find your fastest win on a quick call.
            </p>
          ) : null}

          <div className="mt-6">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              iconRight={<ArrowRight className="h-5 w-5" aria-hidden />}
            >
              {site.ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8 text-center text-sm text-muted-foreground">
        {pricingAnchor}{' '}
        <Link
          to="/pricing"
          className="font-semibold text-forge-700 underline-offset-4 hover:underline dark:text-forge-400"
        >
          See full pricing →
        </Link>
      </Reveal>
    </Section>
  )
}
