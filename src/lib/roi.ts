/**
 * ROI model — the single source of truth for the interactive calculator.
 *
 * The numbers are intentionally conservative and defensible so the resulting
 * ROI is credible rather than inflated:
 *   - 48 working weeks/year (excludes ~4 weeks of leave & public holidays).
 *   - Implementation cost = a fixed build fee + a scope factor that scales
 *     with the size of the opportunity.
 * All monetary values are in ZAR.
 */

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
  hoursSavedPerYear: number
  annualSalarySavings: number
  implementationCost: number
  /** Months to recover the implementation cost from savings. */
  paybackMonths: number
  /** First-year ROI as a percentage. */
  roiPct: number
  /** Savings minus implementation cost in year one. */
  netFirstYear: number
}

export const ROI_DEFAULTS: RoiInputs = {
  employees: 10,
  hourlyWage: 250,
  hoursWastedPerWeek: 8,
  automationPct: 60,
}

export const ROI_LIMITS = {
  employees: { min: 1, max: 500, step: 1 },
  hourlyWage: { min: 50, max: 2000, step: 10 },
  hoursWastedPerWeek: { min: 1, max: 40, step: 1 },
  automationPct: { min: 10, max: 90, step: 5 },
} as const

const WORKING_WEEKS = 48
const BASE_BUILD_FEE = 45_000
const SCOPE_FACTOR = 0.15
const MIN_IMPLEMENTATION = 35_000

/** Round to the nearest R1 000 for clean, believable figures. */
function roundToThousand(value: number) {
  return Math.round(value / 1000) * 1000
}

export function computeRoi(inputs: RoiInputs): RoiResults {
  const employees = Math.max(0, inputs.employees)
  const hourlyWage = Math.max(0, inputs.hourlyWage)
  const hoursWastedPerWeek = Math.max(0, inputs.hoursWastedPerWeek)
  const automation = Math.min(Math.max(inputs.automationPct, 0), 100) / 100

  const hoursSavedPerYear = employees * hoursWastedPerWeek * automation * WORKING_WEEKS
  const annualSalarySavings = hoursSavedPerYear * hourlyWage

  const implementationCost = roundToThousand(
    Math.max(MIN_IMPLEMENTATION, BASE_BUILD_FEE + annualSalarySavings * SCOPE_FACTOR),
  )

  const monthlySavings = annualSalarySavings / 12
  const paybackMonths = monthlySavings > 0 ? implementationCost / monthlySavings : Infinity
  const roiPct =
    implementationCost > 0 ? ((annualSalarySavings - implementationCost) / implementationCost) * 100 : 0
  const netFirstYear = annualSalarySavings - implementationCost

  return {
    hoursSavedPerYear,
    annualSalarySavings,
    implementationCost,
    paybackMonths,
    roiPct,
    netFirstYear,
  }
}
