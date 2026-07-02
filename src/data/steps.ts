import { Search, PencilRuler, Hammer, LineChart, type LucideIcon } from 'lucide-react'

export interface ProcessStep {
  step: string
  icon: LucideIcon
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    icon: Search,
    title: 'Discover',
    description: 'We identify repetitive tasks costing your business time and money.',
  },
  {
    step: '02',
    icon: PencilRuler,
    title: 'Design',
    description: 'We design an AI workflow tailored to your business.',
  },
  {
    step: '03',
    icon: Hammer,
    title: 'Build',
    description: 'We implement, test and integrate everything.',
  },
  {
    step: '04',
    icon: LineChart,
    title: 'Improve',
    description: 'We continuously optimise your automation as your business grows.',
  },
]
