import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  History,
  Info,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import clsx from 'clsx'
import {
  buildPortfolioHistory,
  type PortfolioMetrics,
  type PortfolioPoint,
  type TradingState,
  type TradeTransaction,
} from '../../lib/trading'
import {
  RANGE_KEYS,
  MARKET_BY_ID,
  type MarketId,
  type RangeKey,
} from '../../lib/market'
import {
  formatINR,
  formatINRPrecise,
  formatSignedINRPrecise,
  formatSignedPercent,
} from '../../lib/format'

interface PortfolioPanelProps {
  state: TradingState
  metrics: PortfolioMetrics
  currentPricesPaise: Record<MarketId, number>
  onBrowseMarkets: () => void
  onViewHistory: () => void
}

function toneClass(value: number): string {
  if (value > 0) return 'text-emerald-300'
  if (value < 0) return 'text-rose-300'
  return 'text-silver/55'
}

function formatTradeDate(value: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

interface PortfolioTooltipProps {
  active?: boolean
  payload?: Array<{ payload: PortfolioPoint }>
}

function PortfolioTooltip({ active, payload }: PortfolioTooltipProps) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null

  return (
    <div className="rounded-xl border border-gold/20 bg-[#081426]/96 px-3 py-2 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/45">
        {point.label}
      </p>
      <p className="mt-1 text-[12px] font-extrabold tracking-[-0.02em] text-white">
        {formatINRPrecise(point.value)}
      </p>
      <p className="mt-0.5 text-[7.5px] font-semibold uppercase tracking-[0.1em] text-champagne/40">
        Illustrative value
      </p>
    </div>
  )
}

function TransactionRow({ transaction }: { transaction: TradeTransaction }) {
  const isBuy = transaction.side === 'BUY'
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.045] bg-white/[0.018] px-2.5 py-2">
      <span
        className={clsx(
          'grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-[8px] font-extrabold uppercase',
          isBuy
            ? 'border-emerald-400/15 bg-emerald-400/[0.06] text-emerald-300'
            : 'border-rose-400/15 bg-rose-400/[0.06] text-rose-300',
        )}
      >
        {isBuy ? 'B' : 'S'}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[9.5px] font-bold text-white">
          {transaction.marketId} · {transaction.quantity}{' '}
          {transaction.quantity === 1 ? 'share' : 'shares'}
        </p>
        <p className="mt-0.5 truncate text-[7.5px] font-medium text-silver/28">
          {formatTradeDate(transaction.createdAt)} · @{' '}
          {formatINRPrecise(transaction.pricePaise / 100)}
        </p>
      </div>
      <div className="text-right">
        <p className="text-[9.5px] font-bold text-white">
          {formatINRPrecise(transaction.netPaise / 100)}
        </p>
        <p
          className={clsx(
            'mt-0.5 text-[7px] font-bold uppercase tracking-[0.08em]',
            isBuy ? 'text-emerald-300/60' : 'text-rose-300/60',
          )}
        >
          {isBuy ? 'Bought' : 'Sold'}
        </p>
      </div>
    </div>
  )
}

export function PortfolioPanel({
  state,
  metrics,
  currentPricesPaise,
  onBrowseMarkets,
  onViewHistory,
}: PortfolioPanelProps) {
  const [range, setRange] = useState<RangeKey>('1M')

  const history = useMemo(
    () => buildPortfolioHistory(state, range, currentPricesPaise),
    [state, range, currentPricesPaise],
  )
  const values = history.map((point) => point.value)
  const firstValue = values[0] ?? metrics.totalEquityPaise / 100
  const lastValue = values[values.length - 1] ?? metrics.totalEquityPaise / 100
  const chartColor = lastValue >= firstValue ? '#f3d27a' : '#fb7185'
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const padding = Math.max((maxValue - minValue) * 0.16, maxValue * 0.001)
  const yDomain: [number, number] = [minValue - padding, maxValue + padding]

  const recentTransactions = state.transactions.slice(-4).reverse()
  const bseValue =
    metrics.holdings.find((holding) => holding.marketId === 'BSE')
      ?.currentValuePaise ?? 0
  const nseValue =
    metrics.holdings.find((holding) => holding.marketId === 'NSE')
      ?.currentValuePaise ?? 0
  const allocationBase = Math.max(1, bseValue + nseValue)
  const bseShare = (bseValue / allocationBase) * 100
  const nseShare = (nseValue / allocationBase) * 100

  return (
    <section aria-labelledby="portfolio-heading" className="mt-3 space-y-2.5">
      <div className="grid gap-2.5 lg:grid-cols-[1.55fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.92),rgba(5,12,22,0.96))] p-4 sm:p-5"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gold/[0.07] blur-[65px]" />

          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
                <BriefcaseBusiness size={11} className="text-gold/65" />
                My portfolio
              </p>
              <h2
                id="portfolio-heading"
                className="mt-1 text-[19px] font-extrabold tracking-[-0.04em] text-white"
              >
                {formatINRPrecise(metrics.totalEquityPaise / 100)}
              </h2>
              <p className={clsx('mt-1 text-[10px] font-bold', toneClass(metrics.totalPnlPaise))}>
                {formatSignedINRPrecise(metrics.totalPnlPaise / 100)} total P/L ·{' '}
                {formatSignedPercent(metrics.returnPct)}
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.055] bg-black/25 p-1"
              role="group"
              aria-label="Portfolio performance time range"
            >
              {RANGE_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  aria-pressed={range === key}
                  className={clsx(
                    'h-6 rounded-md px-1.5 text-[8px] font-bold transition-colors',
                    range === key
                      ? 'bg-gold/15 text-champagne'
                      : 'text-silver/30 hover:text-silver/70',
                  )}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-3 h-[224px] w-full">
            {metrics.holdings.length === 0 ? (
              <div className="pointer-events-none absolute inset-x-2 top-1/2 z-10 -translate-y-1/2 text-center">
                <p className="text-[9.5px] font-bold text-silver/45">
                  Your performance curve starts with your first virtual trade.
                </p>
                <p className="mt-1 text-[8px] font-medium text-silver/25">
                  Until then, the line simply tracks your virtual cash.
                </p>
              </div>
            ) : null}
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={history}
                margin={{ top: 12, right: 0, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="portfolio-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartColor} stopOpacity={0.24} />
                    <stop offset="60%" stopColor={chartColor} stopOpacity={0.06} />
                    <stop offset="100%" stopColor={chartColor} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(255,255,255,0.045)"
                  strokeDasharray="3 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="axisLabel"
                  axisLine={false}
                  tickLine={false}
                  minTickGap={30}
                  interval="preserveStartEnd"
                  tick={{
                    fill: 'rgba(174,184,199,0.32)',
                    fontSize: 8,
                    fontWeight: 600,
                  }}
                  dy={8}
                />
                <YAxis
                  orientation="right"
                  width={56}
                  axisLine={false}
                  tickLine={false}
                  domain={yDomain}
                  tick={{
                    fill: 'rgba(174,184,199,0.32)',
                    fontSize: 8,
                    fontWeight: 600,
                  }}
                  tickFormatter={(value: number) => formatINR(value)}
                />
                <Tooltip
                  content={<PortfolioTooltip />}
                  cursor={{
                    stroke: 'rgba(243,210,122,0.22)',
                    strokeWidth: 1,
                    strokeDasharray: '3 4',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={chartColor}
                  strokeWidth={2}
                  fill={
                    metrics.holdings.length === 0
                      ? 'transparent'
                      : 'url(#portfolio-fill)'
                  }
                  dot={false}
                  activeDot={{
                    r: 3.5,
                    fill: chartColor,
                    stroke: '#07101d',
                    strokeWidth: 2,
                  }}
                  isAnimationActive
                  animationDuration={650}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <p className="relative mt-1 flex items-center gap-1.5 text-[7.5px] font-medium text-silver/25">
            <Info size={9} />
            Illustrative curve based on your current simulated holdings. Not investment advice.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.9),rgba(5,12,22,0.94))] p-4 sm:p-5"
        >
          <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
            P&L overview
          </p>
          <div className="mt-3 space-y-2 text-[10px]">
            {[
              {
                label: 'Invested amount',
                value: formatINRPrecise(metrics.investedPaise / 100),
                tone: 'text-white',
              },
              {
                label: 'Current holding value',
                value: formatINRPrecise(metrics.holdingsValuePaise / 100),
                tone: 'text-white',
              },
              {
                label: 'Unrealized P/L',
                value: formatSignedINRPrecise(metrics.unrealizedPnlPaise / 100),
                tone: toneClass(metrics.unrealizedPnlPaise),
              },
              {
                label: 'Realized P/L',
                value: formatSignedINRPrecise(metrics.realizedPnlPaise / 100),
                tone: toneClass(metrics.realizedPnlPaise),
              },
              {
                label: 'Available virtual cash',
                value: formatINRPrecise(metrics.cashPaise / 100),
                tone: 'text-champagne',
              },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3">
                <span className="text-silver/38">{row.label}</span>
                <span className={clsx('font-bold', row.tone)}>{row.value}</span>
              </div>
            ))}
          </div>

          <div className="soft-divider my-4" />

          <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/30">
            Simulated allocation
          </p>
          <div className="mt-2.5 space-y-2.5">
            {metrics.holdings.length === 0 ? (
              <p className="text-[9px] font-medium leading-relaxed text-silver/28">
                Your allocation appears here after your first virtual purchase.
              </p>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between text-[8.5px] font-semibold">
                    <span className="text-silver/45">BSE</span>
                    <span className="text-silver/35">{formatINRPrecise(bseValue / 100)}</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-champagne"
                      style={{ width: `${bseShare}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[8.5px] font-semibold">
                    <span className="text-silver/45">NSE</span>
                    <span className="text-silver/35">{formatINRPrecise(nseValue / 100)}</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-400/70 to-cyan-200/70"
                      style={{ width: `${nseShare}%` }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-emerald-400/12 bg-emerald-400/[0.04] px-2.5 py-2">
              <p className="text-[7px] font-bold uppercase tracking-[0.1em] text-emerald-300/45">
                Unrealized
              </p>
              <p className={clsx('mt-1 text-[11px] font-extrabold', toneClass(metrics.unrealizedPnlPaise))}>
                {formatSignedINRPrecise(metrics.unrealizedPnlPaise / 100)}
              </p>
            </div>
            <div className="rounded-xl border border-rose-400/12 bg-rose-400/[0.035] px-2.5 py-2">
              <p className="text-[7px] font-bold uppercase tracking-[0.1em] text-rose-300/45">
                Realized
              </p>
              <p className={clsx('mt-1 text-[11px] font-extrabold', toneClass(metrics.realizedPnlPaise))}>
                {formatSignedINRPrecise(metrics.realizedPnlPaise / 100)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="overflow-hidden rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.9),rgba(5,12,22,0.94))]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.05] px-4 py-3 sm:px-5">
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
              Holdings
            </p>
            <h3 className="mt-0.5 text-[15px] font-extrabold tracking-[-0.03em] text-white">
              Your simulated positions
            </h3>
          </div>
          <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2.5 py-1 text-[7.5px] font-bold uppercase tracking-[0.1em] text-silver/35">
            {metrics.holdings.length} open {metrics.holdings.length === 1 ? 'position' : 'positions'}
          </span>
        </div>

        {metrics.holdings.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-10 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/15 bg-gold/[0.055] text-champagne/70">
              <BriefcaseBusiness size={20} strokeWidth={1.6} />
            </span>
            <p className="mt-3 text-[13px] font-bold text-white">No holdings yet.</p>
            <p className="mt-1 max-w-[330px] text-[9.5px] font-medium leading-relaxed text-silver/35">
              Use the buy button on a simulated market to put your virtual cash to work.
            </p>
            <button
              type="button"
              onClick={onBrowseMarkets}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-gold/20 bg-gold/[0.07] px-3 py-2 text-[9px] font-bold text-champagne/80 transition-colors hover:bg-gold/[0.11]"
            >
              Explore simulated markets
              <ArrowRight size={11} />
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.045] text-[7px] font-bold uppercase tracking-[0.1em] text-silver/28">
                    <th className="px-4 py-2.5 font-bold sm:px-5">Market</th>
                    <th className="px-3 py-2.5 text-right font-bold">Qty</th>
                    <th className="px-3 py-2.5 text-right font-bold">Avg buy</th>
                    <th className="px-3 py-2.5 text-right font-bold">Current</th>
                    <th className="px-3 py-2.5 text-right font-bold">Invested</th>
                    <th className="px-3 py-2.5 text-right font-bold">Value</th>
                    <th className="px-3 py-2.5 text-right font-bold">P/L</th>
                    <th className="px-4 py-2.5 text-right font-bold sm:px-5">P/L %</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.holdings.map((holding) => {
                    const market = MARKET_BY_ID[holding.marketId]
                    return (
                      <tr
                        key={holding.marketId}
                        className="border-b border-white/[0.035] text-[9.5px] last:border-b-0"
                      >
                        <td className="px-4 py-3 sm:px-5">
                          <p className="font-extrabold text-white">{holding.marketId}</p>
                          <p className="mt-0.5 text-[7.5px] font-medium text-silver/28">
                            {market.exchange}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-silver/65">
                          {holding.quantity}
                        </td>
                        <td className="px-3 py-3 text-right text-silver/55">
                          {formatINRPrecise(holding.avgCostPaise / 100)}
                        </td>
                        <td className="px-3 py-3 text-right text-white/80">
                          {formatINRPrecise(holding.currentPricePaise / 100)}
                        </td>
                        <td className="px-3 py-3 text-right text-silver/55">
                          {formatINRPrecise(holding.investedPaise / 100)}
                        </td>
                        <td className="px-3 py-3 text-right font-semibold text-white">
                          {formatINRPrecise(holding.currentValuePaise / 100)}
                        </td>
                        <td className={clsx('px-3 py-3 text-right font-bold', toneClass(holding.pnlPaise))}>
                          {formatSignedINRPrecise(holding.pnlPaise / 100)}
                        </td>
                        <td className={clsx('px-4 py-3 text-right font-bold sm:px-5', toneClass(holding.pnlPaise))}>
                          {formatSignedPercent(holding.pnlPct)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-white/[0.04] md:hidden">
              {metrics.holdings.map((holding) => {
                const market = MARKET_BY_ID[holding.marketId]
                return (
                  <div key={holding.marketId} className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[12px] font-extrabold text-white">
                          {holding.marketId}
                        </p>
                        <p className="mt-0.5 text-[8px] font-medium text-silver/28">
                          {market.exchange}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={clsx('text-[12px] font-extrabold', toneClass(holding.pnlPaise))}>
                          {formatSignedINRPrecise(holding.pnlPaise / 100)}
                        </p>
                        <p className={clsx('mt-0.5 text-[8.5px] font-bold', toneClass(holding.pnlPaise))}>
                          {formatSignedPercent(holding.pnlPct)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[8.5px]">
                      <div className="flex justify-between gap-2">
                        <span className="text-silver/30">Qty</span>
                        <span className="font-bold text-silver/70">{holding.quantity}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-silver/30">Avg buy</span>
                        <span className="font-bold text-silver/70">
                          {formatINRPrecise(holding.avgCostPaise / 100)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-silver/30">Current</span>
                        <span className="font-bold text-silver/70">
                          {formatINRPrecise(holding.currentPricePaise / 100)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-silver/30">Value</span>
                        <span className="font-bold text-white">
                          {formatINRPrecise(holding.currentValuePaise / 100)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>

      <div className="rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.9),rgba(5,12,22,0.94))] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
              <History size={11} />
              Recent transactions
            </p>
            <h3 className="mt-1 text-[15px] font-extrabold tracking-[-0.03em] text-white">
              Latest virtual activity
            </h3>
          </div>
          {state.transactions.length > 0 ? (
            <button
              type="button"
              onClick={onViewHistory}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 text-[8.5px] font-bold text-silver/45 transition-colors hover:border-gold/20 hover:text-champagne/80"
            >
              Full history
              <ArrowRight size={10} />
            </button>
          ) : null}
        </div>

        {recentTransactions.length === 0 ? (
          <p className="mt-3 rounded-xl border border-white/[0.045] bg-white/[0.018] px-3 py-4 text-center text-[9px] font-medium text-silver/28">
            Your buy and sell orders will appear here.
          </p>
        ) : (
          <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {recentTransactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}
      </div>

      <p className="rounded-xl border border-white/[0.045] bg-white/[0.015] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/22">
        Portfolio values use fictional simulated prices and update with the selected market mode.
        Profits and losses above are virtual and have no real-world value.
      </p>
    </section>
  )
}
