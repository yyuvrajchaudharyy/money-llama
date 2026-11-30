import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  Check,
  Info,
  Plus,
  RotateCcw,
  ShieldCheck,
  Target,
} from 'lucide-react'
import clsx from 'clsx'
import {
  BUDGET_BUCKETS,
  BUDGET_CATEGORIES,
  type BudgetBucket,
  type BudgetCategoryId,
  type BudgetCycle,
} from '../../data/budget'
import type {
  BudgetActionResult,
  BudgetSnapshot,
  BudgetState,
  BudgetStatus,
  CategoryBudgetStatus,
} from '../../lib/budget'
import { formatINR, formatPercent } from '../../lib/format'
import { BUDGET_STATUS_META } from '../../lib/budgetVisuals'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetHint,
  BudgetSectionHeading,
  CategoryIcon,
  ProgressTrack,
  StatusPill,
} from './BudgetUI'

interface BudgetPlannerProps {
  state: BudgetState
  snapshot: BudgetSnapshot
  onSave: (
    cycle: BudgetCycle,
    allocations: Record<BudgetCategoryId, number>,
  ) => BudgetActionResult
  onCycleChange: (cycle: BudgetCycle) => void
  onAddTransaction: () => void
  showToast: (message: string) => void
}

function paiseToInput(paise: number): string {
  return String(Math.round(paise / 100))
}

function inputToPaise(value: string): number {
  const amount = Number(value.replace(/,/g, ''))
  return Number.isFinite(amount) ? Math.round(amount * 100) : 0
}

function localStatus(spentPaise: number, budgetPaise: number): BudgetStatus {
  if (budgetPaise <= 0) return spentPaise > 0 ? 'over' : 'unset'
  const ratio = spentPaise / budgetPaise
  if (ratio > 1) return 'over'
  if (ratio >= 0.8) return 'near'
  return 'safe'
}

function defaultInputs(cycle: BudgetCycle): Record<BudgetCategoryId, string> {
  return Object.fromEntries(
    BUDGET_CATEGORIES.map((category) => [
      category.id,
      paiseToInput(
        cycle === 'monthly'
          ? category.monthlyDefaultPaise
          : category.weeklyDefaultPaise,
      ),
    ]),
  ) as Record<BudgetCategoryId, string>
}

export function BudgetPlanner({
  state,
  snapshot,
  onSave,
  onCycleChange,
  onAddTransaction,
  showToast,
}: BudgetPlannerProps) {
  const [inputs, setInputs] = useState<Record<BudgetCategoryId, string>>(() =>
    Object.fromEntries(
      BUDGET_CATEGORIES.map((category) => [
        category.id,
        paiseToInput(state.allocations[state.activeCycle][category.id]),
      ]),
    ) as Record<BudgetCategoryId, string>,
  )
  const [error, setError] = useState('')

  useEffect(() => {
    setInputs(
      Object.fromEntries(
        BUDGET_CATEGORIES.map((category) => [
          category.id,
          paiseToInput(state.allocations[state.activeCycle][category.id]),
        ]),
      ) as Record<BudgetCategoryId, string>,
    )
    setError('')
  }, [state.activeCycle, state.allocations])

  const allocationPaise = useMemo(
    () =>
      Object.fromEntries(
        BUDGET_CATEGORIES.map((category) => [
          category.id,
          inputToPaise(inputs[category.id]),
        ]),
      ) as Record<BudgetCategoryId, number>,
    [inputs],
  )

  const totalAllocated = useMemo(
    () => Object.values(allocationPaise).reduce((total, value) => total + value, 0),
    [allocationPaise],
  )

  const categoryRows: CategoryBudgetStatus[] = useMemo(
    () =>
      snapshot.categoryStatuses.map((item) => {
        const budget = allocationPaise[item.category.id]
        return {
          ...item,
          budgetPaise: budget,
          remainingPaise: budget - item.spentPaise,
          progressPct:
            budget > 0
              ? (item.spentPaise / budget) * 100
              : item.spentPaise > 0
                ? 100
                : 0,
          status: localStatus(item.spentPaise, budget),
        }
      }),
    [snapshot.categoryStatuses, allocationPaise],
  )

  const localWarnings = categoryRows.filter(
    (row) => row.status === 'near' || row.status === 'over',
  )
  const spentPaise = snapshot.spentPaise
  const remainingPaise = totalAllocated - spentPaise
  const progressPct =
    totalAllocated > 0 ? (spentPaise / totalAllocated) * 100 : spentPaise > 0 ? 100 : 0
  const status = localStatus(spentPaise, totalAllocated)
  const incomeBasis =
    state.activeCycle === 'monthly'
      ? snapshot.incomePaise
      : Math.round(snapshot.incomePaise / 4.33)
  const unallocated = incomeBasis - totalAllocated
  const dirty = BUDGET_CATEGORIES.some(
    (category) =>
      allocationPaise[category.id] !== state.allocations[state.activeCycle][category.id],
  )

  const bucketTotals = useMemo(() => {
    const totals: Record<BudgetBucket, number> = { needs: 0, wants: 0, future: 0 }
    for (const category of BUDGET_CATEGORIES) {
      totals[category.bucket] += allocationPaise[category.id]
    }
    return totals
  }, [allocationPaise])

  function updateInput(categoryId: BudgetCategoryId, value: string) {
    if (value !== '' && !/^\d*\.?\d{0,2}$/.test(value)) return
    setInputs((previous) => ({ ...previous, [categoryId]: value }))
    setError('')
  }

  function handleSave() {
    const result = onSave(state.activeCycle, allocationPaise)
    if (!result.ok) {
      setError(result.error ?? 'Could not save the budget plan.')
      return
    }
    showToast(
      `${state.activeCycle === 'monthly' ? 'Monthly' : 'Weekly'} plan saved · ${formatINR(totalAllocated / 100)} allocated.`,
    )
  }

  function handleSuggest() {
    setInputs(defaultInputs(state.activeCycle))
    setError('')
    showToast('Suggested category limits loaded. Save the plan to keep them.')
  }

  return (
    <section aria-labelledby="planner-heading" className="mt-3">
      <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/[0.06] blur-[70px]" />
        <BudgetSectionHeading
          eyebrow="Smart budget planner"
          title="Give every category a ceiling."
          id="planner-heading"
          icon={<ShieldCheck size={11} className="text-gold/65" />}
          description="Set a monthly or weekly limit, watch the progress bar, and rebalance before a category runs out."
          action={
            <div
              role="group"
              aria-label="Budget cycle"
              className="flex items-center gap-1 rounded-xl border border-white/[0.06] bg-black/25 p-1"
            >
              {(
                [
                  ['monthly', 'Monthly'],
                  ['weekly', 'Weekly'],
                ] as const
              ).map(([cycle, label]) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => onCycleChange(cycle)}
                  aria-pressed={state.activeCycle === cycle}
                  className={clsx(
                    'h-7 rounded-lg px-2.5 text-[8.5px] font-bold transition-colors',
                    state.activeCycle === cycle
                      ? 'bg-gold/15 text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.13)]'
                      : 'text-silver/35 hover:text-silver/70',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        />

        <div className="relative mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: 'Total allocated',
              value: formatINR(totalAllocated / 100),
              note: `${state.activeCycle} plan · ${categoryRows.filter((row) => row.budgetPaise > 0).length}/7 categories`,
              tone: 'text-white',
            },
            {
              label: 'Income basis',
              value: formatINR(incomeBasis / 100),
              note:
                state.activeCycle === 'monthly'
                  ? 'This month’s recorded income'
                  : 'Approx. weekly share of income',
              tone: 'text-emerald-300',
            },
            {
              label: 'Spent this period',
              value: formatINR(spentPaise / 100),
              note: `${Math.round(progressPct)}% of the plan used`,
              tone: 'text-rose-300/90',
            },
            {
              label: 'Remaining',
              value: formatINR(remainingPaise / 100),
              note:
                remainingPaise < 0
                  ? 'Plan is over by this amount'
                  : unallocated >= 0
                    ? `${formatINR(unallocated / 100)} of income unallocated`
                    : `${formatINR(Math.abs(unallocated) / 100)} above income`,
              tone:
                remainingPaise < 0
                  ? 'text-rose-300'
                  : status === 'near'
                    ? 'text-amber-300'
                    : 'text-champagne',
            },
          ].map((cell) => (
            <div
              key={cell.label}
              className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-3"
            >
              <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-silver/30">
                {cell.label}
              </p>
              <p
                className={clsx(
                  'mt-1.5 text-[17px] font-extrabold leading-none tracking-[-0.04em]',
                  cell.tone,
                )}
              >
                {cell.value}
              </p>
              <p className="mt-1.5 text-[7px] font-medium leading-relaxed text-silver/25">
                {cell.note}
              </p>
            </div>
          ))}
        </div>

        <div className="relative mt-3 rounded-xl border border-white/[0.05] bg-black/20 p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <StatusPill status={status} />
              <span className="text-[8px] font-semibold text-silver/32">
                {formatINR(spentPaise / 100)} spent · {formatINR(totalAllocated / 100)} planned
              </span>
            </div>
            <span className="text-[8px] font-bold text-silver/35">
              {Math.round(progressPct)}%
            </span>
          </div>
          <ProgressTrack value={progressPct} tone={status} className="mt-2.5 h-1.5" />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[7.5px] font-medium text-silver/24">
            <span>
              {remainingPaise >= 0
                ? `${formatINR(remainingPaise / 100)} remaining`
                : `${formatINR(Math.abs(remainingPaise) / 100)} over budget`}
            </span>
            <span>
              {localWarnings.length === 0
                ? 'No category limits breached or close'
                : `${localWarnings.length} categor${localWarnings.length === 1 ? 'y needs' : 'ies need'} attention`}
            </span>
          </div>
        </div>

        {localWarnings.length > 0 ? (
          <div className="relative mt-2 space-y-1.5">
            {localWarnings.slice(0, 2).map((warning) => (
              <div
                key={warning.category.id}
                className={clsx(
                  'flex items-start gap-2 rounded-xl border px-3 py-2 text-[8px] font-medium leading-relaxed',
                  warning.status === 'over'
                    ? 'border-rose-400/15 bg-rose-400/[0.045] text-rose-100/75'
                    : 'border-amber-400/15 bg-amber-400/[0.04] text-amber-100/75',
                )}
              >
                <AlertTriangle size={10} className="mt-0.5 shrink-0" />
                <span>
                  <strong className="font-bold">{warning.category.label}</strong>{' '}
                  {warning.status === 'over'
                    ? `is ${formatINR(Math.abs(warning.remainingPaise) / 100)} over its limit.`
                    : `is at ${Math.round(warning.progressPct)}% of its limit with ${formatINR(Math.max(0, warning.remainingPaise) / 100)} left.`}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <div className="relative mt-4 grid gap-2.5 xl:grid-cols-[1fr_290px]">
          <div className="overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.012]">
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.045] px-3.5 py-3">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-champagne/45">
                  Category limits
                </p>
                <p className="mt-0.5 text-[10px] font-bold text-white/70">
                  Adjust each {state.activeCycle === 'monthly' ? 'month' : 'week'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSuggest}
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2 py-1.5 text-[7.5px] font-bold text-silver/35 transition-colors hover:border-gold/20 hover:text-champagne"
              >
                <RotateCcw size={9} />
                Suggest
              </button>
            </div>

            <div className="divide-y divide-white/[0.035]">
              {categoryRows.map((item) => {
                const meta = BUDGET_STATUS_META[item.status]
                return (
                  <div
                    key={item.category.id}
                    className="grid gap-2 px-3.5 py-3 sm:grid-cols-[minmax(0,1fr)_130px] sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <CategoryIcon categoryId={item.category.id} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-[9px] font-bold text-white/78">
                              {item.category.label}
                            </p>
                            <span className="rounded-full border border-white/[0.055] bg-white/[0.02] px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.08em] text-silver/25">
                              {item.category.bucket}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[7.5px] font-medium text-silver/25">
                            {formatINR(item.spentPaise / 100)} spent ·{' '}
                            {item.remainingPaise >= 0
                              ? `${formatINR(item.remainingPaise / 100)} left`
                              : `${formatINR(Math.abs(item.remainingPaise) / 100)} over`}
                          </p>
                        </div>
                        <StatusPill status={item.status} className="hidden sm:inline-flex" />
                      </div>
                      <ProgressTrack
                        value={item.progressPct}
                        tone={item.status}
                        className="mt-2 h-1"
                      />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div
                        className={clsx(
                          'flex h-8 flex-1 items-center rounded-lg border bg-black/20 px-2 transition-colors focus-within:border-gold/35',
                          item.status === 'over'
                            ? 'border-rose-400/20'
                            : item.status === 'near'
                              ? 'border-amber-400/18'
                              : 'border-white/[0.06]',
                        )}
                      >
                        <span className="text-[9px] font-bold text-champagne/50">₹</span>
                        <input
                          type="text"
                          inputMode="decimal"
                          aria-label={`${item.category.label} ${state.activeCycle} budget`}
                          value={inputs[item.category.id]}
                          onChange={(event) =>
                            updateInput(item.category.id, event.target.value)
                          }
                          className="h-full min-w-0 flex-1 bg-transparent px-1 text-right text-[10px] font-bold text-white outline-none"
                        />
                        <span className="text-[7px] font-medium text-silver/24">
                          /{state.activeCycle === 'monthly' ? 'mo' : 'wk'}
                        </span>
                      </div>
                      <span className={clsx('w-[34px] text-right text-[7px] font-bold', meta.textClass)}>
                        {item.budgetPaise > 0 ? `${Math.round(item.progressPct)}%` : '—'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-2xl border border-white/[0.05] bg-white/[0.018] p-3.5">
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-champagne/45">
                <Target size={10} className="text-gold/60" />
                50/30/20 guide
              </p>
              <p className="mt-1 text-[8px] font-medium leading-relaxed text-silver/26">
                A flexible starting point. Your own needs may deserve a different split.
              </p>

              <div className="mt-3 space-y-2.5">
                {BUDGET_BUCKETS.map((bucket) => {
                  const amount = bucketTotals[bucket.id]
                  const share = totalAllocated > 0 ? (amount / totalAllocated) * 100 : 0
                  return (
                    <div key={bucket.id}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[8px] font-semibold text-silver/45">
                          {bucket.label}
                        </span>
                        <span className="text-[7.5px] font-semibold text-silver/28">
                          {Math.round(share)}% · guide {bucket.targetPercent}%
                        </span>
                      </div>
                      <div className="relative mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.055]">
                        <div
                          className="h-full rounded-full transition-[width] duration-500"
                          style={{
                            width: `${Math.min(100, share)}%`,
                            backgroundColor: bucket.color,
                          }}
                        />
                        <span
                          className="absolute top-0 h-full w-px bg-white/35"
                          style={{ left: `${bucket.targetPercent}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="mt-3 rounded-lg border border-white/[0.045] bg-black/20 px-2 py-1.5 text-[7px] font-medium leading-relaxed text-silver/24">
                {formatPercent(
                  totalAllocated > 0
                    ? ((bucketTotals.needs + bucketTotals.wants) / totalAllocated) * 100
                    : 0,
                )}{' '}
                of this plan goes to spending and{' '}
                {formatPercent(
                  totalAllocated > 0 ? (bucketTotals.future / totalAllocated) * 100 : 0,
                )}{' '}
                to future-focused categories.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.05] bg-white/[0.018] p-3.5">
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.14em] text-champagne/45">
                <CalendarDays size={10} className="text-gold/60" />
                How this cycle works
              </p>
              <p className="mt-1.5 text-[8px] font-medium leading-relaxed text-silver/28">
                This {state.activeCycle} plan tracks expenses from{' '}
                <span className="font-bold text-silver/55">
                  {snapshot.currentCycleSummary.range.start}
                </span>{' '}
                to{' '}
                <span className="font-bold text-silver/55">
                  {snapshot.currentCycleSummary.range.end}
                </span>
                . Categories turn amber at 80% and rose when they cross the limit.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={onAddTransaction}
                leading={<Plus size={10} />}
                className="mt-2.5 h-7 rounded-lg px-2.5 text-[7.5px] font-bold"
              >
                Track a new expense
              </Button>
            </div>
          </div>
        </div>

        {error ? (
          <motion.p
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mt-3 rounded-lg border border-rose-400/15 bg-rose-400/[0.055] px-3 py-2 text-[9px] font-semibold text-rose-200/85"
          >
            {error}
          </motion.p>
        ) : null}

        <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.045] pt-3">
          <Button
            size="sm"
            onClick={handleSave}
            leading={<Check size={11} strokeWidth={2.3} />}
            className="h-9 rounded-lg px-3.5 text-[9px] font-bold"
          >
            Save {state.activeCycle} plan
          </Button>
          {dirty ? (
            <span className="text-[8px] font-semibold text-amber-300/65">
              Unsaved changes
            </span>
          ) : (
            <span className="text-[8px] font-medium text-silver/25">
              Limits are saved locally
            </span>
          )}
          <button
            type="button"
            onClick={onAddTransaction}
            className="ml-auto inline-flex items-center gap-1 text-[8px] font-bold text-champagne/55 hover:text-champagne"
          >
            Add an entry
            <ArrowRight size={10} />
          </button>
        </div>
      </div>

      <BudgetHint className="mt-2">
        <Info size={9} className="mt-0.5 shrink-0" />
        Budget limits are a planning tool, not a restriction. Rebalancing when life changes is a
        healthy part of budgeting.
      </BudgetHint>
    </section>
  )
}
