import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, History, ReceiptText } from 'lucide-react'
import clsx from 'clsx'
import type { TradeSide, TradeTransaction } from '../../lib/trading'
import { MARKET_BY_ID } from '../../lib/market'
import {
  formatINRPrecise,
  formatSignedINRPrecise,
} from '../../lib/format'

type HistoryFilter = 'ALL' | TradeSide

interface HistoryPanelProps {
  transactions: TradeTransaction[]
  onBrowseMarkets: () => void
}

function toneClass(value: number): string {
  if (value > 0) return 'text-emerald-300'
  if (value < 0) return 'text-rose-300'
  return 'text-silver/55'
}

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

function SideBadge({ side }: { side: TradeSide }) {
  const isBuy = side === 'BUY'
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-md border px-1.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.09em]',
        isBuy
          ? 'border-emerald-400/16 bg-emerald-400/[0.06] text-emerald-300'
          : 'border-rose-400/16 bg-rose-400/[0.06] text-rose-300',
      )}
    >
      {side}
    </span>
  )
}

export function HistoryPanel({ transactions, onBrowseMarkets }: HistoryPanelProps) {
  const [filter, setFilter] = useState<HistoryFilter>('ALL')

  const ordered = useMemo(
    () =>
      [...transactions].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [transactions],
  )
  const filtered = useMemo(
    () =>
      filter === 'ALL'
        ? ordered
        : ordered.filter((transaction) => transaction.side === filter),
    [filter, ordered],
  )

  const counts = {
    ALL: ordered.length,
    BUY: ordered.filter((transaction) => transaction.side === 'BUY').length,
    SELL: ordered.filter((transaction) => transaction.side === 'SELL').length,
  }

  return (
    <section aria-labelledby="history-heading" className="mt-3">
      <div className="overflow-hidden rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.92),rgba(5,12,22,0.96))]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.05] px-4 py-4 sm:px-5">
          <div>
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
              <History size={11} className="text-gold/65" />
              Trading history
            </p>
            <h2
              id="history-heading"
              className="mt-1 text-[19px] font-extrabold tracking-[-0.04em] text-white"
            >
              Every simulated order.
            </h2>
            <p className="mt-1 text-[9px] font-medium leading-relaxed text-silver/32">
              Saved in this browser for your demo account. No real trades or payments exist.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter transactions"
            className="flex items-center gap-1 rounded-lg border border-white/[0.055] bg-black/25 p-1"
          >
            {(
              [
                ['ALL', 'All'],
                ['BUY', 'Buy'],
                ['SELL', 'Sell'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
                className={clsx(
                  'h-7 rounded-md px-2.5 text-[8.5px] font-bold transition-colors',
                  filter === value
                    ? 'bg-gold/15 text-champagne'
                    : 'text-silver/35 hover:text-silver/70',
                )}
              >
                {label}
                <span className="ml-1 text-[7px] opacity-60">{counts[value]}</span>
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center px-5 py-14 text-center"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/15 bg-gold/[0.055] text-champagne/70">
              <ReceiptText size={20} strokeWidth={1.6} />
            </span>
            <p className="mt-3 text-[13px] font-bold text-white">
              {ordered.length === 0 ? 'No trades yet.' : 'No matching trades.'}
            </p>
            <p className="mt-1 max-w-[330px] text-[9.5px] font-medium leading-relaxed text-silver/35">
              {ordered.length === 0
                ? 'Buy or sell a simulated BSE or NSE position and your full order log will appear here.'
                : 'Try another filter to see your simulated orders.'}
            </p>
            {ordered.length === 0 ? (
              <button
                type="button"
                onClick={onBrowseMarkets}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-gold/20 bg-gold/[0.07] px-3 py-2 text-[9px] font-bold text-champagne/80 transition-colors hover:bg-gold/[0.11]"
              >
                Explore simulated markets
                <ArrowRight size={11} />
              </button>
            ) : null}
          </motion.div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.045] text-[7px] font-bold uppercase tracking-[0.09em] text-silver/28">
                    <th className="px-4 py-2.5 font-bold sm:px-5">Date & time</th>
                    <th className="px-3 py-2.5 font-bold">Market</th>
                    <th className="px-3 py-2.5 font-bold">Type</th>
                    <th className="px-3 py-2.5 text-right font-bold">Qty</th>
                    <th className="px-3 py-2.5 text-right font-bold">Execution price</th>
                    <th className="px-3 py-2.5 text-right font-bold">Total value</th>
                    <th className="px-3 py-2.5 text-right font-bold">Charges</th>
                    <th className="px-4 py-2.5 text-right font-bold sm:px-5">Realized P/L</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-white/[0.035] text-[9.5px] last:border-b-0"
                    >
                      <td className="px-4 py-3 text-silver/50 sm:px-5">
                        {formatDateTime(transaction.createdAt)}
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-extrabold text-white">{transaction.marketId}</p>
                        <p className="mt-0.5 text-[7.5px] font-medium text-silver/25">
                          {MARKET_BY_ID[transaction.marketId].exchange}
                        </p>
                      </td>
                      <td className="px-3 py-3">
                        <SideBadge side={transaction.side} />
                      </td>
                      <td className="px-3 py-3 text-right font-semibold text-silver/65">
                        {transaction.quantity}
                      </td>
                      <td className="px-3 py-3 text-right text-silver/55">
                        {formatINRPrecise(transaction.pricePaise / 100)}
                      </td>
                      <td className="px-3 py-3 text-right font-semibold text-white">
                        {formatINRPrecise(transaction.netPaise / 100)}
                      </td>
                      <td className="px-3 py-3 text-right text-silver/45">
                        {formatINRPrecise(transaction.feePaise / 100)}
                      </td>
                      <td
                        className={clsx(
                          'px-4 py-3 text-right font-bold sm:px-5',
                          transaction.realizedPnlPaise === null
                            ? 'text-silver/25'
                            : toneClass(transaction.realizedPnlPaise),
                        )}
                      >
                        {transaction.realizedPnlPaise === null
                          ? '—'
                          : formatSignedINRPrecise(transaction.realizedPnlPaise / 100)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-white/[0.04] md:hidden">
              {filtered.map((transaction) => (
                <div key={transaction.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-[11px] font-extrabold text-white">
                          {transaction.marketId}
                        </p>
                        <SideBadge side={transaction.side} />
                      </div>
                      <p className="mt-1 text-[7.5px] font-medium text-silver/27">
                        {formatDateTime(transaction.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-white">
                        {formatINRPrecise(transaction.netPaise / 100)}
                      </p>
                      <p className="mt-0.5 text-[7.5px] font-medium text-silver/27">
                        {transaction.quantity} × {formatINRPrecise(transaction.pricePaise / 100)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[8px]">
                    <span className="text-silver/28">
                      Charges {formatINRPrecise(transaction.feePaise / 100)}
                    </span>
                    <span
                      className={clsx(
                        'font-bold',
                        transaction.realizedPnlPaise === null
                          ? 'text-silver/25'
                          : toneClass(transaction.realizedPnlPaise),
                      )}
                    >
                      {transaction.realizedPnlPaise === null
                        ? 'Unrealized position'
                        : `Realized ${formatSignedINRPrecise(transaction.realizedPnlPaise / 100)}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="mt-2 rounded-xl border border-white/[0.045] bg-white/[0.015] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        Execution prices are fictional values from the simulated market engine. Transaction
        records are stored locally for this demo account and are not financial records.
      </p>
    </section>
  )
}
