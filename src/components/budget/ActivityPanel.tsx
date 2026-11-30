import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Pencil,
  Plus,
  ReceiptText,
  Search,
  WalletCards,
} from 'lucide-react'
import clsx from 'clsx'
import {
  BUDGET_CATEGORIES,
  BUDGET_CATEGORY_BY_ID,
  type BudgetCategoryId,
} from '../../data/budget'
import {
  formatShortDate,
  parseISODate,
  toISODate,
  type BudgetTransaction,
  type BudgetTransactionType,
} from '../../lib/budget'
import { formatINR } from '../../lib/format'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetEmptyState,
  BudgetSectionHeading,
  CategoryIcon,
} from './BudgetUI'

interface ActivityPanelProps {
  transactions: BudgetTransaction[]
  onAdd: () => void
  onEdit: (transaction: BudgetTransaction) => void
}

type TypeFilter = 'all' | BudgetTransactionType

const monthFormatter = new Intl.DateTimeFormat('en-IN', {
  month: 'long',
  year: 'numeric',
})

function monthLabel(key: string): string {
  return monthFormatter.format(parseISODate(`${key}-01`))
}

export function ActivityPanel({ transactions, onAdd, onEdit }: ActivityPanelProps) {
  const currentMonthKey = toISODate(new Date()).slice(0, 7)
  const [monthFilter, setMonthFilter] = useState(currentMonthKey)
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [categoryFilter, setCategoryFilter] = useState<'all' | BudgetCategoryId>('all')
  const [search, setSearch] = useState('')

  const months = useMemo(() => {
    const keys = Array.from(
      new Set(transactions.map((transaction) => transaction.date.slice(0, 7))),
    ).sort((a, b) => b.localeCompare(a))
    if (!keys.includes(currentMonthKey)) keys.unshift(currentMonthKey)
    return keys
  }, [transactions, currentMonthKey])

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return [...transactions]
      .filter((transaction) => {
        if (monthFilter !== 'all' && transaction.date.slice(0, 7) !== monthFilter) {
          return false
        }
        if (typeFilter !== 'all' && transaction.type !== typeFilter) return false
        if (categoryFilter !== 'all' && transaction.categoryId !== categoryFilter) {
          return false
        }
        if (query.length > 0) {
          const haystack =
            `${transaction.note} ${BUDGET_CATEGORY_BY_ID[transaction.categoryId].label} ${transaction.type}`.toLowerCase()
          if (!haystack.includes(query)) return false
        }
        return true
      })
      .sort((a, b) => {
        if (a.date === b.date) return b.createdAt.localeCompare(a.createdAt)
        return b.date.localeCompare(a.date)
      })
  }, [transactions, monthFilter, typeFilter, categoryFilter, search])

  const totals = useMemo(
    () =>
      filtered.reduce(
        (summary, transaction) => {
          if (transaction.type === 'income') {
            summary.income += transaction.amountPaise
          } else {
            summary.expense += transaction.amountPaise
          }
          return summary
        },
        { income: 0, expense: 0 },
      ),
    [filtered],
  )

  return (
    <section aria-labelledby="activity-heading" className="mt-3">
      <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
        <BudgetSectionHeading
          eyebrow="Income & expense tracker"
          title="Every entry, sorted."
          id="activity-heading"
          icon={<ReceiptText size={11} className="text-gold/65" />}
          description="Add, edit or delete money moves. Categories, dates and notes stay saved in this browser."
          action={
            <Button
              size="sm"
              onClick={onAdd}
              leading={<Plus size={12} strokeWidth={2.4} />}
              className="h-8 rounded-lg px-3 text-[9px] font-bold"
            >
              Add entry
            </Button>
          }
        />

        <div className="mt-4 grid gap-2 rounded-xl border border-white/[0.05] bg-white/[0.018] p-2 sm:grid-cols-[1fr_auto]">
          <div className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap">
            {(
              [
                ['all', 'All'],
                ['income', 'Income'],
                ['expense', 'Expenses'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setTypeFilter(value)}
                aria-pressed={typeFilter === value}
                className={clsx(
                  'h-8 rounded-lg px-3 text-[8.5px] font-bold transition-colors',
                  typeFilter === value
                    ? value === 'income'
                      ? 'bg-emerald-400/[0.1] text-emerald-300'
                      : value === 'expense'
                        ? 'bg-rose-400/[0.09] text-rose-300'
                        : 'bg-gold/[0.13] text-champagne'
                    : 'text-silver/35 hover:bg-white/[0.035] hover:text-silver/70',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <label className="relative">
              <span className="sr-only">Filter by month</span>
              <select
                value={monthFilter}
                onChange={(event) => setMonthFilter(event.target.value)}
                className="h-8 w-full appearance-none rounded-lg border border-white/[0.06] bg-[#0a1321] pl-2.5 pr-7 text-[8.5px] font-bold text-silver/55 outline-none focus:border-gold/30"
              >
                <option value="all">All months</option>
                {months.map((month) => (
                  <option key={month} value={month}>
                    {monthLabel(month)}
                  </option>
                ))}
              </select>
              <CalendarDays
                size={10}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-silver/30"
              />
            </label>
            <label className="relative">
              <span className="sr-only">Filter by category</span>
              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(event.target.value as 'all' | BudgetCategoryId)
                }
                className="h-8 w-full appearance-none rounded-lg border border-white/[0.06] bg-[#0a1321] pl-2.5 pr-7 text-[8.5px] font-bold text-silver/55 outline-none focus:border-gold/30"
              >
                <option value="all">All categories</option>
                {BUDGET_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
              <WalletCards
                size={10}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-silver/30"
              />
            </label>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="relative w-full max-w-[260px]">
            <Search
              size={11}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-silver/28"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search notes or categories"
              aria-label="Search transactions"
              className="h-8 w-full rounded-lg border border-white/[0.055] bg-white/[0.02] pl-8 pr-3 text-[8.5px] font-medium text-white placeholder:text-silver/24 outline-none transition-colors focus:border-gold/30"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[8px] font-semibold">
            <span className="rounded-full border border-emerald-400/12 bg-emerald-400/[0.04] px-2 py-1 text-emerald-300/75">
              In {formatINR(totals.income / 100)}
            </span>
            <span className="rounded-full border border-rose-400/12 bg-rose-400/[0.04] px-2 py-1 text-rose-300/75">
              Out {formatINR(totals.expense / 100)}
            </span>
            <span className="text-silver/25">
              {filtered.length} of {transactions.length} entries
            </span>
          </div>
        </div>

        {filtered.length === 0 ? (
          <BudgetEmptyState
            icon={<ReceiptText size={21} strokeWidth={1.6} />}
            title="No matching entries."
            description="Try a different month, category or search. You can also add a new income or expense entry."
            action={
              <Button variant="outline" size="sm" onClick={onAdd} className="h-8 rounded-lg text-[8.5px]">
                Add an entry
              </Button>
            }
          />
        ) : (
          <>
            <div className="mt-3 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.045] text-[7px] font-bold uppercase tracking-[0.1em] text-silver/28">
                    <th className="px-3 py-2.5 font-bold">Date</th>
                    <th className="px-3 py-2.5 font-bold">Entry</th>
                    <th className="px-3 py-2.5 font-bold">Category</th>
                    <th className="px-3 py-2.5 font-bold">Type</th>
                    <th className="px-3 py-2.5 text-right font-bold">Amount</th>
                    <th className="px-3 py-2.5 text-right font-bold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((transaction, index) => {
                    const isIncome = transaction.type === 'income'
                    return (
                      <motion.tr
                        key={transaction.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.25, delay: Math.min(index * 0.015, 0.2) }}
                        className="border-b border-white/[0.032] text-[9.5px] last:border-b-0 hover:bg-white/[0.012]"
                      >
                        <td className="px-3 py-3 text-silver/45">
                          {formatShortDate(transaction.date)}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-bold text-white/80">{transaction.note}</p>
                          <p className="mt-0.5 text-[7.5px] font-medium text-silver/25">
                            {isIncome ? 'Money in' : 'Money out'}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          {isIncome ? (
                            <span className="inline-flex items-center gap-1.5 text-[8.5px] font-semibold text-silver/45">
                              <span className="grid h-6 w-6 place-items-center rounded-lg border border-emerald-400/15 bg-emerald-400/[0.05] text-emerald-300">
                                <ArrowDownLeft size={11} />
                              </span>
                              Income
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[8.5px] font-semibold text-silver/45">
                              <CategoryIcon categoryId={transaction.categoryId} size="sm" />
                              {BUDGET_CATEGORY_BY_ID[transaction.categoryId].label}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={clsx(
                              'inline-flex rounded-full border px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.08em]',
                              isIncome
                                ? 'border-emerald-400/15 bg-emerald-400/[0.045] text-emerald-300/75'
                                : 'border-rose-400/15 bg-rose-400/[0.045] text-rose-300/75',
                            )}
                          >
                            {transaction.type}
                          </span>
                        </td>
                        <td
                          className={clsx(
                            'px-3 py-3 text-right text-[11px] font-extrabold',
                            isIncome ? 'text-emerald-300' : 'text-white',
                          )}
                        >
                          {isIncome ? '+' : '−'}
                          {formatINR(transaction.amountPaise / 100)}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onEdit(transaction)}
                            aria-label={`Edit ${transaction.note}`}
                            className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/[0.055] bg-white/[0.02] px-2 text-[7.5px] font-bold text-silver/40 transition-colors hover:border-gold/20 hover:text-champagne"
                          >
                            <Pencil size={9} />
                            Edit
                          </button>
                        </td>
                      </motion.tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-3 space-y-1.5 md:hidden">
              {filtered.map((transaction) => {
                const isIncome = transaction.type === 'income'
                return (
                  <button
                    key={transaction.id}
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="flex w-full items-center gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.018] p-2.5 text-left transition-colors hover:border-gold/15"
                  >
                    {isIncome ? (
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-emerald-400/16 bg-emerald-400/[0.055] text-emerald-300">
                        <ArrowDownLeft size={13} />
                      </span>
                    ) : (
                      <CategoryIcon categoryId={transaction.categoryId} size="md" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9.5px] font-bold text-white/80">
                        {transaction.note}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[7.5px] font-medium text-silver/27">
                        <span>{formatShortDate(transaction.date)}</span>
                        <span className="h-0.5 w-0.5 rounded-full bg-silver/25" />
                        <span>
                          {isIncome
                            ? 'Income'
                            : BUDGET_CATEGORY_BY_ID[transaction.categoryId].label}
                        </span>
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p
                        className={clsx(
                          'text-[10.5px] font-extrabold',
                          isIncome ? 'text-emerald-300' : 'text-white',
                        )}
                      >
                        {isIncome ? '+' : '−'}
                        {formatINR(transaction.amountPaise / 100)}
                      </p>
                      <p className="mt-0.5 text-[7px] font-bold uppercase tracking-[0.08em] text-silver/24">
                        Tap to edit
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {filtered.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.04] pt-3 text-[7.5px] font-medium text-silver/22">
            <span>
              Showing {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
              {monthFilter === 'all' ? ' across all months' : ` in ${monthLabel(monthFilter)}`}
            </span>
            <span>Recent entries first · saved locally</span>
          </div>
        ) : null}
      </div>

      <p className="mt-2 flex items-start gap-1.5 rounded-xl border border-white/[0.045] bg-white/[0.012] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        <ArrowUpRight size={9} className="mt-0.5 shrink-0" />
        Seeded entries are illustrative examples. Any entry you add or edit is stored only in this
        browser for this demo account.
      </p>
    </section>
  )
}
