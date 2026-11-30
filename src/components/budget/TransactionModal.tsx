import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Trash2,
} from 'lucide-react'
import clsx from 'clsx'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Buttons'
import {
  BUDGET_CATEGORIES,
  type BudgetCategoryId,
} from '../../data/budget'
import {
  toISODate,
  type BudgetActionResult,
  type BudgetTransaction,
  type BudgetTransactionType,
  type TransactionInput,
} from '../../lib/budget'
import { formatINRPrecise } from '../../lib/format'
import { CategoryIcon } from './BudgetUI'

interface TransactionModalProps {
  open: boolean
  transaction: BudgetTransaction | null
  onClose: () => void
  onSave: (input: TransactionInput) => BudgetActionResult
  onDelete: (id: string) => BudgetActionResult
}

const fieldClass =
  'h-11 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] text-[12px] font-semibold text-white placeholder:text-silver/25 transition-colors focus:border-gold/45 focus:bg-gold/[0.025] focus:outline-none'

function amountToInput(paise: number): string {
  return (paise / 100).toFixed(2).replace(/\.00$/, '')
}

export function TransactionModal({
  open,
  transaction,
  onClose,
  onSave,
  onDelete,
}: TransactionModalProps) {
  const [type, setType] = useState<BudgetTransactionType>('expense')
  const [categoryId, setCategoryId] = useState<BudgetCategoryId>('food')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [date, setDate] = useState(toISODate(new Date()))
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (!open) return
    setType(transaction?.type ?? 'expense')
    setCategoryId(transaction?.categoryId ?? 'food')
    setAmount(transaction ? amountToInput(transaction.amountPaise) : '')
    setNote(transaction?.note ?? '')
    setDate(transaction?.date ?? toISODate(new Date()))
    setError('')
    setConfirmDelete(false)
  }, [open, transaction])

  const parsedAmount = Number(amount.replace(/,/g, ''))
  const amountPaise = Number.isFinite(parsedAmount) ? Math.round(parsedAmount * 100) : 0
  const isIncome = type === 'income'
  const today = toISODate(new Date())

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    const result = onSave({
      type,
      categoryId: isIncome ? 'other' : categoryId,
      amountPaise,
      note,
      date,
    })
    if (!result.ok) {
      setError(result.error ?? 'Could not save this entry.')
      return
    }
    onClose()
  }

  function handleDelete() {
    if (!transaction) return
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    const result = onDelete(transaction.id)
    if (!result.ok) {
      setError(result.error ?? 'Could not delete this entry.')
      setConfirmDelete(false)
      return
    }
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={transaction ? 'Edit budget entry' : 'Add budget entry'}
      className="max-w-[520px]"
    >
      <div className="max-h-[92svh] overflow-y-auto">
        <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-5 pt-7 sm:px-6">
          <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-gold/[0.1] blur-[65px]" />
          <div className="relative pr-9">
            <p className="text-[8px] font-bold uppercase tracking-[0.19em] text-champagne/50">
              {transaction ? 'Edit entry' : 'New entry'}
            </p>
            <h2 className="mt-2 text-[27px] font-extrabold leading-none tracking-[-0.05em] text-white">
              {transaction ? 'Update this entry.' : 'Track a money move.'}
            </h2>
            <p className="mt-2 text-[10px] font-medium leading-relaxed text-silver/35">
              Illustrative local data only. Nothing connects to a bank or payment account.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-5 pb-5 pt-4 sm:px-6">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.06] bg-black/25 p-1">
            {(
              [
                ['expense', 'Expense', ArrowUpRight],
                ['income', 'Income', ArrowDownLeft],
              ] as const
            ).map(([value, label, Icon]) => {
              const active = type === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setType(value)
                    setError('')
                  }}
                  aria-pressed={active}
                  className={clsx(
                    'flex h-9 items-center justify-center gap-1.5 rounded-lg text-[10px] font-bold transition-colors',
                    active
                      ? value === 'income'
                        ? 'bg-emerald-400/[0.12] text-emerald-300 shadow-[inset_0_0_0_1px_rgba(110,231,183,0.14)]'
                        : 'bg-gold/[0.14] text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.14)]'
                      : 'text-silver/38 hover:text-silver/70',
                  )}
                >
                  <Icon size={13} />
                  {label}
                </button>
              )
            })}
          </div>

          <div className="mt-4">
            <label
              htmlFor="budget-amount"
              className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
            >
              Amount
            </label>
            <div className="relative mt-1.5">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] font-bold text-champagne/65">
                ₹
              </span>
              <input
                id="budget-amount"
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(event) => {
                  setAmount(event.target.value)
                  setError('')
                }}
                placeholder="0.00"
                className={clsx(
                  fieldClass,
                  'pl-8 pr-3.5 text-[17px] font-extrabold tracking-[-0.025em]',
                )}
                autoFocus
                required
              />
            </div>
            {amountPaise > 0 ? (
              <p className="mt-1.5 text-[8px] font-medium text-silver/28">
                {isIncome ? 'Income recorded' : 'Expense recorded'}: {formatINRPrecise(amountPaise / 100)}
              </p>
            ) : null}
          </div>

          {!isIncome ? (
            <fieldset className="mt-4">
              <legend className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38">
                Category
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {BUDGET_CATEGORIES.map((category) => {
                  const active = categoryId === category.id
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setCategoryId(category.id)
                        setError('')
                      }}
                      aria-pressed={active}
                      className={clsx(
                        'flex min-w-0 items-center gap-1.5 rounded-xl border px-2 py-2 text-left transition-colors',
                        active
                          ? 'border-gold/30 bg-gold/[0.075]'
                          : 'border-white/[0.055] bg-white/[0.02] hover:border-white/[0.11] hover:bg-white/[0.035]',
                      )}
                    >
                      <CategoryIcon categoryId={category.id} size="sm" />
                      <span
                        className={clsx(
                          'truncate text-[8.5px] font-bold',
                          active ? 'text-white' : 'text-silver/45',
                        )}
                      >
                        {category.shortLabel}
                      </span>
                      {active ? (
                        <Check size={10} className="ml-auto shrink-0 text-champagne" />
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-4">
            <label
              htmlFor="budget-note"
              className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
            >
              {isIncome ? 'Income source' : 'Note'}
            </label>
            <input
              id="budget-note"
              type="text"
              maxLength={100}
              value={note}
              onChange={(event) => {
                setNote(event.target.value)
                setError('')
              }}
              placeholder={isIncome ? 'e.g. Monthly salary, freelance project' : 'e.g. Groceries, metro card, course fee'}
              className={clsx(fieldClass, 'mt-1.5 px-3.5')}
              required
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="budget-date"
              className="flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
            >
              <CalendarDays size={10} className="text-gold/55" />
              Date
            </label>
            <input
              id="budget-date"
              type="date"
              value={date}
              max={today}
              onChange={(event) => {
                setDate(event.target.value)
                setError('')
              }}
              className={clsx(fieldClass, 'mt-1.5 px-3.5 [color-scheme:dark]')}
              required
            />
          </div>

          {error ? (
            <motion.p
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-lg border border-rose-400/15 bg-rose-400/[0.055] px-3 py-2 text-[9px] font-semibold leading-relaxed text-rose-200/85"
            >
              {error}
            </motion.p>
          ) : null}

          <div className="mt-5 flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
              className="h-11 flex-1 rounded-xl text-[11px]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="md"
              className="h-11 flex-[1.35] rounded-xl text-[11px]"
            >
              {transaction ? 'Save changes' : 'Add entry'}
            </Button>
          </div>

          {transaction ? (
            <div className="mt-3 border-t border-white/[0.045] pt-3">
              {confirmDelete ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-400/15 bg-rose-400/[0.045] px-3 py-2.5">
                  <p className="text-[8.5px] font-semibold text-rose-100/80">
                    Delete this entry permanently?
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="text-[8.5px] font-bold text-silver/45 hover:text-white"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="rounded-md bg-rose-400/[0.15] px-2 py-1 text-[8.5px] font-bold text-rose-100 hover:bg-rose-400/[0.23]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1 text-[8.5px] font-bold text-rose-300/55 transition-colors hover:text-rose-300"
                >
                  <Trash2 size={10} />
                  Delete entry
                </button>
              )}
            </div>
          ) : null}
        </form>
      </div>
    </Modal>
  )
}
