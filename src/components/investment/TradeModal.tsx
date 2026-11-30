import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Minus, Plus, ShieldCheck } from 'lucide-react'
import clsx from 'clsx'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Buttons'
import { MARKET_BY_ID, type MarketId, type SimulationMode } from '../../lib/market'
import {
  estimateTrade,
  getMaxBuyQuantity,
  SIMULATED_FEE_PERCENT,
  type Holding,
  type TradeResult,
  type TradeSide,
} from '../../lib/trading'
import {
  formatINRPrecise,
  formatSignedINRPrecise,
} from '../../lib/format'

interface TradeModalProps {
  open: boolean
  side: TradeSide
  marketId: MarketId
  mode: SimulationMode
  pricePaise: number
  cashPaise: number
  holding?: Holding
  onClose: () => void
  onConfirm: (quantity: number) => TradeResult
}

export function TradeModal({
  open,
  side,
  marketId,
  mode,
  pricePaise,
  cashPaise,
  holding,
  onClose,
  onConfirm,
}: TradeModalProps) {
  const [quantityInput, setQuantityInput] = useState('1')
  const [error, setError] = useState('')
  const submittedRef = useRef(false)

  const market = MARKET_BY_ID[marketId]
  const isBuy = side === 'BUY'
  const parsedQuantity = Number(quantityInput)
  const quantity =
    Number.isInteger(parsedQuantity) && parsedQuantity > 0
      ? parsedQuantity
      : 0
  const ownedQuantity = holding?.quantity ?? 0
  const maxBuyQuantity = getMaxBuyQuantity(cashPaise, pricePaise)
  const maxQuantity = isBuy ? maxBuyQuantity : ownedQuantity
  const estimate = estimateTrade(
    side,
    pricePaise,
    quantity,
    holding?.avgCostPaise ?? 0,
  )

  useEffect(() => {
    if (!open) return
    setQuantityInput('1')
    setError('')
    submittedRef.current = false
  }, [open, side, marketId])

  const quantityError =
    quantity <= 0
      ? 'Enter a whole number of at least 1 share.'
      : isBuy && estimate.debitPaise > cashPaise
        ? 'This order is larger than your available virtual cash.'
        : !isBuy && quantity > ownedQuantity
          ? `You only own ${ownedQuantity} share${ownedQuantity === 1 ? '' : 's'}.`
          : ''

  const blockedReason =
    quantityError ||
    (isBuy && maxBuyQuantity < 1
      ? 'You need more virtual cash to place this order.'
      : '')
  const canConfirm = blockedReason.length === 0

  function setQuantity(next: number) {
    const bounded = Math.max(0, Math.min(Math.floor(next), maxQuantity || 0))
    setQuantityInput(String(bounded))
    setError('')
  }

  function handleConfirm() {
    if (submittedRef.current) return
    if (blockedReason) {
      setError(blockedReason)
      return
    }

    submittedRef.current = true
    const result = onConfirm(quantity)
    if (!result.ok) {
      submittedRef.current = false
      setError(result.error)
    }
  }

  const badgeTone = isBuy
    ? 'border-emerald-400/18 bg-emerald-400/[0.07] text-emerald-300'
    : 'border-rose-400/18 bg-rose-400/[0.07] text-rose-300'

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={`${isBuy ? 'Buy' : 'Sell'} ${marketId} shares in the simulated market`}
      className="max-w-[470px]"
    >
      <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-5 pt-7 sm:px-6">
        <div
          className={clsx(
            'pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full blur-[70px]',
            isBuy ? 'bg-emerald-400/[0.09]' : 'bg-rose-400/[0.08]',
          )}
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-3 pr-9">
            <span className="inline-flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/55">
              <ShieldCheck size={11} className="text-gold/70" />
              Virtual trade ticket
            </span>
            <span
              className={clsx(
                'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[7.5px] font-bold uppercase tracking-[0.11em]',
                badgeTone,
              )}
            >
              {isBuy ? <ArrowDownLeft size={9} /> : <ArrowUpRight size={9} />}
              {isBuy ? 'Buy' : 'Sell'}
            </span>
          </div>

          <h2 className="mt-4 text-[28px] font-extrabold leading-none tracking-[-0.05em] text-white">
            {isBuy ? 'Buy' : 'Sell'} {marketId}
          </h2>
          <p className="mt-1.5 text-[10.5px] font-medium leading-relaxed text-silver/40">
            {market.exchange} · {mode === 'live' ? 'Live simulated price' : 'Static reference price'}
          </p>

          <div className="mt-4 flex items-end justify-between rounded-xl border border-gold/[0.11] bg-gold/[0.035] px-3.5 py-2.5">
            <div>
              <p className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-champagne/40">
                Simulated price
              </p>
              <p className="mt-0.5 text-[18px] font-extrabold tracking-[-0.04em] text-white">
                {formatINRPrecise(pricePaise / 100)}
              </p>
            </div>
            <p className="text-right text-[8px] font-semibold leading-relaxed text-silver/30">
              Reference
              <br />
              <span className="text-champagne/70">
                {formatINRPrecise(market.referencePaise / 100)}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-4 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor={`trade-quantity-${marketId}`}
            className="text-[10px] font-bold uppercase tracking-[0.12em] text-silver/45"
          >
            Quantity
          </label>
          <span className="text-[8.5px] font-semibold text-silver/30">
            {isBuy
              ? `${formatINRPrecise(cashPaise / 100)} available`
              : `${ownedQuantity} ${ownedQuantity === 1 ? 'share' : 'shares'} owned`}
          </span>
        </div>

        <div className="mt-2 flex items-stretch gap-2">
          <div className="flex h-11 flex-1 items-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
            <button
              type="button"
              onClick={() => setQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="grid h-full w-10 shrink-0 place-items-center text-silver/45 transition-colors hover:text-white disabled:opacity-25"
            >
              <Minus size={14} />
            </button>
            <input
              id={`trade-quantity-${marketId}`}
              type="number"
              min={1}
              step={1}
              inputMode="numeric"
              value={quantityInput}
              onChange={(event) => {
                setQuantityInput(event.target.value)
                setError('')
              }}
              className="h-full min-w-0 flex-1 appearance-none border-x border-white/[0.055] bg-transparent text-center text-[15px] font-extrabold text-white outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              disabled={quantity >= maxQuantity}
              aria-label="Increase quantity"
              className="grid h-full w-10 shrink-0 place-items-center text-silver/45 transition-colors hover:text-white disabled:opacity-25"
            >
              <Plus size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setQuantity(maxQuantity)}
            disabled={maxQuantity < 1}
            className="shrink-0 rounded-xl border border-gold/15 bg-gold/[0.055] px-3 text-[9px] font-bold uppercase tracking-[0.1em] text-champagne/70 transition-colors hover:border-gold/30 hover:bg-gold/[0.09] disabled:opacity-30"
          >
            Max
          </button>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {[1, 5, 10].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQuantity(preset)}
              disabled={preset > maxQuantity}
              className="h-6 rounded-md border border-white/[0.06] bg-white/[0.025] px-2 text-[8.5px] font-bold text-silver/45 transition-colors hover:border-gold/20 hover:text-champagne/80 disabled:opacity-25"
            >
              {preset}
            </button>
          ))}
          {maxQuantity > 10 ? (
            <button
              type="button"
              onClick={() => setQuantity(maxQuantity)}
              className="h-6 rounded-md border border-white/[0.06] bg-white/[0.025] px-2 text-[8.5px] font-bold text-silver/45 transition-colors hover:border-gold/20 hover:text-champagne/80"
            >
              {maxQuantity} (max)
            </button>
          ) : null}
        </div>

        <div className="mt-4 space-y-2 rounded-xl border border-white/[0.055] bg-white/[0.022] p-3.5 text-[10.5px]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-silver/40">
              {isBuy ? 'Purchase value' : 'Sale value'}
            </span>
            <span className="font-bold text-white">
              {formatINRPrecise(estimate.grossPaise / 100)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-silver/40">
              Simulated charge ({SIMULATED_FEE_PERCENT.toFixed(2)}%)
            </span>
            <span className="font-bold text-silver/65">
              {isBuy ? '+' : '−'}
              {formatINRPrecise(estimate.feePaise / 100)}
            </span>
          </div>
          <div className="soft-divider my-1" />
          <div className="flex items-center justify-between gap-3">
            <span className="font-bold text-silver/60">
              {isBuy ? 'Total virtual debit' : 'Net virtual credit'}
            </span>
            <span className="text-[12px] font-extrabold text-champagne">
              {formatINRPrecise(
                (isBuy ? estimate.debitPaise : estimate.creditPaise) / 100,
              )}
            </span>
          </div>
          {isBuy ? (
            <div className="flex items-center justify-between gap-3">
              <span className="text-silver/35">Virtual cash after purchase</span>
              <span
                className={clsx(
                  'font-bold',
                  cashPaise - estimate.debitPaise < 0
                    ? 'text-rose-300'
                    : 'text-emerald-300/85',
                )}
              >
                {formatINRPrecise((cashPaise - estimate.debitPaise) / 100)}
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="text-silver/35">Estimated realized P/L</span>
                <span
                  className={clsx(
                    'font-bold',
                    (estimate.realizedPnlPaise ?? 0) > 0
                      ? 'text-emerald-300'
                      : (estimate.realizedPnlPaise ?? 0) < 0
                        ? 'text-rose-300'
                        : 'text-silver/55',
                  )}
                >
                  {formatSignedINRPrecise((estimate.realizedPnlPaise ?? 0) / 100)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-silver/35">Shares after sale</span>
                <span className="font-bold text-silver/65">
                  {Math.max(0, ownedQuantity - quantity)}
                </span>
              </div>
            </>
          )}
        </div>

        {blockedReason ? (
          <motion.p
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-lg border border-rose-400/15 bg-rose-400/[0.055] px-3 py-2 text-[9.5px] font-semibold leading-relaxed text-rose-200/85"
          >
            {blockedReason}
          </motion.p>
        ) : null}

        {error ? (
          <p className="mt-3 rounded-lg border border-rose-400/15 bg-rose-400/[0.055] px-3 py-2 text-[9.5px] font-semibold leading-relaxed text-rose-200/85">
            {error}
          </p>
        ) : null}

        <div className="mt-4 flex gap-2">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
            className="h-11 flex-1 rounded-xl text-[11px]"
          >
            Cancel
          </Button>
          <Button
            variant={isBuy ? 'gold' : 'outline'}
            size="md"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className={clsx(
              'h-11 flex-[1.4] rounded-xl text-[11px]',
              !isBuy &&
                'border-rose-400/30 bg-rose-400/[0.1] text-rose-100 hover:border-rose-300/45 hover:bg-rose-400/[0.16]',
            )}
          >
            {isBuy ? 'Confirm virtual buy' : 'Confirm virtual sell'}
          </Button>
        </div>

        <p className="mt-3 flex items-start gap-1.5 text-[8px] font-medium leading-relaxed text-silver/25">
          <ShieldCheck size={10} className="mt-0.5 shrink-0 text-gold/40" />
          Virtual money only. No real payment, brokerage account or exchange order is involved.
          Prices are fictional educational data.
        </p>
      </div>
    </Modal>
  )
}
