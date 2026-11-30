import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, Flame, Gift, Sparkles } from 'lucide-react'
import { GoldCoin } from '../ui/GoldCoin'
import { STREAK_DAYS } from '../../data/demo'
import { VOUCHER_OFFERS } from '../../data/vouchers'
import { formatPoints } from '../../lib/format'

interface PointsCardProps {
  points: number
  streak: number
  challengeAwarded: boolean
  onOpenRewards: () => void
  isDemo: boolean
}

export function PointsCard({
  points,
  streak,
  challengeAwarded,
  onOpenRewards,
  isDemo,
}: PointsCardProps) {
  const reducedMotion = useReducedMotion()
  const nextTier = 1500
  const progress = Math.min((points / nextTier) * 100, 100)
  const streakDays = isDemo
    ? STREAK_DAYS
    : STREAK_DAYS.map((day) => ({ ...day, done: false }))
  const unlockedVouchers = VOUCHER_OFFERS.filter(
    (offer) => points >= offer.threshold,
  ).length

  return (
    <motion.section
      id="rewards"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-[24px] border border-gold/[0.18] bg-[linear-gradient(145deg,#102039_0%,#081525_55%,#07111e_100%)] p-5 shadow-[0_26px_80px_-36px_rgba(0,0,0,0.92)] sm:col-span-2 sm:min-h-0 lg:col-span-4 lg:p-6"
      aria-labelledby="points-heading"
    >
      <div className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-gold/[0.15] blur-[55px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-gold/[0.055] blur-[50px]" />
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-15 [mask-image:linear-gradient(160deg,black,transparent_55%)]" />

      <div className="relative flex items-start justify-between">
        <div>
          <p id="points-heading" className="text-[9px] font-bold uppercase tracking-[0.18em] text-champagne/60">
            Llama Points
          </p>
          <p className="mt-1.5 text-[10.5px] font-medium text-silver/40">Your effort, made collectible.</p>
        </div>
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -5, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-[-4px]"
        >
          <GoldCoin size={51} />
        </motion.div>
      </div>

      <div className="relative mt-5 flex items-end gap-2">
        <p className="text-[42px] font-extrabold leading-none tracking-[-0.065em] text-white sm:text-[45px]">
          {formatPoints(points)}
        </p>
        <span className="mb-1.5 rounded-full border border-gold/20 bg-gold/[0.08] px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.1em] text-champagne">
          LP
        </span>
      </div>

      <div className="relative mt-4">
        <div className="flex items-center justify-between text-[9px] font-semibold">
          <span className="text-silver/40">
            {isDemo ? 'Level 4 · Gold learner' : 'Local learner'}
          </span>
          <span className="text-champagne/65">
            {points >= nextTier ? 'New tier ready' : `${formatPoints(nextTier - points)} to next`}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.065]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4] shadow-[0_0_14px_rgba(243,210,122,0.35)]"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onOpenRewards}
        className="group relative mt-3 flex w-full items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.022] px-2.5 py-2 text-left transition-colors hover:border-gold/20 hover:bg-gold/[0.035]"
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-gold/15 bg-gold/[0.07] text-champagne">
          <Gift size={11} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[8.5px] font-bold text-white/70">
            Open the rewards vault
          </span>
          <span className="mt-0.5 block text-[7px] font-medium text-silver/27">
            Scratch to reveal a fake voucher code
          </span>
        </span>
        <span className="shrink-0 rounded-full border border-gold/15 bg-gold/[0.055] px-1.5 py-0.5 text-[6.5px] font-bold text-champagne/65">
          {unlockedVouchers}/{VOUCHER_OFFERS.length}
        </span>
        <ChevronRight
          size={11}
          className="shrink-0 text-silver/25 transition-transform group-hover:translate-x-0.5 group-hover:text-champagne"
        />
      </button>

      <div className="relative mt-auto pt-4">
        <div className="soft-divider mb-3.5" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg border border-gold/15 bg-gold/[0.08] text-champagne">
              <Flame size={14} fill="currentColor" strokeWidth={1.4} />
            </span>
            <div>
              <p className="text-[11.5px] font-bold leading-tight text-white">{streak}-day streak</p>
              <p className="mt-0.5 text-[9px] font-medium text-silver/34">
                {challengeAwarded ? 'Today counted. Beautifully done.' : 'A little progress, every day.'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[8.5px] font-bold text-champagne/50">
            <Sparkles size={10} />
            {challengeAwarded ? '+50 earned' : '+50 available'}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {streakDays.map((day, index) => (
            <div key={`${day.label}-${index}`} className="flex flex-col items-center gap-1">
              <span
                className={`grid h-5 w-5 place-items-center rounded-full text-[7px] font-extrabold ${
                  day.done
                    ? 'bg-gradient-to-br from-champagne to-gold text-[#1a1204] shadow-[0_2px_8px_-2px_rgba(201,149,50,0.7)]'
                    : 'border border-white/[0.075] bg-white/[0.025] text-silver/25'
                }`}
              >
                {day.done ? '✓' : ''}
              </span>
              <span className={`text-[8px] font-semibold ${day.done ? 'text-champagne/45' : 'text-silver/18'}`}>
                {day.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
