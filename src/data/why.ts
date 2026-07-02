import { ShieldCheck, Blocks, LineChart, type LucideIcon } from 'lucide-react'

export interface WhyPillar {
  icon: LucideIcon
  title: string
  description: string
}

export const whyPillars: WhyPillar[] = [
  {
    icon: ShieldCheck,
    title: 'Practical',
    description: 'No hype. Only solutions that create measurable business value.',
  },
  {
    icon: Blocks,
    title: 'Custom',
    description: 'Every automation is designed around your workflow.',
  },
  {
    icon: LineChart,
    title: 'ROI Focused',
    description: 'Every project starts with a business case and ends with measurable results.',
  },
]
