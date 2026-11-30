import {
  Award,
  BadgeCheck,
  BookOpen,
  Bus,
  ChartPie,
  CircleCheck,
  Film,
  Flame,
  GraduationCap,
  MoreHorizontal,
  PiggyBank,
  Receipt,
  ReceiptText,
  Scale,
  Shield,
  ShoppingBag,
  Sparkles,
  Target,
  Trophy,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import type {
  BudgetBadgeId,
  BudgetCategoryId,
  BudgetLesson,
} from '../data/budget'
import type { BudgetStatus } from './budget'

export const BUDGET_CATEGORY_ICONS: Record<BudgetCategoryId, LucideIcon> = {
  food: Utensils,
  education: GraduationCap,
  transportation: Bus,
  shopping: ShoppingBag,
  entertainment: Film,
  bills: ReceiptText,
  other: MoreHorizontal,
}

export const BUDGET_BADGE_ICONS: Record<BudgetBadgeId, LucideIcon> = {
  'first-step': Sparkles,
  'budget-architect': ChartPie,
  'goal-setter': Target,
  'first-saver': PiggyBank,
  'goal-crusher': Trophy,
  'budget-scholar': GraduationCap,
  'week-warrior': Flame,
}

export const BUDGET_LESSON_ICONS: Record<BudgetLesson['icon'], LucideIcon> = {
  pie: ChartPie,
  scale: Scale,
  shield: Shield,
  piggy: PiggyBank,
  receipt: Receipt,
}

export const BUDGET_BADGE_TONE_CLASSES: Record<
  string,
  { surface: string; text: string; border: string; glow: string }
> = {
  gold: {
    surface: 'bg-gold/[0.09]',
    text: 'text-champagne',
    border: 'border-gold/20',
    glow: 'bg-gold/10',
  },
  mint: {
    surface: 'bg-emerald-400/[0.07]',
    text: 'text-emerald-300',
    border: 'border-emerald-400/18',
    glow: 'bg-emerald-400/10',
  },
  sky: {
    surface: 'bg-sky-400/[0.07]',
    text: 'text-sky-300',
    border: 'border-sky-400/18',
    glow: 'bg-sky-400/10',
  },
  violet: {
    surface: 'bg-violet-400/[0.07]',
    text: 'text-violet-300',
    border: 'border-violet-400/18',
    glow: 'bg-violet-400/10',
  },
  rose: {
    surface: 'bg-rose-400/[0.07]',
    text: 'text-rose-300',
    border: 'border-rose-400/18',
    glow: 'bg-rose-400/10',
  },
  silver: {
    surface: 'bg-white/[0.04]',
    text: 'text-silver/60',
    border: 'border-white/[0.08]',
    glow: 'bg-white/[0.06]',
  },
}

export const BUDGET_STATUS_META: Record<
  BudgetStatus,
  { label: string; badgeClass: string; barClass: string; textClass: string }
> = {
  safe: {
    label: 'On track',
    badgeClass: 'border-emerald-400/16 bg-emerald-400/[0.055] text-emerald-300/80',
    barClass: 'from-emerald-400 to-emerald-200',
    textClass: 'text-emerald-300',
  },
  near: {
    label: 'Near limit',
    badgeClass: 'border-amber-400/18 bg-amber-400/[0.06] text-amber-300/85',
    barClass: 'from-amber-400 to-champagne',
    textClass: 'text-amber-300',
  },
  over: {
    label: 'Over budget',
    badgeClass: 'border-rose-400/18 bg-rose-400/[0.06] text-rose-300/90',
    barClass: 'from-rose-500 to-rose-300',
    textClass: 'text-rose-300',
  },
  unset: {
    label: 'No limit',
    badgeClass: 'border-white/[0.07] bg-white/[0.03] text-silver/35',
    barClass: 'from-silver/30 to-silver/20',
    textClass: 'text-silver/40',
  },
}

export const BUDGET_CHART_COLORS = {
  income: '#6ee7b7',
  expense: '#fb7185',
  savings: '#f3d27a',
  gold: '#c99532',
  champagne: '#f3d27a',
  grid: 'rgba(255,255,255,0.045)',
  axis: 'rgba(174,184,199,0.34)',
  tooltip: '#081426',
} as const

export const BUDGET_STAT_ICONS = {
  wallet: BadgeCheck,
  income: Sparkles,
  expense: Receipt,
  budget: ChartPie,
  goal: Target,
  award: Award,
  check: CircleCheck,
  book: BookOpen,
} as const
