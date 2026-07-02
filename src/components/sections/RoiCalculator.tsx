import { useMemo, useState, type ReactNode } from 'react'
import { computeRoi, ROI_DEFAULTS, ROI_LIMITS, type RoiInputs } from '@/lib/roi'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { site, SECTION_IDS } from '@/data/site'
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
  onChange: (value: number) => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forge-500/10 text-forge-600 dark:text-forge-400">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          {label}
        </label>
        <span className="shrink-0 rounded-lg bg-card px-3 py-1 text-sm font-semibold tabular-nums text-foreground shadow-soft ring-1 ring-border">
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
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-navy-200 accent-forge-500 dark:bg-navy-700"
      />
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
      <span className="text-sm text-navy-200">{label}</span>
      <span
        className={
          accent
            ? 'text-lg font-semibold tabular-nums text-success-400'
            : 'text-lg font-semibold tabular-nums text-white'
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

  const update = <K extends keyof RoiInputs>(field: K) => (value: number) =>
    setInputs((prev) => ({ ...prev, [field]: value }))

  const paybackDisplay = Number.isFinite(results.paybackMonths)
    ? `${formatNumber(results.paybackMonths, { decimals: 1 })} months`
    : '—'
  const roiDisplay = Number.isFinite(results.roiPct) ? `${Math.round(results.roiPct)}%` : '—'

  return (
    <Section id={SECTION_IDS.roi} variant="muted">
      <SectionHeading
        eyebrow="ROI Calculator"
        title="See what automation is worth to you"
        description="Move the sliders to estimate the time and money AI automation could save your business each year."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
        {/* Inputs */}
        <Reveal className="flex flex-col justify-center rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-7">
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
              onChange={update('employees')}
            />
            <SliderField
              id="roi-hourly-wage"
              label="Average hourly wage"
              icon={Wallet}
              value={inputs.hourlyWage}
              displayValue={formatCurrency(inputs.hourlyWage)}
              min={ROI_LIMITS.hourlyWage.min}
              max={ROI_LIMITS.hourlyWage.max}
              step={ROI_LIMITS.hourlyWage.step}
              ariaValueText={`${formatCurrency(inputs.hourlyWage)} per hour`}
              onChange={update('hourlyWage')}
            />
            <SliderField
              id="roi-hours-wasted"
              label="Hours wasted per week (per employee)"
              icon={Clock}
              value={inputs.hoursWastedPerWeek}
              displayValue={`${inputs.hoursWastedPerWeek} hrs`}
              min={ROI_LIMITS.hoursWastedPerWeek.min}
              max={ROI_LIMITS.hoursWastedPerWeek.max}
              step={ROI_LIMITS.hoursWastedPerWeek.step}
              ariaValueText={`${inputs.hoursWastedPerWeek} hours per week`}
              onChange={update('hoursWastedPerWeek')}
            />
            <SliderField
              id="roi-automation-pct"
              label="Estimated automation potential"
              icon={TrendingUp}
              value={inputs.automationPct}
              displayValue={`${inputs.automationPct}%`}
              min={ROI_LIMITS.automationPct.min}
              max={ROI_LIMITS.automationPct.max}
              step={ROI_LIMITS.automationPct.step}
              ariaValueText={`${inputs.automationPct} percent`}
              onChange={update('automationPct')}
            />
          </div>
        </Reveal>

        {/* Results */}
        <Reveal
          delay={2}
          className="flex flex-col rounded-2xl bg-navy-900 p-6 text-white shadow-card ring-1 ring-white/10 sm:p-8"
        >
          {/* Hero: ROI + payback */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-sm text-navy-200">Estimated ROI (year one)</p>
              <p className="mt-1 text-4xl font-bold tabular-nums text-success-400 sm:text-5xl">
                {roiDisplay}
              </p>
            </div>
            <div className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-sm text-navy-200">Payback period</p>
              <p className="mt-1 text-4xl font-bold tabular-nums text-white sm:text-5xl">
                {paybackDisplay}
              </p>
            </div>
          </div>

          {/* Supporting figures */}
          <dl className="mt-6 flex flex-col">
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-navy-300" aria-hidden /> Hours saved per year
                </span>
              }
              value={`${formatNumber(results.hoursSavedPerYear)} hrs`}
            />
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-navy-300" aria-hidden /> Annual salary savings
                </span>
              }
              value={formatCurrency(results.annualSalarySavings)}
              accent
            />
            <ResultRow
              label={
                <span className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-navy-300" aria-hidden /> Estimated implementation
                  cost
                </span>
              }
              value={formatCurrency(results.implementationCost)}
            />
          </dl>

          <p className="mt-6 text-xs text-navy-300">
            Estimates only, based on 48 working weeks per year. Your actual results depend on your
            specific workflows.
          </p>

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
              Get your custom ROI assessment
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
