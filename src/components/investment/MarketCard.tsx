import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Info, Minus, Plus, TrendingDown, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import clsx from 'clsx'
import { Button } from '../ui/Buttons'
import {
  formatINR,
  formatINRPrecise,
  formatSignedINRPrecise,
  formatSignedPercent,
} from '../../lib/format'
import {
  getMarketSeries,
  getMarketStats,
  getMarketStatus,
  RANGE_KEYS,
  withLivePrice,
  type MarketDefinition,
  type MarketPoint,
  type RangeKey,
  type SimulationMode,
} from '../../lib/market'
import { getMaxBuyQuantity } from '../../lib/trading'

interface MarketCardProps {
  market: MarketDefinition
  mode: SimulationMode
  currentPricePaise: number
  cashPaise: number
  holdingQuantity: number
  onBuy: () => void
  onSell: () => void
}

interface PriceTooltipProps {
  active?: boolean
  payload?: Array<{ payload: MarketPoint }>
}

function PriceTooltip({ active, payload }: PriceTooltipProps) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null

  return (
    <div className="rounded-xl border border-gold/20 bg-[#081426]/96 px-3 py-2 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-silver/45">
        {point.label}
      </p>
      <p className="mt-1 text-[12px] font-extrabold tracking-[-0.02em] text-white">
        {formatINRPrecise(point.price)}
      </p>
      <p className="mt-0.5 text-[7.5px] font-semibold uppercase tracking-[0.1em] text-champagne/40">
        Fictional price
      </p>
    </div>
  )
}

export function MarketCard({
  market,
  mode,
  currentPricePaise,
  cashPaise,
  holdingQuantity,
  onBuy,
  onSell,
}: MarketCardProps) {
  const [range, setRange] = useState<RangeKey>('1D')

  const rawSeries = useMemo(
    () => getMarketSeries(market.id, range),
    [market.id, range],
  )
  const series = useMemo(
    () => withLivePrice(rawSeries, currentPricePaise, mode),
    [rawSeries, currentPricePaise, mode],
  )
  const stats = useMemo(
    () => getMarketStats(rawSeries, market.id, currentPricePaise),
    [rawSeries, market.id, currentPricePaise],
  )

  const firstPrice = series[0]?.price ?? currentPricePaise / 100
  const lastPrice = series[series.length - 1]?.price ?? currentPricePaise / 100
  const lineColor = lastPrice >= firstPrice ? '#34d399' : '#fb7185'
  const gradientId = `market-fill-${market.id}`
  const referenceRupees = stats.referencePaise / 100

  const prices = series.map((point) => point.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)
  const padding = Math.max((maxPrice - minPrice) * 0.18, maxPrice * 0.002)
  const yDomain: [number, number] = [minPrice - padding, maxPrice + padding]

  const changeTone =
    stats.changePaise > 0
      ? 'text-emerald-300'
      : stats.changePaise < 0
        ? 'text-rose-300'
        : 'text-silver/55'
  const changeSurface =
    stats.changePaise > 0
      ? 'border-emerald-400/15 bg-emerald-400/[0.06]'
      : stats.changePaise < 0
        ? 'border-rose-400/15 bg-rose-400/[0.06]'
        : 'border-white/[0.06] bg-white/[0.03]'
  const ChangeIcon =
    stats.changePaise > 0
      ? TrendingUp
      : stats.changePaise < 0
        ? TrendingDown
        : Minus

  const maxBuyQuantity = getMaxBuyQuantity(cashPaise, currentPricePaise)
  const canBuy = maxBuyQuantity >= 1
  const isLive = mode === 'live'

  const statCells: Array<{ label: string; value: string; className?: string }> = [
    {
      label: 'Reference price',
      value: formatINRPrecise(referenceRupees),
      className: 'text-champagne/85',
    },
    {
      label: 'Simulated current',
      value: formatINRPrecise(stats.currentPaise / 100),
      className: 'text-white',
    },
    {
      label: 'Opening',
      value: formatINRPrecise(stats.openPaise / 100),
      className: 'text-silver/85',
    },
    {
      label: 'Highest',
      value: formatINRPrecise(stats.highPaise / 100),
      className: 'text-emerald-300/90',
    },
    {
      label: 'Lowest',
      value: formatINRPrecise(stats.lowPaise / 100),
      className: 'text-rose-300/90',
    },
    {
      label: 'Price change',
      value: formatSignedINRPrecise(stats.changePaise / 100),
      className: changeTone,
    },
    {
      label: 'Change',
      value: formatSignedPercent(stats.changePct),
      className: changeTone,
    },
    {
      label: 'Market status',
      value: getMarketStatus(mode),
      className: isLive ? 'text-emerald-300/90' : 'text-champagne/75',
    },
  ]

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby={`${market.id}-market-heading`}
      className="relative flex flex-col overflow-hidden rounded-[24px] border border-white/[0.07] bg-[linear-gradient(150deg,rgba(10,24,43,0.94),rgba(5,12,23,0.97))] p-4 shadow-[0_28px_80px_-40px_rgba(0,0,0,0.95)] sm:p-5"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/[0.07] blur-[70px]" />

      <div className="relative flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="grid h-8 min-w-8 place-items-center rounded-[10px] border border-gold/18 bg-gold/[0.08] px-2 text-[11px] font-extrabold tracking-[0.04em] text-champagne">
              {market.id}
            </span>
            <span className="rounded-full border border-champagne/15 bg-champagne/[0.05] px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.13em] text-champagne/60">
              Simulated market
            </span>
            {isLive ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/18 bg-emerald-400/[0.055] px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.11em] text-emerald-300/80">
                <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-300" />
                Live
              </span>
            ) : null}
          </div>
          <h2
            id={`${market.id}-market-heading`}
            className="mt-2 text-[15px] font-extrabold tracking-[-0.03em] text-white"
          >
            {market.exchange}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            onClick={onBuy}
            disabled={!canBuy}
            leading={<Plus size={13} strokeWidth={2.4} />}
            className="h-8 rounded-lg px-3 text-[9.5px] font-extrabold uppercase tracking-[0.08em]"
            aria-label={`Buy ${market.id} shares in the simulated market`}
            title={canBuy ? undefined : 'Not enough virtual cash for one share'}
          >
            Buy
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onSell}
            disabled={holdingQuantity === 0}
            leading={<Minus size={13} strokeWidth={2.4} />}
            className="h-8 rounded-lg border-rose-300/15 px-3 text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-rose-200/80 hover:border-rose-300/30 hover:bg-rose-400/[0.07]"
            aria-label={`Sell ${market.id} shares from your simulated portfolio`}
            title={holdingQuantity === 0 ? `You do not own any ${market.id} shares yet` : undefined}
          >
            Sell
          </Button>
        </div>
      </div>

      <div className="relative mt-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <motion.p
            key={`${market.id}-${Math.round(stats.currentPaise / 10)}`}
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 1 }}
            data-testid={`${market.id}-current-price`}
            data-price-paise={stats.currentPaise}
            className="text-[30px] font-extrabold leading-none tracking-[-0.055em] text-white sm:text-[34px]"
          >
            {formatINRPrecise(stats.currentPaise / 100)}
          </motion.p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span
              className={clsx(
                'inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-bold',
                changeSurface,
                changeTone,
              )}
            >
              <ChangeIcon size={11} strokeWidth={2.2} />
              {formatSignedINRPrecise(stats.changePaise / 100)}
            </span>
            <span className={clsx('text-[9.5px] font-bold', changeTone)}>
              {formatSignedPercent(stats.changePct)} vs reference
            </span>
          </div>
        </div>

        <div className="text-right text-[8.5px] font-semibold leading-relaxed text-silver/32">
          <p>
            Reference{' '}
            <span className="font-bold text-champagne/70">
              {formatINRPrecise(referenceRupees)}
            </span>
          </p>
          <p>
            You own{' '}
            <span className="font-bold text-white/70">
              {holdingQuantity} {holdingQuantity === 1 ? 'share' : 'shares'}
            </span>
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label={`${market.id} chart time range`}
        className="relative mt-4 grid grid-cols-6 gap-1 rounded-lg border border-white/[0.055] bg-black/25 p-1"
      >
        {RANGE_KEYS.map((key) => {
          const isActive = range === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              aria-pressed={isActive}
              className={clsx(
                'h-7 rounded-md text-[9px] font-bold transition-colors',
                isActive
                  ? 'bg-gold/15 text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.15)]'
                  : 'text-silver/35 hover:bg-white/[0.04] hover:text-silver/70',
              )}
            >
              {key}
            </button>
          )
        })}
      </div>

      <div className="relative mt-2 h-[224px] w-full sm:h-[238px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={series}
            margin={{ top: 14, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={lineColor} stopOpacity={0.26} />
                <stop offset="58%" stopColor={lineColor} stopOpacity={0.07} />
                <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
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
              minTickGap={28}
              interval="preserveStartEnd"
              tick={{
                fill: 'rgba(174,184,199,0.34)',
                fontSize: 8,
                fontWeight: 600,
              }}
              dy={8}
            />
            <YAxis
              orientation="right"
              width={52}
              axisLine={false}
              tickLine={false}
              domain={yDomain}
              tick={{
                fill: 'rgba(174,184,199,0.34)',
                fontSize: 8,
                fontWeight: 600,
              }}
              tickFormatter={(value: number) => formatINR(value)}
            />
            <Tooltip
              content={<PriceTooltip />}
              cursor={{
                stroke: 'rgba(243,210,122,0.24)',
                strokeWidth: 1,
                strokeDasharray: '3 4',
              }}
            />
            <ReferenceLine
              y={referenceRupees}
              stroke="rgba(243,210,122,0.22)"
              strokeDasharray="3 4"
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={lineColor}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{
                r: 3.5,
                fill: lineColor,
                stroke: '#07101d',
                strokeWidth: 2,
              }}
              isAnimationActive
              animationDuration={650}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="relative mt-1 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl border border-white/[0.055] bg-white/[0.02] p-3 sm:grid-cols-4">
        {statCells.map((cell) => (
          <div key={cell.label} className="min-w-0">
            <p className="truncate text-[7px] font-bold uppercase tracking-[0.1em] text-silver/28">
              {cell.label}
            </p>
            <p
              className={clsx(
                'mt-0.5 truncate text-[10px] font-bold tracking-[-0.01em]',
                cell.className ?? 'text-white',
              )}
            >
              {cell.value}
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-3 flex items-center gap-1.5 border-t border-white/[0.045] pt-2.5 text-[7.5px] font-medium leading-relaxed text-silver/25">
        <Info size={9} className="shrink-0 text-silver/30" />
        Fictional educational prices. Not a BSE, NSE or broker quotation. No real orders are placed.
      </div>
    </motion.article>
  )
}
