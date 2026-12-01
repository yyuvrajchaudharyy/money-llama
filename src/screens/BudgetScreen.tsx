import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  ChartColumn,
  ChartPie,
  Flame,
  GraduationCap,
  Info,
  LayoutDashboard,
  Plus,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Target,
  Wallet,
} from 'lucide-react'
import clsx from 'clsx'
import { useApp } from '../app/AppContext'
import { useToast } from '../app/ToastContext'
import { BUDGET_BADGES, BUDGET_REWARDS } from '../data/budget'
import {
  getBudgetInsights,
  getBudgetSnapshot,
  getCategoryBreakdown,
  getMonthlyTrend,
  useBudget,
  type BudgetActionResult,
  type BudgetReward,
  type BudgetTransaction,
  type GoalInput,
  type SavingsGoal,
  type TransactionInput,
} from '../lib/budget'
import { formatINR, formatPoints } from '../lib/format'
import { Button } from '../components/ui/Buttons'
import { ProgressTrack, StatusPill } from '../components/budget/BudgetUI'
import { BudgetOverview } from '../components/budget/BudgetOverview'
import { ActivityPanel } from '../components/budget/ActivityPanel'
import { BudgetPlanner } from '../components/budget/BudgetPlanner'
import { GoalsPanel } from '../components/budget/GoalsPanel'
import { BudgetLearn } from '../components/budget/BudgetLearn'
import { BudgetReports } from '../components/budget/BudgetReports'
import { TransactionModal } from '../components/budget/TransactionModal'
import { ContributionModal, GoalModal } from '../components/budget/GoalModals'

type BudgetTab = 'overview' | 'activity' | 'budget' | 'goals' | 'lesson' | 'reports'

interface BudgetScreenProps {
  onExit: () => void
}

const TABS: Array<{
  id: BudgetTab
  label: string
  icon: typeof LayoutDashboard
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'activity', label: 'Activity', icon: ReceiptText },
  { id: 'budget', label: 'Budget', icon: ChartPie },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'lesson', label: 'Lesson', icon: GraduationCap },
  { id: 'reports', label: 'Reports', icon: ChartColumn },
]

export function BudgetScreen({ onExit }: BudgetScreenProps) {
  const { session, awardPoints } = useApp()
  const { showToast } = useToast()
  const ownerKey = session?.email ?? 'demo@moneylama.local'

  const rewardTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (rewardTimerRef.current) window.clearTimeout(rewardTimerRef.current)
    }
  }, [])

  const handleRewards = useCallback(
    (rewards: BudgetReward[]) => {
      const total = rewards.reduce((sum, reward) => sum + reward.points, 0)
      if (total <= 0) return
      awardPoints(total)

      const label =
        rewards.length === 1
          ? `${rewards[0].label} · +${formatPoints(rewards[0].points)} LP`
          : `${rewards.length} rewards · +${formatPoints(total)} LP`
      const badgeCount = rewards.filter((reward) => reward.badgeId).length
      const badgeText =
        badgeCount > 0
          ? ` · ${badgeCount === 1 ? 'Badge' : 'Badges'} unlocked`
          : ''

      if (rewardTimerRef.current) window.clearTimeout(rewardTimerRef.current)
      rewardTimerRef.current = window.setTimeout(() => {
        showToast(`${label}${badgeText}`)
        rewardTimerRef.current = null
      }, 650)
    },
    [awardPoints, showToast],
  )

  const {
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
  } = useBudget(ownerKey, handleRewards)

  const [activeTab, setActiveTab] = useState<BudgetTab>('overview')
  const [transactionOpen, setTransactionOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] =
    useState<BudgetTransaction | null>(null)
  const [goalOpen, setGoalOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null)
  const [contributionGoalId, setContributionGoalId] = useState<string | null>(null)

  const snapshot = useMemo(() => getBudgetSnapshot(state), [state])
  const insights = useMemo(() => getBudgetInsights(snapshot), [snapshot])
  const monthlyTrend = useMemo(
    () => getMonthlyTrend(state.transactions, 6),
    [state.transactions],
  )
  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(snapshot.monthSummary),
    [snapshot.monthSummary],
  )

  const contributionGoal =
    snapshot.goalViews.find((goal) => goal.id === contributionGoalId) ?? null

  const badgeProgress = state.badges.length
  const savingsRate = Math.round(snapshot.savingsRate)
  const challenge = snapshot.challenge
  const planRemaining = snapshot.remainingPaise
  const planTone =
    planRemaining < 0
      ? 'text-rose-300'
      : snapshot.status === 'near'
        ? 'text-amber-300'
        : 'text-champagne'

  function openAddTransaction() {
    setEditingTransaction(null)
    setTransactionOpen(true)
  }

  function openEditTransaction(transaction: BudgetTransaction) {
    setEditingTransaction(transaction)
    setTransactionOpen(true)
  }

  function closeTransactionModal() {
    setTransactionOpen(false)
    setEditingTransaction(null)
  }

  function openAddGoal() {
    setEditingGoal(null)
    setGoalOpen(true)
  }

  function openEditGoal(goal: SavingsGoal) {
    setEditingGoal(goal)
    setGoalOpen(true)
  }

  function closeGoalModal() {
    setGoalOpen(false)
    setEditingGoal(null)
  }

  function handleTransactionSave(input: TransactionInput): BudgetActionResult {
    const result = editingTransaction
      ? updateTransaction(editingTransaction.id, input)
      : addTransaction(input)
    if (result.ok) {
      showToast(editingTransaction ? 'Entry updated.' : 'Entry added to your tracker.')
    }
    return result
  }

  function handleTransactionDelete(id: string): BudgetActionResult {
    const result = deleteTransaction(id)
    if (result.ok) showToast('Entry removed from your tracker.')
    return result
  }

  function handleGoalSave(input: GoalInput): BudgetActionResult {
    const result = editingGoal ? updateGoal(editingGoal.id, input) : addGoal(input)
    if (result.ok) {
      showToast(editingGoal ? 'Savings goal updated.' : 'Savings goal created.')
    }
    return result
  }

  function handleGoalDelete(id: string): BudgetActionResult {
    const result = deleteGoal(id)
    if (result.ok) showToast('Savings goal deleted.')
    return result
  }

  function handleContribution(amountPaise: number): BudgetActionResult {
    if (!contributionGoal) {
      return { ok: false, error: 'Choose a savings goal first.' }
    }
    const result = contributeToGoal(contributionGoal.id, amountPaise)
    if (result.ok) {
      showToast(
        `${formatINR(amountPaise / 100)} added to ${contributionGoal.title}.`,
      )
    }
    return result
  }

  function handleClaimChallenge(): BudgetActionResult {
    const result = claimWeeklyChallenge()
    if (result.ok) {
      showToast('Weekly 80% challenge claimed.')
    }
    return result
  }

  return (
    <section aria-labelledby="budget-heading" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="gold-border relative overflow-hidden rounded-[26px] border border-gold/18 bg-[linear-gradient(128deg,#0b1c32_0%,#071321_55%,#081426_100%)] shadow-[0_30px_90px_-38px_rgba(0,0,0,0.92)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gold/[0.13] blur-[85px]" />
        <div className="pointer-events-none absolute -bottom-28 left-[18%] h-64 w-64 rounded-full bg-[#0a203f]/45 blur-[80px]" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-20 [mask-image:linear-gradient(130deg,black,transparent_58%)]" />

        <div className="relative p-5 sm:p-6 lg:p-7">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} />
              Dashboard
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/20 bg-champagne/[0.06] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-champagne/80">
              <ShieldCheck size={10} />
              <span className="hidden sm:inline">Local demo · illustrative data</span>
              <span className="sm:hidden">Illustrative demo</span>
            </span>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_350px] lg:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                <Wallet size={13} className="text-gold/70" />
                Budget Mode · Monthly & weekly
              </p>
              <h1
                id="budget-heading"
                className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]"
              >
                Spend with intent.{' '}
                <span className="gold-text font-display text-[1.06em] font-normal italic tracking-[-0.025em]">
                  Save with ease.
                </span>
              </h1>
              <p className="mt-3 max-w-[580px] text-[11.5px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
                Track income and expenses, give every category a limit, build savings goals and
                learn the habits that make a plan stick. Everything stays in this browser.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.055] px-2.5 py-1 text-[8px] font-bold text-champagne/75">
                  <Sparkles size={10} />
                  {formatPoints(state.pointsEarned)} LP earned in Budget
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/40">
                  <BadgeCheck size={10} className="text-gold/55" />
                  {badgeProgress} of {BUDGET_BADGES.length} badges
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/40">
                  <Target size={10} className="text-gold/55" />
                  {Math.round(snapshot.goals.progressPct)}% of goals funded
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/40">
                  <CalendarDays size={10} className="text-gold/55" />
                  {snapshot.activeCycleLabel} plan active
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Button
                  size="md"
                  onClick={openAddTransaction}
                  leading={<Plus size={13} strokeWidth={2.4} />}
                  className="h-9 rounded-xl px-4 text-[10px] font-bold"
                >
                  Add entry
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setActiveTab('budget')}
                  className="h-9 rounded-xl px-4 text-[10px] font-bold"
                >
                  Plan budget
                </Button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lesson')}
                  className="inline-flex items-center gap-1 text-[9px] font-bold text-silver/38 transition-colors hover:text-champagne"
                >
                  Lesson & earn
                  <ArrowUpRight size={11} />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-3.5 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/35">
                  This month
                </p>
                <StatusPill status={snapshot.status} />
              </div>

              <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-silver/30">
                Available balance
              </p>
              <p
                data-testid="budget-hero-balance"
                className={clsx(
                  'mt-1 text-[25px] font-extrabold leading-none tracking-[-0.05em]',
                  snapshot.availableBalancePaise >= 0 ? 'text-white' : 'text-rose-300',
                )}
              >
                {formatINR(snapshot.availableBalancePaise / 100)}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <div className="rounded-lg border border-white/[0.045] bg-white/[0.018] px-2 py-1.5">
                  <p className="text-[6.5px] font-bold uppercase tracking-[0.08em] text-silver/25">
                    Income
                  </p>
                  <p className="mt-0.5 text-[10px] font-extrabold text-emerald-300">
                    {formatINR(snapshot.incomePaise / 100)}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.045] bg-white/[0.018] px-2 py-1.5">
                  <p className="text-[6.5px] font-bold uppercase tracking-[0.08em] text-silver/25">
                    Expenses
                  </p>
                  <p className="mt-0.5 text-[10px] font-extrabold text-rose-300">
                    {formatINR(snapshot.expensePaise / 100)}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 rounded-xl border border-white/[0.05] bg-white/[0.018] px-2.5 py-2">
                <div className="flex items-center justify-between gap-2 text-[7.5px] font-semibold">
                  <span className="text-silver/30">
                    {snapshot.activeCycleLabel} plan used
                  </span>
                  <span className={planTone}>
                    {Math.round(snapshot.progressPct)}%
                  </span>
                </div>
                <ProgressTrack
                  value={snapshot.progressPct}
                  tone={snapshot.status}
                  className="mt-1.5 h-1.5"
                />
                <div className="mt-1.5 flex items-center justify-between text-[7px] font-medium text-silver/24">
                  <span>{formatINR(snapshot.spentPaise / 100)} spent</span>
                  <span>
                    {planRemaining >= 0 ? 'Left ' : 'Over '}
                    {formatINR(Math.abs(planRemaining) / 100)}
                  </span>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/[0.05] bg-white/[0.018] px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <Flame size={12} className="text-gold/65" />
                  <div>
                    <p className="text-[7.5px] font-bold text-white/70">
                      Weekly challenge
                    </p>
                    <p className="mt-0.5 text-[6.5px] font-medium text-silver/25">
                      {challenge.claimed
                        ? 'Claimed this week'
                        : challenge.eligible
                          ? 'Ready to claim'
                          : 'Keep spending low'}
                    </p>
                  </div>
                </div>
                <span
                  className={clsx(
                    'rounded-full border px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.06em]',
                    challenge.claimed
                      ? 'border-emerald-400/15 bg-emerald-400/[0.045] text-emerald-300/70'
                      : challenge.eligible
                        ? 'border-gold/18 bg-gold/[0.06] text-champagne/75'
                        : 'border-white/[0.055] text-silver/25',
                  )}
                >
                  +{BUDGET_REWARDS.weeklyChallenge} LP
                </span>
              </div>

              <p className="mt-2.5 flex items-start gap-1 text-[7px] font-medium leading-relaxed text-silver/23">
                <Info size={8} className="mt-0.5 shrink-0" />
                {savingsRate >= 20
                  ? `${savingsRate}% savings rate is above the 20% guideline.`
                  : `A ${savingsRate}% savings rate this month. Small, repeatable steps build the habit.`}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div
        role="tablist"
        aria-label="Budget dashboard sections"
        className="mt-3 flex items-center gap-1 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#080f1b]/75 p-1"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          const count =
            tab.id === 'activity'
              ? state.transactions.length
              : tab.id === 'goals'
                ? state.goals.length
                : tab.id === 'lesson'
                  ? state.badges.length
                  : null
          return (
            <button
              key={tab.id}
              id={`budget-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`budget-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[10px] font-bold transition-colors sm:px-4',
                isActive
                  ? 'bg-gold/[0.12] text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.14)]'
                  : 'text-silver/40 hover:bg-white/[0.035] hover:text-silver/75',
              )}
            >
              <Icon size={12} strokeWidth={1.9} />
              {tab.label}
              {count !== null ? (
                <span
                  className={clsx(
                    'rounded-full px-1.5 py-0.5 text-[7px] font-bold',
                    isActive ? 'bg-gold/15 text-champagne/75' : 'bg-white/[0.05] text-silver/35',
                  )}
                >
                  {count}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div
        id={`budget-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`budget-tab-${activeTab}`}
      >
        {activeTab === 'overview' ? (
          <BudgetOverview
            state={state}
            snapshot={snapshot}
            insights={insights}
            monthlyTrend={monthlyTrend}
            categoryBreakdown={categoryBreakdown}
            onAddTransaction={openAddTransaction}
            onOpenPlanner={() => setActiveTab('budget')}
            onOpenGoals={() => setActiveTab('goals')}
            onOpenReports={() => setActiveTab('reports')}
            onOpenLearn={() => setActiveTab('lesson')}
            onClaimChallenge={handleClaimChallenge}
          />
        ) : null}

        {activeTab === 'activity' ? (
          <ActivityPanel
            transactions={state.transactions}
            onAdd={openAddTransaction}
            onEdit={openEditTransaction}
          />
        ) : null}

        {activeTab === 'budget' ? (
          <BudgetPlanner
            state={state}
            snapshot={snapshot}
            onSave={saveAllocations}
            onCycleChange={setActiveCycle}
            onAddTransaction={openAddTransaction}
            showToast={showToast}
          />
        ) : null}

        {activeTab === 'goals' ? (
          <GoalsPanel
            state={state}
            snapshot={snapshot}
            onAdd={openAddGoal}
            onEdit={openEditGoal}
            onContribute={(goal) => setContributionGoalId(goal.id)}
          />
        ) : null}

        {activeTab === 'lesson' ? (
          <BudgetLearn
            state={state}
            snapshot={snapshot}
            onAnswerQuiz={answerQuiz}
            onClaimChallenge={handleClaimChallenge}
            onAddTransaction={openAddTransaction}
            onOpenPlanner={() => setActiveTab('budget')}
          />
        ) : null}

        {activeTab === 'reports' ? (
          <BudgetReports
            state={state}
            onOpenPlanner={() => setActiveTab('budget')}
            onAddTransaction={openAddTransaction}
            onOpenLearn={() => setActiveTab('lesson')}
          />
        ) : null}
      </div>

      <div className="mt-2.5 grid gap-2 rounded-2xl border border-gold/[0.11] bg-[linear-gradient(120deg,rgba(201,149,50,0.07),rgba(8,20,38,0.6))] p-3.5 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="flex items-start gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/15 bg-gold/[0.06] text-champagne">
            <Sparkles size={14} strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-[9px] font-bold text-white/80">
              Budget rewards add to your global Llama Points.
            </p>
            <p className="mt-0.5 text-[7.5px] font-medium leading-relaxed text-silver/28">
              {formatPoints(state.pointsEarned)} LP earned here so far ·{' '}
              {state.badges.length}/{BUDGET_BADGES.length} badges ·{' '}
              {snapshot.goals.completedGoals} completed{' '}
              {snapshot.goals.completedGoals === 1 ? 'goal' : 'goals'}.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('lesson')}
          className="inline-flex items-center gap-1 text-[8.5px] font-bold text-champagne/60 transition-colors hover:text-champagne"
        >
          View badges and lessons
          <ArrowUpRight size={10} />
        </button>
      </div>

      <footer className="mt-3 flex flex-col gap-2 border-t border-white/[0.045] pb-1 pt-4 text-[8px] font-medium leading-relaxed text-silver/22 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[680px]">
          Budget Mode is an educational simulation. Income, expenses, budgets and goals are
          illustrative, stored only in this browser, and not connected to a bank, UPI ID, card or
          real financial account. Points and badges have no cash value.
        </p>
        <p className="shrink-0 uppercase tracking-[0.16em]">Budget Mode · Phase 2</p>
      </footer>

      <TransactionModal
        open={transactionOpen}
        transaction={editingTransaction}
        onClose={closeTransactionModal}
        onSave={handleTransactionSave}
        onDelete={handleTransactionDelete}
      />

      <GoalModal
        open={goalOpen}
        goal={editingGoal}
        onClose={closeGoalModal}
        onSave={handleGoalSave}
        onDelete={handleGoalDelete}
      />

      <ContributionModal
        open={contributionGoal !== null}
        goal={contributionGoal}
        onClose={() => setContributionGoalId(null)}
        onContribute={handleContribution}
      />
    </section>
  )
}
