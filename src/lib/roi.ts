/**
 * ROI model — the single source of truth for the interactive calculator.
 *
 * Design goals (post-review): the numbers must be DEFENSIBLE to a skeptical
 * owner, so:
 *   - Implementation cost is derived from PROJECT SCOPE (team size + automation
 *     depth), NOT as a fraction of the savings — the old model tied cost to
 *     savings, which made a spectacular ROI mathematically unavoidable.
 *   - "Value of reclaimed time" applies a conservative realisation rate, because
 *     not every reclaimed hour converts to cash — it is redeployed capacity.
 *   - Inputs are capped to realistic SME ranges so the tool can't produce
 *     absurd (billion-rand) figures.
 * The calculator UI additionally floors ROI at 0% and caps the displayed ROI so
 * it never shows a discouraging-negative or fantasy number at the extremes.
 * All monetary values are in ZAR.
 */

import { clamp } from './utils'

export interface RoiInputs {
  /** Number of employees affected by the automation. */
  employees: number
  /** Average fully-loaded hourly wage (ZAR). */
  hourlyWage: number
  /** Hours per employee per week lost to repetitive work. */
  hoursWastedPerWeek: number
  /** Share of that wasted time realistically automatable (percent, 0–100). */
  automationPct: number
}

export interface RoiResults {
  /** Hours of repetitive work removed per year. */
  hoursReclaimedPerYear: number
  /** Rand value of that reclaimed time, after the realisation haircut. */
  annualValue: number
  /** Scope-based, realistic build investment (independent of the savings). */
  implementationCost: number
  /** Months to recover the implementation cost from the annual value. */
  paybackMonths: number
  /** First-year ROI as a percentage (can be negative for tiny scopes). */
  roiPct: number
  /** Annual value minus implementation cost in year one. */
  netFirstYear: number
}

// Deliberately modest defaults so the first-view estimate lands in a credible,
// sub-cap band (~2x return, payback in months) rather than pinned at "300%+".
export const ROI_DEFAULTS: RoiInputs = {
  employees: 8,
  hourlyWage: 280,
  hoursWastedPerWeek: 7,
  automationPct: 45,
}

/** Ranges tuned to real SMEs so the tool never produces nonsense figures. */
export const ROI_LIMITS = {
  employees: { min: 2, max: 75, step: 1 },
  hourlyWage: { min: 120, max: 1200, step: 10 },
  hoursWastedPerWeek: { min: 3, max: 25, step: 1 },
  automationPct: { min: 25, max: 80, step: 5 },
} as const

/** Working weeks per year (excludes ~6 weeks of leave, public holidays, ramp). */
const WORKING_WEEKS = 46
/** Not every reclaimed hour becomes cash — this is redeployable capacity. */
const REALISATION_RATE = 0.65
/** Scope-based build cost drivers. */
const BASE_BUILD_FEE = 30_000
const PER_EMPLOYEE_FEE = 2_000
const DEPTH_FEE = 45_000 // multiplied by automation fraction
const MIN_IMPLEMENTATION = 25_000
// Aligned with published pricing: the sliders top out at ~R216k, so the old
// R400k ceiling was dead headroom that contradicted the pricing page.
const MAX_IMPLEMENTATION = 250_000

/** Round to the nearest R1 000 for clean, believable figures. */
function roundToThousand(value: number) {
  return Math.round(value / 1000) * 1000
}

export function computeRoi(inputs: RoiInputs): RoiResults {
  const employees = Math.max(0, inputs.employees)
  const hourlyWage = Math.max(0, inputs.hourlyWage)
  const hoursWastedPerWeek = Math.max(0, inputs.hoursWastedPerWeek)
  const automation = clamp(inputs.automationPct, 0, 100) / 100

  const hoursReclaimedPerYear = Math.round(
    employees * hoursWastedPerWeek * automation * WORKING_WEEKS,
  )
  const annualValue = Math.round(hoursReclaimedPerYear * hourlyWage * REALISATION_RATE)

  // Cost is driven by scope (team size + automation depth), independent of the
  // value produced, then clamped to a sane build-project band.
  const implementationCost = clamp(
    roundToThousand(BASE_BUILD_FEE + employees * PER_EMPLOYEE_FEE + automation * DEPTH_FEE),
    MIN_IMPLEMENTATION,
    MAX_IMPLEMENTATION,
  )

  const monthlyValue = annualValue / 12
  const paybackMonths = monthlyValue > 0 ? implementationCost / monthlyValue : Infinity
  const roiPct =
    implementationCost > 0 ? ((annualValue - implementationCost) / implementationCost) * 100 : 0
  const netFirstYear = annualValue - implementationCost

  return {
    hoursReclaimedPerYear,
    annualValue,
    implementationCost,
    paybackMonths,
    roiPct,
    netFirstYear,
  }
}
