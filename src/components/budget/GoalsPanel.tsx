import { motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarClock,
  CircleCheckBig,
  Info,
  Pencil,
  PiggyBank,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import clsx from 'clsx'
import type { BudgetSnapshot, BudgetState, GoalView } from '../../lib/budget'
import { formatDateRange, getCurrentMonthRange } from '../../lib/budget'
import { formatINR } from '../../lib/format'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetEmptyState,
  BudgetSectionHeading,
  ProgressTrack,
} from './BudgetUI'

interface GoalsPanelProps {
  state: BudgetState
  snapshot: BudgetSnapshot
  onAdd: () => void
  onEdit: (goal: GoalView) => void
  onContribute: (goal: GoalView) => void
}

function deadlineText(goal: GoalView): string {
  if (goal.status === 'complete') return 'Goal complete'
  if (goal.daysRemaining < 0) {
    const days = Math.abs(goal.daysRemaining)
    return `${days} ${days === 1 ? 'day' : 'days'} overdue`
  }
  return `${goal.daysRemaining} ${goal.daysRemaining === 1 ? 'day' : 'days'} left`
}

export function GoalsPanel({
  state,
  snapshot,
  onAdd,
  onEdit,
  onContribute,
}: GoalsPanelProps) {
  const goals = snapshot.goalViews
  const monthlySurplus = Math.max(0, snapshot.monthSummary.netPaise)
  const requiredMonthly = snapshot.goals.requiredMonthlyPaise
  const commitmentGap = requiredMonthly - monthlySurplus
  const nearestGoal = goals.find((goal) => goal.status !== 'complete') ?? null

  return (
    <section aria-labelledby="goals-heading" className="mt-3">
      <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/[0.065] blur-[70px]" />
        <BudgetSectionHeading
          eyebrow="Savings goal tracker"
          title="Turn plans into progress."
          id="goals-heading"
          icon={<Target size={11} className="text-gold/65" />}
          description="Create a target, set a deadline, and see exactly what each month needs from you."
          action={
            <Button
              size="sm"
              onClick={onAdd}
              leading={<Plus size={12} strokeWidth={2.4} />}
              className="h-8 rounded-lg px-3 text-[9px] font-bold"
            >
              New goal
            </Button>
          }
        />

        <div className="relative mt-4 grid gap-2.5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-white/[0.055] bg-black/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[7.5px] font-bold uppercase tracking-[0.13em] text-silver/30">
                  Combined savings progress
                </p>
                <p className="mt-1.5 text-[24px] font-extrabold leading-none tracking-[-0.045em] text-white">
                  {formatINR(snapshot.goals.totalSavedPaise / 100)}
                  <span className="ml-1 text-[11px] font-semibold text-silver/27">
                    of {formatINR(snapshot.goals.totalTargetPaise / 100)}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[22px] font-extrabold leading-none tracking-[-0.04em] text-champagne">
                  {Math.round(snapshot.goals.progressPct)}%
                </p>
                <p className="mt-1 text-[7.5px] font-medium text-silver/26">
                  funded
                </p>
              </div>
            </div>
            <ProgressTrack
              value={snapshot.goals.progressPct}
              className="mt-3 h-2"
              barClassName="from-gold to-champagne"
            />
            <div className="mt-2 flex items-center justify-between text-[7.5px] font-medium text-silver/24">
              <span>{snapshot.goals.activeGoals} active goals</span>
              <span>{snapshot.goals.completedGoals} completed</span>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/[0.12] bg-gold/[0.035] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[7.5px] font-bold uppercase tracking-[0.13em] text-champagne/55">
                Monthly commitment
              </p>
              <PiggyBank size={14} className="text-gold/65" />
            </div>
            <p className="mt-1.5 text-[24px] font-extrabold leading-none tracking-[-0.045em] text-white">
              {formatINR(requiredMonthly / 100)}
            </p>
            <p className="mt-1.5 text-[8px] font-medium leading-relaxed text-silver/35">
              needed each month across active goals. This month&apos;s surplus is{' '}
              <span className="font-bold text-emerald-300/85">
                {formatINR(monthlySurplus / 100)}
              </span>
              .
            </p>
            <div
              className={clsx(
                'mt-2.5 flex items-start gap-1.5 rounded-lg border px-2 py-1.5 text-[7.5px] font-medium leading-relaxed',
                commitmentGap > 0
                  ? 'border-amber-400/15 bg-amber-400/[0.04] text-amber-100/70'
                  : 'border-emerald-400/14 bg-emerald-400/[0.04] text-emerald-100/65',
              )}
            >
              {commitmentGap > 0 ? (
                <>
                  <Info size={9} className="mt-0.5 shrink-0" />
                  Goals ask for {formatINR(commitmentGap / 100)} more than this month&apos;s
                  surplus. Stretch a deadline or prioritise one goal.
                </>
              ) : (
                <>
                  <Sparkles size={9} className="mt-0.5 shrink-0" />
                  Your current surplus covers the full monthly plan. Automate it on income day.
                </>
              )}
            </div>
          </div>
        </div>

        {goals.length === 0 ? (
          <BudgetEmptyState
            icon={<Target size={21} strokeWidth={1.6} />}
            title="No savings goals yet."
            description="Create a goal for a gadget, education, an emergency fund or anything that matters to you."
            action={
              <Button size="sm" onClick={onAdd} className="h-8 rounded-lg text-[8.5px]">
                Create your first goal
              </Button>
            }
          />
        ) : (
          <div className="relative mt-3 grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
            {goals.map((goal, index) => {
              const complete = goal.status === 'complete'
              const overdue = goal.status === 'overdue'
              const ringColor = complete ? '#6ee7b7' : overdue ? '#fb7185' : '#f3d27a'
              return (
                <motion.article
                  key={goal.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.06, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  data-testid={`goal-card-${goal.id}`}
                  className="relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.055] bg-[linear-gradient(150deg,rgba(10,24,43,0.8),rgba(6,13,24,0.9))] p-3.5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="relative grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full"
                      style={{
                        background: `conic-gradient(${ringColor} ${Math.min(100, goal.progressPct) * 3.6}deg, rgba(255,255,255,0.065) 0)`,
                      }}
                      aria-label={`${Math.round(goal.progressPct)}% of goal saved`}
                    >
                      <div className="grid h-[47px] w-[47px] place-items-center rounded-full bg-[#081321]">
                        {complete ? (
                          <CircleCheckBig size={18} className="text-emerald-300" />
                        ) : (
                          <Target size={17} style={{ color: ringColor }} />
                        )}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <p className="truncate text-[12px] font-extrabold tracking-[-0.02em] text-white">
                          {goal.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => onEdit(goal)}
                          aria-label={`Edit ${goal.title}`}
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-white/[0.055] bg-white/[0.02] text-silver/35 transition-colors hover:border-gold/20 hover:text-champagne"
                        >
                          <Pencil size={9} />
                        </button>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-[7.5px] font-medium text-silver/28">
                        <CalendarClock size={9} className="shrink-0" />
                        {deadlineText(goal)}
                        <span className="h-0.5 w-0.5 rounded-full bg-silver/25" />
                        {goal.deadline}
                      </p>
                      <span
                        className={clsx(
                          'mt-1.5 inline-flex rounded-full border px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.08em]',
                          complete
                            ? 'border-emerald-400/16 bg-emerald-400/[0.05] text-emerald-300/80'
                            : overdue
                              ? 'border-rose-400/16 bg-rose-400/[0.05] text-rose-300/80'
                              : 'border-gold/15 bg-gold/[0.045] text-champagne/65',
                        )}
                      >
                        {complete ? 'Complete' : overdue ? 'Needs attention' : 'Saving'}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[17px] font-extrabold leading-none tracking-[-0.04em] text-white">
                    {formatINR(goal.savedPaise / 100)}
                    <span className="ml-1 text-[8px] font-semibold text-silver/24">
                      saved of {formatINR(goal.targetPaise / 100)}
                    </span>
                  </p>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[7.5px] font-semibold">
                      <span className="text-silver/28">{Math.round(goal.progressPct)}% funded</span>
                      <span className="text-silver/28">
                        {formatINR(goal.remainingPaise / 100)} to go
                      </span>
                    </div>
                    <ProgressTrack
                      value={goal.progressPct}
                      className="mt-1.5 h-1.5"
                      barClassName={
                        complete
                          ? 'from-emerald-400 to-emerald-200'
                          : overdue
                            ? 'from-rose-500 to-rose-300'
                            : 'from-gold to-champagne'
                      }
                    />
                  </div>

                  {goal.note ? (
                    <p className="mt-2.5 line-clamp-2 text-[8px] font-medium leading-relaxed text-silver/26">
                      {goal.note}
                    </p>
                  ) : null}

                  <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-white/[0.04] pt-3">
                    <div>
                      <p className="text-[7px] font-bold uppercase tracking-[0.09em] text-silver/24">
                        Required / month
                      </p>
                      <p className="mt-0.5 text-[10px] font-extrabold text-champagne">
                        {complete
                          ? 'Done'
                          : goal.requiredMonthlyPaise > 0
                            ? formatINR(goal.requiredMonthlyPaise / 100)
                            : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[7px] font-bold uppercase tracking-[0.09em] text-silver/24">
                        Deadline
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-white/60">
                        {complete ? 'Reached' : goal.deadline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onContribute(goal)}
                      disabled={complete}
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-gold/15 bg-gold/[0.06] text-[8px] font-bold text-champagne/75 transition-colors hover:border-gold/30 hover:bg-gold/[0.1] disabled:opacity-35"
                    >
                      <Plus size={10} />
                      {complete ? 'Goal reached' : 'Add money'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(goal)}
                      aria-label={`Edit goal ${goal.title}`}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-silver/35 transition-colors hover:border-gold/20 hover:text-champagne"
                    >
                      <Pencil size={10} />
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>

      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
            <TrendingUp size={11} className="text-gold/65" />
            Savings plan check
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[
              {
                label: 'Monthly surplus',
                value: formatINR(monthlySurplus / 100),
                note: `Income minus expenses · ${formatDateRange(getCurrentMonthRange())}`,
                tone: 'text-emerald-300',
              },
              {
                label: 'Goal commitment',
                value: formatINR(requiredMonthly / 100),
                note: 'Total required per month',
                tone: 'text-champagne',
              },
              {
                label: 'Nearest deadline',
                value: nearestGoal ? nearestGoal.deadline : '—',
                note: nearestGoal ? nearestGoal.title : 'All goals complete',
                tone: 'text-white',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-3"
              >
                <p className="text-[7px] font-bold uppercase tracking-[0.1em] text-silver/28">
                  {stat.label}
                </p>
                <p
                  className={clsx(
                    'mt-1.5 text-[14px] font-extrabold tracking-[-0.03em]',
                    stat.tone,
                  )}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-[7px] font-medium leading-relaxed text-silver/24">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-start gap-1.5 text-[7.5px] font-medium leading-relaxed text-silver/23">
            <Info size={9} className="mt-0.5 shrink-0" />
            Required monthly saving assumes contributions are spread evenly until the deadline.
            Adjust a deadline if the amount feels unrealistic — a plan you can keep beats a
            perfect plan you abandon.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[22px] border border-gold/[0.13] bg-[linear-gradient(140deg,rgba(201,149,50,0.1),rgba(8,20,38,0.9)_60%)] p-4 sm:p-5">
          <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gold/[0.1] blur-[55px]" />
          <div className="relative">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
              Habit builder
            </p>
            <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
              Save on income day.
            </h3>
            <p className="mt-1.5 text-[8.5px] font-medium leading-relaxed text-silver/34">
              Move even a small amount to a goal the day money arrives. It is easier to protect
              savings than to find them at month-end.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-full border border-white/[0.06] bg-white/[0.025] px-2 py-1 text-[7px] font-semibold text-silver/35">
                {state.goals.length} goals tracked
              </span>
              <span className="rounded-full border border-white/[0.06] bg-white/[0.025] px-2 py-1 text-[7px] font-semibold text-silver/35">
                {state.badges.filter((badge) => badge.id === 'first-saver').length > 0
                  ? 'First Saver earned'
                  : 'First Saver available'}
              </span>
            </div>
            <button
              type="button"
              onClick={onAdd}
              className="mt-3 inline-flex items-center gap-1 text-[8.5px] font-bold text-champagne/60 transition-colors hover:text-champagne"
            >
              Add another goal
              <ArrowRight size={10} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-2 flex items-start gap-1.5 rounded-xl border border-white/[0.045] bg-white/[0.012] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        <Info size={9} className="mt-0.5 shrink-0" />
        Goal balances are illustrative and stored locally. Contributions here do not move real
        money or create a bank transfer. Required saving is an educational estimate.
      </p>
    </section>
  )
}
