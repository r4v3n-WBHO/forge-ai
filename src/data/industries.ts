import {
  Calculator,
  HardHat,
  Stethoscope,
  Factory,
  Truck,
  Building2,
  UtensilsCrossed,
  ShoppingBag,
  Scale,
  Ruler,
  UserSearch,
  Briefcase,
  type LucideIcon,
} from 'lucide-react'

export interface Industry {
  icon: LucideIcon
  name: string
  /** Example automation ideas revealed when the card is opened. */
  ideas: string[]
}

export const industries: Industry[] = [
  {
    icon: Calculator,
    name: 'Accounting',
    ideas: [
      'Automatic invoice and receipt data capture',
      'Draft client emails and reminders',
      'Month-end report generation',
    ],
  },
  {
    icon: HardHat,
    name: 'Construction',
    ideas: [
      'Site report and RFI summarisation',
      'Automated compliance document checks',
      'Supplier quote comparison',
    ],
  },
  {
    icon: Stethoscope,
    name: 'Healthcare',
    ideas: [
      'AI receptionist for bookings and reminders',
      'Clinical note summarisation',
      'Automated medical aid pre-authorisation',
    ],
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    ideas: [
      'Purchase-order processing',
      'Production report automation',
      'Predictive maintenance alerts',
    ],
  },
  {
    icon: Truck,
    name: 'Logistics',
    ideas: [
      'Delivery tracking and customer updates',
      'Proof-of-delivery data extraction',
      'Route and schedule optimisation',
    ],
  },
  {
    icon: Building2,
    name: 'Property',
    ideas: [
      'Lead qualification for listings',
      '24/7 enquiry handling and viewings booking',
      'Lease and contract summarisation',
    ],
  },
  {
    icon: UtensilsCrossed,
    name: 'Hospitality',
    ideas: [
      'AI booking and reservation assistant',
      'Review monitoring and responses',
      'Automated supplier ordering',
    ],
  },
  {
    icon: ShoppingBag,
    name: 'Retail',
    ideas: [
      'Customer support chat automation',
      'Product description generation',
      'Stock and reorder alerts',
    ],
  },
  {
    icon: Scale,
    name: 'Legal',
    ideas: [
      'Contract review and summarisation',
      'Automated document drafting',
      'Client intake and triage',
    ],
  },
  {
    icon: Ruler,
    name: 'Engineering',
    ideas: [
      'Technical document search and Q&A',
      'Spec and tender summarisation',
      'Automated report writing',
    ],
  },
  {
    icon: UserSearch,
    name: 'Recruitment',
    ideas: [
      'CV screening and shortlisting',
      'Candidate outreach automation',
      'Interview scheduling assistant',
    ],
  },
  {
    icon: Briefcase,
    name: 'Professional Services',
    ideas: [
      'Proposal and quote generation',
      'Client onboarding automation',
      'Time-capture and billing support',
    ],
  },
]
