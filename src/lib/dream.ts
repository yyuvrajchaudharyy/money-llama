/**
 * Dream Mode engine for MoneyLlama.
 *
 * This is a client-side educational planner. All dreams, contributions, saving
 * capacity and projections are illustrative, stored only in this browser and
 * keyed to the signed-in demo email. Money is represented in integer paise.
 */

import { useEffect, useRef, useState } from 'react'
import {
  DREAM_BADGE_BY_ID,
  DREAM_BADGES,
  DREAM_CATEGORY_BY_ID,
  DREAM_CATEGORY_IDS,
  DREAM_MAX_SINGLE_REWARD,
  DREAM_MILESTONES,
  DREAM_MONTHLY_CHALLENGE,
  DREAM_REWARDS,
  DREAM_THEME_BY_ID,
  DREAM_WEEKLY_CHALLENGE,
  type DreamBadgeId,
  type DreamCategory,
  type DreamCategoryId,
  type DreamTheme,
  type DreamThemeId,
} from '../data/dream'
import { isDemoEmail } from '../data/demo'

export const DREAM_STORAGE_PREFIX = 'moneylama.dream.v1'
const MAX_DREAM_TARGET_PAISE = 1_000_000_000 // ₹1,00,00,000
const MAX_CONTRIBUTION_PAISE = 100_000_000 // ₹10,00,000
const MAX_MONTHLY_CAPACITY_PAISE = 10_000_000_000 // ₹10,00,00,000
const DAY_MS = 86_400_000

export type DreamStatus = 'complete' | 'overdue' | 'on-track' | 'tight' | 'at-risk'
export type DreamStage = 'completed' | 'ongoing' | 'pending'

export interface Dream {
  id: string
  title: string
  categoryId: DreamCategoryId
  targetPaise: number
  /** Local calendar date in YYYY-MM-DD format. */
  deadline: string
  note: string
  themeId: DreamThemeId
  priority: number
  createdAt: string
  completedAt?: string
}

export interface DreamContribution {
  id: string
  dreamId: string
  amountPaise: number
  /** Local calendar date in YYYY-MM-DD format. */
  date: string
  note: string
  createdAt: string
}

export interface DreamInput {
  title: string
  categoryId: DreamCategoryId
  targetPaise: number
  deadline: string
  note: string
  themeId: DreamThemeId
}

export interface DreamCreateInput extends DreamInput {
  initialSavedPaise: number
}

export interface DreamContributionInput {
  dreamId: string
  amountPaise: number
  date: string
  note: string
}

export interface DreamBadgeAward {
  id: DreamBadgeId
  awardedAt: string
}

export interface DreamState {
  version: 1
  ownerKey: string
  monthlyCapacityPaise: number
  dreams: Dream[]
  contributions: DreamContribution[]
  badges: DreamBadgeAward[]
  rewardLedger: Record<string, string>
  pointsEarned: number
  createdAt: string
}

export interface DreamReward {
  key: string
  label: string
  points: number
  badgeId?: DreamBadgeId
}

export interface DreamActionResult {
  ok: boolean
  error?: string
}

export interface DreamMilestoneView {
  percent: number
  label: string
  shortLabel: string
  message: string
  color: string
  unlocked: boolean
  awarded: boolean
}

export interface DreamView extends Dream {
  category: DreamCategory
  theme: DreamTheme
  savedPaise: number
  contributionCount: number
  lastContributionDate: string | null
  remainingPaise: number
  progressPct: number
  daysRemaining: number
  monthsRemaining: number
  requiredDailyPaise: number
  requiredWeeklyPaise: number
  requiredMonthlyPaise: number
  allocatedMonthlyPaise: number
  fundingPct: number
  gapMonthlyPaise: number
  status: DreamStatus
  stage: DreamStage
  isComplete: boolean
  estimatedCompletionDate: string | null
  estimatedMonths: number | null
  suggestedDeadline: string | null
  alternativeTargetPaise: number | null
  milestones: DreamMilestoneView[]
  nextMilestone: DreamMilestoneView | null
}

export interface DreamChallengeProgress {
  period: 'weekly' | 'monthly'
  periodKey: string
  periodLabel: string
  title: string
  description: string
  contributionCount: number
  minimumContributions: number
  savedPaise: number
  targetPaise: number
  eligible: boolean
  claimed: boolean
  progressPct: number
  entryProgressPct: number
  daysRemaining: number
  rewardPoints: number
}

export interface DreamSnapshot {
  dreamViews: DreamView[]
  activeDreams: DreamView[]
  completedDreams: DreamView[]
  pendingDreams: DreamView[]
  topDream: DreamView | null
  nearestDeadlineDream: DreamView | null
  totalTargetPaise: number
  totalSavedPaise: number
  totalRemainingPaise: number
  progressPct: number
  activeCount: number
  completedCount: number
  pendingCount: number
  atRiskCount: number
  overdueCount: number
  onTrackCount: number
  monthlyCapacityPaise: number
  totalRequiredMonthlyPaise: number
  totalAllocatedMonthlyPaise: number
  capacityGapPaise: number
  thisMonthContributedPaise: number
  lastMonthContributedPaise: number
  weeklyChallenge: DreamChallengeProgress
  monthlyChallenge: DreamChallengeProgress
  badgesEarned: number
}

export interface DreamInsight {
  id: string
  tone: 'positive' | 'warning' | 'neutral' | 'tip'
  title: string
  body: string
}

export interface DreamTrendPoint {
  key: string
  label: string
  contributedPaise: number
  cumulativePaise: number
  contributionCount: number
}

export interface DreamCategoryBreakdownItem {
  category: DreamCategory
  savedPaise: number
  share: number
  dreamCount: number
}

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
const longDateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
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

export function addMonths(date: Date, months: number): Date {
  const copy = new Date(date)
  const day = copy.getDate()
  copy.setDate(1)
  copy.setMonth(copy.getMonth() + months)
  const lastDay = new Date(copy.getFullYear(), copy.getMonth() + 1, 0).getDate()
  copy.setDate(Math.min(day, lastDay))
  return copy
}

export function startOfWeek(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  const distanceFromMonday = (copy.getDay() + 6) % 7
  copy.setDate(copy.getDate() - distanceFromMonday)
  return copy
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0)
}

export function formatShortDate(value: string | Date): string {
  return shortDateFormatter.format(typeof value === 'string' ? parseISODate(value) : value)
}

export function formatLongDate(value: string | Date): string {
  return longDateFormatter.format(typeof value === 'string' ? parseISODate(value) : value)
}

export function formatDateTime(value: string): string {
  return dateTimeFormatter.format(new Date(value))
}

export function getMonthLabel(date = new Date()): string {
  return monthYearFormatter.format(date)
}

export function getDreamDeadlineMin(now = new Date()): string {
  return toISODate(now)
}

function isISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = parseISODate(value)
  return !Number.isNaN(parsed.getTime()) && toISODate(parsed) === value
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isCategoryId(value: unknown): value is DreamCategoryId {
  return typeof value === 'string' && DREAM_CATEGORY_IDS.includes(value as DreamCategoryId)
}

function isThemeId(value: unknown): value is DreamThemeId {
  return typeof value === 'string' && value in DREAM_THEME_BY_ID
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function formatINRValue(valuePaise: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(valuePaise / 100))}`
}

function getStorageKey(ownerKey: string): string {
  return `${DREAM_STORAGE_PREFIX}.${encodeURIComponent(ownerKey.trim().toLowerCase())}`
}

function sumValues(record: Record<string, number>): number {
  return Object.values(record).reduce((total, value) => total + value, 0)
}

function getSavedByDream(contributions: DreamContribution[]): Record<string, number> {
  const saved: Record<string, number> = {}
  for (const contribution of contributions) {
    saved[contribution.dreamId] = (saved[contribution.dreamId] ?? 0) + contribution.amountPaise
  }
  return saved
}

function getContributionCountByDream(
  contributions: DreamContribution[],
): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const contribution of contributions) {
    counts[contribution.dreamId] = (counts[contribution.dreamId] ?? 0) + 1
  }
  return counts
}

function normalisePriorities(dreams: Dream[]): Dream[] {
  return [...dreams]
    .sort((a, b) => a.priority - b.priority || a.createdAt.localeCompare(b.createdAt))
    .map((dream, index) => ({ ...dream, priority: index + 1 }))
}

function deadlineFromNow(now: Date, months: number, day: number): string {
  const total = addMonths(now, months)
  const lastDay = new Date(total.getFullYear(), total.getMonth() + 1, 0).getDate()
  return toISODate(new Date(total.getFullYear(), total.getMonth(), Math.min(day, lastDay)))
}

function seedDate(now: Date, monthOffset: number, day: number): string {
  const base = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1)
  const lastDay = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate()
  const safeDay =
    monthOffset === 0 ? Math.min(day, now.getDate(), lastDay) : Math.min(day, lastDay)
  return toISODate(new Date(base.getFullYear(), base.getMonth(), safeDay))
}

function currentWeekDate(now: Date, preferredDaysAgo: number): string {
  const weekdayIndex = (now.getDay() + 6) % 7
  return toISODate(addDays(now, -Math.min(preferredDaysAgo, weekdayIndex)))
}

function buildSeedDreams(now: Date): Dream[] {
  const createdAt = (daysAgo: number) =>
    new Date(now.getTime() - daysAgo * DAY_MS).toISOString()

  return [
    {
      id: 'seed-dream-japan',
      title: 'Japan in cherry blossom season',
      categoryId: 'travel',
      targetPaise: 2_200_000,
      deadline: deadlineFromNow(now, 18, 15),
      note: 'Two weeks of trains, tiny cafés and a very full camera roll.',
      themeId: 'aurora',
      priority: 1,
      createdAt: createdAt(190),
    },
    {
      id: 'seed-dream-macbook',
      title: 'MacBook for design work',
      categoryId: 'technology',
      targetPaise: 1_500_000,
      deadline: deadlineFromNow(now, 12, 10),
      note: 'A lighter setup for freelance projects and late-night ideas.',
      themeId: 'lavender',
      priority: 2,
      createdAt: createdAt(165),
    },
    {
      id: 'seed-dream-course',
      title: 'UI/UX design certification',
      categoryId: 'education',
      targetPaise: 450_000,
      deadline: deadlineFromNow(now, 6, 20),
      note: 'A structured course to turn side projects into a real portfolio.',
      themeId: 'lagoon',
      priority: 3,
      createdAt: createdAt(120),
    },
    {
      id: 'seed-dream-studio',
      title: 'First freelance studio deposit',
      categoryId: 'business',
      targetPaise: 650_000,
      deadline: deadlineFromNow(now, 18, 5),
      note: 'A small desk, good light and a door I can close.',
      themeId: 'midnight',
      priority: 4,
      createdAt: createdAt(52),
    },
    {
      id: 'seed-dream-pottery',
      title: 'Weekend pottery retreat',
      categoryId: 'lifestyle',
      targetPaise: 200_000,
      deadline: deadlineFromNow(now, -1, 22),
      note: 'Two slow days with clay, good food and no notifications.',
      themeId: 'rose',
      priority: 5,
      createdAt: createdAt(150),
      completedAt: new Date(now.getTime() - 64 * DAY_MS).toISOString(),
    },
  ]
}

function buildSeedContributions(now: Date): DreamContribution[] {
  const contributions: DreamContribution[] = []
  let sequence = 0

  const push = (
    dreamId: string,
    date: string,
    amountPaise: number,
    note: string,
  ) => {
    sequence += 1
    contributions.push({
      id: `seed-dream-contribution-${sequence}`,
      dreamId,
      amountPaise,
      date,
      note,
      createdAt: `${date}T${8 + (sequence % 10)}:15:00`,
    })
  }

  push('seed-dream-japan', seedDate(now, -5, 5), 140_000, 'Monthly travel transfer')
  push('seed-dream-japan', seedDate(now, -4, 8), 112_000, 'Weekend budget left over')
  push('seed-dream-japan', seedDate(now, -3, 4), 93_000, 'Travel fund top-up')
  push('seed-dream-japan', seedDate(now, -2, 7), 112_000, 'Skipped an impulse buy')
  push('seed-dream-japan', seedDate(now, -1, 6), 121_000, 'Freelance set-aside')
  push('seed-dream-japan', seedDate(now, 0, 3), 84_000, 'Monthly travel transfer')
  push('seed-dream-japan', seedDate(now, 0, 12), 37_000, 'Coffee budget saved')
  push('seed-dream-japan', currentWeekDate(now, 2), 33_000, 'Japan jar top-up')

  push('seed-dream-macbook', seedDate(now, -5, 11), 93_000, 'Laptop fund starter')
  push('seed-dream-macbook', seedDate(now, -3, 14), 112_000, 'Skipped upgrade')
  push('seed-dream-macbook', seedDate(now, -1, 9), 112_000, 'Freelance income split')
  push('seed-dream-macbook', seedDate(now, 0, 5), 74_000, 'Monthly laptop transfer')
  push('seed-dream-macbook', seedDate(now, 0, 14), 37_000, 'Sold old keyboard')
  push('seed-dream-macbook', currentWeekDate(now, 1), 23_000, 'Laptop fund top-up')

  push('seed-dream-course', seedDate(now, -4, 16), 56_000, 'Course fund starter')
  push('seed-dream-course', seedDate(now, -2, 11), 65_000, 'Tutoring income saved')
  push('seed-dream-course', seedDate(now, 0, 7), 47_000, 'Monthly course transfer')
  push('seed-dream-course', seedDate(now, 0, 18), 23_000, 'Book budget redirected')
  push('seed-dream-course', currentWeekDate(now, 0), 14_000, 'Course fund top-up')

  push('seed-dream-pottery', seedDate(now, -3, 19), 100_000, 'Retreat fund starter')
  push('seed-dream-pottery', seedDate(now, -2, 16), 100_000, 'Weekend fund complete')

  return contributions
}

function seedAchievements(state: DreamState, now: Date): DreamState {
  let next = state
  const rewards: Array<DreamReward | null> = []
  const savedByDream = getSavedByDream(next.contributions)
  const activeCount = next.dreams.filter(
    (dream) => (savedByDream[dream.id] ?? 0) < dream.targetPaise,
  ).length

  const firstWish = applyReward(
    next,
    'first-dream',
    DREAM_REWARDS.firstDream,
    'First Wish',
    'first-wish',
    now,
  )
  next = firstWish.state
  rewards.push(firstWish.reward)

  const firstDeposit = applyReward(
    next,
    'first-contribution',
    DREAM_REWARDS.firstContribution,
    'First Deposit',
    'first-deposit',
    now,
  )
  next = firstDeposit.state
  rewards.push(firstDeposit.reward)

  if (activeCount >= 3) {
    const collector = applyReward(
      next,
      'dream-collector',
      DREAM_REWARDS.dreamCollector,
      'Dream Collector',
      'dream-collector',
      now,
    )
    next = collector.state
    rewards.push(collector.reward)
  }

  for (const dream of next.dreams) {
    const saved = savedByDream[dream.id] ?? 0
    const milestones = applyMilestoneRewards(next, dream, saved, now)
    next = milestones.state
    rewards.push(...milestones.rewards)
  }

  return next
}

export function createInitialDreamState(
  ownerKey: string,
  now = new Date(),
): DreamState {
  const isDemo = isDemoEmail(ownerKey)
  const base: DreamState = {
    version: 1,
    ownerKey,
    monthlyCapacityPaise: isDemo ? 1_800_000 : 0,
    dreams: isDemo ? normalisePriorities(buildSeedDreams(now)) : [],
    contributions: isDemo ? buildSeedContributions(now) : [],
    badges: [],
    rewardLedger: {},
    pointsEarned: 0,
    createdAt: now.toISOString(),
  }
  return isDemo ? seedAchievements(base, now) : base
}

function sanitizeDream(value: unknown): Dream | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (typeof value.title !== 'string' || value.title.trim().length === 0) return null
  if (!isCategoryId(value.categoryId)) return null
  if (!isPositiveInteger(value.targetPaise)) return null
  if (value.targetPaise > MAX_DREAM_TARGET_PAISE) return null
  if (typeof value.deadline !== 'string' || !isISODate(value.deadline)) return null
  if (!isThemeId(value.themeId)) return null
  if (!isPositiveInteger(value.priority)) return null

  const createdAt =
    typeof value.createdAt === 'string' && !Number.isNaN(new Date(value.createdAt).getTime())
      ? value.createdAt
      : new Date().toISOString()
  const completedAt =
    typeof value.completedAt === 'string' &&
    !Number.isNaN(new Date(value.completedAt).getTime())
      ? value.completedAt
      : undefined

  return {
    id: value.id,
    title: value.title.trim().slice(0, 60),
    categoryId: value.categoryId,
    targetPaise: value.targetPaise,
    deadline: value.deadline,
    note: typeof value.note === 'string' ? value.note.slice(0, 160) : '',
    themeId: value.themeId,
    priority: value.priority,
    createdAt,
    ...(completedAt ? { completedAt } : {}),
  }
}

function sanitizeContribution(
  value: unknown,
  dreamIds: Set<string>,
): DreamContribution | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (typeof value.dreamId !== 'string' || !dreamIds.has(value.dreamId)) return null
  if (!isPositiveInteger(value.amountPaise) || value.amountPaise > MAX_CONTRIBUTION_PAISE) {
    return null
  }
  if (typeof value.date !== 'string' || !isISODate(value.date)) return null
  const createdAt =
    typeof value.createdAt === 'string' && !Number.isNaN(new Date(value.createdAt).getTime())
      ? value.createdAt
      : `${value.date}T12:00:00`
  return {
    id: value.id,
    dreamId: value.dreamId,
    amountPaise: value.amountPaise,
    date: value.date,
    note: typeof value.note === 'string' ? value.note.slice(0, 100) : '',
    createdAt,
  }
}

function isLegacyDemoSeedState(state: DreamState): boolean {
  if (!isDemoEmail(state.ownerKey)) return false

  const legacyTargets: Record<string, number> = {
    'seed-dream-japan': 24_000_000,
    'seed-dream-macbook': 16_500_000,
    'seed-dream-course': 4_500_000,
    'seed-dream-studio': 7_500_000,
    'seed-dream-pottery': 1_200_000,
  }

  if (state.dreams.length !== Object.keys(legacyTargets).length) return false
  if (!state.dreams.every((dream) => legacyTargets[dream.id] === dream.targetPaise)) {
    return false
  }

  return state.contributions.every((contribution) =>
    contribution.id.startsWith('seed-dream-contribution-'),
  )
}

export function loadDreamState(ownerKey: string): DreamState {
  const fallback = createInitialDreamState(ownerKey)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(getStorageKey(ownerKey))
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1) return fallback
    if (parsed.ownerKey !== ownerKey) return fallback
    if (typeof parsed.createdAt !== 'string') return fallback

    const dreams = Array.isArray(parsed.dreams)
      ? parsed.dreams
          .map(sanitizeDream)
          .filter((dream): dream is Dream => Boolean(dream))
      : []
    const normalisedDreams = normalisePriorities(dreams)
    const dreamIds = new Set(normalisedDreams.map((dream) => dream.id))
    const contributions = Array.isArray(parsed.contributions)
      ? parsed.contributions
          .map((entry) => sanitizeContribution(entry, dreamIds))
          .filter((entry): entry is DreamContribution => Boolean(entry))
      : []

    const badges: DreamBadgeAward[] = []
    if (Array.isArray(parsed.badges)) {
      const seen = new Set<DreamBadgeId>()
      for (const entry of parsed.badges) {
        if (!isRecord(entry) || typeof entry.id !== 'string') continue
        if (!(entry.id in DREAM_BADGE_BY_ID) || seen.has(entry.id as DreamBadgeId)) continue
        seen.add(entry.id as DreamBadgeId)
        badges.push({
          id: entry.id as DreamBadgeId,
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

    const state: DreamState = {
      version: 1,
      ownerKey,
      monthlyCapacityPaise: isNonNegativeInteger(parsed.monthlyCapacityPaise)
        ? Math.min(parsed.monthlyCapacityPaise, MAX_MONTHLY_CAPACITY_PAISE)
        : fallback.monthlyCapacityPaise,
      dreams: normalisedDreams,
      contributions,
      badges,
      rewardLedger,
      pointsEarned: isNonNegativeInteger(parsed.pointsEarned)
        ? parsed.pointsEarned
        : 0,
      createdAt: parsed.createdAt,
    }

    // Refresh untouched demo data that was seeded before the target rewrite.
    return isLegacyDemoSeedState(state) ? fallback : state
  } catch {
    return fallback
  }
}

function persistDreamState(state: DreamState) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getStorageKey(state.ownerKey), JSON.stringify(state))
  } catch {
    // Dream Mode remains usable for this session when storage is unavailable.
  }
}

function getAllocationWeights(activeDreams: DreamView[]): Record<string, number> {
  const ordered = [...activeDreams].sort((a, b) => a.priority - b.priority)
  return Object.fromEntries(
    ordered.map((dream, index) => [dream.id, ordered.length - index + 1]),
  )
}

function allocateMonthlyCapacity(
  activeDreams: DreamView[],
  capacityPaise: number,
): Record<string, number> {
  const allocation: Record<string, number> = Object.fromEntries(
    activeDreams.map((dream) => [dream.id, 0]),
  )
  if (capacityPaise <= 0) return allocation

  const weights = getAllocationWeights(activeDreams)
  let remainingPool = capacityPaise
  let pending = activeDreams
    .filter((dream) => dream.requiredMonthlyPaise > 0)
    .map((dream) => ({
      id: dream.id,
      required: dream.requiredMonthlyPaise,
      weight: weights[dream.id] ?? 1,
    }))

  for (let pass = 0; pass < activeDreams.length + 2 && pending.length > 0; pass += 1) {
    const totalWeight = pending.reduce((total, item) => total + item.weight, 0)
    if (totalWeight <= 0 || remainingPool <= 0) break

    let distributed = 0
    const nextPending: typeof pending = []
    for (const item of pending) {
      const share = Math.floor((remainingPool * item.weight) / totalWeight)
      const amount = Math.min(share, item.required)
      allocation[item.id] += amount
      distributed += amount
      if (amount < item.required) nextPending.push(item)
    }

    remainingPool -= distributed
    pending = nextPending
    if (distributed <= 0) break
  }

  return allocation
}

function estimateCompletion(
  remainingPaise: number,
  monthlyAllocationPaise: number,
  now: Date,
): { date: string; months: number } | null {
  if (remainingPaise <= 0) return { date: toISODate(now), months: 0 }
  if (monthlyAllocationPaise <= 0) return null
  const months = remainingPaise / monthlyAllocationPaise
  const days = Math.max(1, Math.ceil(months * 30.44))
  return { date: toISODate(addDays(now, days)), months }
}

function buildMilestones(
  dreamId: string,
  targetPaise: number,
  savedPaise: number,
  rewardLedger: Record<string, string>,
): DreamMilestoneView[] {
  const progress = targetPaise > 0 ? (savedPaise / targetPaise) * 100 : 0
  return DREAM_MILESTONES.map((milestone) => ({
    ...milestone,
    unlocked: progress >= milestone.percent,
    awarded: Boolean(rewardLedger[`milestone:${dreamId}:${milestone.percent}`]),
  }))
}

function deriveStatus(
  complete: boolean,
  daysRemaining: number,
  requiredMonthlyPaise: number,
  allocatedMonthlyPaise: number,
): DreamStatus {
  if (complete) return 'complete'
  if (daysRemaining < 0) return 'overdue'
  if (requiredMonthlyPaise <= 0) return 'on-track'
  if (allocatedMonthlyPaise <= 0) return 'at-risk'
  const coverage = allocatedMonthlyPaise / requiredMonthlyPaise
  if (coverage >= 0.95) return 'on-track'
  if (coverage >= 0.6) return 'tight'
  return 'at-risk'
}

function sortDreamViews(views: DreamView[]): DreamView[] {
  return [...views].sort((a, b) => {
    if (a.isComplete && !b.isComplete) return 1
    if (!a.isComplete && b.isComplete) return -1
    if (a.isComplete && b.isComplete) {
      return (b.completedAt ?? '').localeCompare(a.completedAt ?? '')
    }
    return a.priority - b.priority
  })
}

export function getDreamViews(state: DreamState, now = new Date()): DreamView[] {
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  const todayTime = today.getTime()
  const savedByDream = getSavedByDream(state.contributions)
  const countByDream = getContributionCountByDream(state.contributions)
  const lastContributionByDream: Record<string, string> = {}
  for (const contribution of state.contributions) {
    const current = lastContributionByDream[contribution.dreamId]
    if (!current || contribution.date > current) {
      lastContributionByDream[contribution.dreamId] = contribution.date
    }
  }

  const baseViews: DreamView[] = state.dreams.map((dream) => {
    const category = DREAM_CATEGORY_BY_ID[dream.categoryId]
    const theme = DREAM_THEME_BY_ID[dream.themeId]
    const savedPaise = savedByDream[dream.id] ?? 0
    const remainingPaise = Math.max(0, dream.targetPaise - savedPaise)
    const isComplete = savedPaise >= dream.targetPaise
    const deadline = parseISODate(dream.deadline)
    deadline.setHours(0, 0, 0, 0)
    const daysRemaining = Math.ceil((deadline.getTime() - todayTime) / DAY_MS)
    const monthsRemaining = Math.max(0, Math.ceil(daysRemaining / 30.44))
    const requiredMonths = Math.max(1, monthsRemaining)
    const requiredWeeks = Math.max(1, Math.ceil(daysRemaining / 7))
    const requiredDays = Math.max(1, daysRemaining)
    const requiredMonthlyPaise = isComplete
      ? 0
      : Math.ceil(remainingPaise / requiredMonths)
    const monthsToDeadline = Math.max(0, daysRemaining / 30.44)

    return {
      ...dream,
      category,
      theme,
      savedPaise,
      contributionCount: countByDream[dream.id] ?? 0,
      lastContributionDate: lastContributionByDream[dream.id] ?? null,
      remainingPaise,
      progressPct:
        dream.targetPaise > 0
          ? Math.min(100, (savedPaise / dream.targetPaise) * 100)
          : 0,
      daysRemaining,
      monthsRemaining,
      requiredDailyPaise: isComplete ? 0 : Math.ceil(remainingPaise / requiredDays),
      requiredWeeklyPaise: isComplete ? 0 : Math.ceil(remainingPaise / requiredWeeks),
      requiredMonthlyPaise,
      allocatedMonthlyPaise: 0,
      fundingPct: 0,
      gapMonthlyPaise: requiredMonthlyPaise,
      status: deriveStatus(isComplete, daysRemaining, requiredMonthlyPaise, 0),
      stage: isComplete ? 'completed' : savedPaise > 0 ? 'ongoing' : 'pending',
      isComplete,
      estimatedCompletionDate: null,
      estimatedMonths: null,
      suggestedDeadline: null,
      alternativeTargetPaise: null,
      milestones: buildMilestones(
        dream.id,
        dream.targetPaise,
        savedPaise,
        state.rewardLedger,
      ),
      nextMilestone: null,
      monthsToDeadline,
    } as DreamView & { monthsToDeadline: number }
  })

  const activeForAllocation = baseViews.filter((dream) => !dream.isComplete)
  const allocation = allocateMonthlyCapacity(
    activeForAllocation,
    state.monthlyCapacityPaise,
  )

  const prepared = baseViews.map((view) => {
    const allocatedMonthlyPaise = allocation[view.id] ?? 0
    const fundingPct =
      view.requiredMonthlyPaise > 0
        ? Math.min(100, (allocatedMonthlyPaise / view.requiredMonthlyPaise) * 100)
        : view.isComplete
          ? 100
          : 0
    const status = deriveStatus(
      view.isComplete,
      view.daysRemaining,
      view.requiredMonthlyPaise,
      allocatedMonthlyPaise,
    )
    const estimate = estimateCompletion(
      view.remainingPaise,
      allocatedMonthlyPaise,
      now,
    )
    const monthsToDeadline = (view as DreamView & { monthsToDeadline: number })
      .monthsToDeadline
    const suggestedDeadline =
      !view.isComplete &&
      allocatedMonthlyPaise > 0 &&
      (status === 'at-risk' || status === 'tight' || status === 'overdue') &&
      estimate
        ? estimate.date
        : null
    const affordableTarget =
      !view.isComplete &&
      allocatedMonthlyPaise > 0 &&
      monthsToDeadline > 0 &&
      allocatedMonthlyPaise < view.requiredMonthlyPaise
        ? Math.min(
            view.targetPaise,
            Math.max(
              view.savedPaise,
              view.savedPaise + Math.floor(allocatedMonthlyPaise * monthsToDeadline),
            ),
          )
        : null
    const milestones = view.milestones
    const nextMilestone =
      milestones.find((milestone) => !milestone.unlocked) ?? null

    return {
      ...view,
      allocatedMonthlyPaise,
      fundingPct,
      gapMonthlyPaise: Math.max(
        0,
        view.requiredMonthlyPaise - allocatedMonthlyPaise,
      ),
      status,
      estimatedCompletionDate: estimate ? estimate.date : null,
      estimatedMonths: estimate ? estimate.months : null,
      suggestedDeadline,
      alternativeTargetPaise:
        affordableTarget !== null && affordableTarget < view.targetPaise - 100
          ? affordableTarget
          : null,
      milestones,
      nextMilestone,
    } as DreamView
  })

  return sortDreamViews(prepared)
}

function getWeekRange(now: Date): { start: string; end: string } {
  return {
    start: toISODate(startOfWeek(now)),
    end: toISODate(now),
  }
}

function getMonthRange(now: Date): { start: string; end: string } {
  return {
    start: toISODate(startOfMonth(now)),
    end: toISODate(now),
  }
}

function contributionsInRange(
  contributions: DreamContribution[],
  start: string,
  end: string,
): DreamContribution[] {
  return contributions.filter(
    (contribution) => contribution.date >= start && contribution.date <= end,
  )
}

function buildChallenge(
  state: DreamState,
  period: 'weekly' | 'monthly',
  now: Date,
): DreamChallengeProgress {
  const config =
    period === 'weekly' ? DREAM_WEEKLY_CHALLENGE : DREAM_MONTHLY_CHALLENGE
  const range = period === 'weekly' ? getWeekRange(now) : getMonthRange(now)
  const entries = contributionsInRange(state.contributions, range.start, range.end)
  const savedPaise = entries.reduce(
    (total, contribution) => total + contribution.amountPaise,
    0,
  )
  const targetPaise = Math.max(
    0,
    Math.round(state.monthlyCapacityPaise * config.targetShare),
  )
  const periodKey =
    period === 'weekly'
      ? range.start
      : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const claimed = Boolean(state.rewardLedger[`${period}:${periodKey}`])
  const eligible =
    targetPaise > 0 &&
    entries.length >= config.minimumContributions &&
    savedPaise >= targetPaise
  const daysRemaining =
    period === 'weekly'
      ? 6 - ((now.getDay() + 6) % 7)
      : Math.max(
          0,
          endOfMonth(now).getDate() - now.getDate(),
        )
  const periodLabel =
    period === 'weekly'
      ? `${formatShortDate(range.start)} – ${formatShortDate(range.end)}`
      : getMonthLabel(now)

  return {
    period,
    periodKey,
    periodLabel,
    title: config.title,
    description: config.description,
    contributionCount: entries.length,
    minimumContributions: config.minimumContributions,
    savedPaise,
    targetPaise,
    eligible,
    claimed,
    progressPct:
      targetPaise > 0 ? Math.min(100, (savedPaise / targetPaise) * 100) : 0,
    entryProgressPct: Math.min(
      100,
      (entries.length / config.minimumContributions) * 100,
    ),
    daysRemaining,
    rewardPoints: config.rewardPoints,
  }
}

export function getDreamSnapshot(state: DreamState, now = new Date()): DreamSnapshot {
  const dreamViews = getDreamViews(state, now)
  const activeDreams = dreamViews.filter((dream) => !dream.isComplete)
  const completedDreams = dreamViews.filter((dream) => dream.isComplete)
  const pendingDreams = activeDreams.filter((dream) => dream.stage === 'pending')
  const totalTargetPaise = dreamViews.reduce(
    (total, dream) => total + dream.targetPaise,
    0,
  )
  const totalSavedPaise = dreamViews.reduce(
    (total, dream) => total + dream.savedPaise,
    0,
  )
  const cappedSavedPaise = dreamViews.reduce(
    (total, dream) => total + Math.min(dream.savedPaise, dream.targetPaise),
    0,
  )
  const totalAllocatedMonthlyPaise = activeDreams.reduce(
    (total, dream) => total + dream.allocatedMonthlyPaise,
    0,
  )
  const totalRequiredMonthlyPaise = activeDreams.reduce(
    (total, dream) => total + dream.requiredMonthlyPaise,
    0,
  )
  const thisMonthRange = getMonthRange(now)
  const previousMonthBase = addMonths(startOfMonth(now), -1)
  const previousMonthRange = {
    start: toISODate(previousMonthBase),
    end: toISODate(endOfMonth(previousMonthBase)),
  }
  const thisMonthContributedPaise = contributionsInRange(
    state.contributions,
    thisMonthRange.start,
    thisMonthRange.end,
  ).reduce((total, contribution) => total + contribution.amountPaise, 0)
  const lastMonthContributedPaise = contributionsInRange(
    state.contributions,
    previousMonthRange.start,
    previousMonthRange.end,
  ).reduce((total, contribution) => total + contribution.amountPaise, 0)
  const nearestDeadlineDream =
    [...activeDreams].sort((a, b) => a.deadline.localeCompare(b.deadline))[0] ??
    null

  return {
    dreamViews,
    activeDreams,
    completedDreams,
    pendingDreams,
    topDream: activeDreams[0] ?? completedDreams[0] ?? null,
    nearestDeadlineDream,
    totalTargetPaise,
    totalSavedPaise,
    totalRemainingPaise: Math.max(0, totalTargetPaise - cappedSavedPaise),
    progressPct:
      totalTargetPaise > 0
        ? Math.min(100, (cappedSavedPaise / totalTargetPaise) * 100)
        : 0,
    activeCount: activeDreams.length,
    completedCount: completedDreams.length,
    pendingCount: pendingDreams.length,
    atRiskCount: activeDreams.filter((dream) => dream.status === 'at-risk').length,
    overdueCount: dreamViews.filter((dream) => dream.status === 'overdue').length,
    onTrackCount: activeDreams.filter((dream) => dream.status === 'on-track').length,
    monthlyCapacityPaise: state.monthlyCapacityPaise,
    totalRequiredMonthlyPaise,
    totalAllocatedMonthlyPaise,
    capacityGapPaise: Math.max(
      0,
      totalRequiredMonthlyPaise - state.monthlyCapacityPaise,
    ),
    thisMonthContributedPaise,
    lastMonthContributedPaise,
    weeklyChallenge: buildChallenge(state, 'weekly', now),
    monthlyChallenge: buildChallenge(state, 'monthly', now),
    badgesEarned: state.badges.length,
  }
}

export function getDreamInsights(
  snapshot: DreamSnapshot,
  now = new Date(),
): DreamInsight[] {
  const insights: DreamInsight[] = []
  const top = snapshot.topDream

  if (snapshot.capacityGapPaise > 0) {
    insights.push({
      id: 'capacity-gap',
      tone: 'warning',
      title: 'Your dreams currently ask for more than your plan',
      body: `The active dream plan needs ${formatINRValue(snapshot.totalRequiredMonthlyPaise)} a month, but your saving capacity is ${formatINRValue(snapshot.monthlyCapacityPaise)}. A ${formatINRValue(snapshot.capacityGapPaise)} monthly gap is not a failure — it is a signal to stretch a deadline, lower one target or prioritise a single dream for now.`,
    })
  } else if (snapshot.activeCount > 0) {
    insights.push({
      id: 'capacity-covered',
      tone: 'positive',
      title: 'Your monthly capacity covers the current dream plan',
      body: `The plan needs ${formatINRValue(snapshot.totalRequiredMonthlyPaise)} a month and your capacity is ${formatINRValue(snapshot.monthlyCapacityPaise)}. Automate the transfer on income day so the plan does not depend on month-end leftovers.`,
    })
  }

  if (top) {
    insights.push({
      id: 'priority-dream',
      tone:
        top.status === 'on-track'
          ? 'positive'
          : top.status === 'tight'
            ? 'neutral'
            : 'warning',
      title:
        top.status === 'on-track'
          ? `${top.title} is on track`
          : top.status === 'overdue'
            ? `${top.title} has passed its deadline`
            : `${top.title} needs a plan adjustment`,
      body:
        top.status === 'on-track'
          ? `Your priority dream receives about ${formatINRValue(top.allocatedMonthlyPaise)} a month and needs ${formatINRValue(top.requiredMonthlyPaise)}. You have ${formatINRValue(top.remainingPaise)} left to save.`
          : `It needs ${formatINRValue(top.requiredMonthlyPaise)} a month, while the priority allocation is ${formatINRValue(top.allocatedMonthlyPaise)}. ${top.suggestedDeadline ? `A more realistic finish date would be ${formatLongDate(top.suggestedDeadline)}.` : 'Try adding capacity or moving this dream up the priority list.'}`,
    })
  }

  const nearest = snapshot.nearestDeadlineDream
  if (nearest && nearest.id !== top?.id) {
    insights.push({
      id: 'nearest-deadline',
      tone: nearest.status === 'at-risk' ? 'warning' : 'neutral',
      title: `Next date on the calendar: ${formatLongDate(nearest.deadline)}`,
      body: `${nearest.title} has ${formatINRValue(nearest.remainingPaise)} left and needs about ${formatINRValue(nearest.requiredWeeklyPaise)} a week from here. Priority rank ${nearest.priority}.`,
    })
  }

  if (snapshot.thisMonthContributedPaise > 0 || snapshot.lastMonthContributedPaise > 0) {
    const change =
      snapshot.lastMonthContributedPaise > 0
        ? ((snapshot.thisMonthContributedPaise - snapshot.lastMonthContributedPaise) /
            snapshot.lastMonthContributedPaise) *
          100
        : null
    insights.push({
      id: 'saving-momentum',
      tone:
        change === null
          ? 'neutral'
          : change >= 0
            ? 'positive'
            : 'warning',
      title:
        change === null
          ? 'A saving pattern is starting to form'
          : change >= 0
            ? `This month’s dream savings are up ${Math.round(Math.abs(change))}%`
            : `This month’s dream savings are ${Math.round(Math.abs(change))}% lower`,
      body: `${formatINRValue(snapshot.thisMonthContributedPaise)} added this month versus ${formatINRValue(snapshot.lastMonthContributedPaise)} last month. One month is a data point, not a verdict. ${formatMonthTip(now)}`,
    })
  }

  if (insights.length < 4) {
    insights.push({
      id: 'first-step-nudge',
      tone: 'tip',
      title: 'The first deposit is the hardest one',
      body: 'Pick the smallest amount that still feels meaningful and add it to your priority dream today. Momentum is built by repeating something you can actually do.',
    })
  }

  return insights.slice(0, 4)
}

function formatMonthTip(now: Date): string {
  const day = now.getDate()
  if (day <= 10) return 'Early in the month, set the transfer before the spending starts.'
  if (day <= 20) return 'There is still time to make this month’s plan feel intentional.'
  return 'A small contribution before month-end still counts. Finish gently, not perfectly.'
}

export function getDreamTrend(
  contributions: DreamContribution[],
  count = 6,
  now = new Date(),
): DreamTrendPoint[] {
  const points: DreamTrendPoint[] = []
  for (let offset = -(count - 1); offset <= 0; offset += 1) {
    const base = addMonths(startOfMonth(now), offset)
    const rangeStart = toISODate(startOfMonth(base))
    const rangeEnd =
      offset === 0
        ? toISODate(now)
        : toISODate(endOfMonth(base))
    const entries = contributionsInRange(contributions, rangeStart, rangeEnd)
    const contributedPaise = entries.reduce(
      (total, contribution) => total + contribution.amountPaise,
      0,
    )
    const cumulativePaise = contributions
      .filter((contribution) => contribution.date <= rangeEnd)
      .reduce((total, contribution) => total + contribution.amountPaise, 0)
    points.push({
      key: rangeStart,
      label: monthFormatter.format(base),
      contributedPaise,
      cumulativePaise,
      contributionCount: entries.length,
    })
  }
  return points
}

export function getDreamCategoryBreakdown(
  state: DreamState,
): DreamCategoryBreakdownItem[] {
  const savedByDream = getSavedByDream(state.contributions)
  const totals: Record<string, { savedPaise: number; dreamCount: number }> = {}
  for (const dream of state.dreams) {
    const savedPaise = Math.min(
      savedByDream[dream.id] ?? 0,
      dream.targetPaise,
    )
    const current = totals[dream.categoryId] ?? {
      savedPaise: 0,
      dreamCount: 0,
    }
    current.savedPaise += savedPaise
    current.dreamCount += 1
    totals[dream.categoryId] = current
  }
  const total = sumValues(
    Object.fromEntries(
      Object.entries(totals).map(([id, item]) => [id, item.savedPaise]),
    ),
  )
  return DREAM_CATEGORY_IDS.map((categoryId) => {
    const item = totals[categoryId] ?? { savedPaise: 0, dreamCount: 0 }
    return {
      category: DREAM_CATEGORY_BY_ID[categoryId],
      savedPaise: item.savedPaise,
      share: total > 0 ? (item.savedPaise / total) * 100 : 0,
      dreamCount: item.dreamCount,
    }
  })
    .filter((item) => item.savedPaise > 0)
    .sort((a, b) => b.savedPaise - a.savedPaise)
}

function validateDreamInput(
  input: DreamInput,
  options: { requireInitialBelowTarget?: boolean; initialSavedPaise?: number } = {},
): string | null {
  if (input.title.trim().length === 0) return 'Give your dream a name.'
  if (input.title.trim().length > 60) return 'Keep the dream name under 60 characters.'
  if (!isCategoryId(input.categoryId)) return 'Choose a valid dream category.'
  if (
    !Number.isInteger(input.targetPaise) ||
    input.targetPaise <= 0 ||
    input.targetPaise > MAX_DREAM_TARGET_PAISE
  ) {
    return 'Enter a target amount greater than zero.'
  }
  if (!isISODate(input.deadline)) return 'Choose a valid target date.'
  if (!isThemeId(input.themeId)) return 'Choose a card style.'
  if (input.note.trim().length > 160) return 'Keep the note under 160 characters.'
  if (
    options.requireInitialBelowTarget &&
    typeof options.initialSavedPaise === 'number' &&
    (options.initialSavedPaise < 0 ||
      !Number.isInteger(options.initialSavedPaise) ||
      options.initialSavedPaise >= input.targetPaise)
  ) {
    return 'Starting savings must be less than the target.'
  }
  return null
}

function validateContributionInput(
  input: DreamContributionInput,
  dream: Dream,
  savedPaise: number,
  now: Date,
): string | null {
  if (!Number.isInteger(input.amountPaise) || input.amountPaise <= 0) {
    return 'Enter a contribution greater than zero.'
  }
  if (input.amountPaise > MAX_CONTRIBUTION_PAISE) {
    return 'That contribution is larger than this demo supports.'
  }
  const remaining = dream.targetPaise - savedPaise
  if (remaining <= 0) return 'This dream is already complete.'
  if (input.amountPaise > remaining) {
    return `Add at most ${formatINRValue(remaining)} to finish this dream.`
  }
  if (!isISODate(input.date)) return 'Choose a valid contribution date.'
  if (input.date > toISODate(now)) {
    return 'Future-dated contributions are not supported in this demo.'
  }
  if (input.note.trim().length > 100) return 'Keep the note under 100 characters.'
  return null
}

function applyReward(
  state: DreamState,
  key: string,
  points: number,
  label: string,
  badgeId: DreamBadgeId | undefined,
  now: Date,
): { state: DreamState; reward: DreamReward | null } {
  if (state.rewardLedger[key]) return { state, reward: null }
  const safePoints = Math.max(0, Math.min(DREAM_MAX_SINGLE_REWARD, Math.round(points)))
  if (safePoints <= 0) return { state, reward: null }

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
      pointsEarned: state.pointsEarned + safePoints,
    },
    reward: { key, label, points: safePoints, badgeId },
  }
}

function applyMilestoneRewards(
  state: DreamState,
  dream: Dream,
  savedPaise: number,
  now: Date,
): { state: DreamState; rewards: Array<DreamReward | null> } {
  let next = state
  const rewards: Array<DreamReward | null> = []
  const progress = dream.targetPaise > 0 ? (savedPaise / dream.targetPaise) * 100 : 0

  for (const milestone of DREAM_MILESTONES) {
    if (progress < milestone.percent) continue
    const isCompletion = milestone.percent === 100
    const reward = applyReward(
      next,
      `milestone:${dream.id}:${milestone.percent}`,
      isCompletion ? DREAM_REWARDS.dreamComplete : DREAM_REWARDS.milestone,
      isCompletion ? 'Dream Achieved' : milestone.label,
      isCompletion
        ? 'dream-achieved'
        : milestone.percent === 25
          ? 'quarter-way'
          : milestone.percent === 50
            ? 'halfway-there'
            : 'home-stretch',
      now,
    )
    next = reward.state
    rewards.push(reward.reward)
  }

  return { state: next, rewards }
}

function activeDreamCount(dreams: Dream[], savedByDream: Record<string, number>): number {
  return dreams.filter(
    (dream) => (savedByDream[dream.id] ?? 0) < dream.targetPaise,
  ).length
}

export function useDreams(
  ownerKey: string,
  onReward?: (rewards: DreamReward[]) => void,
) {
  const [state, setState] = useState<DreamState>(() => loadDreamState(ownerKey))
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
      const next = loadDreamState(ownerKey)
      stateRef.current = next
      setState(next)
      persistDreamState(next)
      return
    }
    persistDreamState(state)
  }, [state, ownerKey])

  const commit = (
    nextState: DreamState,
    rewards: Array<DreamReward | null>,
  ) => {
    const filtered = rewards.filter(
      (reward): reward is DreamReward => Boolean(reward),
    )
    stateRef.current = nextState
    setState(nextState)
    persistDreamState(nextState)
    if (filtered.length > 0) rewardCallbackRef.current?.(filtered)
  }

  const addDream = (input: DreamCreateInput): { ok: boolean; error?: string; dreamId?: string } => {
    const now = new Date()
    const error = validateDreamInput(input, {
      requireInitialBelowTarget: true,
      initialSavedPaise: input.initialSavedPaise,
    })
    if (error) return { ok: false, error }

    const dream: Dream = {
      id: createId('dream'),
      title: input.title.trim(),
      categoryId: input.categoryId,
      targetPaise: input.targetPaise,
      deadline: input.deadline,
      note: input.note.trim().slice(0, 160),
      themeId: input.themeId,
      priority:
        stateRef.current.dreams.reduce(
          (max, item) => Math.max(max, item.priority),
          0,
        ) + 1,
      createdAt: now.toISOString(),
    }
    const contribution: DreamContribution | null =
      input.initialSavedPaise > 0
        ? {
            id: createId('dream-contribution'),
            dreamId: dream.id,
            amountPaise: input.initialSavedPaise,
            date: toISODate(now),
            note: 'Starting balance',
            createdAt: now.toISOString(),
          }
        : null
    let next: DreamState = {
      ...stateRef.current,
      dreams: [...stateRef.current.dreams, dream],
      contributions: contribution
        ? [...stateRef.current.contributions, contribution]
        : stateRef.current.contributions,
    }
    const rewards: Array<DreamReward | null> = []
    const firstWish = applyReward(
      next,
      'first-dream',
      DREAM_REWARDS.firstDream,
      'First Wish',
      'first-wish',
      now,
    )
    next = firstWish.state
    rewards.push(firstWish.reward)

    const savedByDream = getSavedByDream(next.contributions)
    if (activeDreamCount(next.dreams, savedByDream) >= 3) {
      const collector = applyReward(
        next,
        'dream-collector',
        DREAM_REWARDS.dreamCollector,
        'Dream Collector',
        'dream-collector',
        now,
      )
      next = collector.state
      rewards.push(collector.reward)
    }

    const milestoneRewards = applyMilestoneRewards(
      next,
      dream,
      input.initialSavedPaise,
      now,
    )
    next = milestoneRewards.state
    rewards.push(...milestoneRewards.rewards)
    commit(next, rewards)
    return { ok: true, dreamId: dream.id }
  }

  const updateDream = (id: string, input: DreamInput): DreamActionResult => {
    const now = new Date()
    const error = validateDreamInput(input)
    if (error) return { ok: false, error }
    const current = stateRef.current
    const existing = current.dreams.find((dream) => dream.id === id)
    if (!existing) return { ok: false, error: 'That dream no longer exists.' }
    const savedByDream = getSavedByDream(current.contributions)
    const savedPaise = savedByDream[id] ?? 0
    const becomesComplete = savedPaise >= input.targetPaise
    const wasComplete = Boolean(existing.completedAt) || savedPaise >= existing.targetPaise

    let next: DreamState = {
      ...current,
      dreams: current.dreams.map((dream) =>
        dream.id === id
          ? {
              ...dream,
              title: input.title.trim(),
              categoryId: input.categoryId,
              targetPaise: input.targetPaise,
              deadline: input.deadline,
              note: input.note.trim().slice(0, 160),
              themeId: input.themeId,
              completedAt: becomesComplete
                ? wasComplete
                  ? dream.completedAt ?? now.toISOString()
                  : now.toISOString()
                : undefined,
            }
          : dream,
      ),
    }
    const updated = next.dreams.find((dream) => dream.id === id)!
    const milestoneRewards = applyMilestoneRewards(next, updated, savedPaise, now)
    next = milestoneRewards.state
    commit(next, milestoneRewards.rewards)
    return { ok: true }
  }

  const deleteDream = (id: string): DreamActionResult => {
    const current = stateRef.current
    if (!current.dreams.some((dream) => dream.id === id)) {
      return { ok: false, error: 'That dream no longer exists.' }
    }
    commit(
      {
        ...current,
        dreams: normalisePriorities(
          current.dreams.filter((dream) => dream.id !== id),
        ),
        contributions: current.contributions.filter(
          (contribution) => contribution.dreamId !== id,
        ),
      },
      [],
    )
    return { ok: true }
  }

  const moveDreamPriority = (
    id: string,
    direction: 'up' | 'down',
  ): DreamActionResult => {
    const current = stateRef.current
    const savedByDream = getSavedByDream(current.contributions)
    const active = current.dreams
      .filter((dream) => (savedByDream[dream.id] ?? 0) < dream.targetPaise)
      .sort((a, b) => a.priority - b.priority)
    const index = active.findIndex((dream) => dream.id === id)
    if (index < 0) return { ok: false, error: 'That dream is complete.' }
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= active.length) return { ok: true }
    const swapped = [...active]
    const [item] = swapped.splice(index, 1)
    swapped.splice(targetIndex, 0, item)
    const order = new Map(swapped.map((dream, position) => [dream.id, position + 1]))
    const completed = current.dreams
      .filter((dream) => !order.has(dream.id))
      .sort((a, b) => a.priority - b.priority)
    const activeById = new Map(swapped.map((dream) => [dream.id, dream]))
    const reordered = [
      ...swapped.map((dream) => activeById.get(dream.id)!),
      ...completed,
    ].map((dream, position) => ({ ...dream, priority: position + 1 }))
    commit({ ...current, dreams: reordered }, [])
    return { ok: true }
  }

  const setMonthlyCapacity = (amountPaise: number): DreamActionResult => {
    if (
      !Number.isInteger(amountPaise) ||
      amountPaise < 0 ||
      amountPaise > MAX_MONTHLY_CAPACITY_PAISE
    ) {
      return { ok: false, error: 'Enter a monthly saving capacity of zero or more.' }
    }
    const now = new Date()
    let next: DreamState = {
      ...stateRef.current,
      monthlyCapacityPaise: amountPaise,
    }
    const rewards: Array<DreamReward | null> = []
    if (amountPaise > 0) {
      const planner = applyReward(
        next,
        'plan-maker',
        DREAM_REWARDS.planMaker,
        'Plan Maker',
        'plan-maker',
        now,
      )
      next = planner.state
      rewards.push(planner.reward)
    }
    commit(next, rewards)
    return { ok: true }
  }

  const addContribution = (
    input: DreamContributionInput,
  ): DreamActionResult => {
    const now = new Date()
    const current = stateRef.current
    const dream = current.dreams.find((item) => item.id === input.dreamId)
    if (!dream) return { ok: false, error: 'Choose a dream first.' }
    const savedByDream = getSavedByDream(current.contributions)
    const savedPaise = savedByDream[dream.id] ?? 0
    const error = validateContributionInput(input, dream, savedPaise, now)
    if (error) return { ok: false, error }

    const contribution: DreamContribution = {
      id: createId('dream-contribution'),
      dreamId: dream.id,
      amountPaise: input.amountPaise,
      date: input.date,
      note: input.note.trim().slice(0, 100) || 'Savings deposit',
      createdAt: now.toISOString(),
    }
    const nextSavedPaise = savedPaise + input.amountPaise
    const becomesComplete = nextSavedPaise >= dream.targetPaise

    let next: DreamState = {
      ...current,
      contributions: [...current.contributions, contribution],
      dreams: current.dreams.map((item) =>
        item.id === dream.id
          ? {
              ...item,
              ...(becomesComplete
                ? { completedAt: item.completedAt ?? now.toISOString() }
                : {}),
            }
          : item,
      ),
    }
    const rewards: Array<DreamReward | null> = []
    const firstDeposit = applyReward(
      next,
      'first-contribution',
      DREAM_REWARDS.firstContribution,
      'First Deposit',
      'first-deposit',
      now,
    )
    next = firstDeposit.state
    rewards.push(firstDeposit.reward)
    const updatedDream = next.dreams.find((item) => item.id === dream.id)!
    const milestoneRewards = applyMilestoneRewards(
      next,
      updatedDream,
      nextSavedPaise,
      now,
    )
    next = milestoneRewards.state
    rewards.push(...milestoneRewards.rewards)
    commit(next, rewards)
    return { ok: true }
  }

  const deleteContribution = (id: string): DreamActionResult => {
    const current = stateRef.current
    const contribution = current.contributions.find((item) => item.id === id)
    if (!contribution) {
      return { ok: false, error: 'That contribution no longer exists.' }
    }
    const contributions = current.contributions.filter((item) => item.id !== id)
    const savedByDream = getSavedByDream(contributions)
    const next: DreamState = {
      ...current,
      contributions,
      dreams: current.dreams.map((dream) =>
        dream.id === contribution.dreamId
          ? {
              ...dream,
              completedAt:
                (savedByDream[dream.id] ?? 0) >= dream.targetPaise
                  ? dream.completedAt
                  : undefined,
            }
          : dream,
      ),
    }
    commit(next, [])
    return { ok: true }
  }

  const claimWeeklyChallenge = (): DreamActionResult => {
    const now = new Date()
    const current = stateRef.current
    const progress = buildChallenge(current, 'weekly', now)
    if (progress.claimed) {
      return { ok: false, error: 'You already claimed this week’s dream challenge.' }
    }
    if (!progress.eligible) {
      return {
        ok: false,
        error: 'Add the required contributions and reach this week’s savings target first.',
      }
    }
    const reward = applyReward(
      current,
      `weekly:${progress.periodKey}`,
      DREAM_WEEKLY_CHALLENGE.rewardPoints,
      'Week Warrior',
      DREAM_WEEKLY_CHALLENGE.badgeId,
      now,
    )
    commit(reward.state, [reward.reward])
    return { ok: true }
  }

  const claimMonthlyChallenge = (): DreamActionResult => {
    const now = new Date()
    const current = stateRef.current
    const progress = buildChallenge(current, 'monthly', now)
    if (progress.claimed) {
      return { ok: false, error: 'You already claimed this month’s dream challenge.' }
    }
    if (!progress.eligible) {
      return {
        ok: false,
        error: 'Make the required contributions and reach this month’s savings target first.',
      }
    }
    const reward = applyReward(
      current,
      `monthly:${progress.periodKey}`,
      DREAM_MONTHLY_CHALLENGE.rewardPoints,
      'Monthly Momentum',
      DREAM_MONTHLY_CHALLENGE.badgeId,
      now,
    )
    commit(reward.state, [reward.reward])
    return { ok: true }
  }

  return {
    state,
    addDream,
    updateDream,
    deleteDream,
    moveDreamPriority,
    setMonthlyCapacity,
    addContribution,
    deleteContribution,
    claimWeeklyChallenge,
    claimMonthlyChallenge,
  }
}

export function getDreamBadgeProgress(state: DreamState): {
  earned: number
  total: number
} {
  return { earned: state.badges.length, total: DREAM_BADGES.length }
}
