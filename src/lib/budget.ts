/**
 * Budget Mode engine for MoneyLlama.
 *
 * This is a client-side educational demo. Every value is illustrative, stored
 * in this browser and keyed to the signed-in demo email. Money is kept in
 * integer paise so totals never drift through floating-point arithmetic.
 */

import { useEffect, useRef, useState } from 'react'
import {
  BUDGET_BADGE_BY_ID,
  BUDGET_BADGES,
  BUDGET_CATEGORIES,
  BUDGET_CATEGORY_BY_ID,
  BUDGET_CATEGORY_IDS,
  BUDGET_QUIZ_QUESTIONS,
  BUDGET_REWARDS,
  WEEKLY_CHALLENGE,
  type BudgetBadgeId,
  type BudgetBucket,
  type BudgetCategory,
  type BudgetCategoryId,
  type BudgetCycle,
} from '../data/budget'
import { isDemoEmail } from '../data/demo'

export const BUDGET_STORAGE_PREFIX = 'moneylama.budget.v1'
export const BUDGET_NEAR_LIMIT_RATIO = 0.8
const MAX_TRANSACTION_PAISE = 1_000_000_000 // ₹1,00,00,000
const MAX_GOAL_PAISE = 10_000_000_000 // ₹10,00,00,000

export type BudgetTransactionType = 'income' | 'expense'
export type BudgetStatus = 'unset' | 'safe' | 'near' | 'over'

export interface BudgetTransaction {
  id: string
  type: BudgetTransactionType
  categoryId: BudgetCategoryId
  amountPaise: number
  note: string
  /** Local calendar date in YYYY-MM-DD format. */
  date: string
  createdAt: string
}

export interface TransactionInput {
  type: BudgetTransactionType
  categoryId: BudgetCategoryId
  amountPaise: number
  note: string
  date: string
}

export interface SavingsGoal {
  id: string
  title: string
  targetPaise: number
  savedPaise: number
  /** Local calendar date in YYYY-MM-DD format. */
  deadline: string
  note: string
  createdAt: string
}

export interface GoalInput {
  title: string
  targetPaise: number
  savedPaise: number
  deadline: string
  note: string
}

export type BudgetAllocations = Record<
  BudgetCycle,
  Record<BudgetCategoryId, number>
>

export interface BudgetBadgeAward {
  id: BudgetBadgeId
  awardedAt: string
}

export interface BudgetState {
  version: 1
  ownerKey: string
  activeCycle: BudgetCycle
  allocations: BudgetAllocations
  transactions: BudgetTransaction[]
  goals: SavingsGoal[]
  quizAnswers: Record<string, number>
  badges: BudgetBadgeAward[]
  rewardLedger: Record<string, string>
  pointsEarned: number
  createdAt: string
}

export interface BudgetReward {
  key: string
  label: string
  points: number
  badgeId?: BudgetBadgeId
}

export interface BudgetActionResult {
  ok: boolean
  error?: string
}

export interface DateRange {
  start: string
  end: string
}

export interface BudgetPeriodSummary {
  range: DateRange
  incomePaise: number
  expensePaise: number
  netPaise: number
  savingsRate: number
  transactionCount: number
  expenseCount: number
  byCategory: Record<BudgetCategoryId, number>
}

export interface CategoryBudgetStatus {
  category: BudgetCategory
  budgetPaise: number
  spentPaise: number
  remainingPaise: number
  progressPct: number
  status: BudgetStatus
}

export interface BudgetAlert {
  id: string
  categoryId: BudgetCategoryId
  status: 'near' | 'over'
  title: string
  message: string
}

export interface GoalView extends SavingsGoal {
  progressPct: number
  remainingPaise: number
  daysRemaining: number
  monthsRemaining: number
  requiredMonthlyPaise: number
  requiredWeeklyPaise: number
  status: 'complete' | 'overdue' | 'due-soon' | 'active'
}

export interface GoalsSummary {
  totalTargetPaise: number
  totalSavedPaise: number
  progressPct: number
  requiredMonthlyPaise: number
  completedGoals: number
  activeGoals: number
  overdueGoals: number
}

export interface BudgetSnapshot {
  monthLabel: string
  monthSummary: BudgetPeriodSummary
  previousMonthSummary: BudgetPeriodSummary
  currentCycleSummary: BudgetPeriodSummary
  activeCycleLabel: string
  totalBudgetPaise: number
  spentPaise: number
  remainingPaise: number
  progressPct: number
  status: BudgetStatus
  availableBalancePaise: number
  incomePaise: number
  expensePaise: number
  savingsRate: number
  expenseChangePct: number | null
  categoryStatuses: CategoryBudgetStatus[]
  alerts: BudgetAlert[]
  topCategory: { category: BudgetCategory; amountPaise: number; share: number } | null
  goals: GoalsSummary
  goalViews: GoalView[]
  challenge: WeeklyChallengeProgress
  budgetCount: number
}

export interface BudgetInsight {
  id: string
  tone: 'positive' | 'warning' | 'neutral' | 'tip'
  title: string
  body: string
}

export interface TrendPoint {
  key: string
  label: string
  income: number
  expense: number
  net: number
  savingsRate: number
}

export interface CategoryBreakdownItem {
  category: BudgetCategory
  amountPaise: number
  share: number
}

export interface WeeklyChallengeProgress {
  weekKey: string
  weekLabel: string
  weeklyBudgetPaise: number
  targetPaise: number
  spentPaise: number
  entryCount: number
  eligible: boolean
  claimed: boolean
  progressPct: number
  daysRemaining: number
}

export interface BudgetReport {
  period: BudgetCycle
  label: string
  rangeLabel: string
  current: BudgetPeriodSummary
  previous: BudgetPeriodSummary
  previousLabel: string
  expenseChangePct: number | null
  incomeChangePct: number | null
  trend: TrendPoint[]
  categories: CategoryBreakdownItem[]
}

const DAY_MS = 86_400_000
const shortDateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
})
const monthFormatter = new Intl.DateTimeFormat('en-IN', {
  month: 'short',
})
const monthYearFormatter = new Intl.DateTimeFormat('en-IN', {
  month: 'long',
  year: 'numeric',
})
const dateTimeFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

export function toISODate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseISODate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, (month ?? 1) - 1, day ?? 1)
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

export function startOfWeek(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  const weekday = copy.getDay()
  const distanceFromMonday = (weekday + 6) % 7
  copy.setDate(copy.getDate() - distanceFromMonday)
  return copy
}

export function endOfWeek(date: Date): Date {
  return addDays(startOfWeek(date), 6)
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function addMonths(date: Date, months: number): Date {
  const copy = new Date(date)
  const day = copy.getDate()
  copy.setDate(1)
  copy.setMonth(copy.getMonth() + months)
  const lastDay = new Date(copy.getFullYear(), copy.getMonth() + 1, 0).getDate()
  copy.setDate(Math.min(day, lastDay))
  return copy
}

export function formatShortDate(value: string | Date): string {
  return shortDateFormatter.format(typeof value === 'string' ? parseISODate(value) : value)
}

export function formatDateTime(value: string): string {
  return dateTimeFormatter.format(new Date(value))
}

export function formatDateRange(range: DateRange): string {
  const start = formatShortDate(range.start)
  const end = formatShortDate(range.end)
  return start === end ? start : `${start} – ${end}`
}

export function getMonthLabel(date = new Date()): string {
  return monthYearFormatter.format(date)
}

export function getWeekLabel(date = new Date()): string {
  return formatDateRange({
    start: toISODate(startOfWeek(date)),
    end: toISODate(endOfWeek(date)),
  })
}

export function getWeekKey(date = new Date()): string {
  return toISODate(startOfWeek(date))
}

export function getCurrentMonthRange(now = new Date()): DateRange {
  return {
    start: toISODate(startOfMonth(now)),
    end: toISODate(now),
  }
}

export function getCurrentWeekRange(now = new Date()): DateRange {
  return {
    start: toISODate(startOfWeek(now)),
    end: toISODate(now),
  }
}

export function getCycleRange(cycle: BudgetCycle, now = new Date()): DateRange {
  return cycle === 'monthly' ? getCurrentMonthRange(now) : getCurrentWeekRange(now)
}

function getMonthRange(monthOffset: number, now: Date, complete: boolean): DateRange {
  const base = addMonths(startOfMonth(now), monthOffset)
  return {
    start: toISODate(startOfMonth(base)),
    end: complete
      ? toISODate(endOfMonth(base))
      : monthOffset === 0
        ? toISODate(now)
        : toISODate(endOfMonth(base)),
  }
}

function getWeekRange(weekOffset: number, now: Date, complete: boolean): DateRange {
  const sunday = addDays(startOfWeek(now), weekOffset * 7 + 6)
  const monday = addDays(sunday, -6)
  return {
    start: toISODate(monday),
    end:
      complete || weekOffset < 0
        ? toISODate(sunday)
        : toISODate(now),
  }
}

function isDateInRange(value: string, range: DateRange): boolean {
  return value >= range.start && value <= range.end
}

function isISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = parseISODate(value)
  return !Number.isNaN(parsed.getTime()) && toISODate(parsed) === value
}

function emptyCategoryTotals(): Record<BudgetCategoryId, number> {
  return Object.fromEntries(
    BUDGET_CATEGORY_IDS.map((id) => [id, 0]),
  ) as Record<BudgetCategoryId, number>
}

function sumValues(record: Record<string, number>): number {
  return Object.values(record).reduce((total, value) => total + value, 0)
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function seedDate(now: Date, monthOffset: number, day: number): string {
  const base = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1)
  const lastDay = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate()
  const safeDay =
    monthOffset === 0 ? Math.min(day, now.getDate(), lastDay) : Math.min(day, lastDay)
  return toISODate(new Date(base.getFullYear(), base.getMonth(), safeDay))
}

function defaultAllocations(): BudgetAllocations {
  const monthly = {} as Record<BudgetCategoryId, number>
  const weekly = {} as Record<BudgetCategoryId, number>
  for (const category of BUDGET_CATEGORIES) {
    monthly[category.id] = category.monthlyDefaultPaise
    weekly[category.id] = category.weeklyDefaultPaise
  }
  return { monthly, weekly }
}

function emptyAllocations(): BudgetAllocations {
  const monthly = {} as Record<BudgetCategoryId, number>
  const weekly = {} as Record<BudgetCategoryId, number>
  for (const category of BUDGET_CATEGORIES) {
    monthly[category.id] = 0
    weekly[category.id] = 0
  }
  return { monthly, weekly }
}

interface SeedExpense {
  categoryId: BudgetCategoryId
  amountPaise: number
  note: string
  day: number
}

function buildSeedTransactions(now: Date): BudgetTransaction[] {
  const currentDate = toISODate(now)
  const currentExpenses: SeedExpense[] = [
    { categoryId: 'bills', amountPaise: 800_000, note: 'Monthly rent', day: 1 },
    { categoryId: 'food', amountPaise: 245_000, note: 'Groceries for the week', day: 2 },
    { categoryId: 'transportation', amountPaise: 25_000, note: 'Metro card recharge', day: 3 },
    { categoryId: 'food', amountPaise: 38_000, note: 'Lunch with friends', day: 4 },
    { categoryId: 'education', amountPaise: 149_900, note: 'Online course fee', day: 5 },
    { categoryId: 'bills', amountPaise: 90_000, note: 'Electricity bill', day: 6 },
    { categoryId: 'shopping', amountPaise: 299_900, note: 'Wireless headphones', day: 6 },
    { categoryId: 'food', amountPaise: 128_000, note: 'Groceries and fruit', day: 7 },
    { categoryId: 'transportation', amountPaise: 120_000, note: 'Fuel top-up', day: 9 },
    { categoryId: 'bills', amountPaise: 79_900, note: 'Home internet', day: 10 },
    { categoryId: 'food', amountPaise: 86_000, note: 'Dinner delivery', day: 11 },
    { categoryId: 'entertainment', amountPaise: 48_000, note: 'Movie tickets', day: 12 },
    { categoryId: 'shopping', amountPaise: 249_900, note: 'Running shoes', day: 14 },
    { categoryId: 'education', amountPaise: 69_900, note: 'Budgeting workbook', day: 15 },
    { categoryId: 'other', amountPaise: 20_000, note: 'Birthday gift', day: 16 },
    { categoryId: 'food', amountPaise: 212_000, note: 'Monthly grocery run', day: 17 },
    { categoryId: 'bills', amountPaise: 34_900, note: 'Phone plan', day: 18 },
    { categoryId: 'transportation', amountPaise: 38_000, note: 'Cab to station', day: 19 },
    { categoryId: 'entertainment', amountPaise: 120_000, note: 'Weekend concert', day: 20 },
    { categoryId: 'food', amountPaise: 32_000, note: 'Coffee and snacks', day: 22 },
    { categoryId: 'shopping', amountPaise: 89_900, note: 'Everyday t-shirt', day: 24 },
    { categoryId: 'other', amountPaise: 45_000, note: 'Household repairs', day: 25 },
    { categoryId: 'food', amountPaise: 24_000, note: 'Evening snacks', day: 26 },
  ]

  const history: Array<{
    offset: number
    sideIncomePaise: number
    expenses: Record<BudgetCategoryId, number>
  }> = [
    {
      offset: -1,
      sideIncomePaise: 300_000,
      expenses: {
        food: 603_000,
        education: 99_900,
        transportation: 174_000,
        shopping: 389_800,
        entertainment: 160_000,
        bills: 1_002_800,
        other: 130_000,
      },
    },
    {
      offset: -2,
      sideIncomePaise: 250_000,
      expenses: {
        food: 560_000,
        education: 120_000,
        transportation: 145_000,
        shopping: 229_900,
        entertainment: 135_000,
        bills: 988_700,
        other: 85_000,
      },
    },
    {
      offset: -3,
      sideIncomePaise: 0,
      expenses: {
        food: 528_000,
        education: 80_000,
        transportation: 162_000,
        shopping: 189_900,
        entertainment: 91_000,
        bills: 975_000,
        other: 115_000,
      },
    },
    {
      offset: -4,
      sideIncomePaise: 180_000,
      expenses: {
        food: 590_000,
        education: 0,
        transportation: 210_000,
        shopping: 319_900,
        entertainment: 142_000,
        bills: 962_000,
        other: 92_000,
      },
    },
    {
      offset: -5,
      sideIncomePaise: 0,
      expenses: {
        food: 515_000,
        education: 150_000,
        transportation: 138_000,
        shopping: 159_900,
        entertainment: 118_000,
        bills: 951_000,
        other: 76_000,
      },
    },
  ]

  const transactions: BudgetTransaction[] = []
  const push = (
    monthOffset: number,
    day: number,
    type: BudgetTransactionType,
    categoryId: BudgetCategoryId,
    amountPaise: number,
    note: string,
    idSuffix: string,
  ) => {
    const date = seedDate(now, monthOffset, day)
    transactions.push({
      id: `seed-${idSuffix}-${monthOffset}`,
      type,
      categoryId,
      amountPaise,
      note,
      date,
      createdAt: `${date}T${type === 'income' ? '09:10' : '18:30'}:00`,
    })
  }

  push(0, 1, 'income', 'other', 3_500_000, 'Monthly salary', 'salary')
  push(0, 10, 'income', 'other', 450_000, 'Freelance project', 'freelance')

  currentExpenses.forEach((expense, index) => {
    push(
      0,
      expense.day,
      'expense',
      expense.categoryId,
      expense.amountPaise,
      expense.note,
      `current-${index}`,
    )
  })

  // A couple of recent entries keep the weekly report populated even early in
  // a month. They are still illustrative seeded data.
  transactions.push(
    {
      id: 'seed-recent-food',
      type: 'expense',
      categoryId: 'food',
      amountPaise: 18_000,
      note: 'Chai and snacks',
      date: currentDate,
      createdAt: `${currentDate}T17:20:00`,
    },
    {
      id: 'seed-recent-transport',
      type: 'expense',
      categoryId: 'transportation',
      amountPaise: 9_500,
      note: 'Auto to campus',
      date: toISODate(addDays(now, -1)),
      createdAt: `${toISODate(addDays(now, -1))}T08:40:00`,
    },
    {
      id: 'seed-recent-fun',
      type: 'expense',
      categoryId: 'entertainment',
      amountPaise: 14_900,
      note: 'Study playlist subscription',
      date: toISODate(addDays(now, -2)),
      createdAt: `${toISODate(addDays(now, -2))}T20:15:00`,
    },
  )

  const dayMap: Record<BudgetCategoryId, number> = {
    food: 3,
    education: 7,
    transportation: 11,
    shopping: 16,
    entertainment: 21,
    bills: 5,
    other: 25,
  }

  for (const month of history) {
    push(month.offset, 1, 'income', 'other', 3_500_000, 'Monthly salary', 'salary')
    if (month.sideIncomePaise > 0) {
      push(
        month.offset,
        12,
        'income',
        'other',
        month.sideIncomePaise,
        'Side project income',
        'side-income',
      )
    }
    for (const categoryId of BUDGET_CATEGORY_IDS) {
      const amountPaise = month.expenses[categoryId]
      if (amountPaise <= 0) continue
      push(
        month.offset,
        dayMap[categoryId],
        'expense',
        categoryId,
        amountPaise,
        BUDGET_CATEGORY_BY_ID[categoryId].label,
        `history-${categoryId}`,
      )
    }
  }

  return transactions
}

function buildSeedGoals(now: Date): SavingsGoal[] {
  const deadline = (months: number, day: number) => {
    const target = addMonths(now, months)
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
    target.setDate(Math.min(day, lastDay))
    return toISODate(target)
  }

  return [
    {
      id: 'seed-goal-emergency',
      title: 'Emergency fund',
      targetPaise: 10_000_000,
      savedPaise: 3_400_000,
      deadline: deadline(8, 28),
      note: 'A calm three-month cushion for essential expenses.',
      createdAt: new Date(now.getTime() - 120 * DAY_MS).toISOString(),
    },
    {
      id: 'seed-goal-laptop',
      title: 'New laptop',
      targetPaise: 6_500_000,
      savedPaise: 1_850_000,
      deadline: deadline(5, 15),
      note: 'A lighter machine for classes and design work.',
      createdAt: new Date(now.getTime() - 75 * DAY_MS).toISOString(),
    },
    {
      id: 'seed-goal-course',
      title: 'Design course',
      targetPaise: 2_400_000,
      savedPaise: 950_000,
      deadline: deadline(3, 10),
      note: 'Six-week UI design intensive.',
      createdAt: new Date(now.getTime() - 42 * DAY_MS).toISOString(),
    },
  ]
}

export function createInitialBudgetState(ownerKey: string, now = new Date()): BudgetState {
  const isDemo = isDemoEmail(ownerKey)

  return {
    version: 1,
    ownerKey,
    activeCycle: 'monthly',
    allocations: isDemo ? defaultAllocations() : emptyAllocations(),
    transactions: isDemo ? buildSeedTransactions(now) : [],
    goals: isDemo ? buildSeedGoals(now) : [],
    quizAnswers: {},
    badges: [],
    rewardLedger: {},
    pointsEarned: 0,
    createdAt: now.toISOString(),
  }
}

function getStorageKey(ownerKey: string): string {
  return `${BUDGET_STORAGE_PREFIX}.${encodeURIComponent(ownerKey.trim().toLowerCase())}`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isCategoryId(value: unknown): value is BudgetCategoryId {
  return typeof value === 'string' && BUDGET_CATEGORY_IDS.includes(value as BudgetCategoryId)
}

function isTransactionType(value: unknown): value is BudgetTransactionType {
  return value === 'income' || value === 'expense'
}

function isBudgetCycle(value: unknown): value is BudgetCycle {
  return value === 'monthly' || value === 'weekly'
}

function sanitizeTransaction(value: unknown): BudgetTransaction | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (!isTransactionType(value.type)) return null
  if (!isCategoryId(value.categoryId)) return null
  if (!isPositiveInteger(value.amountPaise)) return null
  if (typeof value.note !== 'string') return null
  if (typeof value.date !== 'string' || !isISODate(value.date)) return null
  const createdAt =
    typeof value.createdAt === 'string' && !Number.isNaN(new Date(value.createdAt).getTime())
      ? value.createdAt
      : `${value.date}T12:00:00`
  return {
    id: value.id,
    type: value.type,
    categoryId: value.categoryId,
    amountPaise: value.amountPaise,
    note: value.note.slice(0, 100),
    date: value.date,
    createdAt,
  }
}

function sanitizeGoal(value: unknown): SavingsGoal | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (typeof value.title !== 'string' || value.title.trim().length === 0) return null
  if (!isPositiveInteger(value.targetPaise)) return null
  if (!isNonNegativeInteger(value.savedPaise)) return null
  if (typeof value.deadline !== 'string' || !isISODate(value.deadline)) return null
  const createdAt =
    typeof value.createdAt === 'string' && !Number.isNaN(new Date(value.createdAt).getTime())
      ? value.createdAt
      : new Date().toISOString()
  return {
    id: value.id,
    title: value.title.slice(0, 60),
    targetPaise: Math.min(value.targetPaise, MAX_GOAL_PAISE),
    savedPaise: Math.min(value.savedPaise, value.targetPaise, MAX_GOAL_PAISE),
    deadline: value.deadline,
    note: typeof value.note === 'string' ? value.note.slice(0, 120) : '',
    createdAt,
  }
}

function sanitizeAllocations(
  value: unknown,
  fallbackAllocations: BudgetAllocations = defaultAllocations(),
): BudgetAllocations {
  if (!isRecord(value)) return fallbackAllocations

  const result = {} as BudgetAllocations
  for (const cycle of ['monthly', 'weekly'] as const) {
    const source = value[cycle]
    const record = {} as Record<BudgetCategoryId, number>
    for (const categoryId of BUDGET_CATEGORY_IDS) {
      const candidate = isRecord(source) ? source[categoryId] : undefined
      record[categoryId] = isNonNegativeInteger(candidate)
        ? Math.min(candidate, MAX_TRANSACTION_PAISE)
        : fallbackAllocations[cycle][categoryId]
    }
    result[cycle] = record
  }
  return result
}

function isLegacySeedBudgetState(state: BudgetState): boolean {
  if (isDemoEmail(state.ownerKey)) return false
  if (state.transactions.length === 0 && state.goals.length === 0) return false

  return (
    state.transactions.every((transaction) => transaction.id.startsWith('seed-')) &&
    state.goals.every((goal) => goal.id.startsWith('seed-'))
  )
}

export function loadBudgetState(ownerKey: string): BudgetState {
  const fallback = createInitialBudgetState(ownerKey)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(getStorageKey(ownerKey))
    if (!raw) return fallback

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1) return fallback
    if (parsed.ownerKey !== ownerKey) return fallback
    if (typeof parsed.createdAt !== 'string') return fallback

    const transactions = Array.isArray(parsed.transactions)
      ? parsed.transactions
          .map(sanitizeTransaction)
          .filter((transaction): transaction is BudgetTransaction => Boolean(transaction))
      : fallback.transactions

    const goals = Array.isArray(parsed.goals)
      ? parsed.goals
          .map(sanitizeGoal)
          .filter((goal): goal is SavingsGoal => Boolean(goal))
      : fallback.goals

    const quizAnswers: Record<string, number> = {}
    if (isRecord(parsed.quizAnswers)) {
      for (const question of BUDGET_QUIZ_QUESTIONS) {
        const answer = parsed.quizAnswers[question.id]
        if (
          Number.isInteger(answer) &&
          (answer as number) >= 0 &&
          (answer as number) < question.options.length
        ) {
          quizAnswers[question.id] = answer as number
        }
      }
    }

    const badges: BudgetBadgeAward[] = []
    if (Array.isArray(parsed.badges)) {
      const seen = new Set<BudgetBadgeId>()
      for (const entry of parsed.badges) {
        if (!isRecord(entry)) continue
        const id = entry.id
        if (typeof id !== 'string' || !(id in BUDGET_BADGE_BY_ID)) continue
        if (seen.has(id as BudgetBadgeId)) continue
        seen.add(id as BudgetBadgeId)
        badges.push({
          id: id as BudgetBadgeId,
          awardedAt:
            typeof entry.awardedAt === 'string' &&
            !Number.isNaN(new Date(entry.awardedAt).getTime())
              ? entry.awardedAt
              : new Date().toISOString(),
        })
      }
    }

    const rewardLedger: Record<string, string> = {}
    if (isRecord(parsed.rewardLedger)) {
      for (const [key, value] of Object.entries(parsed.rewardLedger)) {
        if (typeof value === 'string') rewardLedger[key] = value
      }
    }

    const state: BudgetState = {
      version: 1,
      ownerKey,
      activeCycle: isBudgetCycle(parsed.activeCycle) ? parsed.activeCycle : 'monthly',
      allocations: sanitizeAllocations(parsed.allocations, fallback.allocations),
      transactions,
      goals,
      quizAnswers,
      badges,
      rewardLedger,
      pointsEarned: isNonNegativeInteger(parsed.pointsEarned) ? parsed.pointsEarned : 0,
      createdAt: parsed.createdAt,
    }

    // Accounts created before this change may still hold untouched demo seeds.
    return isLegacySeedBudgetState(state) ? fallback : state
  } catch {
    return fallback
  }
}

function persistBudgetState(state: BudgetState) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getStorageKey(state.ownerKey), JSON.stringify(state))
  } catch {
    // The dashboard stays usable for this session if storage is unavailable.
  }
}

export function summariseRange(
  transactions: BudgetTransaction[],
  range: DateRange,
): BudgetPeriodSummary {
  const byCategory = emptyCategoryTotals()
  let incomePaise = 0
  let expensePaise = 0
  let transactionCount = 0
  let expenseCount = 0

  for (const transaction of transactions) {
    if (!isDateInRange(transaction.date, range)) continue
    transactionCount += 1
    if (transaction.type === 'income') {
      incomePaise += transaction.amountPaise
    } else {
      expensePaise += transaction.amountPaise
      expenseCount += 1
      byCategory[transaction.categoryId] += transaction.amountPaise
    }
  }

  const netPaise = incomePaise - expensePaise
  return {
    range,
    incomePaise,
    expensePaise,
    netPaise,
    savingsRate: incomePaise > 0 ? (netPaise / incomePaise) * 100 : 0,
    transactionCount,
    expenseCount,
    byCategory,
  }
}

export function getGoalViews(goals: SavingsGoal[], now = new Date()): GoalView[] {
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  const todayTime = today.getTime()

  return goals
    .map((goal) => {
      const deadline = parseISODate(goal.deadline)
      deadline.setHours(0, 0, 0, 0)
      const daysRemaining = Math.ceil((deadline.getTime() - todayTime) / DAY_MS)
      const monthsRemaining = Math.max(0, Math.ceil(daysRemaining / 30.44))
      const remainingPaise = Math.max(0, goal.targetPaise - goal.savedPaise)
      const progressPct =
        goal.targetPaise === 0
          ? 0
          : Math.min(100, (goal.savedPaise / goal.targetPaise) * 100)
      const complete = goal.savedPaise >= goal.targetPaise
      return {
        ...goal,
        progressPct,
        remainingPaise,
        daysRemaining,
        monthsRemaining,
        requiredMonthlyPaise:
          complete || monthsRemaining <= 0
            ? 0
            : Math.ceil(remainingPaise / monthsRemaining),
        requiredWeeklyPaise:
          complete || daysRemaining <= 0
            ? 0
            : Math.ceil(remainingPaise / Math.ceil(daysRemaining / 7)),
        status: complete
          ? ('complete' as const)
          : daysRemaining < 0
            ? ('overdue' as const)
            : daysRemaining <= 30
              ? ('due-soon' as const)
              : ('active' as const),
      }
    })
    .sort((a, b) => {
      if (a.status === 'complete' && b.status !== 'complete') return 1
      if (b.status === 'complete' && a.status !== 'complete') return -1
      return a.deadline.localeCompare(b.deadline)
    })
}

export function getGoalsSummary(goalViews: GoalView[]): GoalsSummary {
  const totalTargetPaise = goalViews.reduce((total, goal) => total + goal.targetPaise, 0)
  const totalSavedPaise = goalViews.reduce(
    (total, goal) => total + Math.min(goal.savedPaise, goal.targetPaise),
    0,
  )
  return {
    totalTargetPaise,
    totalSavedPaise,
    progressPct:
      totalTargetPaise > 0 ? Math.min(100, (totalSavedPaise / totalTargetPaise) * 100) : 0,
    requiredMonthlyPaise: goalViews.reduce(
      (total, goal) => total + goal.requiredMonthlyPaise,
      0,
    ),
    completedGoals: goalViews.filter((goal) => goal.status === 'complete').length,
    activeGoals: goalViews.filter((goal) => goal.status !== 'complete').length,
    overdueGoals: goalViews.filter((goal) => goal.status === 'overdue').length,
  }
}

function statusFor(spentPaise: number, budgetPaise: number): BudgetStatus {
  if (budgetPaise <= 0) return spentPaise > 0 ? 'over' : 'unset'
  const ratio = spentPaise / budgetPaise
  if (ratio > 1) return 'over'
  if (ratio >= BUDGET_NEAR_LIMIT_RATIO) return 'near'
  return 'safe'
}

export function getCategoryStatuses(
  state: BudgetState,
  now = new Date(),
): CategoryBudgetStatus[] {
  const range = getCycleRange(state.activeCycle, now)
  const summary = summariseRange(state.transactions, range)
  return BUDGET_CATEGORIES.map((category) => {
    const budgetPaise = state.allocations[state.activeCycle][category.id]
    const spentPaise = summary.byCategory[category.id]
    return {
      category,
      budgetPaise,
      spentPaise,
      remainingPaise: budgetPaise - spentPaise,
      progressPct: budgetPaise > 0 ? (spentPaise / budgetPaise) * 100 : spentPaise > 0 ? 100 : 0,
      status: statusFor(spentPaise, budgetPaise),
    }
  })
}

export function getBudgetAlerts(
  state: BudgetState,
  now = new Date(),
): BudgetAlert[] {
  const cycleLabel = state.activeCycle === 'monthly' ? 'monthly' : 'weekly'
  return getCategoryStatuses(state, now)
    .filter((item) => item.status === 'near' || item.status === 'over')
    .map((item) => {
      if (item.status === 'over') {
        return {
          id: `${item.category.id}-over`,
          categoryId: item.category.id,
          status: 'over' as const,
          title: `${item.category.label} is over budget`,
          message: `${formatINRValue(Math.abs(item.remainingPaise))} beyond your ${cycleLabel} limit. Rebalance the plan or pause this category.`,
        }
      }
      return {
        id: `${item.category.id}-near`,
        categoryId: item.category.id,
        status: 'near' as const,
        title: `${item.category.label} is nearing its limit`,
        message: `${Math.round(item.progressPct)}% used with ${formatINRValue(Math.max(0, item.remainingPaise))} left in your ${cycleLabel} budget.`,
      }
    })
}

function formatINRValue(valuePaise: number): string {
  const rupees = Math.round(valuePaise / 100)
  return `₹${new Intl.NumberFormat('en-IN').format(rupees)}`
}

export function getWeeklyChallengeProgress(
  state: BudgetState,
  now = new Date(),
): WeeklyChallengeProgress {
  const range = getCurrentWeekRange(now)
  const summary = summariseRange(state.transactions, range)
  const weeklyBudgetPaise = sumValues(state.allocations.weekly)
  const targetPaise = Math.round(weeklyBudgetPaise * WEEKLY_CHALLENGE.targetRatio)
  const weekKey = getWeekKey(now)
  const claimed = Boolean(state.rewardLedger[`weekly:${weekKey}`])
  const eligible =
    weeklyBudgetPaise > 0 &&
    summary.expenseCount >= WEEKLY_CHALLENGE.minimumEntries &&
    summary.expensePaise <= targetPaise
  const weekdayIndex = (now.getDay() + 6) % 7
  return {
    weekKey,
    weekLabel: getWeekLabel(now),
    weeklyBudgetPaise,
    targetPaise,
    spentPaise: summary.expensePaise,
    entryCount: summary.expenseCount,
    eligible,
    claimed,
    progressPct:
      targetPaise > 0 ? Math.min(100, (summary.expensePaise / targetPaise) * 100) : 0,
    daysRemaining: 6 - weekdayIndex,
  }
}

export function getBudgetSnapshot(state: BudgetState, now = new Date()): BudgetSnapshot {
  const monthRange = getCurrentMonthRange(now)
  const monthSummary = summariseRange(state.transactions, monthRange)
  const previousMonthSummary = summariseRange(
    state.transactions,
    getMonthRange(-1, now, true),
  )
  const currentCycleSummary = summariseRange(
    state.transactions,
    getCycleRange(state.activeCycle, now),
  )
  const categoryStatuses = getCategoryStatuses(state, now)
  const alerts = getBudgetAlerts(state, now)
  const totalBudgetPaise = sumValues(state.allocations[state.activeCycle])
  const spentPaise = currentCycleSummary.expensePaise
  const remainingPaise = totalBudgetPaise - spentPaise
  const progressPct =
    totalBudgetPaise > 0 ? (spentPaise / totalBudgetPaise) * 100 : spentPaise > 0 ? 100 : 0
  const goalViews = getGoalViews(state.goals, now)
  const goals = getGoalsSummary(goalViews)
  const topCategoryEntry = (
    Object.entries(monthSummary.byCategory) as Array<[BudgetCategoryId, number]>
  )
    .filter(([, amountPaise]) => amountPaise > 0)
    .sort((a, b) => b[1] - a[1])[0]
  const topCategory =
    topCategoryEntry && monthSummary.expensePaise > 0
      ? {
          category: BUDGET_CATEGORY_BY_ID[topCategoryEntry[0]],
          amountPaise: topCategoryEntry[1],
          share: (topCategoryEntry[1] / monthSummary.expensePaise) * 100,
        }
      : null

  return {
    monthLabel: getMonthLabel(now),
    monthSummary,
    previousMonthSummary,
    currentCycleSummary,
    activeCycleLabel: state.activeCycle === 'monthly' ? 'monthly' : 'weekly',
    totalBudgetPaise,
    spentPaise,
    remainingPaise,
    progressPct,
    status: statusFor(spentPaise, totalBudgetPaise),
    availableBalancePaise: monthSummary.incomePaise - monthSummary.expensePaise,
    incomePaise: monthSummary.incomePaise,
    expensePaise: monthSummary.expensePaise,
    savingsRate: monthSummary.savingsRate,
    expenseChangePct:
      previousMonthSummary.expensePaise > 0
        ? ((monthSummary.expensePaise - previousMonthSummary.expensePaise) /
            previousMonthSummary.expensePaise) *
          100
        : null,
    categoryStatuses,
    alerts,
    topCategory,
    goals,
    goalViews,
    challenge: getWeeklyChallengeProgress(state, now),
    budgetCount: BUDGET_CATEGORY_IDS.filter(
      (id) => state.allocations[state.activeCycle][id] > 0,
    ).length,
  }
}

export function getBudgetInsights(
  snapshot: BudgetSnapshot,
  now = new Date(),
): BudgetInsight[] {
  const insights: BudgetInsight[] = []
  const dim = now.toLocaleDateString('en-IN', { month: 'long' })
  const top = snapshot.topCategory

  if (top) {
    insights.push({
      id: 'top-category',
      tone: 'neutral',
      title: `${top.category.label} leads your spending`,
      body: `${formatINRValue(top.amountPaise)} — about ${Math.round(top.share)}% of ${dim} expenses. ${top.category.id === 'shopping' ? 'Try a 48-hour pause before non-essential purchases.' : top.category.id === 'food' ? 'Planning a few meals ahead can trim the small, frequent spends.' : 'A weekly check-in will keep this category from creeping up.'}`,
    })
  }

  const over = snapshot.alerts.find((alert) => alert.status === 'over')
  if (over) {
    insights.push({
      id: 'over-budget',
      tone: 'warning',
      title: over.title,
      body: `${over.message} Move money from a category with room, or slow this one down for the rest of the ${snapshot.activeCycleLabel} cycle.`,
    })
  } else if (snapshot.alerts[0]) {
    insights.push({
      id: 'near-budget',
      tone: 'warning',
      title: snapshot.alerts[0].title,
      body: `${snapshot.alerts[0].message} A small adjustment now is easier than a month-end surprise.`,
    })
  }

  if (snapshot.expenseChangePct !== null) {
    const change = snapshot.expenseChangePct
    insights.push({
      id: 'month-comparison',
      tone: change > 10 ? 'warning' : change < -5 ? 'positive' : 'neutral',
      title:
        change > 0
          ? `Spending is ${Math.round(change)}% higher than last month`
          : change < 0
            ? `Spending is ${Math.round(Math.abs(change))}% lower than last month`
            : 'Spending is level with last month',
      body: `${formatINRValue(snapshot.expensePaise)} this month versus ${formatINRValue(snapshot.previousMonthSummary.expensePaise)} last month. ${
        change > 0
          ? 'Check which categories grew before they become the new normal.'
          : 'Keep the habit that made the difference.'
      }`,
    })
  }

  if (snapshot.goals.activeGoals > 0) {
    const surplus = snapshot.monthSummary.netPaise
    const required = snapshot.goals.requiredMonthlyPaise
    insights.push({
      id: 'goal-commitment',
      tone: required > surplus ? 'warning' : 'positive',
      title:
        required > surplus
          ? 'Your goal plan needs a little more room'
          : 'Your goals fit your current surplus',
      body: `Your active goals need about ${formatINRValue(required)} a month. This month's surplus is ${formatINRValue(Math.max(0, surplus))}. ${
        required > surplus
          ? 'Stretch a deadline or reduce a target rather than relying on future willpower.'
          : 'Automating even part of this on income day will keep the plan moving.'
      }`,
    })
  }

  if (insights.length < 4) {
    insights.push({
      id: 'savings-rate',
      tone: snapshot.savingsRate >= 20 ? 'positive' : 'tip',
      title:
        snapshot.savingsRate >= 20
          ? `A ${Math.round(snapshot.savingsRate)}% savings rate is a strong habit`
          : 'A small automatic saving beats a perfect plan',
      body:
        snapshot.savingsRate >= 20
          ? 'You are keeping more than a fifth of income. Protect that habit before increasing wants.'
          : 'Start with a repeatable amount on income day, even ₹500. Consistency matters more than size at the beginning.',
    })
  }

  return insights.slice(0, 4)
}

export function getMonthlyTrend(
  transactions: BudgetTransaction[],
  count = 6,
  now = new Date(),
): TrendPoint[] {
  const points: TrendPoint[] = []
  for (let offset = -(count - 1); offset <= 0; offset += 1) {
    const base = addMonths(startOfMonth(now), offset)
    const summary = summariseRange(
      transactions,
      getMonthRange(offset, now, offset !== 0),
    )
    points.push({
      key: toISODate(startOfMonth(base)),
      label: monthFormatter.format(base),
      income: summary.incomePaise / 100,
      expense: summary.expensePaise / 100,
      net: summary.netPaise / 100,
      savingsRate: summary.savingsRate,
    })
  }
  return points
}

export function getWeeklyTrend(
  transactions: BudgetTransaction[],
  count = 6,
  now = new Date(),
): TrendPoint[] {
  const points: TrendPoint[] = []
  for (let offset = -(count - 1); offset <= 0; offset += 1) {
    const range = getWeekRange(offset, now, offset !== 0)
    const summary = summariseRange(transactions, range)
    const monday = parseISODate(range.start)
    points.push({
      key: range.start,
      label: offset === 0 ? 'This week' : formatShortDate(monday),
      income: summary.incomePaise / 100,
      expense: summary.expensePaise / 100,
      net: summary.netPaise / 100,
      savingsRate: summary.savingsRate,
    })
  }
  return points
}

export function getCategoryBreakdown(
  summary: BudgetPeriodSummary,
): CategoryBreakdownItem[] {
  const total = summary.expensePaise
  return BUDGET_CATEGORIES.map((category) => {
    const amountPaise = summary.byCategory[category.id]
    return {
      category,
      amountPaise,
      share: total > 0 ? (amountPaise / total) * 100 : 0,
    }
  })
    .filter((item) => item.amountPaise > 0)
    .sort((a, b) => b.amountPaise - a.amountPaise)
}

export function getBudgetReport(
  state: BudgetState,
  period: BudgetCycle,
  now = new Date(),
): BudgetReport {
  if (period === 'weekly') {
    const currentRange = getCurrentWeekRange(now)
    const previousRange = getWeekRange(-1, now, true)
    const current = summariseRange(state.transactions, currentRange)
    const previous = summariseRange(state.transactions, previousRange)
    return {
      period,
      label: 'Weekly report',
      rangeLabel: formatDateRange(currentRange),
      current,
      previous,
      previousLabel: formatDateRange(previousRange),
      expenseChangePct:
        previous.expensePaise > 0
          ? ((current.expensePaise - previous.expensePaise) / previous.expensePaise) * 100
          : null,
      incomeChangePct:
        previous.incomePaise > 0
          ? ((current.incomePaise - previous.incomePaise) / previous.incomePaise) * 100
          : null,
      trend: getWeeklyTrend(state.transactions, 6, now),
      categories: getCategoryBreakdown(current),
    }
  }

  const currentRange = getCurrentMonthRange(now)
  const previousRange = getMonthRange(-1, now, true)
  const current = summariseRange(state.transactions, currentRange)
  const previous = summariseRange(state.transactions, previousRange)
  return {
    period,
    label: 'Monthly report',
    rangeLabel: getMonthLabel(now),
    current,
    previous,
    previousLabel: getMonthLabel(addMonths(now, -1)),
    expenseChangePct:
      previous.expensePaise > 0
        ? ((current.expensePaise - previous.expensePaise) / previous.expensePaise) * 100
        : null,
    incomeChangePct:
      previous.incomePaise > 0
        ? ((current.incomePaise - previous.incomePaise) / previous.incomePaise) * 100
        : null,
    trend: getMonthlyTrend(state.transactions, 6, now),
    categories: getCategoryBreakdown(current),
  }
}

export function getGoalDeadlineInputMin(now = new Date()): string {
  return toISODate(now)
}

function validateTransactionInput(input: TransactionInput, now: Date): string | null {
  if (!isTransactionType(input.type)) return 'Choose income or expense.'
  if (!isCategoryId(input.categoryId)) return 'Choose a valid category.'
  if (
    !Number.isInteger(input.amountPaise) ||
    input.amountPaise <= 0 ||
    input.amountPaise > MAX_TRANSACTION_PAISE
  ) {
    return 'Enter an amount greater than zero.'
  }
  if (!isISODate(input.date)) return 'Choose a valid date.'
  if (input.date > toISODate(now)) return 'Future-dated entries are not supported in this demo.'
  if (input.note.trim().length === 0) return 'Add a short note so the entry is easy to recognise.'
  return null
}

function validateGoalInput(input: GoalInput): string | null {
  if (input.title.trim().length === 0) return 'Give your goal a name.'
  if (input.title.trim().length > 60) return 'Keep the goal name under 60 characters.'
  if (
    !Number.isInteger(input.targetPaise) ||
    input.targetPaise <= 0 ||
    input.targetPaise > MAX_GOAL_PAISE
  ) {
    return 'Enter a target amount greater than zero.'
  }
  if (
    !Number.isInteger(input.savedPaise) ||
    input.savedPaise < 0 ||
    input.savedPaise > input.targetPaise
  ) {
    return 'Saved amount must be between zero and the target.'
  }
  if (!isISODate(input.deadline)) return 'Choose a valid deadline.'
  return null
}

function applyReward(
  state: BudgetState,
  key: string,
  points: number,
  label: string,
  badgeId: BudgetBadgeId | undefined,
  now: Date,
): { state: BudgetState; reward: BudgetReward | null } {
  if (state.rewardLedger[key]) return { state, reward: null }

  const awardedAt = now.toISOString()
  const badges =
    badgeId && !state.badges.some((badge) => badge.id === badgeId)
      ? [...state.badges, { id: badgeId, awardedAt }]
      : state.badges

  return {
    state: {
      ...state,
      badges,
      rewardLedger: { ...state.rewardLedger, [key]: awardedAt },
      pointsEarned: state.pointsEarned + points,
    },
    reward: { key, label, points, badgeId },
  }
}

function applyGoalCompletionReward(
  state: BudgetState,
  goal: SavingsGoal,
  now: Date,
): { state: BudgetState; reward: BudgetReward | null } {
  if (goal.savedPaise < goal.targetPaise) return { state, reward: null }
  return applyReward(
    state,
    `goal-complete:${goal.id}`,
    BUDGET_REWARDS.goalCompleted,
    'Goal Crusher',
    'goal-crusher',
    now,
  )
}

function sanitizeAllocationInput(
  input: Record<BudgetCategoryId, number>,
): Record<BudgetCategoryId, number> | null {
  const next = {} as Record<BudgetCategoryId, number>
  for (const categoryId of BUDGET_CATEGORY_IDS) {
    const value = input[categoryId]
    if (!isNonNegativeInteger(value) || value > MAX_TRANSACTION_PAISE) return null
    next[categoryId] = value
  }
  return next
}

export function useBudget(
  ownerKey: string,
  onReward?: (rewards: BudgetReward[]) => void,
) {
  const [state, setState] = useState<BudgetState>(() => loadBudgetState(ownerKey))
  const stateRef = useRef(state)
  const rewardCallbackRef = useRef(onReward)

  useEffect(() => {
    rewardCallbackRef.current = onReward
  }, [onReward])

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    if (state.ownerKey !== ownerKey) {
      const next = loadBudgetState(ownerKey)
      stateRef.current = next
      setState(next)
      persistBudgetState(next)
      return
    }
    persistBudgetState(state)
  }, [state, ownerKey])

  const commit = (
    nextState: BudgetState,
    rewards: Array<BudgetReward | null>,
  ) => {
    const filtered = rewards.filter((reward): reward is BudgetReward => Boolean(reward))
    stateRef.current = nextState
    setState(nextState)
    persistBudgetState(nextState)
    if (filtered.length > 0) rewardCallbackRef.current?.(filtered)
  }

  const addTransaction = (input: TransactionInput): BudgetActionResult => {
    const current = stateRef.current
    const now = new Date()
    const error = validateTransactionInput(input, now)
    if (error) return { ok: false, error }

    const transaction: BudgetTransaction = {
      id: createId('tx'),
      type: input.type,
      categoryId: input.categoryId,
      amountPaise: input.amountPaise,
      note: input.note.trim().slice(0, 100),
      date: input.date,
      createdAt: now.toISOString(),
    }
    let next: BudgetState = {
      ...current,
      transactions: [...current.transactions, transaction],
    }
    const rewarded = applyReward(
      next,
      'first-entry',
      BUDGET_REWARDS.firstEntry,
      'First Step',
      'first-step',
      now,
    )
    next = rewarded.state
    commit(next, [rewarded.reward])
    return { ok: true }
  }

  const updateTransaction = (
    id: string,
    input: TransactionInput,
  ): BudgetActionResult => {
    const current = stateRef.current
    const now = new Date()
    const error = validateTransactionInput(input, now)
    if (error) return { ok: false, error }
    const existing = current.transactions.find((transaction) => transaction.id === id)
    if (!existing) return { ok: false, error: 'That entry no longer exists.' }

    const next: BudgetState = {
      ...current,
      transactions: current.transactions.map((transaction) =>
        transaction.id === id
          ? {
              ...transaction,
              type: input.type,
              categoryId: input.categoryId,
              amountPaise: input.amountPaise,
              note: input.note.trim().slice(0, 100),
              date: input.date,
            }
          : transaction,
      ),
    }
    commit(next, [])
    return { ok: true }
  }

  const deleteTransaction = (id: string): BudgetActionResult => {
    const current = stateRef.current
    if (!current.transactions.some((transaction) => transaction.id === id)) {
      return { ok: false, error: 'That entry no longer exists.' }
    }
    commit(
      {
        ...current,
        transactions: current.transactions.filter(
          (transaction) => transaction.id !== id,
        ),
      },
      [],
    )
    return { ok: true }
  }

  const saveAllocations = (
    cycle: BudgetCycle,
    input: Record<BudgetCategoryId, number>,
  ): BudgetActionResult => {
    const nextValues = sanitizeAllocationInput(input)
    if (!nextValues) return { ok: false, error: 'Budget limits must be valid amounts.' }

    const current = stateRef.current
    let next: BudgetState = {
      ...current,
      allocations: {
        ...current.allocations,
        [cycle]: nextValues,
      },
    }

    const allBudgeted = BUDGET_CATEGORY_IDS.every((id) => nextValues[id] > 0)
    const rewarded = allBudgeted
      ? applyReward(
          next,
          'budget-architect',
          BUDGET_REWARDS.budgetArchitect,
          'Budget Architect',
          'budget-architect',
          new Date(),
        )
      : { state: next, reward: null }
    next = rewarded.state
    commit(next, [rewarded.reward])
    return { ok: true }
  }

  const setActiveCycle = (cycle: BudgetCycle) => {
    if (!isBudgetCycle(cycle)) return
    const current = stateRef.current
    if (current.activeCycle === cycle) return
    commit({ ...current, activeCycle: cycle }, [])
  }

  const addGoal = (input: GoalInput): BudgetActionResult => {
    const now = new Date()
    const error = validateGoalInput(input)
    if (error) return { ok: false, error }

    const goal: SavingsGoal = {
      id: createId('goal'),
      title: input.title.trim(),
      targetPaise: input.targetPaise,
      savedPaise: input.savedPaise,
      deadline: input.deadline,
      note: input.note.trim().slice(0, 120),
      createdAt: now.toISOString(),
    }
    let next: BudgetState = {
      ...stateRef.current,
      goals: [...stateRef.current.goals, goal],
    }
    const created = applyReward(
      next,
      'goal-setter',
      BUDGET_REWARDS.goalSetter,
      'Goal Setter',
      'goal-setter',
      now,
    )
    next = created.state
    const completed = applyGoalCompletionReward(next, goal, now)
    next = completed.state
    commit(next, [created.reward, completed.reward])
    return { ok: true }
  }

  const updateGoal = (id: string, input: GoalInput): BudgetActionResult => {
    const now = new Date()
    const error = validateGoalInput(input)
    if (error) return { ok: false, error }
    const current = stateRef.current
    if (!current.goals.some((goal) => goal.id === id)) {
      return { ok: false, error: 'That savings goal no longer exists.' }
    }

    let next: BudgetState = {
      ...current,
      goals: current.goals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              title: input.title.trim(),
              targetPaise: input.targetPaise,
              savedPaise: input.savedPaise,
              deadline: input.deadline,
              note: input.note.trim().slice(0, 120),
            }
          : goal,
      ),
    }
    const updatedGoal = next.goals.find((goal) => goal.id === id)!
    const completed = applyGoalCompletionReward(next, updatedGoal, now)
    next = completed.state
    commit(next, [completed.reward])
    return { ok: true }
  }

  const deleteGoal = (id: string): BudgetActionResult => {
    const current = stateRef.current
    if (!current.goals.some((goal) => goal.id === id)) {
      return { ok: false, error: 'That savings goal no longer exists.' }
    }
    commit(
      {
        ...current,
        goals: current.goals.filter((goal) => goal.id !== id),
      },
      [],
    )
    return { ok: true }
  }

  const contributeToGoal = (id: string, amountPaise: number): BudgetActionResult => {
    const current = stateRef.current
    const goal = current.goals.find((item) => item.id === id)
    if (!goal) return { ok: false, error: 'That savings goal no longer exists.' }
    if (!Number.isInteger(amountPaise) || amountPaise <= 0) {
      return { ok: false, error: 'Enter a contribution greater than zero.' }
    }
    const remaining = goal.targetPaise - goal.savedPaise
    if (remaining <= 0) return { ok: false, error: 'This goal is already complete.' }
    if (amountPaise > remaining) {
      return {
        ok: false,
        error: `Add at most ${formatINRValue(remaining)} to finish this goal.`,
      }
    }

    const now = new Date()
    let next: BudgetState = {
      ...current,
      goals: current.goals.map((item) =>
        item.id === id
          ? { ...item, savedPaise: item.savedPaise + amountPaise }
          : item,
      ),
    }
    const firstSaver = applyReward(
      next,
      'first-contribution',
      BUDGET_REWARDS.firstContribution,
      'First Saver',
      'first-saver',
      now,
    )
    next = firstSaver.state
    const updatedGoal = next.goals.find((item) => item.id === id)!
    const completed = applyGoalCompletionReward(next, updatedGoal, now)
    next = completed.state
    commit(next, [firstSaver.reward, completed.reward])
    return { ok: true }
  }

  const answerQuiz = (
    questionId: string,
    optionIndex: number,
  ): BudgetActionResult => {
    const question = BUDGET_QUIZ_QUESTIONS.find((item) => item.id === questionId)
    if (!question) return { ok: false, error: 'That question no longer exists.' }
    if (
      !Number.isInteger(optionIndex) ||
      optionIndex < 0 ||
      optionIndex >= question.options.length
    ) {
      return { ok: false, error: 'Choose one of the available answers.' }
    }

    const now = new Date()
    const current = stateRef.current
    let next: BudgetState = {
      ...current,
      quizAnswers: { ...current.quizAnswers, [questionId]: optionIndex },
    }
    const rewards: Array<BudgetReward | null> = []

    if (optionIndex === question.correctIndex) {
      const answerReward = applyReward(
        next,
        `quiz:${questionId}`,
        BUDGET_REWARDS.quizQuestion,
        question.topic,
        undefined,
        now,
      )
      next = answerReward.state
      rewards.push(answerReward.reward)

      const correctCount = BUDGET_QUIZ_QUESTIONS.filter(
        (item) => next.quizAnswers[item.id] === item.correctIndex,
      ).length
      if (correctCount >= 3) {
        const scholar = applyReward(
          next,
          'quiz-scholar',
          BUDGET_REWARDS.budgetScholar,
          'Budget Scholar',
          'budget-scholar',
          now,
        )
        next = scholar.state
        rewards.push(scholar.reward)
      }
    }

    commit(next, rewards)
    return { ok: true }
  }

  const claimWeeklyChallenge = (): BudgetActionResult => {
    const now = new Date()
    const current = stateRef.current
    const progress = getWeeklyChallengeProgress(current, now)
    if (progress.claimed) {
      return { ok: false, error: 'You already claimed this week’s challenge reward.' }
    }
    if (!progress.eligible) {
      return {
        ok: false,
        error: 'Keep this week’s spending below the 80% target and log at least one expense first.',
      }
    }

    const rewarded = applyReward(
      current,
      `weekly:${progress.weekKey}`,
      WEEKLY_CHALLENGE.rewardPoints,
      'Week Warrior',
      WEEKLY_CHALLENGE.badgeId,
      now,
    )
    commit(rewarded.state, [rewarded.reward])
    return { ok: true }
  }

  return {
    state,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    saveAllocations,
    setActiveCycle,
    addGoal,
    updateGoal,
    deleteGoal,
    contributeToGoal,
    answerQuiz,
    claimWeeklyChallenge,
  }
}

export type BudgetBadgeTone = 'gold' | 'mint' | 'sky' | 'violet' | 'rose' | 'silver'

export function getBadgeTone(badgeId: BudgetBadgeId): BudgetBadgeTone {
  return BUDGET_BADGE_BY_ID[badgeId]?.tone ?? 'silver'
}

export function getBadgeProgress(state: BudgetState): {
  earned: number
  total: number
} {
  return {
    earned: state.badges.length,
    total: BUDGET_BADGES.length,
  }
}

export function getBucketSpend(
  summary: BudgetPeriodSummary,
): Array<{ bucket: BudgetBucket; amountPaise: number; share: number }> {
  const totals: Record<BudgetBucket, number> = {
    needs: 0,
    wants: 0,
    future: 0,
  }
  for (const category of BUDGET_CATEGORIES) {
    totals[category.bucket] += summary.byCategory[category.id]
  }
  const total = summary.expensePaise
  return (['needs', 'wants', 'future'] as const).map((bucket) => ({
    bucket,
    amountPaise: totals[bucket],
    share: total > 0 ? (totals[bucket] / total) * 100 : 0,
  }))
}
