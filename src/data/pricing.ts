/**
 * Pricing content — single source of truth for the /pricing page and the
 * anchor line under the ROI calculator. Figures are aligned with the build-cost
 * model in src/lib/roi.ts (base R30k + R2k/employee + automation depth, clamped)
 * and benchmarked to the SA SME market. Prices exclude 15% VAT.
 *
 * ⚠️ Confirm the commitments in `pricingIncludes` (e.g. 30-day tuning, ownership)
 *    reflect how you actually work before relying on them publicly.
 */

/** One-line anchor shown under the ROI calculator. */
export const pricingAnchor =
  'Most builds land between R45,000 and R120,000 — a fixed price, confirmed after your free assessment.'

/** Fine print shown on the pricing page. */
export const pricingNote =
  'Prices are once-off build fees and exclude 15% VAT. Every build is quoted against the time and money it saves — most pay for themselves within 6 months. Your free assessment confirms the exact scope and a fixed price before any work begins.'

export interface PricingTier {
  name: string
  tagline: string
  /** Once-off build fee anchor, e.g. "from R30,000". */
  buildFrom: string
  /** Optional monthly care/improve plan. */
  careFrom: string
  scope: string
  bestFor: string
  /** Example builds from the integrations catalogue that fit this tier. */
  builds: string[]
  featured?: boolean
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    tagline: 'One focused automation',
    buildFrom: 'from R30,000',
    careFrom: 'from R3,500 / mo',
    scope: 'A single, lower-complexity build for a small team — live in a few weeks.',
    bestFor: 'Teams automating their first repetitive task',
    builds: ['AI Email Assistant', 'Meeting Assistant', 'Content Automation'],
  },
  {
    name: 'Core',
    tagline: 'Your highest-impact process',
    buildFrom: 'from R60,000',
    careFrom: 'from R6,500 / mo',
    scope: 'A medium-complexity build (or small bundle) integrated into the tools you already use.',
    bestFor: 'Most SMEs automating a core workflow',
    builds: ['AI Receptionist', 'Sales Lead Qualifier', 'Invoice Processing', 'Customer Support AI'],
    featured: true,
  },
  {
    name: 'Advanced',
    tagline: 'Multi-process programme',
    buildFrom: 'from R120,000',
    careFrom: 'from R12,000 / mo',
    scope: 'High-complexity or several processes automated together, delivered as a programme.',
    bestFor: 'Businesses ready to automate at scale',
    builds: ['Document Processing', 'Bundled multi-build programmes'],
  },
]

/** Included with every build, regardless of tier. */
export const pricingIncludes: string[] = [
  'A free AI assessment and clear business case',
  'A fixed price agreed before any work starts',
  'Built into the tools you already use',
  'POPIA-aware, secure by design',
  '30 days of tuning after launch',
  'You own the system — no lock-in',
]
