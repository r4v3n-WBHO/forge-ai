import {
  PhoneCall,
  Mail,
  Target,
  ReceiptText,
  CalendarCheck,
  Headphones,
  ScanText,
  Repeat2,
  type LucideIcon,
} from 'lucide-react'

export type Difficulty = 'Low' | 'Medium' | 'High'

export interface Integration {
  icon: LucideIcon
  title: string
  description: string
  /** Human-readable estimate, e.g. "15–25 hrs / week". */
  timeSaved: string
  /** Human-readable estimate, e.g. "R180k+ / year". */
  annualSavings: string
  difficulty: Difficulty
}

export const integrations: Integration[] = [
  {
    icon: PhoneCall,
    title: 'AI Receptionist',
    description: 'Answers customer enquiries 24/7 and books appointments automatically.',
    timeSaved: '15–25 hrs / week',
    annualSavings: 'R180k+ / year',
    difficulty: 'Medium',
  },
  {
    icon: Mail,
    title: 'AI Email Assistant',
    description: 'Reads, categorises and drafts replies so your inbox runs itself.',
    timeSaved: '8–12 hrs / week',
    annualSavings: 'R120k+ / year',
    difficulty: 'Low',
  },
  {
    icon: Target,
    title: 'Sales Lead Qualifier',
    description: 'Scores and prioritises new leads so your team calls the right ones first.',
    timeSaved: '6–10 hrs / week',
    annualSavings: 'R150k+ / year',
    difficulty: 'Medium',
  },
  {
    icon: ReceiptText,
    title: 'Invoice Processing',
    description: 'Extracts invoice data automatically and pushes it into your accounts.',
    timeSaved: '10–20 hrs / week',
    annualSavings: 'R160k+ / year',
    difficulty: 'Medium',
  },
  {
    icon: CalendarCheck,
    title: 'Meeting Assistant',
    description: 'Summarises meetings and creates clear action items for everyone.',
    timeSaved: '4–6 hrs / week',
    annualSavings: 'R70k+ / year',
    difficulty: 'Low',
  },
  {
    icon: Headphones,
    title: 'Customer Support AI',
    description: 'Handles repetitive customer questions instantly, day or night.',
    timeSaved: '20–30 hrs / week',
    annualSavings: 'R240k+ / year',
    difficulty: 'Medium',
  },
  {
    icon: ScanText,
    title: 'Document Processing',
    description: 'Reads PDFs and contracts and extracts the information that matters.',
    timeSaved: '12–18 hrs / week',
    annualSavings: 'R170k+ / year',
    difficulty: 'High',
  },
  {
    icon: Repeat2,
    title: 'Content Automation',
    description: 'Turns one piece of content into multiple formats across channels.',
    timeSaved: '6–10 hrs / week',
    annualSavings: 'R90k+ / year',
    difficulty: 'Low',
  },
]
