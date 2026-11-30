import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarRange,
  ChartPie,
  CircleCheck,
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
  BarChart,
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
import {
  BUDGET_CATEGORIES,
  type BudgetCycle,
} from '../../data/budget'
import {
  getBudgetReport,
  type BudgetState,
  type BudgetStatus,
  type TrendPoint,
} from '../../lib/budget'
import { formatINR, formatSignedPercent } from '../../lib/format'
import {
  BUDGET_CHART_COLORS,
  BUDGET_STATUS_META,
} from '../../lib/budgetVisuals'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetSectionHeading,
  CategoryIcon,
  ProgressTrack,
  StatusPill,
} from './BudgetUI'

interface BudgetReportsProps {
  state: BudgetState
  onOpenPlanner: () => void
  onAddTransaction: () => void
  onOpenLearn: () => void
}

interface TrendTooltipProps {
  active?: boolean
  payload?: Array<{
    dataKey?: string
    value?: number
    payload?: TrendPoint
  }>
}

function TrendTooltip({ active, payload }: TrendTooltipProps) {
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
        <div className="flex items-center justify-between gap-4">
          <span className="text-silver/40">Savings rate</span>
          <span className="font-bold text-white/70">
            {Math.round(point.savingsRate)}%
          </span>
        </div>
      </div>
    </div>
  )
}

interface BudgetBarTooltipProps {
  active?: boolean
  payload?: Array<{ dataKey?: string; value?: number }>
  label?: string
}

function BudgetBarTooltip({ active, payload, label }: BudgetBarTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-gold/20 bg-[#081426]/96 px-3 py-2 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/45">
        {label}
      </p>
      <div className="mt-1.5 space-y-1 text-[9px]">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="text-silver/40">
              {entry.dataKey === 'budget' ? 'Planned limit' : 'Spent'}
            </span>
            <span
              className={clsx(
                'font-bold',
                entry.dataKey === 'budget' ? 'text-champagne' : 'text-rose-300',
              )}
            >
              {formatINR(Number(entry.value ?? 0))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function statusFor(spentPaise: number, budgetPaise: number): BudgetStatus {
  if (budgetPaise <= 0) return spentPaise > 0 ? 'over' : 'unset'
  const ratio = spentPaise / budgetPaise
  if (ratio > 1) return 'over'
  if (ratio >= 0.8) return 'near'
  return 'safe'
}

export function BudgetReports({
  state,
  onOpenPlanner,
  onAddTransaction,
  onOpenLearn,
}: BudgetReportsProps) {
  const [period, setPeriod] = useState<BudgetCycle>('monthly')

  const report = useMemo(() => getBudgetReport(state, period), [state, period])
  const entries = report.current.transactionCount

  const rows = useMemo(
    () =>
      BUDGET_CATEGORIES.map((category) => {
        const allocationPaise = state.allocations[period][category.id]
        const spentPaise = report.current.byCategory[category.id]
        return {
          category,
          allocationPaise,
          spentPaise,
          remainingPaise: allocationPaise - spentPaise,
          progressPct:
            allocationPaise > 0
              ? (spentPaise / allocationPaise) * 100
              : spentPaise > 0
                ? 100
                : 0,
          status: statusFor(spentPaise, allocationPaise),
        }
      }),
    [state.allocations, period, report.current.byCategory],
  )

  const chartRows = useMemo(
    () =>
      rows.map((row) => ({
        label: row.category.shortLabel,
        fullLabel: row.category.label,
        budget: row.allocationPaise / 100,
        spent: row.spentPaise / 100,
      })),
    [rows],
  )

  const totalAllocatedPaise = rows.reduce(
    (total, row) => total + row.allocationPaise,
    0,
  )
  const expenseChange = report.expenseChangePct
  const incomeChange = report.incomeChangePct
  const savingsRateChange = report.current.savingsRate - report.previous.savingsRate
  const netChange = report.current.netPaise - report.previous.netPaise
  const topCategory = report.categories[0] ?? null
  const categoriesOver = rows.filter((row) => row.status === 'over').length
  const categoriesNear = rows.filter((row) => row.status === 'near').length
  const clampRate = Math.max(0, Math.min(100, report.current.savingsRate))

  const kpis = [
    {
      label: 'Income',
      value: formatINR(report.current.incomePaise / 100),
      change: incomeChange,
      note: `${report.previousLabel}: ${formatINR(report.previous.incomePaise / 100)}`,
      icon: ArrowDownRight,
      iconClass: 'border-emerald-400/18 bg-emerald-400/[0.06] text-emerald-300',
      valueClass: 'text-emerald-300',
    },
    {
      label: 'Expenses',
      value: formatINR(report.current.expensePaise / 100),
      change: expenseChange,
      note: `${report.previousLabel}: ${formatINR(report.previous.expensePaise / 100)}`,
      icon: ArrowUpRight,
      iconClass: 'border-rose-400/16 bg-rose-400/[0.055] text-rose-300',
      valueClass: 'text-white',
      invertChange: true,
    },
    {
      label: 'Net saved',
      value: formatINR(report.current.netPaise / 100),
      change:
        report.previous.netPaise !== 0
          ? (netChange / Math.abs(report.previous.netPaise)) * 100
          : null,
      note: `${report.current.expenseCount} expense entries`,
      icon: Wallet,
      iconClass:
        report.current.netPaise >= 0
          ? 'border-gold/18 bg-gold/[0.07] text-champagne'
          : 'border-rose-400/18 bg-rose-400/[0.06] text-rose-300',
      valueClass:
        report.current.netPaise >= 0 ? 'text-champagne' : 'text-rose-300',
    },
    {
      label: 'Savings rate',
      value: `${Math.round(report.current.savingsRate)}%`,
      change:
        Number.isFinite(savingsRateChange) && report.previous.incomePaise > 0
          ? savingsRateChange
          : null,
      changeIsPoints: true,
      note: `${report.previousLabel}: ${Math.round(report.previous.savingsRate)}%`,
      icon: Target,
      iconClass:
        report.current.savingsRate >= 20
          ? 'border-emerald-400/18 bg-emerald-400/[0.06] text-emerald-300'
          : 'border-amber-400/18 bg-amber-400/[0.06] text-amber-300',
      valueClass:
        report.current.savingsRate >= 20
          ? 'text-white'
          : report.current.savingsRate > 0
            ? 'text-amber-200'
            : 'text-rose-300',
    },
  ]

  return (
    <section aria-labelledby="reports-heading" className="mt-3">
      <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
        <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gold/[0.065] blur-[75px]" />
        <BudgetSectionHeading
          eyebrow="Reports & analytics"
          title="Your money, measured."
          id="reports-heading"
          icon={<CalendarRange size={11} className="text-gold/65" />}
          description="Compare this period with the last one, see where the money went and spot the pattern before it becomes a habit."
          action={
            <div
              role="group"
              aria-label="Report period"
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
                  onClick={() => setPeriod(cycle)}
                  aria-pressed={period === cycle}
                  className={clsx(
                    'h-7 rounded-lg px-2.5 text-[8.5px] font-bold transition-colors',
                    period === cycle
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

        <div className="relative mt-3 flex flex-wrap items-center gap-2 text-[8px] font-medium text-silver/28">
          <span className="rounded-full border border-gold/12 bg-gold/[0.04] px-2 py-1 font-bold text-champagne/60">
            {report.label}
          </span>
          <span>{report.rangeLabel}</span>
          <span className="h-0.5 w-0.5 rounded-full bg-silver/25" />
          <span>
            Compared with {report.previousLabel}
          </span>
          <span className="h-0.5 w-0.5 rounded-full bg-silver/25" />
          <span>{entries} entries</span>
        </div>

        <div className="relative mt-3 grid grid-cols-2 gap-2 xl:grid-cols-4">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon
            const change = kpi.change
            const changePositive =
              change === null
                ? null
                : 'invertChange' in kpi && kpi.invertChange
                  ? change < 0
                  : change >= 0
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-silver/30">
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
                  className={clsx(
                    'mt-2 text-[20px] font-extrabold leading-none tracking-[-0.045em]',
                    kpi.valueClass,
                  )}
                >
                  {kpi.value}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {change !== null ? (
                    <span
                      className={clsx(
                        'inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-[7px] font-bold',
                        changePositive === null
                          ? 'border-white/[0.06] text-silver/30'
                          : changePositive
                            ? 'border-emerald-400/14 bg-emerald-400/[0.04] text-emerald-300/75'
                            : 'border-amber-400/14 bg-amber-400/[0.04] text-amber-300/75',
                      )}
                    >
                      {'changeIsPoints' in kpi && kpi.changeIsPoints
                        ? `${change > 0 ? '+' : ''}${change.toFixed(0)} pts`
                        : formatSignedPercent(change)}
                    </span>
                  ) : null}
                  <span className="text-[7px] font-medium text-silver/24">
                    {kpi.note}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[1.45fr_0.85fr]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
                <TrendingUp size={11} className="text-gold/65" />
                {period === 'monthly' ? 'Six-month trend' : 'Six-week trend'}
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Money in, money out, money kept.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-[7px] font-medium text-silver/27">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-sm bg-emerald-300/65" /> Income
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-sm bg-rose-300/65" /> Expenses
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3 rounded-full bg-champagne" /> Saved
              </span>
            </div>
          </div>

          <div className="mt-3 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={report.trend}
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
              >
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
                  fill={BUDGET_CHART_COLORS.income}
                  fillOpacity={0.5}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={22}
                />
                <Bar
                  dataKey="expense"
                  fill={BUDGET_CHART_COLORS.expense}
                  fillOpacity={0.42}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={22}
                />
                <Line
                  type="monotone"
                  dataKey="net"
                  stroke={BUDGET_CHART_COLORS.savings}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 3,
                    fill: BUDGET_CHART_COLORS.savings,
                    stroke: '#07101d',
                    strokeWidth: 2,
                  }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid gap-2.5">
          <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
                  <Sparkles size={11} className="text-gold/65" />
                  Savings rate
                </p>
                <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                  How much you kept.
                </h3>
              </div>
              <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[7px] font-bold uppercase tracking-[0.08em] text-silver/30">
                Target 20%
              </span>
            </div>

            <div className="mt-3 flex items-center gap-4">
              <div
                className="relative grid h-[106px] w-[106px] shrink-0 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(${
                    report.current.savingsRate >= 20 ? '#6ee7b7' : '#f3d27a'
                  } ${clampRate * 3.6}deg, rgba(255,255,255,0.06) 0)`,
                }}
                aria-label={`${Math.round(report.current.savingsRate)}% savings rate`}
              >
                <div className="grid h-[86px] w-[86px] place-items-center rounded-full bg-[#081321]">
                  <div className="text-center">
                    <p className="text-[22px] font-extrabold leading-none tracking-[-0.045em] text-white">
                      {Math.round(report.current.savingsRate)}%
                    </p>
                    <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.09em] text-silver/25">
                      savings rate
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="rounded-lg border border-white/[0.05] bg-white/[0.018] px-2.5 py-2">
                  <p className="text-[7px] font-bold uppercase tracking-[0.09em] text-silver/25">
                    Kept this period
                  </p>
                  <p className="mt-0.5 text-[13px] font-extrabold text-champagne">
                    {formatINR(report.current.netPaise / 100)}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.05] bg-white/[0.018] px-2.5 py-2">
                  <p className="text-[7px] font-bold uppercase tracking-[0.09em] text-silver/25">
                    Last period
                  </p>
                  <p className="mt-0.5 text-[13px] font-extrabold text-white/65">
                    {Math.round(report.previous.savingsRate)}%
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 text-[8px] font-medium leading-relaxed text-silver/28">
              {report.current.savingsRate >= 20
                ? 'You are keeping at least a fifth of income — a strong habit to protect before increasing wants.'
                : 'A 20% rate is a useful north star, not a pass/fail mark. Start with a repeatable amount and build from there.'}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[22px] border border-gold/[0.13] bg-[linear-gradient(140deg,rgba(201,149,50,0.1),rgba(8,20,38,0.9)_60%)] p-4 sm:p-5">
            <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gold/[0.1] blur-[55px]" />
            <div className="relative">
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
                <ChartPie size={11} className="text-gold/65" />
                Biggest category
              </p>
              {topCategory ? (
                <>
                  <div className="mt-2 flex items-center gap-2.5">
                    <CategoryIcon categoryId={topCategory.category.id} size="lg" />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-extrabold tracking-[-0.02em] text-white">
                        {topCategory.category.label}
                      </p>
                      <p className="mt-0.5 text-[8px] font-medium text-silver/30">
                        {Math.round(topCategory.share)}% of all expenses
                      </p>
                    </div>
                    <p className="ml-auto shrink-0 text-[14px] font-extrabold text-champagne">
                      {formatINR(topCategory.amountPaise / 100)}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[8px] font-medium leading-relaxed text-silver/33">
                    {topCategory.category.id === 'shopping'
                      ? 'Try a 48-hour pause before non-essential purchases. Small delays break the impulse loop.'
                      : topCategory.category.id === 'food'
                        ? 'Plan a few meals ahead. Small, frequent food spends add up faster than one big grocery run.'
                        : topCategory.category.id === 'bills'
                          ? 'Bills are often fixed. Review subscriptions and annual plans for quieter savings.'
                          : 'A weekly check-in keeps this category from quietly becoming the new normal.'}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-[9px] font-medium text-silver/33">
                  No expenses recorded in this period yet. Add an entry to start the report.
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.025] px-2 py-1 text-[7px] font-semibold text-silver/35">
                  {categoriesOver} over limit
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.025] px-2 py-1 text-[7px] font-semibold text-silver/35">
                  {categoriesNear} near limit
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.025] px-2 py-1 text-[7px] font-semibold text-silver/35">
                  {formatINR(totalAllocatedPaise / 100)} planned
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-2">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
                <ChartPie size={11} className="text-gold/65" />
                Category mix
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Where {period === 'monthly' ? 'the month' : 'the week'} went.
              </h3>
            </div>
            <span className="text-right text-[8px] font-medium text-silver/27">
              {report.current.expenseCount} expenses
              <br />
              <span className="font-bold text-white/55">
                {formatINR(report.current.expensePaise / 100)}
              </span>
            </span>
          </div>

          {report.categories.length === 0 ? (
            <div className="flex h-[230px] flex-col items-center justify-center text-center">
              <ChartPie size={28} className="text-gold/35" />
              <p className="mt-2 text-[10px] font-bold text-silver/45">
                Nothing to chart yet.
              </p>
              <button
                type="button"
                onClick={onAddTransaction}
                className="mt-2 text-[8.5px] font-bold text-champagne/65 hover:text-champagne"
              >
                Add your first expense
              </button>
            </div>
          ) : (
            <>
              <div className="relative mx-auto mt-2 h-[195px] max-w-[310px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={report.categories}
                      dataKey="amountPaise"
                      nameKey="category.label"
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={90}
                      paddingAngle={2.5}
                      stroke="none"
                    >
                      {report.categories.map((item) => (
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
                      labelStyle={{
                        color: 'rgba(174,184,199,0.6)',
                        fontSize: 8,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-[7px] font-bold uppercase tracking-[0.11em] text-silver/28">
                    Total out
                  </p>
                  <p className="mt-0.5 text-[15px] font-extrabold tracking-[-0.03em] text-white">
                    {formatINR(report.current.expensePaise / 100)}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
                {report.categories.map((item) => (
                  <span
                    key={item.category.id}
                    className="inline-flex items-center gap-1.5 text-[7.5px] font-semibold text-silver/35"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.category.color }}
                    />
                    {item.category.shortLabel}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
                <Target size={11} className="text-gold/65" />
                Budget vs actual
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Which limits held.
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenPlanner}
              className="inline-flex items-center gap-1 text-[8px] font-bold text-champagne/55 hover:text-champagne"
            >
              Adjust plan
              <ArrowRight size={10} />
            </button>
          </div>

          <div className="mt-3 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartRows}
                margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
                barGap={2}
              >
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
                    fontSize: 7.5,
                    fontWeight: 600,
                  }}
                  interval={0}
                  dy={8}
                />
                <YAxis
                  orientation="right"
                  width={48}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: BUDGET_CHART_COLORS.axis,
                    fontSize: 7.5,
                    fontWeight: 600,
                  }}
                  tickFormatter={(value: number) =>
                    value >= 1000 ? `₹${Math.round(value / 1000)}k` : `₹${value}`
                  }
                />
                <Tooltip
                  content={<BudgetBarTooltip />}
                  cursor={{ fill: 'rgba(255,255,255,0.028)' }}
                />
                <Bar
                  dataKey="budget"
                  fill={BUDGET_CHART_COLORS.gold}
                  fillOpacity={0.55}
                  radius={[3, 3, 0, 0]}
                  maxBarSize={14}
                />
                <Bar
                  dataKey="spent"
                  fill={BUDGET_CHART_COLORS.expense}
                  fillOpacity={0.55}
                  radius={[3, 3, 0, 0]}
                  maxBarSize={14}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-3 text-[7px] font-medium text-silver/27">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-sm bg-[#c99532]" /> Planned limit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-sm bg-rose-300/65" /> Actual spend
            </span>
            <span className="ml-auto inline-flex items-center gap-1">
              <Info size={9} /> {period === 'monthly' ? 'Monthly' : 'Weekly'} limits
            </span>
          </div>
        </div>
      </div>

      <div className={clsx(budgetPanelClass, 'mt-2.5 p-4 sm:p-5')}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-champagne/50">
              <Wallet size={11} className="text-gold/65" />
              Category breakdown
            </p>
            <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
              Every category, one line each.
            </h3>
          </div>
          <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[7px] font-bold uppercase tracking-[0.08em] text-silver/28">
            {report.rangeLabel}
          </span>
        </div>

        <div className="mt-3 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.045] text-[7px] font-bold uppercase tracking-[0.1em] text-silver/28">
                <th className="px-2 py-2.5 font-bold">Category</th>
                <th className="px-2 py-2.5 text-right font-bold">Limit</th>
                <th className="px-2 py-2.5 text-right font-bold">Spent</th>
                <th className="px-2 py-2.5 text-right font-bold">Left / over</th>
                <th className="px-2 py-2.5 font-bold">Usage</th>
                <th className="px-2 py-2.5 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.category.id}
                  className="border-b border-white/[0.032] text-[9px] last:border-b-0 hover:bg-white/[0.012]"
                >
                  <td className="px-2 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <CategoryIcon categoryId={row.category.id} size="sm" />
                      <span>
                        <span className="block font-bold text-white/78">
                          {row.category.label}
                        </span>
                        <span className="mt-0.5 block text-[6.5px] font-bold uppercase tracking-[0.08em] text-silver/22">
                          {row.category.bucket}
                        </span>
                      </span>
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-right font-semibold text-silver/45">
                    {formatINR(row.allocationPaise / 100)}
                  </td>
                  <td className="px-2 py-2.5 text-right font-bold text-white/75">
                    {formatINR(row.spentPaise / 100)}
                  </td>
                  <td
                    className={clsx(
                      'px-2 py-2.5 text-right font-bold',
                      row.remainingPaise < 0 ? 'text-rose-300' : 'text-silver/45',
                    )}
                  >
                    {row.remainingPaise < 0 ? '−' : ''}
                    {formatINR(Math.abs(row.remainingPaise) / 100)}
                  </td>
                  <td className="px-2 py-2.5">
                    <div className="flex items-center gap-2">
                      <ProgressTrack
                        value={row.progressPct}
                        tone={row.status}
                        className="h-1 w-[92px]"
                      />
                      <span
                        className={clsx(
                          'w-[34px] text-right text-[7.5px] font-bold',
                          BUDGET_STATUS_META[row.status].textClass,
                        )}
                      >
                        {row.allocationPaise > 0 ? `${Math.round(row.progressPct)}%` : '—'}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-2.5 text-right">
                    <StatusPill status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 grid gap-1.5 sm:grid-cols-2 md:hidden">
          {rows.map((row) => (
            <div
              key={row.category.id}
              className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-2.5"
            >
              <div className="flex items-center gap-2">
                <CategoryIcon categoryId={row.category.id} size="sm" />
                <span className="min-w-0 flex-1 truncate text-[9px] font-bold text-white/75">
                  {row.category.label}
                </span>
                <StatusPill status={row.status} />
              </div>
              <div className="mt-2 flex items-center justify-between text-[7.5px] font-semibold">
                <span className="text-silver/30">
                  {formatINR(row.spentPaise / 100)} of{' '}
                  {formatINR(row.allocationPaise / 100)}
                </span>
                <span
                  className={clsx(
                    'font-bold',
                    row.remainingPaise < 0 ? 'text-rose-300' : 'text-silver/45',
                  )}
                >
                  {row.remainingPaise < 0 ? 'Over ' : 'Left '}
                  {formatINR(Math.abs(row.remainingPaise) / 100)}
                </span>
              </div>
              <ProgressTrack
                value={row.progressPct}
                tone={row.status}
                className="mt-1.5 h-1"
              />
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-2 border-t border-white/[0.045] pt-3 sm:grid-cols-3">
          <div className="flex items-start gap-2 rounded-xl border border-white/[0.045] bg-white/[0.015] px-2.5 py-2">
            <TrendingDown size={11} className="mt-0.5 shrink-0 text-emerald-300/70" />
            <p className="text-[7.5px] font-medium leading-relaxed text-silver/28">
              <span className="font-bold text-silver/50">Expense change:</span>{' '}
              {expenseChange === null
                ? 'No previous-period data'
                : `${formatSignedPercent(expenseChange)} versus ${report.previousLabel}`}
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-white/[0.045] bg-white/[0.015] px-2.5 py-2">
            <Target size={11} className="mt-0.5 shrink-0 text-champagne/65" />
            <p className="text-[7.5px] font-medium leading-relaxed text-silver/28">
              <span className="font-bold text-silver/50">Plan used:</span>{' '}
              {totalAllocatedPaise > 0
                ? `${Math.round((report.current.expensePaise / totalAllocatedPaise) * 100)}% of ${formatINR(totalAllocatedPaise / 100)}`
                : 'No budget limits set'}
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-white/[0.045] bg-white/[0.015] px-2.5 py-2">
            <CircleCheck size={11} className="mt-0.5 shrink-0 text-emerald-300/70" />
            <p className="text-[7.5px] font-medium leading-relaxed text-silver/28">
              <span className="font-bold text-silver/50">Entries:</span>{' '}
              {report.current.expenseCount} expenses ·{' '}
              {report.current.transactionCount - report.current.expenseCount} income
            </p>
          </div>
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1fr_auto]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/15 bg-gold/[0.055] text-champagne">
              <Lightbulb size={14} strokeWidth={1.9} />
            </span>
            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-champagne/50">
                Read the report
              </p>
              <p className="mt-1 max-w-[700px] text-[8.5px] font-medium leading-relaxed text-silver/32">
                {categoriesOver > 0
                  ? `${categoriesOver} ${categoriesOver === 1 ? 'category is' : 'categories are'} above the ${period} limit. Rebalance the plan or slow that category down rather than abandoning the whole budget.`
                  : categoriesNear > 0
                    ? `${categoriesNear} ${categoriesNear === 1 ? 'category is' : 'categories are'} near the 80% mark. A small adjustment now is easier than a month-end surprise.`
                    : 'Every category is inside its limit. The next useful step is protecting the savings rate and moving a little more toward your goals.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <Button
            size="sm"
            onClick={onAddTransaction}
            className="h-9 rounded-lg px-3.5 text-[9px] font-bold"
          >
            Add an entry
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenPlanner}
            className="h-9 rounded-lg px-3.5 text-[9px] font-bold"
          >
            Adjust the plan
          </Button>
          <button
            type="button"
            onClick={onOpenLearn}
            className="inline-flex items-center gap-1 text-[8.5px] font-bold text-champagne/55 transition-colors hover:text-champagne"
          >
            Learn the habit
            <ArrowRight size={10} />
          </button>
        </div>
      </div>

      <p className="mt-2 flex items-start gap-1.5 rounded-xl border border-white/[0.045] bg-white/[0.012] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        <Info size={9} className="mt-0.5 shrink-0" />
        Reports are generated from illustrative entries stored in this browser. Weekly reports use
        a Monday-to-Sunday cycle. Nothing here is a bank statement or formal financial advice.
      </p>
    </section>
  )
}
