export interface Testimonial {
  /** The testimonial body. */
  quote: string
  name: string
  role: string
  company: string
  /** Initials used for the placeholder avatar. */
  initials: string
  /** Headline metric to reinforce the result (optional). */
  result?: string
}

/**
 * PLACEHOLDER testimonials. Replace `quote`, `name`, `role`, `company` and
 * `result` with real client feedback — the layout stays the same.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Forge AI automated our invoice processing in weeks. What used to take two people most of the week now runs on its own, and the numbers are more accurate.',
    name: 'Client Name',
    role: 'Financial Director',
    company: 'Professional Services Firm',
    initials: 'CN',
    result: '18 hrs/week saved',
  },
  {
    quote:
      'The AI receptionist answers every enquiry instantly, day or night. We stopped losing leads after hours and our bookings went up without adding staff.',
    name: 'Client Name',
    role: 'Managing Director',
    company: 'Property Group',
    initials: 'CN',
    result: '3× faster response',
  },
  {
    quote:
      'They started with a clear business case and delivered exactly what they promised. It paid for itself in the first quarter — practical, not flashy.',
    name: 'Client Name',
    role: 'Operations Manager',
    company: 'Logistics Company',
    initials: 'CN',
    result: 'Paid back in 3 months',
  },
]
