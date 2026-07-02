import { Clock, TrendingUp, Rocket, type LucideIcon } from 'lucide-react'

export interface TrustCard {
  icon: LucideIcon
  title: string
  description: string
}

export const trustCards: TrustCard[] = [
  {
    icon: Clock,
    title: 'Save Time',
    description: 'Automate repetitive work across your business.',
  },
  {
    icon: TrendingUp,
    title: 'Increase Profit',
    description: 'Reduce labour costs and improve efficiency.',
  },
  {
    icon: Rocket,
    title: 'Scale Faster',
    description: 'Handle more customers without increasing headcount.',
  },
]
