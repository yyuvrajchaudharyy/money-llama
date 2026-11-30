import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ChartPie,
  Flame,
  Info,
  Lightbulb,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import clsx from 'clsx'
import type { BudgetState } from '../../lib/budget'
import type {
  BudgetInsight,
  BudgetSnapshot,
  CategoryBreakdownItem,
  TrendPoint,
} from '../../lib/budget'
import { formatINR, formatSignedPercent } from '../../lib/format'
import { BUDGET_CHART_COLORS } from '../../lib/budgetVisuals'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetSectionHeading,
  CategoryIcon,
  ProgressTrack,
  StatusPill,
} from './BudgetUI'

interface BudgetOverviewProps {
  state: BudgetState
  snapshot: BudgetSnapshot
  insights: BudgetInsight[]
  monthlyTrend: TrendPoint[]
  categoryBreakdown: CategoryBreakdownItem[]
  onAddTransaction: () => void
  onOpenPlanner: () => void
  onOpenGoals: () => void
  onOpenReports: () => void
  onOpenLearn: () => void
  onClaimChallenge: () => void
}

interface ChartTooltipProps {
  active?: boolean
  payload?: Array<{
    dataKey?: string
    value?: number
    payload?: TrendPoint
  }>
}

function TrendTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null
  return (
    <div className="rounded-xl border border-gold/20 bg-[#081426]/96 px-3 py-2 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/45">
        {point.label}
      </p>
      <div className="mt-1.5 space-y-1 text-[9px]">
        <div className="flex items-center justify-between gap-4">
          <span className="text-silver/40">Income</span>
          <span className="font-bold text-emerald-300">{formatINR(point.income)}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-silver/40">Expenses</span>
          <span className="font-bold text-rose-300">{formatINR(point.expense)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-1">
          <span className="text-silver/40">Saved</span>
          <span className="font-bold text-champagne">{formatINR(point.net)}</span>
        </div>
      </div>
    </div>
  )
}

const insightIcons = {
  positive: TrendingUp,
  warning: AlertTriangle,
  neutral: Info,
  tip: Lightbulb,
} as const

const insightTones = {
  positive: {
    icon: 'border-emerald-400/16 bg-emerald-400/[0.055] text-emerald-300',
    dot: 'bg-emerald-300',
  },
  warning: {
    icon: 'border-amber-400/16 bg-amber-400/[0.055] text-amber-300',
    dot: 'bg-amber-300',
  },
  neutral: {
    icon: 'border-sky-400/16 bg-sky-400/[0.055] text-sky-300',
    dot: 'bg-sky-300',
  },
  tip: {
    icon: 'border-gold/18 bg-gold/[0.065] text-champagne',
    dot: 'bg-champagne',
  },
} as const

export function BudgetOverview({
  state,
  snapshot,
  insights,
  monthlyTrend,
  categoryBreakdown,
  onAddTransaction,
  onOpenPlanner,
  onOpenGoals,
  onOpenReports,
  onOpenLearn,
  onClaimChallenge,
}: BudgetOverviewProps) {
  const expenseChangeTone =
    snapshot.expenseChangePct === null
      ? 'text-silver/35'
      : snapshot.expenseChangePct > 0
        ? 'text-rose-300'
        : 'text-emerald-300'

  const topCategories = useMemo(
    () =>
      [...snapshot.categoryStatuses]
        .sort((a, b) => {
          const priority = { over: 0, near: 1, safe: 2, unset: 3 }
          return priority[a.status] - priority[b.status] || b.progressPct - a.progressPct
        })
        .slice(0, 4),
    [snapshot.categoryStatuses],
  )

  const goalPreview = snapshot.goalViews.find((goal) => goal.status !== 'complete')
  const challenge = snapshot.challenge
  const remainingBudgetTone =
    snapshot.remainingPaise < 0
      ? 'text-rose-300'
      : snapshot.status === 'near'
        ? 'text-amber-300'
        : 'text-champagne'

  const kpis = [
    {
      label: 'Available balance',
      value: formatINR(snapshot.availableBalancePaise / 100),
      note: `${snapshot.monthLabel} · income minus expenses`,
      icon: Wallet,
      testId: 'budget-available',
      tone:
        snapshot.availableBalancePaise >= 0
          ? 'text-white'
          : 'text-rose-300',
      iconClass:
        snapshot.availableBalancePaise >= 0
          ? 'border-gold/18 bg-gold/[0.07] text-champagne'
          : 'border-rose-400/18 bg-rose-400/[0.06] text-rose-300',
    },
    {
      label: 'Monthly income',
      value: formatINR(snapshot.incomePaise / 100),
      note: `${state.transactions.filter((transaction) => transaction.type === 'income' && transaction.date >= snapshot.monthSummary.range.start).length} income entries this month`,
      icon: TrendingUp,
      testId: 'budget-income',
      tone: 'text-emerald-300',
      iconClass: 'border-emerald-400/18 bg-emerald-400/[0.06] text-emerald-300',
    },
    {
      label: 'Total expenses',
      value: formatINR(snapshot.expensePaise / 100),
      note:
        snapshot.expenseChangePct === null
          ? `${snapshot.monthSummary.expenseCount} expense entries`
          : `${formatSignedPercent(snapshot.expenseChangePct)} vs last month`,
      icon: TrendingDown,
      testId: 'budget-expenses',
      tone: 'text-white',
      iconClass: 'border-rose-400/16 bg-rose-400/[0.055] text-rose-300',
      noteClass: expenseChangeTone,
    },
    {
      label: 'Remaining budget',
      value: formatINR(snapshot.remainingPaise / 100),
      note: `${Math.round(snapshot.progressPct)}% of ${snapshot.activeCycleLabel} plan used`,
      icon: Target,
      testId: 'budget-remaining',
      tone: remainingBudgetTone,
      iconClass:
        snapshot.status === 'over'
          ? 'border-rose-400/18 bg-rose-400/[0.06] text-rose-300'
          : snapshot.status === 'near'
            ? 'border-amber-400/18 bg-amber-400/[0.06] text-amber-300'
            : 'border-gold/18 bg-gold/[0.07] text-champagne',
    },
  ]

  return (
    <section aria-labelledby="budget-overview-heading" className="mt-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-champagne/50">
            Financial overview
          </p>
          <h2
            id="budget-overview-heading"
            className="mt-1 text-[21px] font-extrabold tracking-[-0.04em] text-white sm:text-[24px]"
          >
            {snapshot.monthLabel}, at a glance.
          </h2>
          <p className="mt-1 text-[9.5px] font-medium text-silver/33">
            One clear picture of what came in, what went out and what is left to plan.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            onClick={onAddTransaction}
            leading={<span className="text-[14px] leading-none">+</span>}
            className="h-8 rounded-lg px-3 text-[9px] font-bold"
          >
            Add entry
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenPlanner}
            className="h-8 rounded-lg px-3 text-[9px] font-bold"
          >
            Plan budget
          </Button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 xl:grid-cols-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className={clsx(
                budgetPanelClass,
                'p-3.5',
                index === 3 && 'col-span-2 xl:col-span-1',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[7.5px] font-bold uppercase tracking-[0.13em] text-silver/35">
                  {kpi.label}
                </p>
                <span
                  className={clsx(
                    'grid h-6 w-6 shrink-0 place-items-center rounded-lg border',
                    kpi.iconClass,
                  )}
                >
                  <Icon size={11} strokeWidth={1.9} />
                </span>
              </div>
              <p
                data-testid={kpi.testId}
                className={clsx(
                  'mt-2.5 truncate text-[19px] font-extrabold leading-none tracking-[-0.045em] sm:text-[22px]',
                  kpi.tone,
                )}
              >
                {kpi.value}
              </p>
              <p
                className={clsx(
                  'mt-1.5 truncate text-[7.5px] font-medium text-silver/26',
                  kpi.noteClass,
                )}
              >
                {kpi.note}
              </p>
              {index === 3 ? (
                <ProgressTrack
                  value={snapshot.progressPct}
                  tone={snapshot.status}
                  className="mt-2 h-1"
                />
              ) : null}
            </motion.div>
          )
        })}
      </div>

      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.55fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(budgetPanelClass, 'p-4 sm:p-5')}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/[0.06] blur-[70px]" />
          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <TrendingUp size={11} className="text-gold/70" />
                Cash-flow trend
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Six months of money in and out.
              </h3>
            </div>
            <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[7px] font-bold uppercase tracking-[0.09em] text-silver/30">
              Monthly
            </span>
          </div>

          <div className="relative mt-3 h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyTrend} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid
                  stroke={BUDGET_CHART_COLORS.grid}
                  strokeDasharray="3 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: BUDGET_CHART_COLORS.axis,
                    fontSize: 8,
                    fontWeight: 600,
                  }}
                  dy={8}
                />
                <YAxis
                  orientation="right"
                  width={52}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: BUDGET_CHART_COLORS.axis,
                    fontSize: 8,
                    fontWeight: 600,
                  }}
                  tickFormatter={(value: number) =>
                    value >= 1000 ? `₹${Math.round(value / 1000)}k` : `₹${value}`
                  }
                />
                <Tooltip
                  content={<TrendTooltip />}
                  cursor={{ stroke: 'rgba(243,210,122,0.2)', strokeWidth: 1 }}
                />
                <Bar
                  dataKey="income"
                  name="Income"
                  fill={BUDGET_CHART_COLORS.income}
                  fillOpacity={0.52}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={18}
                />
                <Bar
                  dataKey="expense"
                  name="Expenses"
                  fill={BUDGET_CHART_COLORS.expense}
                  fillOpacity={0.42}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={18}
                />
                <Line
                  type="monotone"
                  dataKey="net"
                  name="Saved"
                  stroke={BUDGET_CHART_COLORS.savings}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 3, fill: BUDGET_CHART_COLORS.savings, stroke: '#07101d', strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="relative mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[7.5px] font-medium text-silver/27">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-sm bg-emerald-300/65" /> Income
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-sm bg-rose-300/65" /> Expenses
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-champagne" /> Saved
            </span>
            <span className="ml-auto inline-flex items-center gap-1">
              <Info size={9} /> Seeded demo history
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
          className={clsx(budgetPanelClass, 'p-4 sm:p-5')}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <ChartPie size={11} className="text-gold/70" />
                Where it goes
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Category mix
              </h3>
            </div>
            <span className="text-right text-[8px] font-medium leading-relaxed text-silver/28">
              This month
              <br />
              <span className="font-bold text-white/60">{formatINR(snapshot.expensePaise / 100)}</span>
            </span>
          </div>

          {categoryBreakdown.length === 0 ? (
            <div className="flex h-[190px] flex-col items-center justify-center text-center">
              <ChartPie size={26} className="text-gold/35" />
              <p className="mt-2 text-[10px] font-bold text-silver/45">No expenses yet this month.</p>
              <button
                type="button"
                onClick={onAddTransaction}
                className="mt-2 text-[8.5px] font-bold text-champagne/70 hover:text-champagne"
              >
                Add your first entry
              </button>
            </div>
          ) : (
            <>
              <div className="relative mx-auto mt-1 h-[150px] max-w-[270px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryBreakdown}
                      dataKey="amountPaise"
                      nameKey="category.label"
                      cx="50%"
                      cy="50%"
                      innerRadius={51}
                      outerRadius={72}
                      paddingAngle={2.5}
                      stroke="none"
                    >
                      {categoryBreakdown.map((item) => (
                        <Cell key={item.category.id} fill={item.category.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, name) => [
                        formatINR(Number(value ?? 0) / 100),
                        String(name ?? 'Category'),
                      ]}
                      contentStyle={{
                        background: 'rgba(8,20,38,0.97)',
                        border: '1px solid rgba(243,210,122,0.18)',
                        borderRadius: 12,
                        fontSize: 9,
                        color: '#fff',
                      }}
                      itemStyle={{ color: '#f3d27a' }}
                      labelStyle={{ color: 'rgba(174,184,199,0.6)', fontSize: 8 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-[7px] font-bold uppercase tracking-[0.11em] text-silver/28">
                    Expenses
                  </p>
                  <p className="mt-0.5 text-[14px] font-extrabold tracking-[-0.03em] text-white">
                    {formatINR(snapshot.expensePaise / 100)}
                  </p>
                </div>
              </div>

              <div className="mt-1 space-y-1.5">
                {categoryBreakdown.slice(0, 4).map((item) => (
                  <div key={item.category.id} className="flex items-center gap-2">
                    <CategoryIcon categoryId={item.category.id} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[8.5px] font-bold text-silver/55">
                          {item.category.label}
                        </span>
                        <span className="shrink-0 text-[8px] font-semibold text-silver/33">
                          {Math.round(item.share)}%
                        </span>
                      </div>
                      <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.055]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.share}%`,
                            backgroundColor: item.category.color,
                          }}
                        />
                      </div>
                    </div>
                    <span className="w-[62px] shrink-0 text-right text-[8px] font-bold text-white/60">
                      {formatINR(item.amountPaise / 100)}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenReports}
                className="mt-3 inline-flex items-center gap-1 text-[8px] font-bold text-champagne/60 transition-colors hover:text-champagne"
              >
                Open full reports
                <ArrowRight size={10} />
              </button>
            </>
          )}
        </motion.div>
      </div>

      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <BudgetSectionHeading
            eyebrow="Budget pulse"
            title={`Your ${snapshot.activeCycleLabel} plan`}
            icon={<Target size={11} className="text-gold/65" />}
            description={`${formatINR(snapshot.totalBudgetPaise / 100)} allocated across ${snapshot.budgetCount} categories.`}
            action={
              <button
                type="button"
                onClick={onOpenPlanner}
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 text-[8px] font-bold text-silver/40 transition-colors hover:border-gold/20 hover:text-champagne"
              >
                Edit plan
                <ArrowRight size={10} />
              </button>
            }
          />

          <div className="mt-4 rounded-xl border border-white/[0.05] bg-black/20 p-3">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[7.5px] font-bold uppercase tracking-[0.12em] text-silver/30">
                  Used so far
                </p>
                <p className="mt-1 text-[22px] font-extrabold leading-none tracking-[-0.045em] text-white">
                  {formatINR(snapshot.spentPaise / 100)}
                </p>
              </div>
              <div className="text-right">
                <StatusPill status={snapshot.status} />
                <p
                  className={clsx(
                    'mt-1.5 text-[9.5px] font-bold',
                    snapshot.remainingPaise < 0
                      ? 'text-rose-300'
                      : snapshot.status === 'near'
                        ? 'text-amber-300'
                        : 'text-emerald-300',
                  )}
                >
                  {snapshot.remainingPaise < 0 ? 'Over by ' : 'Left '}
                  {formatINR(Math.abs(snapshot.remainingPaise) / 100)}
                </p>
              </div>
            </div>
            <ProgressTrack
              value={snapshot.progressPct}
              tone={snapshot.status}
              className="mt-3 h-1.5"
            />
            <div className="mt-2 flex items-center justify-between text-[7.5px] font-medium text-silver/25">
              <span>0%</span>
              <span>{Math.round(snapshot.progressPct)}% used</span>
              <span>100%</span>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {topCategories.map((item) => (
              <button
                key={item.category.id}
                type="button"
                onClick={onOpenPlanner}
                className="flex w-full items-center gap-2.5 rounded-xl border border-transparent px-1 py-1 text-left transition-colors hover:border-white/[0.045] hover:bg-white/[0.018]"
              >
                <CategoryIcon categoryId={item.category.id} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[9px] font-bold text-white/70">
                      {item.category.label}
                    </span>
                    <span className="shrink-0 text-[8px] font-semibold text-silver/35">
                      {formatINR(item.spentPaise / 100)} / {formatINR(item.budgetPaise / 100)}
                    </span>
                  </div>
                  <ProgressTrack
                    value={item.progressPct}
                    tone={item.status}
                    className="mt-1.5 h-1"
                  />
                </div>
                <StatusPill status={item.status} className="hidden sm:inline-flex" />
              </button>
            ))}
          </div>

          {snapshot.alerts.length > 0 ? (
            <div className="mt-3 space-y-1.5">
              {snapshot.alerts.slice(0, 2).map((alert) => (
                <div
                  key={alert.id}
                  className={clsx(
                    'flex items-start gap-2 rounded-xl border px-2.5 py-2 text-[8px] font-medium leading-relaxed',
                    alert.status === 'over'
                      ? 'border-rose-400/14 bg-rose-400/[0.04] text-rose-200/70'
                      : 'border-amber-400/14 bg-amber-400/[0.04] text-amber-100/70',
                  )}
                >
                  <AlertTriangle size={10} className="mt-0.5 shrink-0" />
                  {alert.message}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 flex items-center gap-1.5 rounded-xl border border-emerald-400/12 bg-emerald-400/[0.035] px-2.5 py-2 text-[8px] font-medium text-emerald-200/60">
              <Sparkles size={10} className="text-emerald-300" />
              Every category is inside its limit. Keep the weekly check-in going.
            </p>
          )}
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <BudgetSectionHeading
            eyebrow="Smart insights"
            title="What the numbers suggest"
            icon={<Lightbulb size={11} className="text-gold/65" />}
            action={
              <button
                type="button"
                onClick={onOpenReports}
                className="inline-flex items-center gap-1 text-[8px] font-bold text-champagne/60 hover:text-champagne"
              >
                Reports
                <ArrowRight size={10} />
              </button>
            }
          />

          <div className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
            {insights.map((insight) => {
              const Icon = insightIcons[insight.tone]
              const tone = insightTones[insight.tone]
              return (
                <div
                  key={insight.id}
                  className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-3"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={clsx(
                        'grid h-7 w-7 shrink-0 place-items-center rounded-lg border',
                        tone.icon,
                      )}
                    >
                      <Icon size={12} strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[9.5px] font-bold leading-snug text-white/85">
                        {insight.title}
                      </p>
                      <p className="mt-1 text-[8.5px] font-medium leading-[1.65] text-silver/32">
                        {insight.body}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-3 flex items-start gap-1.5 text-[7.5px] font-medium leading-relaxed text-silver/23">
            <Info size={9} className="mt-0.5 shrink-0" />
            Suggestions are generated from illustrative demo entries. They are educational, not
            formal financial advice.
          </p>
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[22px] border border-gold/[0.14] bg-[linear-gradient(128deg,rgba(201,149,50,0.11),rgba(8,20,38,0.92)_55%,rgba(5,12,22,0.96))] p-4 sm:p-5">
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gold/[0.11] blur-[60px]" />
          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/55">
                <Flame size={11} className="text-gold/75" />
                Weekly challenge
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                {challenge.claimed ? 'Challenge complete.' : 'The 80% check-in'}
              </h3>
              <p className="mt-1 max-w-[430px] text-[8.5px] font-medium leading-relaxed text-silver/35">
                {challenge.claimed
                  ? 'You protected 20% of this week’s plan and claimed the reward. A new challenge arrives next week.'
                  : 'Keep this week’s spending under 80% of your weekly budget and log at least one expense.'}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.08] px-2 py-1 text-[7.5px] font-bold uppercase tracking-[0.1em] text-champagne/80">
              +{challenge.claimed ? 0 : 75} LP
            </span>
          </div>

          <div className="relative mt-3 rounded-xl border border-white/[0.055] bg-black/20 p-3">
            <div className="flex items-center justify-between gap-3 text-[8px] font-semibold">
              <span className="text-silver/35">
                Spend {formatINR(challenge.spentPaise / 100)} of {formatINR(challenge.targetPaise / 100)} target
              </span>
              <span className={challenge.eligible ? 'text-emerald-300' : 'text-champagne/70'}>
                {Math.min(100, Math.round(challenge.progressPct))}%
              </span>
            </div>
            <ProgressTrack
              value={challenge.progressPct}
              tone={challenge.eligible ? 'safe' : 'near'}
              className="mt-2 h-1.5"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[7.5px] font-medium text-silver/24">
              <span>
                {challenge.entryCount} expense {challenge.entryCount === 1 ? 'entry' : 'entries'} ·{' '}
                {challenge.daysRemaining} days left
              </span>
              <span>{challenge.weekLabel}</span>
            </div>
          </div>

          <div className="relative mt-3 flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              onClick={onClaimChallenge}
              disabled={!challenge.eligible || challenge.claimed}
              className="h-8 rounded-lg px-3 text-[9px] font-bold"
            >
              {challenge.claimed
                ? 'Reward claimed'
                : challenge.eligible
                  ? 'Claim +75 LP'
                  : 'Keep spending low'}
            </Button>
            <button
              type="button"
              onClick={onOpenLearn}
              className="inline-flex items-center gap-1 text-[8.5px] font-bold text-silver/38 transition-colors hover:text-champagne"
            >
              Open learning
              <ArrowRight size={10} />
            </button>
          </div>
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <Target size={11} className="text-gold/65" />
                Savings goals
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                {formatINR(snapshot.goals.totalSavedPaise / 100)} set aside.
              </h3>
              <p className="mt-1 text-[8.5px] font-medium text-silver/33">
                {snapshot.goals.activeGoals} active ·{' '}
                {snapshot.goals.completedGoals} complete ·{' '}
                {formatINR(snapshot.goals.requiredMonthlyPaise / 100)} needed each month
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGoals}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.075] bg-white/[0.025] text-silver/40 transition-colors hover:border-gold/25 hover:bg-gold/[0.08] hover:text-champagne"
              aria-label="Open savings goals"
            >
              <ArrowUpRight size={13} />
            </button>
          </div>

          <div className="mt-3 rounded-xl border border-white/[0.05] bg-black/20 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-silver/28">
                Combined progress
              </span>
              <span className="text-[9px] font-bold text-champagne">
                {Math.round(snapshot.goals.progressPct)}%
              </span>
            </div>
            <ProgressTrack
              value={snapshot.goals.progressPct}
              className="mt-2 h-1.5"
              barClassName="from-gold to-champagne"
            />
            <div className="mt-2 flex items-center justify-between text-[7.5px] font-medium text-silver/23">
              <span>{formatINR(snapshot.goals.totalSavedPaise / 100)} saved</span>
              <span>{formatINR(snapshot.goals.totalTargetPaise / 100)} target</span>
            </div>
          </div>

          {goalPreview ? (
            <button
              type="button"
              onClick={onOpenGoals}
              className="mt-3 flex w-full items-center gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.018] px-3 py-2.5 text-left transition-colors hover:border-gold/15 hover:bg-gold/[0.025]"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/18 bg-gold/[0.07] text-champagne">
                <Target size={13} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9.5px] font-bold text-white/80">
                  {goalPreview.title}
                </p>
                <p className="mt-0.5 text-[7.5px] font-medium text-silver/27">
                  {formatINR(goalPreview.savedPaise / 100)} of {formatINR(goalPreview.targetPaise / 100)} ·{' '}
                  {goalPreview.requiredMonthlyPaise > 0
                    ? `${formatINR(goalPreview.requiredMonthlyPaise / 100)}/month needed`
                    : 'Target reached'}
                </p>
                <ProgressTrack
                  value={goalPreview.progressPct}
                  className="mt-1.5 h-1"
                  barClassName="from-gold to-champagne"
                />
              </div>
              <ArrowRight size={11} className="shrink-0 text-silver/25" />
            </button>
          ) : null}

          <div className="mt-3 flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenGoals}
              className="h-8 rounded-lg px-3 text-[8.5px] font-bold"
            >
              View all goals
            </Button>
            <span className="text-[7.5px] font-medium text-silver/22">
              {snapshot.savingsRate >= 0
                ? `${Math.round(snapshot.savingsRate)}% savings rate this month`
                : 'Expenses are above income this month'}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-white/[0.045] bg-white/[0.012] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        <Info size={9} className="mt-0.5 shrink-0" />
        All balances, transactions and goals in Budget Mode are illustrative demo data stored in
        this browser. MoneyLlama does not connect to a bank, UPI ID, card or real financial account.
      </p>
    </section>
  )
}
