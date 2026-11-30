import { motion } from 'framer-motion'
import { ArrowUpRight, ShoppingBag, Target } from 'lucide-react'
import { DREAM, DEMO_USER } from '../../data/demo'
import { useApp } from '../../app/AppContext'
import { getDreamSnapshot, useDreams } from '../../lib/dream'
import { ProgressRing } from '../ui/ProgressRing'
import { formatINR, formatPercent } from '../../lib/format'

interface DreamCardProps {
  onPreview: () => void
  isDemo: boolean
}

export function DreamCard({ onPreview, isDemo }: DreamCardProps) {
  const { session } = useApp()
  const ownerKey = session?.email ?? DEMO_USER.email
  const { state } = useDreams(ownerKey)
  const snapshot = getDreamSnapshot(state)

  const progress = isDemo ? Math.round((DREAM.saved / DREAM.target) * 100) : Math.round(snapshot.progressPct)
  const saved = isDemo ? DREAM.saved : snapshot.totalSavedPaise / 100
  const target = isDemo ? DREAM.target : snapshot.totalTargetPaise / 100
  const remaining = Math.max(0, target - saved)
  const monthly = isDemo ? DREAM.monthlySaving : snapshot.monthlyCapacityPaise / 100
  const title = isDemo
    ? DREAM.title
    : snapshot.dreamViews[0]?.title ?? 'Your dream fund'
  const empty = !isDemo && snapshot.dreamViews.length === 0

  return (
    <motion.section
      id="dream"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="dream-heading"
      className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-gold/[0.12] sm:col-span-1 lg:col-span-5 bg-[linear-gradient(145deg,#10203a_0%,#071426_58%,#07101d_100%)] p-5 shadow-[0_26px_80px_-38px_rgba(0,0,0,0.92)] sm:p-6"
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-gold/[0.13] blur-[65px]" />
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-10 [mask-image:linear-gradient(160deg,black,transparent_50%)]" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.19em] text-champagne/55">
            <Target size={11} strokeWidth={1.8} />
            Dream mode
          </p>
          <p className="mt-1.5 text-[9.5px] font-medium text-silver/34">A future worth saving for.</p>
        </div>
        <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[7.5px] font-bold uppercase tracking-[0.1em] text-silver/30">
          {isDemo ? 'Demo plan' : 'Your plan'}
        </span>
      </div>

      <div className="relative mt-5 flex items-center gap-4">
        <ProgressRing value={progress} size={122} strokeWidth={8} delay={0.4}>
          <div className="flex flex-col items-center">
            <span className="font-display text-[29px] italic leading-none tracking-[-0.02em] text-champagne">
              {formatPercent(progress)}
            </span>
            <span className="mt-1 text-[7px] font-bold uppercase tracking-[0.18em] text-silver/30">funded</span>
          </div>
        </ProgressRing>

        <div className="min-w-0 flex-1">
          <div className="grid h-8 w-8 place-items-center rounded-[10px] border border-gold/15 bg-gold/[0.07] text-champagne">
            <ShoppingBag size={14} strokeWidth={1.7} />
          </div>
          <h2 id="dream-heading" className="mt-2.5 truncate text-[18px] font-extrabold tracking-[-0.035em] text-white">
            {empty ? 'No dreams yet' : title}
          </h2>
          <p className="mt-1 text-[9.5px] font-medium text-silver/34">
            {empty ? 'Create your first dream' : `${formatINR(saved)} of ${formatINR(target)}`}
          </p>
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-white/[0.055] bg-white/[0.025] p-2.5">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/28">Monthly</p>
          <p className="mt-1 text-[13px] font-extrabold text-white">{formatINR(monthly)}</p>
        </div>
        <div className="rounded-xl border border-white/[0.055] bg-white/[0.025] p-2.5">
          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/28">
            {isDemo ? 'Time left' : 'Active dreams'}
          </p>
          <p className="mt-1 text-[13px] font-extrabold text-white">
            {isDemo ? (
              <>
                {DREAM.monthsRemaining}{' '}
                <span className="text-[9px] font-semibold text-silver/35">months</span>
              </>
            ) : (
              snapshot.activeCount
            )}
          </p>
        </div>
      </div>

      <p className="relative mt-3 text-[8.5px] font-medium leading-relaxed text-silver/30">
        {empty
          ? 'Name a dream, set a target and start building the plan.'
          : isDemo
            ? `${formatINR(remaining)} to go. That is ${formatINR(DREAM.monthlySaving)} a month at your current pace.`
            : `${formatINR(remaining)} to go across your active dreams.`}
      </p>

      <button
        type="button"
        onClick={onPreview}
        className="group relative mt-auto flex items-center justify-between border-t border-white/[0.055] pt-4 text-left"
      >
        <div>
          <p className="text-[10.5px] font-bold text-white transition-colors group-hover:text-champagne">Explore Dream Mode</p>
          <p className="mt-0.5 text-[8.5px] font-medium text-silver/32">See what this chapter will hold.</p>
        </div>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/15 bg-gold/[0.06] text-champagne transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          <ArrowUpRight size={13} />
        </span>
      </button>
    </motion.section>
  )
}
