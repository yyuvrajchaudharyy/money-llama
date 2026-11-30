import { motion } from 'framer-motion'
import { ArrowRight, Check, LockKeyhole, Sparkles } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { PILLARS, type PillarId } from '../../data/demo'
import { PILLAR_ICONS } from '../../lib/pillars'
import { Button } from '../ui/Buttons'

interface RoadmapModalProps {
  pillarId: PillarId | null
  onClose: () => void
}

export function RoadmapModal({ pillarId, onClose }: RoadmapModalProps) {
  const pillar = PILLARS.find((item) => item.id === pillarId) ?? null
  const Icon = pillar ? PILLAR_ICONS[pillar.id] : Sparkles

  return (
    <Modal
      open={Boolean(pillar)}
      onClose={onClose}
      ariaLabel={pillar ? `${pillar.title} phase preview` : 'Phase preview'}
      className="max-w-[510px]"
    >
      {pillar ? (
        <div className="relative">
          <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-6 pt-7 sm:px-7">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gold/[0.13] blur-[60px]" />
            <div className="pointer-events-none absolute right-5 top-1 font-display text-[105px] italic leading-none text-white/[0.025]">
              {pillar.index}
            </div>
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold/20 bg-gold/[0.09] text-champagne">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.035] px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-silver/45">
                  <LockKeyhole size={9} />
                  {pillar.phase} preview
                </span>
              </div>
              <h2 className="mt-5 text-[34px] font-extrabold leading-none tracking-[-0.055em] text-white">
                {pillar.title}.
              </h2>
              <p className="font-display mt-1 text-[24px] italic leading-tight text-champagne/85">{pillar.kicker}.</p>
              <p className="mt-3 max-w-[380px] text-[12px] font-medium leading-[1.7] text-silver/48">{pillar.description}</p>
            </motion.div>
          </div>

          <div className="px-5 py-5 sm:px-7">
            <div className="mb-4 flex items-center justify-between rounded-xl border border-gold/[0.11] bg-gold/[0.035] px-3.5 py-3">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-champagne/45">In your demo today</p>
                <p className="mt-1 text-[17px] font-extrabold tracking-[-0.03em] text-white">{pillar.stat}</p>
              </div>
              <p className="text-right text-[9px] font-medium text-silver/38">{pillar.statLabel}</p>
            </div>

            <p className="mb-2.5 text-[8.5px] font-bold uppercase tracking-[0.18em] text-silver/32">What this chapter holds</p>
            <ul className="space-y-1.5">
              {pillar.features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.045 }}
                  className="flex items-center gap-2.5 rounded-lg px-1 py-1.5 text-[11.5px] font-semibold text-silver/65"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gold/15 bg-gold/[0.07] text-champagne/80">
                    <Check size={10} strokeWidth={2.6} />
                  </span>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-white/[0.055] bg-white/[0.022] p-3.5">
              <p className="text-[9.5px] font-medium leading-[1.65] text-silver/38">
                Phase 1 is deliberately focused on your welcome and dashboard. This is a
                transparent preview of what comes next — not a live feature. No numbers shown
                here trigger real transactions.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Button variant="outline" size="md" onClick={onClose} className="h-11 flex-1 rounded-xl text-[11px]">
                Back to dashboard
              </Button>
              <span className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-gold/15 bg-gold/[0.055] px-3 text-[9px] font-bold text-champagne/65">
                <Sparkles size={11} />
                In development
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-3 flex w-full items-center justify-center gap-1.5 text-[9px] font-semibold text-silver/30 transition-colors hover:text-silver/60"
            >
              Continue exploring Phase 1
              <ArrowRight size={10} />
            </button>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
