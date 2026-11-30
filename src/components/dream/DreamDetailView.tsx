import { useState } from 'react'
import { ArrowLeft, Check, Clock, Compass, Edit, GraduationCap, Home, Laptop, MapPin, Plus, Target, Trash2, Wallet, XCircle } from 'lucide-react'
import { useDreams, getDreamViews, type DreamState } from '../../lib/dream'
import { DREAM_CATEGORIES, DREAM_CATEGORY_BY_ID, type DreamCategoryId, type DreamThemeId } from '../../data/dream'
import { formatCompactINR } from '../../lib/format'
import { Button } from '../ui/Buttons'
import { Modal } from '../ui/Modal'

const CATEGORY_ICONS: Record<string, typeof Target> = {
  education: GraduationCap,
  technology: Laptop,
  travel: MapPin,
  business: Compass,
  lifestyle: Home,
  personal: Wallet,
}

interface DreamDetailViewProps {
  dreamId: string
  state: DreamState
  addContribution: ReturnType<typeof useDreams>['addContribution']
  deleteContribution: ReturnType<typeof useDreams>['deleteContribution']
  deleteDream: ReturnType<typeof useDreams>['deleteDream']
  updateDream: ReturnType<typeof useDreams>['updateDream']
  onClose: () => void
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function DreamDetailView({ dreamId, state, addContribution, deleteContribution, deleteDream, updateDream, onClose }: DreamDetailViewProps) {
  const views = getDreamViews(state)
  const dream = views.find((d) => d.id === dreamId)
  if (!dream) return null

  const [openContrib, setOpenContrib] = useState(false)
  const [contribAmount, setContribAmount] = useState('')
  const [contribDate, setContribDate] = useState(new Date().toISOString().split('T')[0])
  const [contribNote, setContribNote] = useState('')
  const [editOpen, setEditOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [contribError, setContribError] = useState('')

  const progress = dream.progressPct
  const remaining = dream.remainingPaise
  const category =
    DREAM_CATEGORY_BY_ID[dream.categoryId] ??
    DREAM_CATEGORIES.find((c) => c.id === dream.categoryId) ??
    ({ tagline: 'Your dream.', description: '' } as any)
  const Icon = CATEGORY_ICONS[dream.categoryId] ?? Target

  function handleAddContribution() {
    setContribError('')
    const amount = Number(contribAmount)
    if (!Number.isFinite(amount) || amount <= 0) {
      setContribError('Enter a valid amount.')
      return
    }
    const result = addContribution({
      dreamId: dream!.id,
      amountPaise: Math.round(amount * 100),
      date: contribDate,
      note: contribNote.trim(),
    })
    if (result.ok) {
      setOpenContrib(false)
      setContribAmount('')
      setContribNote('')
      setContribDate(new Date().toISOString().split('T')[0])
    } else if (result.error) {
      setContribError(result.error)
    }
  }

  function handleDeleteContribution(id: string) {
    const result = deleteContribution(id)
    if (!result.ok && result.error) {
      setContribError(result.error)
    }
  }

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className={`grid h-10 w-10 place-items-center rounded-xl border ${
              dream.isComplete
                ? 'border-emerald-400/25 bg-emerald-400/[0.12] text-emerald-300'
                : 'border-white/10 bg-white/[0.03] text-silver/45'
            }`}>
              <Icon size={15} strokeWidth={1.8} />
            </div>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] ${
              dream.isComplete
                ? 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300/85'
                : dream.status === 'overdue'
                ? 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300/85'
                : dream.status === 'at-risk'
                ? 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300/85'
                : 'border-gold/20 bg-gold/[0.07] text-champagne/80'
            }`}>
              {dream.isComplete ? 'Achieved' : dream.status === 'overdue' ? 'Past deadline' : dream.status === 'at-risk' ? 'Needs work' : 'On track'}
            </span>
          </div>
          <h1 className="mt-2.5 text-[26px] font-extrabold leading-none tracking-[-0.03em] text-white">{dream.title}</h1>
          <p className="mt-1 text-[10px] font-medium text-silver/45">{category.tagline}</p>
          <p className="mt-2 text-[9px] font-medium text-silver/35">{category.description}</p>
        </div>
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setEditOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[9px] font-bold text-silver/40 hover:border-white/[0.12] hover:text-white transition-colors"
          >
            <Edit size={12} strokeWidth={1.7} />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setDeleteConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2 text-[9px] font-bold text-silver/40 hover:border-rose-400/30 hover:text-rose-400/90 transition-colors"
          >
            <Trash2 size={12} strokeWidth={1.7} />
            Delete
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-[22px] border border-gold/[0.12] bg-gold/[0.05] p-4 sm:p-5">
          <ProgressRingInline value={progress} size={92} strokeWidth={8} />
          <div className="mt-3 flex items-center gap-2">
            <span className="text-[17px] font-extrabold text-champagne">{Math.round(progress)}%</span>
            <span className="text-[9px] font-medium text-silver/40">funded</span>
          </div>
        </div>
        <StatTile label="Saved" value={formatCompactINR(dream.savedPaise)} sub="toward target" tone="emerald" />
        <StatTile label="Remaining" value={formatCompactINR(remaining)} sub="to reach goal" tone="rose" />
        <StatTile label="Deadline" value={formatDate(dream.deadline)} sub={dream.daysRemaining + ' days left'} tone="sky" />
      </div>

      <div className="rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">Smart planner</p>
            <h3 className="mt-1 text-[16px] font-extrabold tracking-[-0.02em] text-white">How much to save</h3>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.07] px-2.5 py-1 text-[8px] font-bold text-champagne/80">
            <Clock size={10} strokeWidth={1.7} />
            Per month
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <MetricTile label="Needed / day" value={formatCompactINR(dream.requiredDailyPaise)} sub="to stay on pace" />
          <MetricTile label="Needed / week" value={formatCompactINR(dream.requiredWeeklyPaise)} sub="to stay on pace" />
          <MetricTile label="Needed / month" value={formatCompactINR(dream.requiredMonthlyPaise)} sub="to meet deadline" />
        </div>
        <div className="mt-6 rounded-xl border border-white/[0.05] bg-white/[0.02] p-4">
          <div className="flex items-center justify-between text-[9px] font-semibold mb-3">
            <span className="text-silver/35">Your planned monthly allocation</span>
            <span className="text-champagne/70">{formatCompactINR(dream.allocatedMonthlyPaise)}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4]" style={{ width: `${Math.min(dream.fundingPct, 100)}%` }} />
          </div>
          <p className="mt-2 text-[9px] font-medium text-silver/40">
            {dream.fundingPct >= 100
              ? 'Fully covered by your monthly plan.'
              : `Shortfall of ${formatCompactINR(dream.gapMonthlyPaise)} a month — consider extending the deadline or raising capacity.`}
          </p>
        </div>
      </div>

      {!dream.isComplete && (
        <div className="rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">Feasibility check</p>
              <h3 className="mt-1 text-[16px] font-extrabold tracking-[-0.02em] text-white">Is this goal realistic?</h3>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeasibilityRow
              label="Status"
              value={dream.status === 'on-track' ? 'On track' : dream.status === 'tight' ? 'Tight but possible' : 'At risk'}
              tone={dream.status === 'on-track' ? 'emerald' : dream.status === 'tight' ? 'gold' : 'rose'}
            />
            <FeasibilityRow
              label="Estimated completion"
              value={dream.estimatedCompletionDate ? formatDate(dream.estimatedCompletionDate) : 'Not set'}
              tone="sky"
            />
          </div>
          {dream.suggestedDeadline && (
            <div className="mt-4 rounded-xl border border-gold/20 bg-gold/[0.05] p-3.5">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-champagne/60 mb-2">Suggestion</p>
              <p className="text-[10px] font-medium leading-[1.65] text-silver/45">
                Based on your current plan, a more realistic finish date would be{' '}
                <span className="text-champagne font-semibold">{formatDate(dream.suggestedDeadline)}</span>.
                Consider extending the deadline or increasing your monthly capacity.
              </p>
            </div>
          )}
          {dream.alternativeTargetPaise && (
            <div className="mt-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3.5">
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 mb-2">Alternative target</p>
              <p className="text-[10px] font-medium leading-[1.65] text-silver/45">
                With your allocated monthly savings, a target of{' '}
                <span className="text-white font-semibold">{formatCompactINR(dream.alternativeTargetPaise)}</span>
                is achievable by your current deadline.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">Milestones</p>
            <h3 className="mt-1 text-[16px] font-extrabold tracking-[-0.02em] text-white">Celebrate progress</h3>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          {dream.milestones.map((m) => (
            <MilestoneTile key={m.percent} milestone={m} />
          ))}
        </div>
      </div>

      <div className="rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 sm:p-7 flex-1 min-h-[300px]">
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">Savings tracker</p>
            <h3 className="mt-1 text-[16px] font-extrabold tracking-[-0.02em] text-white">Your contributions</h3>
          </div>
          <button
            type="button"
            onClick={() => setOpenContrib(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gold/25 bg-gold/[0.05] px-3.5 py-2 text-[9.5px] font-bold text-champagne hover:bg-gold/[0.1]"
          >
            <Plus size={11} fill="currentColor" />
            Log deposit
          </button>
        </div>

        <div className="space-y-3">
          {dream.contributionCount === 0 ? (
            <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-6 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-silver/40 mx-auto mb-3">
                <Target size={13} strokeWidth={1.7} />
              </div>
              <p className="text-[10px] font-medium text-silver/45">No contributions yet. Make your first deposit to start the journey.</p>
            </div>
          ) : (
            <>
              {state.contributions
                .filter((c) => c.dreamId === dream.id)
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((c) => (
                  <ContributionRow key={c.id} contribution={c} onDelete={() => handleDeleteContribution(c.id)} />
                ))}
            </>
          )}
        </div>
      </div>

      <Modal open={openContrib} onClose={() => setOpenContrib(false)} ariaLabel="Log a savings contribution" className="max-w-[470px]">
        <div className="p-6 pt-8 sm:p-7">
          <div className="flex items-center justify-between gap-3 mb-1">
            <button
              type="button"
              onClick={() => setOpenContrib(false)}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} />
              Back
            </button>
            <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/60">Log deposit</span>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleAddContribution() }} className="space-y-4">
            <div>
              <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Amount</label>
              <div className="flex items-end gap-1.5">
                <span className="text-[13px] font-bold text-champagne/70">₹</span>
                <input
                  type="number"
                  min="0"
                  value={contribAmount}
                  onChange={(e) => setContribAmount(e.target.value)}
                  placeholder="0"
                  className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[15px] font-semibold focus:outline-none focus:border-gold/50"
                />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Date</label>
              <input
                type="date"
                value={contribDate}
                onChange={(e) => setContribDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
              />
            </div>
            <div>
              <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Note (optional)</label>
              <textarea
                value={contribNote}
                onChange={(e) => setContribNote(e.target.value)}
                placeholder="e.g. Freelance payout, skipped takeaway"
                rows={2}
                className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
              />
            </div>
            {contribError && (
              <p className="rounded-xl border border-rose-400/25 bg-rose-400/[0.06] px-3 py-2 text-[9.5px] font-semibold text-rose-200">{contribError}</p>
            )}
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <Button variant="outline" size="md" type="button" onClick={() => setOpenContrib(false)} className="h-10 rounded-xl text-[10px]">
                Cancel
              </Button>
              <Button size="md" type="submit" className="h-10 rounded-xl text-[10px]">
                Log deposit
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} ariaLabel="Edit dream" className="max-w-[470px]">
        <EditDreamForm
          dream={dream}
          updateDream={updateDream}
          onSave={() => setEditOpen(false)}
          onCancel={() => setEditOpen(false)}
        />
      </Modal>

      <Modal open={deleteConfirm} onClose={() => setDeleteConfirm(false)} ariaLabel="Delete dream" className="max-w-[430px]">
        <div className="p-6 pt-8 sm:p-7">
          <div className="grid h-12 w-12 place-items-center rounded-full border border-rose-400/25 bg-rose-400/[0.08] text-rose-300 mx-auto mb-4">
            <XCircle size={16} strokeWidth={2} />
          </div>
          <h2 className="text-[20px] font-extrabold tracking-[-0.03em] text-white text-center">Delete this dream?</h2>
          <p className="mt-2 text-[10px] font-medium leading-[1.7] text-silver/45 text-center">
            This will remove "{dream.title}" and all its contribution history. It cannot be undone.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Button variant="outline" size="md" type="button" onClick={() => setDeleteConfirm(false)} className="h-10 rounded-xl text-[10px]">
              Keep it
            </Button>
            <Button variant="dark" size="md" type="button" onClick={() => {
              const result = deleteDream(dream.id)
              if (result.ok) {
                setDeleteConfirm(false)
                onClose()
              }
            }} className="h-10 rounded-xl text-[10px]">
              Delete dream
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function ProgressRingInline({ value, size = 92, strokeWidth = 8 }: { value: number; size?: number; strokeWidth?: number }) {
  const safeValue = Math.min(Math.max(value, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (safeValue / 100) * circumference
  return (
    <div className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-1000"
        />
        <defs>
          <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E4A5" />
            <stop offset="48%" stopColor="#F3D27A" />
            <stop offset="100%" stopColor="#B97E24" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-[13px] font-extrabold leading-none text-white">{Math.round(safeValue)}%</span>
      </div>
    </div>
  )
}

function StatTile({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: 'emerald' | 'rose' | 'sky' }) {
  const tones: Record<string, { border: string; text: string }> = {
    emerald: { border: 'border-emerald-400/20', text: 'text-emerald-400' },
    rose: { border: 'border-rose-400/20', text: 'text-rose-400' },
    sky: { border: 'border-sky-500/20', text: 'text-sky-400' },
  }
  const c = tones[tone]
  return (
    <div className={`rounded-xl border p-4 ${c.border} bg-white/[0.02]`}>
      <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-silver/40">{label}</p>
      <p className="mt-1 text-[16px] font-extrabold leading-none text-white">{value}</p>
      <p className="mt-1 text-[8.5px] font-medium {c.text}">{sub}</p>
    </div>
  )
}

function MetricTile({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-4">
      <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-silver/40">{label}</p>
      <p className="mt-1 text-[16px] font-extrabold leading-none text-white">{value}</p>
      <p className="mt-1 text-[8.5px] font-medium text-silver/45">{sub}</p>
    </div>
  )
}

function FeasibilityRow({ label, value, tone }: { label: string; value: string; tone: 'emerald' | 'gold' | 'rose' | 'sky' }) {
  const tones: Record<string, { border: string; text: string }> = {
    emerald: { border: 'border-emerald-400/20', text: 'text-emerald-400' },
    gold: { border: 'border-gold/20', text: 'text-champagne' },
    rose: { border: 'border-rose-400/20', text: 'text-rose-400' },
    sky: { border: 'border-sky-500/20', text: 'text-sky-400' },
  }
  const c = tones[tone]
  return (
    <div className={`rounded-xl border p-4 ${c.border} bg-white/[0.02]`}>
      <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-silver/40">{label}</p>
      <p className="mt-1 text-[15px] font-extrabold leading-none text-white">{value}</p>
    </div>
  )
}

function MilestoneTile({ milestone }: { milestone: { percent: number; label: string; shortLabel: string; message: string; color: string; unlocked: boolean; awarded: boolean } }) {
  return (
    <div className={`rounded-xl border p-3.5 ${milestone.unlocked ? 'border-gold/25 bg-gold/[0.05]' : 'border-white/[0.05] bg-white/[0.02]'}`}>
      <div className="flex items-center gap-2 mb-2">
        <div className={`h-6 w-6 shrink-0 rounded-full border flex-shrink-0 place-items-center ${
          milestone.unlocked
            ? 'border-gold/30 bg-gold/[0.1] text-champagne'
            : 'border-white/10 bg-white/[0.03] text-silver/40'
        }`}>
          <Target size={10} strokeWidth={1.6} />
        </div>
        <span className={`text-[9px] font-bold ${milestone.unlocked ? 'text-white' : 'text-silver/50'}`}>{milestone.shortLabel}</span>
      </div>
      <p className="text-[8.5px] font-bold leading-none text-silver/30">{milestone.label}</p>
      <p className={`mt-1 text-[8px] font-medium leading-[1.5] ${milestone.unlocked ? 'text-silver/45' : 'text-silver/35'}`}>
        {milestone.unlocked ? milestone.message : 'Keep saving to unlock'}
      </p>
      {milestone.awarded && (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-0.5 text-[7.5px] font-bold text-emerald-300/85">
          <Check size={8} strokeWidth={2} /> Claimed
        </span>
      )}
    </div>
  )
}

function ContributionRow({ contribution, onDelete }: { contribution: { id: string; amountPaise: number; date: string; note: string; createdAt: string }; onDelete: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3.5">
      <div className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-champagne">
          <Target size={12} strokeWidth={1.6} />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold text-white">{contribution.note || 'Savings deposit'}</p>
          <p className="mt-0.5 text-[8.5px] font-medium text-silver/45">{formatDate(contribution.date)}</p>
        </div>
      </div>
      <div className="flex items-end gap-1">
        <span className="text-[13px] font-extrabold text-white">+{formatCompactINR(contribution.amountPaise)}</span>
      </div>
      <button type="button" onClick={onDelete} className="p-1.5 text-silver/40 hover:text-rose-400/90 transition-colors">
        <Trash2 size={12} strokeWidth={1.7} />
      </button>
    </div>
  )
}

function EditDreamForm({
  dream,
  updateDream,
  onSave,
  onCancel,
}: {
  dream: {
    id: string
    title: string
    categoryId: DreamCategoryId
    targetPaise: number
    deadline: string
    note: string
    themeId: DreamThemeId
  }
  updateDream: ReturnType<typeof useDreams>['updateDream']
  onSave: () => void
  onCancel: () => void
}) {
  const [title, setTitle] = useState(dream.title)
  const [target, setTarget] = useState(Math.round(dream.targetPaise / 100))
  const [deadline, setDeadline] = useState(dream.deadline)
  const [note, setNote] = useState(dream.note)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const result = updateDream(dream.id, {
      title,
      categoryId: dream.categoryId,
      targetPaise: Math.round(target * 100),
      deadline,
      note,
      themeId: dream.themeId,
    })
    if (result.ok) {
      onSave()
    } else if (result.error) {
      setError(result.error)
    }
  }

  return (
    <div className="p-6 pt-8 sm:p-7 space-y-4">
      <div className="flex items-center justify-between gap-3 mb-1">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
        >
          <ArrowLeft size={13} />
          Back
        </button>
        <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/60">Edit dream</span>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Dream name</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
          />
        </div>
        <div>
          <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Target amount (₹)</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value) || 0)}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
          />
        </div>
        <div>
          <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Target date</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
          />
        </div>
        <div>
          <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">Note</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50"
          />
        </div>
        {error && (
          <p className="rounded-xl border border-rose-400/25 bg-rose-400/[0.06] px-3 py-2 text-[9.5px] font-semibold text-rose-200">{error}</p>
        )}
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <Button variant="outline" size="md" type="button" onClick={onCancel} className="h-10 rounded-xl text-[10px]">
            Cancel
          </Button>
          <Button size="md" type="submit" className="h-10 rounded-xl text-[10px]">
            Save changes
          </Button>
        </div>
      </form>
    </div>
  )
}
