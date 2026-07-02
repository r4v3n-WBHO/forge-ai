/**
 * Global site configuration: brand, contact details, navigation and the
 * external links wired into CTAs.
 *
 * ⚠️  PLACEHOLDERS — replace the values tagged `TODO` with real details
 *     before launch (booking link, email, social + YouTube URLs, video id).
 */

/** Canonical anchor ids for on-page sections (keep in sync with sections). */
export const SECTION_IDS = {
  top: 'top',
  results: 'results',
  howItWorks: 'how-it-works',
  roi: 'roi-calculator',
  integrations: 'integrations',
  watch: 'watch',
  industries: 'industries',
  why: 'why-forge',
  testimonials: 'testimonials',
  contact: 'contact',
} as const

export const site = {
  name: 'Forge AI',
  tagline: 'Building AI systems that pay for themselves.',
  description:
    'We help businesses automate repetitive work, save hundreds of hours, and unlock measurable ROI using practical AI.',

  // Single, consistent label for the primary conversion action — used everywhere.
  ctaLabel: 'Book a Free AI Assessment',
  // Reassurance shown next to primary CTAs to lower the perceived risk of clicking.
  ctaBlurb: '30-minute call · Free · No obligation · Leave with 2–3 automation ideas for your business.',

  // TODO: replace with the real booking link (Cal.com / Calendly / HubSpot meeting).
  bookingUrl: 'https://cal.com/forge-ai/ai-assessment',
  // TODO: replace with the real contact inbox.
  email: 'hello@forgeai.co.za',

  socials: {
    // TODO: replace with the real profile URLs.
    linkedin: 'https://www.linkedin.com/company/forge-ai',
    youtube: 'https://www.youtube.com/@forgeai',
  },

  youtube: {
    // TODO: replace with the real channel + latest video id.
    channelUrl: 'https://www.youtube.com/@forgeai',
    latestVideoId: '0fONene3OIA',
  },
} as const

/** Primary in-header navigation (anchor links to on-page sections). */
export const navLinks: { label: string; href: string }[] = [
  { label: 'How it works', href: `#${SECTION_IDS.howItWorks}` },
  { label: 'ROI Calculator', href: `#${SECTION_IDS.roi}` },
  { label: 'AI Builds', href: `#${SECTION_IDS.integrations}` },
  { label: 'Industries', href: `#${SECTION_IDS.industries}` },
  { label: 'Why Forge', href: `#${SECTION_IDS.why}` },
]

/**
 * Footer navigation — only links that actually go somewhere today (on-page
 * anchors + the real Privacy page). We deliberately do NOT advertise future
 * stub pages (About / Case Studies / Blog / Pricing) here, because dead links
 * erode trust on a conversion-focused site. Add them back as they ship.
 */
export const footerNav: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'How it works', href: `#${SECTION_IDS.howItWorks}` },
      { label: 'ROI Calculator', href: `#${SECTION_IDS.roi}` },
      { label: 'AI Builds', href: `#${SECTION_IDS.integrations}` },
      { label: 'Industries', href: `#${SECTION_IDS.industries}` },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Why Forge AI', href: `#${SECTION_IDS.why}` },
      { label: 'Results', href: `#${SECTION_IDS.testimonials}` },
      { label: 'Watch a build', href: `#${SECTION_IDS.watch}` },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
]
