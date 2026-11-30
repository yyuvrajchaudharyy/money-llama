import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Check, PiggyBank, Target, Trash2 } from 'lucide-react'
import clsx from 'clsx'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Buttons'
import {
  addMonths,
  toISODate,
  type BudgetActionResult,
  type GoalInput,
  type GoalView,
  type SavingsGoal,
} from '../../lib/budget'
import { formatINR, formatINRPrecise } from '../../lib/format'

const fieldClass =
  'h-11 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 text-[12px] font-semibold text-white placeholder:text-silver/25 transition-colors focus:border-gold/45 focus:bg-gold/[0.025] focus:outline-none'

function amountInput(paise: number): string {
  return (paise / 100).toFixed(2).replace(/\.00$/, '')
}

interface GoalModalProps {
  open: boolean
  goal: SavingsGoal | null
  onClose: () => void
  onSave: (input: GoalInput) => BudgetActionResult
  onDelete: (id: string) => BudgetActionResult
}

export function GoalModal({
  open,
  goal,
  onClose,
  onSave,
  onDelete,
}: GoalModalProps) {
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('')
  const [saved, setSaved] = useState('0')
  const [deadline, setDeadline] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (!open) return
    setTitle(goal?.title ?? '')
    setTarget(goal ? amountInput(goal.targetPaise) : '')
    setSaved(goal ? amountInput(goal.savedPaise) : '0')
    setDeadline(goal?.deadline ?? toISODate(addMonths(new Date(), 6)))
    setNote(goal?.note ?? '')
    setError('')
    setConfirmDelete(false)
  }, [open, goal])

  const targetPaise = Math.max(0, Math.round(Number(target.replace(/,/g, '')) * 100) || 0)
  const savedPaise = Math.max(0, Math.round(Number(saved.replace(/,/g, '')) * 100) || 0)
  const today = toISODate(new Date())

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    const result = onSave({
      title,
      targetPaise,
      savedPaise,
      deadline,
      note,
    })
    if (!result.ok) {
      setError(result.error ?? 'Could not save this goal.')
      return
    }
    onClose()
  }

  function handleDelete() {
    if (!goal) return
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    const result = onDelete(goal.id)
    if (!result.ok) {
      setError(result.error ?? 'Could not delete this goal.')
      setConfirmDelete(false)
      return
    }
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={goal ? 'Edit savings goal' : 'Create a savings goal'}
      className="max-w-[520px]"
    >
      <div className="max-h-[92svh] overflow-y-auto">
        <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-5 pt-7 sm:px-6">
          <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-gold/[0.1] blur-[65px]" />
          <div className="relative pr-9">
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.19em] text-champagne/50">
              <Target size={10} className="text-gold/70" />
              {goal ? 'Edit savings goal' : 'New savings goal'}
            </p>
            <h2 className="mt-2 text-[27px] font-extrabold leading-none tracking-[-0.05em] text-white">
              {goal ? 'Refine the plan.' : 'Name what you’re saving for.'}
            </h2>
            <p className="mt-2 text-[10px] font-medium leading-relaxed text-silver/35">
              Give the money a purpose, a target and a realistic deadline.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-5 pb-5 pt-4 sm:px-6">
          <label
            htmlFor="goal-title"
            className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
          >
            Goal name
          </label>
          <input
            id="goal-title"
            type="text"
            value={title}
            maxLength={60}
            onChange={(event) => {
              setTitle(event.target.value)
              setError('')
            }}
            placeholder="e.g. Emergency fund, new laptop, design course"
            className={clsx(fieldClass, 'mt-1.5')}
            autoFocus
            required
          />

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="goal-target"
                className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
              >
                Target amount
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-champagne/55">
                  ₹
                </span>
                <input
                  id="goal-target"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  step="0.01"
                  value={target}
                  onChange={(event) => {
                    setTarget(event.target.value)
                    setError('')
                  }}
                  placeholder="0"
                  className={clsx(fieldClass, 'pl-7 text-[13px] font-bold')}
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="goal-saved"
                className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
              >
                Already saved
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-champagne/55">
                  ₹
                </span>
                <input
                  id="goal-saved"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  value={saved}
                  onChange={(event) => {
                    setSaved(event.target.value)
                    setError('')
                  }}
                  placeholder="0"
                  className={clsx(fieldClass, 'pl-7 text-[13px] font-bold')}
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="goal-deadline"
              className="flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
            >
              <CalendarDays size={10} className="text-gold/55" />
              Target date
            </label>
            <input
              id="goal-deadline"
              type="date"
              value={deadline}
              min={goal ? undefined : today}
              onChange={(event) => {
                setDeadline(event.target.value)
                setError('')
              }}
              className={clsx(fieldClass, 'mt-1.5 [color-scheme:dark]')}
              required
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="goal-note"
              className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
            >
              Why it matters <span className="normal-case tracking-normal text-silver/22">(optional)</span>
            </label>
            <textarea
              id="goal-note"
              value={note}
              maxLength={120}
              rows={2}
              onChange={(event) => setNote(event.target.value)}
              placeholder="A short reminder that keeps the goal meaningful."
              className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-[11px] font-medium leading-relaxed text-white placeholder:text-silver/25 transition-colors focus:border-gold/45 focus:outline-none"
            />
          </div>

          {targetPaise > 0 ? (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-gold/[0.11] bg-gold/[0.03] px-3 py-2.5 text-[9px]">
              <span className="flex items-center gap-1.5 text-silver/38">
                <PiggyBank size={11} className="text-champagne/65" />
                Remaining to save
              </span>
              <span className="font-extrabold text-champagne">
                {formatINRPrecise(Math.max(0, targetPaise - savedPaise) / 100)}
              </span>
            </div>
          ) : null}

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
            <Button type="submit" size="md" className="h-11 flex-[1.35] rounded-xl text-[11px]">
              {goal ? 'Save changes' : 'Create goal'}
            </Button>
          </div>

          {goal ? (
            <div className="mt-3 border-t border-white/[0.045] pt-3">
              {confirmDelete ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-400/15 bg-rose-400/[0.045] px-3 py-2.5">
                  <p className="text-[8.5px] font-semibold text-rose-100/80">
                    Delete this goal and its progress?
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
                      Delete goal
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
                  Delete goal
                </button>
              )}
            </div>
          ) : null}
        </form>
      </div>
    </Modal>
  )
}

interface ContributionModalProps {
  open: boolean
  goal: GoalView | null
  onClose: () => void
  onContribute: (amountPaise: number) => BudgetActionResult
}

export function ContributionModal({
  open,
  goal,
  onClose,
  onContribute,
}: ContributionModalProps) {
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setAmount('')
    setError('')
  }, [open, goal])

  if (!goal) return null

  const parsed = Number(amount.replace(/,/g, ''))
  const amountPaise = Number.isFinite(parsed) ? Math.round(parsed * 100) : 0
  const remaining = goal.targetPaise - goal.savedPaise
  const nextSaved = Math.min(goal.targetPaise, goal.savedPaise + amountPaise)
  const nextProgress =
    goal.targetPaise > 0 ? (nextSaved / goal.targetPaise) * 100 : 0

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!goal) return
    setError('')
    const result = onContribute(amountPaise)
    if (!result.ok) {
      setError(result.error ?? 'Could not add this contribution.')
      return
    }
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={`Add money to ${goal.title}`}
      className="max-w-[450px]"
    >
      <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-5 pt-7 sm:px-6">
        <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-emerald-400/[0.07] blur-[65px]" />
        <div className="relative pr-9">
          <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.19em] text-champagne/50">
            <PiggyBank size={10} className="text-gold/70" />
            Add to savings
          </p>
          <h2 className="mt-2 text-[26px] font-extrabold leading-none tracking-[-0.05em] text-white">
            {goal.title}
          </h2>
          <p className="mt-2 text-[10px] font-medium text-silver/35">
            {formatINR(goal.savedPaise / 100)} saved of {formatINR(goal.targetPaise / 100)}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-5 pb-5 pt-4 sm:px-6">
        <div className="rounded-xl border border-white/[0.055] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between text-[8px] font-semibold">
            <span className="text-silver/35">Progress after contribution</span>
            <span className="text-champagne">{Math.round(nextProgress)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold to-champagne transition-[width] duration-500"
              style={{ width: `${Math.min(100, nextProgress)}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[7.5px] font-medium text-silver/25">
            <span>{formatINRPrecise(nextSaved / 100)}</span>
            <span>{formatINRPrecise(goal.targetPaise / 100)}</span>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="goal-contribution"
            className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-silver/38"
          >
            Contribution amount
          </label>
          <div className="relative mt-1.5">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-bold text-champagne/60">
              ₹
            </span>
            <input
              id="goal-contribution"
              type="number"
              inputMode="decimal"
              min="0.01"
              max={remaining / 100}
              step="0.01"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value)
                setError('')
              }}
              placeholder="0.00"
              className={clsx(fieldClass, 'h-12 pl-8 text-[16px] font-extrabold')}
              autoFocus
              required
            />
          </div>
          <p className="mt-1.5 text-[8px] font-medium text-silver/25">
            {formatINRPrecise(remaining / 100)} still needed · about{' '}
            {formatINR(goal.requiredMonthlyPaise / 100)}/month to stay on plan
          </p>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {[500, 1000, 2500, 5000].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setAmount(String(value))
                setError('')
              }}
              className="h-7 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 text-[8px] font-bold text-silver/45 transition-colors hover:border-gold/20 hover:text-champagne"
            >
              ₹{value.toLocaleString('en-IN')}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setAmount(String(Math.floor(remaining / 100)))}
            className="h-7 rounded-lg border border-gold/15 bg-gold/[0.055] px-2.5 text-[8px] font-bold text-champagne/70 transition-colors hover:bg-gold/[0.09]"
          >
            Finish goal
          </button>
        </div>

        {error ? (
          <p className="mt-3 rounded-lg border border-rose-400/15 bg-rose-400/[0.055] px-3 py-2 text-[9px] font-semibold text-rose-200/85">
            {error}
          </p>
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
            disabled={amountPaise <= 0 || amountPaise > remaining}
            className="h-11 flex-[1.35] rounded-xl text-[11px]"
            leading={<Check size={12} />}
          >
            Add {amountPaise > 0 ? formatINR(amountPaise / 100) : 'money'}
          </Button>
        </div>

        <p className="mt-3 text-[7.5px] font-medium leading-relaxed text-silver/22">
          This is a planning demo. No transfer is made and no real savings account is connected.
          Deadline helper uses a 30.44-day month.
        </p>
      </form>
    </Modal>
  )
}
