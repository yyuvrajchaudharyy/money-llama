import { BookOpen, Gift, LineChart, TrendingUp, type LucideIcon } from 'lucide-react'
import type { PillarId } from '../data/demo'

export const PILLAR_ICONS: Record<PillarId, LucideIcon> = {
  lesson: BookOpen,
  budget: LineChart,
  investment: TrendingUp,
  dream: Gift,
}
