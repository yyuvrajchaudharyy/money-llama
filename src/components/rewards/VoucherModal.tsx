import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronRight, Gift, Info, Sparkles, Trophy } from 'lucide-react'
import clsx from 'clsx'
import { useApp } from '../../app/AppContext'
import { useToast } from '../../app/ToastContext'
import { VOUCHER_FAKE_NOTICE, VOUCHER_OFFERS } from '../../data/vouchers'
import { formatPoints } from '../../lib/format'
import { nextVoucher, useVouchers } from '../../lib/vouchers'
import { GoldCoin } from '../ui/GoldCoin'
import { Modal } from '../ui/Modal'
import { ScratchVoucher } from './ScratchVoucher'

interface VoucherModalProps {
  open: boolean
  onClose: () => void
}

export function VoucherModal({ open, onClose }: VoucherModalProps) {
  const { session, points } = useApp()
  const { showToast } = useToast()
  const ownerKey = session?.email ?? 'demo@moneylama.local'
  const { state, revealVoucher } = useVouchers(ownerKey)
  const [selectedId, setSelectedId] = useState(VOUCHER_OFFERS[0].id)

  const unlockedOffers = VOUCHER_OFFERS.filter((offer) => points >= offer.threshold)
  const next = nextVoucher(points)
  const selected =
    VOUCHER_OFFERS.find((offer) => offer.id === selectedId) ?? VOUCHER_OFFERS[0]
  const revealedCount = VOUCHER_OFFERS.filter((offer) => state.revealed[offer.id]).length
  const selectedRevealed = Boolean(state.revealed[selected.id])

  useEffect(() => {
    if (!open) return
    const preferred = [...VOUCHER_OFFERS]
      .reverse()
      .find((offer) => points >= offer.threshold)
    setSelectedId((preferred ?? VOUCHER_OFFERS[0]).id)
  }, [open, points])

  useEffect(() => {
    if (selectedId && points < (VOUCHER_OFFERS.find((offer) => offer.id === selectedId)?.threshold ?? 0)) {
      const fallback = [...VOUCHER_OFFERS]
        .reverse()
        .find((offer) => points >= offer.threshold)
      setSelectedId((fallback ?? VOUCHER_OFFERS[0]).id)
    }
  }, [points, selectedId])

  function handleReveal() {
    if (!selected || points < selected.threshold) return
    const revealed = revealVoucher(selected.id)
    if (revealed) {
      showToast(`${selected.partner} demo voucher revealed · fake code only.`)
    }
  }

  const ladderProgress = next
    ? Math.min(100, (points / next.threshold) * 100)
    : 100

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel="Llama Points rewards vault"
      className="max-w-[900px]"
    >
      <div className="max-h-[92svh] overflow-y-auto">
        <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-5 pt-7 sm:px-7">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold/[0.13] blur-[75px]" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-56 w-56 rounded-full bg-[#17345a]/35 blur-[70px]" />
          <div className="relative flex flex-wrap items-start justify-between gap-4 pr-10">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                <Gift size={11} className="text-gold/70" />
                Llama Points · rewards vault
              </p>
              <h2 className="mt-2 text-[29px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[35px]">
                Small points.{' '}
                <span className="gold-text font-display text-[1.07em] font-normal italic tracking-[-0.02em]">
                  Fun rewards.
                </span>
              </h2>
              <p className="mt-2 max-w-[490px] text-[10px] font-medium leading-relaxed text-silver/38">
                Scratch a card at 100, 200, 500 and 1,000 LP to reveal a playful coupon code.
                Every voucher here is fictional and cannot be redeemed.
              </p>
            </div>

            <div className="relative flex items-center gap-3 rounded-2xl border border-gold/15 bg-gold/[0.055] px-3.5 py-3">
              <GoldCoin size={38} />
              <div>
                <p className="text-[7px] font-bold uppercase tracking-[0.13em] text-champagne/50">
                  Available points
                </p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.045em] text-white">
                  {formatPoints(points)} LP
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-5 rounded-xl border border-white/[0.055] bg-black/20 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[8px] font-semibold">
              <span className="flex items-center gap-1.5 text-silver/38">
                <Trophy size={10} className="text-champagne/65" />
                {unlockedOffers.length} of {VOUCHER_OFFERS.length} vouchers unlocked
              </span>
              <span className="text-champagne/60">
                {next
                  ? `${formatPoints(next.threshold - points)} LP to ${next.partner}`
                  : 'All demo vouchers unlocked'}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.065]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${ladderProgress}%` }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#fff2c8] shadow-[0_0_14px_rgba(243,210,122,0.3)]"
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[6.5px] font-bold uppercase tracking-[0.08em] text-silver/22">
              <span>0</span>
              {VOUCHER_OFFERS.map((offer) => (
                <span
                  key={offer.id}
                  className={clsx(
                    'hidden sm:inline',
                    points >= offer.threshold ? 'text-champagne/60' : 'text-silver/20',
                  )}
                >
                  {formatPoints(offer.threshold)}
                </span>
              ))}
              <span>{formatPoints(1000)} LP</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 p-4 sm:p-5 lg:grid-cols-[235px_minmax(0,1fr)]">
          <div>
            <p className="px-1 text-[7.5px] font-bold uppercase tracking-[0.15em] text-silver/28">
              Voucher ladder
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {VOUCHER_OFFERS.map((offer) => {
                const unlocked = points >= offer.threshold
                const revealed = Boolean(state.revealed[offer.id])
                const active = selected.id === offer.id
                return (
                  <button
                    key={offer.id}
                    type="button"
                    onClick={() => setSelectedId(offer.id)}
                    className={clsx(
                      'relative flex items-center gap-2.5 overflow-hidden rounded-xl border p-2.5 text-left transition-colors',
                      active
                        ? 'border-gold/25 bg-gold/[0.055]'
                        : 'border-white/[0.055] bg-white/[0.018] hover:border-white/[0.11] hover:bg-white/[0.035]',
                    )}
                    aria-pressed={active}
                  >
                    <span
                      className={clsx(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-[12px] font-black',
                        unlocked ? 'text-[#07101c]' : 'text-silver/25',
                      )}
                      style={{
                        borderColor: unlocked ? `${offer.color}55` : 'rgba(255,255,255,0.06)',
                        background: unlocked
                          ? `linear-gradient(140deg, ${offer.color}, ${offer.color}aa)`
                          : 'rgba(255,255,255,0.025)',
                      }}
                    >
                      {offer.mark}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={clsx(
                          'block truncate text-[9px] font-bold',
                          unlocked ? 'text-white/80' : 'text-silver/30',
                        )}
                      >
                        {offer.partner}
                      </span>
                      <span className="mt-0.5 block truncate text-[7px] font-semibold text-silver/26">
                        {formatPoints(offer.threshold)} LP · {offer.valueLabel}
                      </span>
                    </span>
                    {revealed ? (
                      <Check size={11} className="shrink-0 text-emerald-300/80" />
                    ) : unlocked ? (
                      <Sparkles size={10} className="shrink-0 text-champagne/55" />
                    ) : (
                      <ChevronRight size={11} className="shrink-0 text-silver/18" />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-2.5 rounded-xl border border-white/[0.045] bg-white/[0.015] p-2.5">
              <p className="text-[7px] font-bold uppercase tracking-[0.1em] text-champagne/35">
                Scratch progress
              </p>
              <p className="mt-1 text-[8px] font-medium leading-relaxed text-silver/26">
                {revealedCount === 0
                  ? 'Pick an unlocked voucher and scratch to reveal your first fake code.'
                  : `${revealedCount} of ${VOUCHER_OFFERS.length} cards revealed on this device.`}
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <ScratchVoucher
              key={selected.id}
              offer={selected}
              points={points}
              ownerKey={ownerKey}
              revealed={selectedRevealed}
              onReveal={handleReveal}
            />

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-3">
                <p className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.12em] text-champagne/45">
                  <Sparkles size={9} />
                  How points arrive
                </p>
                <p className="mt-1.5 text-[8px] font-medium leading-relaxed text-silver/28">
                  Learn, budget and dream actions add to one shared Llama Points balance. Dream
                  Mode keeps its rewards intentionally tiny: 2 LP for a saving action, with a
                  5 LP cap.
                </p>
              </div>
              <div className="rounded-xl border border-rose-400/10 bg-rose-400/[0.025] p-3">
                <p className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.12em] text-rose-200/50">
                  <Info size={9} />
                  Fictional reward notice
                </p>
                <p className="mt-1.5 text-[8px] font-medium leading-relaxed text-silver/28">
                  {VOUCHER_FAKE_NOTICE}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.045] px-5 py-3 text-[7.5px] font-medium leading-relaxed text-silver/23 sm:px-7">
          Llama Points are a learning motivator with no cash value. Coupon codes are generated
          locally for this demo and are not valid anywhere. Brand names are used only to make the
          fictional reward preview feel familiar.
        </div>
      </div>
    </Modal>
  )
}
