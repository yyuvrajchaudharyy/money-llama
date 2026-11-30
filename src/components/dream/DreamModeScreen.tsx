import { useState, useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import { useApp } from '../../app/AppContext'
import { useDreams, getDreamSnapshot, getDreamInsights, getDreamTrend } from '../../lib/dream'
import { DEMO_USER } from '../../data/demo'
import { formatCompactINR, formatPercent, getGreeting } from '../../lib/format'
import { Button } from '../ui/Buttons'
import { Modal } from '../ui/Modal'
import { DreamCreateForm } from './DreamCreateForm'
import { DreamDetailView } from './DreamDetailView'

interface DreamModeScreenProps {
  onExit: () => void
}

export function DreamModeScreen({ onExit }: DreamModeScreenProps) {
  const { session } = useApp()
  const ownerKey = session?.email ?? DEMO_USER.email
  const displayName = (session?.name ?? DEMO_USER.name).trim().split(/\s+/)[0]
  const {
    state,
    addDream,
    addContribution,
    deleteContribution,
    deleteDream,
    updateDream,
    setMonthlyCapacity,
  } = useDreams(ownerKey)
  const snapshot = getDreamSnapshot(state)
  const insights = getDreamInsights(snapshot)
  const trend = getDreamTrend(state.contributions)

  const [openCreate, setOpenCreate] = useState(false)
  const [selectedDreamId, setSelectedDreamId] = useState<string | null>(null)
  const [capacityValue, setCapacityValue] = useState(state.monthlyCapacityPaise)
  const [newDreamId, setNewDreamId] = useState<string | null>(null)

  const prevDreamCount = useRef(snapshot.dreamViews.length)

  useEffect(() => {
    if (newDreamId && snapshot.dreamViews.length > prevDreamCount.current) {
      const exists = snapshot.dreamViews.some((d) => d.id === newDreamId)
      if (exists) {
        setSelectedDreamId(newDreamId)
        prevDreamCount.current = snapshot.dreamViews.length
        window.setTimeout(() => {
          document.getElementById(`dream-card-${newDreamId}`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
          setNewDreamId(null)
        }, 100)
      }
    }
  }, [snapshot.dreamViews, newDreamId])

  return (
    <section aria-labelledby="dream-mode-heading" className="relative min-h-[600px]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[30px] border border-white/[0.08] bg-[linear-gradient(135deg,#0b1220_0%,#071321_55%,#060f1a_100%)] shadow-[0_32px_100px_-40px_rgba(0,0,0,0.9)] p-6 sm:p-8"
      >
        <div className="pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full bg-gold/[0.12] blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 left-[20%] h-72 w-72 rounded-full bg-[#0a203f]/35 blur-[90px]" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-10 [mask-image:linear-gradient(130deg,black,transparent_55%)]" />

        <div className="relative z-10 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 mb-6 sm:mb-8">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} />
              Dashboard
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/[0.08] px-3 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-champagne/80">
              <CheckCircle2 size={10} strokeWidth={2.2} />
              Dream Mode live
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">
                {getGreeting()}, {displayName}.
              </p>
              <h1 id="dream-mode-heading" className="mt-1 text-[32px] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[40px]">
                Your dream fund.
              </h1>
              <p className="mt-2 max-w-[520px] text-[11px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
                Turn aspirations into goals. Name a dream, set a target and deadline, then watch
                every deposit move you closer.
              </p>
            </div>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/18 bg-gold/[0.08] text-champagne flex-shrink-0 sm:h-16 sm:w-16">
              <Target size={16} strokeWidth={2} />
            </div>
          </div>

          {/* Stats overview */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-8 sm:mb-10">
            <StatCard
              label="Total dream value"
              value={formatCompactINR(snapshot.totalTargetPaise)}
              sub={formatPercent(snapshot.progressPct) + ' funded'}
              icon={<Wallet size={16} strokeWidth={1.7} />}
              tone="gold"
            />
            <StatCard
              label="Saved so far"
              value={formatCompactINR(snapshot.totalSavedPaise)}
              sub={`${snapshot.activeCount} active · ${snapshot.completedCount} done`}
              icon={<CheckCircle2 size={16} strokeWidth={2} />}
              tone="emerald"
            />
            <StatCard
              label="Monthly capacity"
              value={formatCompactINR(snapshot.monthlyCapacityPaise)}
              sub={snapshot.capacityGapPaise > 0 ? 'Capacity gap' : 'Covered'}
              icon={<Clock size={16} strokeWidth={1.7} />}
              tone={snapshot.capacityGapPaise > 0 ? 'rose' : 'mint'}
            />
            <StatCard
              label="Badges earned"
              value={String(snapshot.badgesEarned)}
              sub={`of 9`}
              icon={<Compass size={16} strokeWidth={1.7} />}
              tone="violet"
            />
          </div>

          {/* Add dream + capacity */}
          <div className="grid gap-4 sm:grid-cols-3 mb-8 sm:mb-10">
            <button
              type="button"
              onClick={() => setOpenCreate(true)}
              className="relative overflow-hidden rounded-[22px] border border-gold/25 bg-gold/[0.06] p-5 hover:border-gold/40 hover:bg-gold/[0.1] transition-colors"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold/20 bg-gold/[0.07] text-champagne mb-3">
                <Compass size={14} strokeWidth={1.8} />
              </div>
              <h3 className="text-[15px] font-extrabold text-white">New dream</h3>
              <p className="mt-1 text-[9.5px] font-medium text-silver/40">
                Name it, price it, date it.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setCapacityValue(state.monthlyCapacityPaise)}
              className="relative overflow-hidden rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 hover:border-white/[0.12] transition-colors"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-silver/50 mb-3">
                <Clock size={14} strokeWidth={1.7} />
              </div>
              <h3 className="text-[15px] font-extrabold text-white">Monthly capacity</h3>
              <p className="mt-1 text-[9.5px] font-medium text-silver/40">
                How much you can set aside
              </p>
            </button>

            <button
              type="button"
              onClick={() => setCapacityValue(state.monthlyCapacityPaise)}
              className="relative overflow-hidden rounded-[22px] border border-white/[0.06] bg-white/[0.025] p-5 hover:border-white/[0.12] transition-colors"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-silver/50 mb-3">
                <TrendingUp size={14} strokeWidth={1.8} />
              </div>
              <h3 className="text-[15px] font-extrabold text-white">Save more</h3>
              <p className="mt-1 text-[9.5px] font-medium text-silver/40">
                Adjust monthly capacity
              </p>
            </button>
          </div>

          {/* Dreams grid */}
          <div className="mb-2">
            <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/55">
                  Your dreams
                </p>
                <h2 className="mt-1 text-[20px] font-extrabold tracking-[-0.03em] text-white">
                  Everything you are saving for
                </h2>
              </div>
              {snapshot.dreamViews.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedDreamId(snapshot.dreamViews[0].id)}
                  className="inline-flex items-center gap-1.5 text-[9px] font-bold text-champagne/70 transition-colors hover:text-white sm:text-[9.5px]"
                >
                  View all
                  <ArrowRight size={10} />
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {snapshot.dreamViews.map((dream) => (
                <DreamCardItem key={dream.id} dream={dream} onSelect={() => setSelectedDreamId(dream.id)} />
              ))}
              {snapshot.dreamViews.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center rounded-[24px] border border-white/[0.06] bg-white/[0.025] p-10 sm:p-14 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-silver/40 mb-4">
                    <Compass size={16} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-[17px] font-extrabold text-white">No dreams yet</h3>
                  <p className="mt-1 text-[10.5px] font-medium text-silver/45 max-w-xs mx-auto">
                    Create your first dream and start saving toward something that matters.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Challenges */}
          <div className="grid gap-4 sm:grid-cols-2 mb-8 sm:mb-10">
            <ChallengeCard
              title={snapshot.weeklyChallenge.title}
              desc={snapshot.weeklyChallenge.description}
              progress={snapshot.weeklyChallenge.progressPct}
              entries={snapshot.weeklyChallenge.contributionCount}
              minEntries={snapshot.weeklyChallenge.minimumContributions}
              saved={snapshot.weeklyChallenge.savedPaise}
              eligible={snapshot.weeklyChallenge.eligible}
              claimed={snapshot.weeklyChallenge.claimed}
              daysLeft={snapshot.weeklyChallenge.daysRemaining}
              reward={snapshot.weeklyChallenge.rewardPoints}
              tone="sky"
            />
            <ChallengeCard
              title={snapshot.monthlyChallenge.title}
              desc={snapshot.monthlyChallenge.description}
              progress={snapshot.monthlyChallenge.progressPct}
              entries={snapshot.monthlyChallenge.contributionCount}
              minEntries={snapshot.monthlyChallenge.minimumContributions}
              saved={snapshot.monthlyChallenge.savedPaise}
              eligible={snapshot.monthlyChallenge.eligible}
              claimed={snapshot.monthlyChallenge.claimed}
              daysLeft={snapshot.monthlyChallenge.daysRemaining}
              reward={snapshot.monthlyChallenge.rewardPoints}
              tone="mint"
            />
          </div>

          {/* Insights */}
          {insights.length > 0 && (
            <div className="mb-4">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.17em] text-champagne/55 mb-3">
                MoneyLlama says
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {insights.map((insight) => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </div>
            </div>
          )}

          {/* Trend */}
          {trend.length > 0 && (
            <div className="rounded-[24px] border border-white/[0.06] bg-white/[0.025] p-5 sm:p-7">
              <h2 className="mb-4 text-[13px] font-bold uppercase tracking-[0.17em] text-champagne/55">
                Savings trend
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-semibold text-silver/35">This month</p>
                  <p className="text-[20px] font-extrabold text-white">
                    {formatCompactINR(trend[trend.length - 1]?.contributedPaise ?? 0)}
                  </p>
                  <p className="text-[9px] font-medium text-silver/40">
                    {trend[trend.length - 1]?.contributionCount ?? 0} contributions
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-semibold text-silver/35">All time</p>
                  <p className="text-[20px] font-extrabold text-white">
                    {formatCompactINR(trend[trend.length - 1]?.cumulativePaise ?? 0)}
                  </p>
                  <p className="text-[9px] font-medium text-silver/40">
                    {trend.reduce((t, p) => t + p.contributionCount, 0)} total deposits
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {trend.map((point) => (
                  <div key={point.key} className="flex flex-col items-center gap-2">
                    <div className="w-2 bg-gold/40 rounded-t-[6px] rounded-b-[6px]" />
                    <p className="text-[8px] font-medium text-silver/40">{point.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Create dream modal */}
      <Modal open={openCreate} onClose={() => setOpenCreate(false)} ariaLabel="Create a new dream" className="max-w-[470px]">
        <DreamCreateForm
          addDream={addDream}
          onCancel={() => setOpenCreate(false)}
          onCreated={(dreamId) => setNewDreamId(dreamId)}
        />
      </Modal>

      {/* Capacity setter modal */}
      <Modal
        open={capacityValue !== state.monthlyCapacityPaise}
        onClose={() => setCapacityValue(state.monthlyCapacityPaise)}
        ariaLabel="Set monthly saving capacity"
        className="max-w-[470px]"
      >
        <div className="p-6 pt-8 sm:p-7">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/18 bg-gold/[0.07] text-champagne/75">
            <Clock size={18} />
          </span>
          <h2 className="mt-4 text-[23px] font-extrabold tracking-[-0.045em] text-white">
            Monthly saving capacity
          </h2>
          <p className="mt-2 text-[10.5px] font-medium leading-[1.7] text-silver/42">
            Set how much you can realistically set aside each month across all your dreams.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className="text-[10px] font-bold text-champagne/70">₹</span>
            <input
              type="number"
              value={String(Math.round(capacityValue / 100))}
              onChange={(e) => {
                const v = Number(e.target.value)
                if (Number.isFinite(v) && v >= 0) setCapacityValue(v * 100)
              }}
              className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[15px] font-semibold focus:outline-none focus:border-gold/50"
            />
            <span className="text-[10px] font-bold text-silver/50">/ month</span>
          </div>
          <p className="mt-3 text-[9px] font-medium text-silver/35">
            This shapes how MoneyLlama splits your savings across active dreams and checks
            whether each deadline is realistic.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Button variant="outline" size="md" onClick={() => setCapacityValue(state.monthlyCapacityPaise)} className="h-10 rounded-xl text-[10px]">
              Cancel
            </Button>
            <Button size="md" onClick={() => {
              const result = setMonthlyCapacity(capacityValue)
              if (result.ok) setCapacityValue(capacityValue)
            }} className="h-10 rounded-xl text-[10px]">
              Save capacity
            </Button>
          </div>
        </div>
      </Modal>

      {/* Dream detail view (rendered outside motion.div so position:fixed works correctly) */}
      {selectedDreamId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#02040a]/90 backdrop-blur-md" onClick={() => setSelectedDreamId(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[700px] max-h-[90vh] overflow-y-auto rounded-[30px] border border-white/[0.1] bg-[#07101d] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <button
                type="button"
                onClick={() => setSelectedDreamId(null)}
                className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
              >
                <ArrowLeft size={13} />
                Back to dreams
              </button>
            </div>
            <DreamDetailView
              dreamId={selectedDreamId}
              state={state}
              addContribution={addContribution}
              deleteContribution={deleteContribution}
              deleteDream={deleteDream}
              updateDream={updateDream}
              onClose={() => setSelectedDreamId(null)}
            />
          </motion.div>
        </div>
      )}
    </section>
  )
}

function StatCard({ label, value, sub, icon, tone }: { label: string; value: string; sub: string; icon: ReactNode; tone: 'gold' | 'emerald' | 'rose' | 'mint' | 'violet' }) {
  const toneColors: Record<string, { border: string; bg: string; text: string; iconBg: string }> = {
    gold: { border: 'border-gold/20', bg: 'bg-gold/[0.07]', text: 'text-champagne', iconBg: 'bg-gold/[0.07] text-champagne' },
    emerald: { border: 'border-emerald-400/20', bg: 'bg-emerald-400/[0.08]', text: 'text-emerald-300', iconBg: 'bg-emerald-400/[0.07] text-emerald-300' },
    rose: { border: 'border-rose-400/20', bg: 'bg-rose-400/[0.08]', text: 'text-rose-300', iconBg: 'bg-rose-400/[0.07] text-rose-300' },
    mint: { border: 'border-emerald-400/20', bg: 'bg-emerald-400/[0.08]', text: 'text-emerald-300', iconBg: 'bg-emerald-400/[0.07] text-emerald-300' },
    violet: { border: 'border-violet-400/20', bg: 'bg-violet-400/[0.08]', text: 'text-violet-300', iconBg: 'bg-violet-400/[0.07] text-violet-300' },
  }
  const c = toneColors[tone]
  return (
    <div className={`relative overflow-hidden rounded-[20px] border ${c.border} ${c.bg} p-4 sm:p-5`}>
      <div className="absolute -right-4 -top-4 h-12 w-12 rounded-full bg-white/[0.03] blur-[30px]" />
      <div className="relative z-10 flex flex-col gap-2">
        <div className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] ${c.iconBg}`}>
          {icon}
        </div>
        <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-silver/35">{label}</p>
        <p className="mt-1 text-[16px] font-extrabold leading-none tracking-[-0.02em] text-white">{value}</p>
        <p className="text-[8.5px] font-medium {c.text}">{sub}</p>
      </div>
    </div>
  )
}

function DreamCardItem({ dream, onSelect }: { dream: { id: string; title: string; categoryId: string; savedPaise: number; targetPaise: number; progressPct: number; daysRemaining: number; requiredMonthlyPaise: number; status: string; isComplete: boolean }; onSelect: () => void }) {
  const CATEGORY_ICONS: Record<string, typeof Target> = {
    education: Target,
    technology: Target,
    travel: Target,
    business: Target,
    lifestyle: Target,
    personal: Target,
  }
  const Icon = CATEGORY_ICONS[dream.categoryId] ?? Target

  return (
    <motion.article
      id={`dream-card-${dream.id}`}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className="relative overflow-hidden rounded-[22px] border border-white/[0.06] bg-[linear-gradient(150deg,rgba(11,26,46,0.85),rgba(7,15,28,0.9))] p-5 cursor-pointer transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.05]"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/[0.03] blur-[40px]" />
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-silver/45">
            <Icon size={13} strokeWidth={1.8} />
          </div>
          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] ${
            dream.isComplete
              ? 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300/80'
              : dream.status === 'at-risk'
              ? 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300/80'
              : 'border-gold/20 bg-gold/[0.07] text-champagne/80'
          }`}>
            {dream.isComplete ? 'Achieved' : dream.status === 'at-risk' ? 'Needs work' : 'On track'}
          </span>
        </div>
        <h3 className="text-[16px] font-extrabold leading-none tracking-[-0.02em] text-white truncate">{dream.title}</h3>
        <div className="mt-4 flex items-center justify-between">
          <div className="relative inline-grid shrink-0 place-items-center" style={{ width: 78, height: 78 }}>
            <svg width={78} height={78} viewBox="0 0 78 78" className="-rotate-90">
              <circle cx={39} cy={39} r={35.5} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={7} />
              <circle
                cx={39}
                cy={39}
                r={35.5}
                fill="none"
                stroke="url(#ring-gradient)"
                strokeWidth={7}
                strokeLinecap="round"
                strokeDasharray={223.0}
                strokeDashoffset={223.0 - (dream.progressPct / 100) * 223.0}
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
              <span className="text-[13px] font-extrabold leading-none text-white">{Math.round(dream.progressPct)}%</span>
            </div>
          </div>
          <div className="min-w-0 flex-1 pl-4">
            <p className="text-[13px] font-extrabold text-white">{formatCompactINR(dream.savedPaise)}</p>
            <p className="text-[8.5px] font-medium text-silver/40">of {formatCompactINR(dream.targetPaise)}</p>
            <p className="mt-1 text-[8px] font-medium text-silver/35">
              {dream.daysRemaining} days left · {formatCompactINR(dream.requiredMonthlyPaise)}/mo needed
            </p>
          </div>
        </div>
        <div className="mt-auto pt-4 border-t border-white/[0.05]">
          <button
            type="button"
            onClick={onSelect}
            className="w-full py-2.5 rounded-xl border border-gold/25 bg-gold/[0.04] text-[10px] font-bold text-champagne hover:bg-gold/[0.08]"
          >
            Open dream plan
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function ChallengeCard({ title, desc, progress, entries, minEntries, saved, eligible, claimed, daysLeft, reward, tone }: { title: string; desc: string; progress: number; entries: number; minEntries: number; saved: number; eligible: boolean; claimed: boolean; daysLeft: number; reward: number; tone: 'sky' | 'mint' }) {
  const toneColors: Record<string, { border: string; bg: string; text: string }> = {
    sky: { border: 'border-sky-500/20', bg: 'bg-sky-500/[0.08]', text: 'text-sky-400' },
    mint: { border: 'border-emerald-400/20', bg: 'bg-emerald-400/[0.08]', text: 'text-emerald-400' },
  }
  const c = toneColors[tone]
  return (
    <div className={`relative overflow-hidden rounded-[22px] border ${c.border} ${c.bg} p-5 sm:p-6`}>
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.03] blur-[50px]" />
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="text-[15px] font-extrabold text-white">{title}</h3>
        <p className="mt-1 text-[9.5px] font-medium text-silver/45 leading-[1.6]">{desc}</p>
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold text-silver/40">Progress</span>
            <span className="text-[11px] font-bold {c.text}">{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full bg-gradient-to-r from-white via-champagne to-gold" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <div className="flex items-center justify-between text-[8.5px] font-medium text-silver/35 mt-1">
            <span>{entries} of {minEntries} deposits</span>
            <span>{claimed ? 'Claimed' : eligible ? 'Ready to claim' : `${daysLeft} days left`}</span>
          </div>
          <div className="flex items-center justify-between text-[8.5px] font-medium text-silver/35">
            <span>{formatCompactINR(saved)} saved</span>
            <span>+{reward} LP reward</span>
          </div>
        </div>
        {!claimed && eligible ? (
          <button type="button" className="mt-4 w-full py-2.5 rounded-xl border border-white/20 bg-white/[0.05] text-[10px] font-bold text-white hover:bg-white/[0.1]">
            Claim reward
          </button>
        ) : claimed ? (
          <p className="mt-4 text-[8.5px] font-bold text-silver/40">Reward claimed</p>
        ) : null}
      </div>
    </div>
  )
}

function InsightCard({ insight }: { insight: { id: string; tone: 'positive' | 'warning' | 'neutral' | 'tip'; title: string; body: string } }) {
  const toneColors: Record<string, { border: string; bg: string; text: string; dot: string }> = {
    positive: { border: 'border-emerald-400/25', bg: 'bg-emerald-400/[0.06]', text: 'text-emerald-300', dot: 'bg-emerald-400' },
    warning: { border: 'border-rose-400/25', bg: 'bg-rose-400/[0.06]', text: 'text-rose-300', dot: 'bg-rose-400' },
    neutral: { border: 'border-silver/25', bg: 'bg-white/[0.03]', text: 'text-silver/300', dot: 'bg-silver/400' },
    tip: { border: 'border-sky-500/25', bg: 'bg-sky-500/[0.06]', text: 'text-sky-300', dot: 'bg-sky-400' },
  }
  const c = toneColors[insight.tone]
  return (
    <div className={`rounded-[16px] border ${c.border} ${c.bg} p-4 sm:p-5`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0">
          <div className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
        </div>
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.15em] {c.text}">{insight.title}</p>
          <p className="mt-1 text-[10px] font-medium leading-[1.65] text-silver/45">{insight.body}</p>
        </div>
      </div>
    </div>
  )
}
