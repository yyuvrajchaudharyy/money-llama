/**
 * Deterministic, fictional market simulation for the MoneyLlama investing demo.
 *
 * Nothing in this file is connected to BSE, NSE, a broker or any real quotation
 * feed. Reference values are fixed demo baselines and all movement is generated
 * locally.
 */

export type MarketId = 'BSE' | 'NSE'
export type RangeKey = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y'
export type SimulationMode = 'static' | 'live'

export interface MarketDefinition {
  id: MarketId
  exchange: string
  label: string
  referencePaise: number
  seed: number
}

export const MARKETS: readonly MarketDefinition[] = [
  {
    id: 'BSE',
    exchange: 'Bombay Stock Exchange',
    label: 'Simulated Market',
    referencePaise: 398_340,
    seed: 0x5eed_b5e,
  },
  {
    id: 'NSE',
    exchange: 'National Stock Exchange',
    label: 'Simulated Market',
    referencePaise: 234_700,
    seed: 0x5eed_45e,
  },
]

export const MARKET_BY_ID: Record<MarketId, MarketDefinition> = {
  BSE: MARKETS[0],
  NSE: MARKETS[1],
}

export interface MarketPoint {
  /** Full label used inside tooltips. */
  label: string
  /** Compact label used on the chart axis. */
  axisLabel: string
  /** Fictional price in rupees. */
  price: number
}

export type RangeKeyTuple = readonly RangeKey[]

export const RANGE_KEYS: RangeKeyTuple = ['1D', '1W', '1M', '3M', '6M', '1Y']

export const RANGE_LABELS: Record<RangeKey, string> = {
  '1D': '1D',
  '1W': '1W',
  '1M': '1M',
  '3M': '3M',
  '6M': '6M',
  '1Y': '1Y',
}

const RANGE_CONFIG: Record<
  RangeKey,
  { points: number; tradingDays: number; volatility: number; seed: number }
> = {
  '1D': { points: 76, tradingDays: 1, volatility: 0.00045, seed: 0x11 },
  '1W': { points: 40, tradingDays: 5, volatility: 0.00115, seed: 0x27 },
  '1M': { points: 44, tradingDays: 22, volatility: 0.0021, seed: 0x43 },
  '3M': { points: 60, tradingDays: 66, volatility: 0.0031, seed: 0x61 },
  '6M': { points: 62, tradingDays: 130, volatility: 0.0042, seed: 0x79 },
  '1Y': { points: 64, tradingDays: 250, volatility: 0.0054, seed: 0x97 },
}

const DAY_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
})

const DAY_YEAR_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const WEEKDAY_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
})

const SERIES_CACHE = new Map<string, MarketPoint[]>()

function mulberry32(seed: number) {
  let value = seed >>> 0
  return () => {
    value = (value + 0x6d2b79f5) | 0
    let mixed = Math.imul(value ^ (value >>> 15), 1 | value)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4_294_967_296
  }
}

function startOfDay(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

/** Most recent `count` weekdays, oldest first, ending at or before today. */
function getTradingDays(count: number): Date[] {
  const days: Date[] = []
  const cursor = startOfDay(new Date())

  while (days.length < count) {
    const weekday = cursor.getDay()
    if (weekday !== 0 && weekday !== 6) {
      days.unshift(new Date(cursor))
    }
    cursor.setDate(cursor.getDate() - 1)
  }

  return days
}

function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return `${String(hours).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

interface TimelineLabels {
  label: string
  axisLabel: string
}

function buildTimeline(range: RangeKey): TimelineLabels[] {
  const config = RANGE_CONFIG[range]
  const days = getTradingDays(config.tradingDays)

  if (range === '1D') {
    const day = days[0]
    const openMinutes = 9 * 60 + 15
    const closeMinutes = 15 * 60 + 30
    return Array.from({ length: config.points }, (_, index) => {
      const ratio = index / (config.points - 1)
      const time = minutesToTime(
        Math.round(openMinutes + (closeMinutes - openMinutes) * ratio),
      )
      return {
        label: `${DAY_FORMATTER.format(day)} · ${time} IST`,
        axisLabel: time,
      }
    })
  }

  if (range === '1W') {
    const slotsPerDay = Math.round(config.points / config.tradingDays)
    const openMinutes = 9 * 60 + 15
    const closeMinutes = 15 * 60 + 30
    return Array.from({ length: config.points }, (_, index) => {
      const dayIndex = Math.min(
        config.tradingDays - 1,
        Math.floor(index / slotsPerDay),
      )
      const slot = index % slotsPerDay
      const slotRatio = slotsPerDay === 1 ? 0 : slot / (slotsPerDay - 1)
      const day = days[dayIndex]
      const time = minutesToTime(
        Math.round(openMinutes + (closeMinutes - openMinutes) * slotRatio),
      )
      return {
        label: `${WEEKDAY_FORMATTER.format(day)}, ${DAY_FORMATTER.format(day)} · ${time} IST`,
        axisLabel: WEEKDAY_FORMATTER.format(day),
      }
    })
  }

  return Array.from({ length: config.points }, (_, index) => {
    const dayIndex =
      config.points === 1
        ? 0
        : Math.round(
            (index / (config.points - 1)) * (config.tradingDays - 1),
          )
    const day = days[dayIndex]
    return {
      label: DAY_YEAR_FORMATTER.format(day),
      axisLabel: DAY_FORMATTER.format(day),
    }
  })
}

function buildPrices(market: MarketDefinition, range: RangeKey): number[] {
  const config = RANGE_CONFIG[range]
  const random = mulberry32((market.seed ^ config.seed) >>> 0)
  const reference = market.referencePaise / 100
  const prices = new Array<number>(config.points)

  // The final point always lands exactly on the fixed reference baseline.
  prices[config.points - 1] = reference

  let price = reference
  let momentum = 0
  const floor = reference * 0.82
  const ceiling = reference * 1.18

  for (let index = config.points - 2; index >= 0; index -= 1) {
    const shock = (random() * 2 - 1) * config.volatility
    momentum = momentum * 0.42 + shock * 0.58
    price *= 1 + momentum
    price = Math.min(Math.max(price, floor), ceiling)
    prices[index] = price
  }

  return prices
}

/**
 * Generate a deterministic fictional series. The same market + range always
 * produces the same values, and the last value is the fixed reference price.
 */
export function getMarketSeries(marketId: MarketId, range: RangeKey): MarketPoint[] {
  const cacheKey = `${marketId}:${range}`
  const cached = SERIES_CACHE.get(cacheKey)
  if (cached) return cached

  const market = MARKET_BY_ID[marketId]
  const prices = buildPrices(market, range)
  const timeline = buildTimeline(range)

  const series = prices.map((price, index) => ({
    ...timeline[index],
    price,
  }))

  SERIES_CACHE.set(cacheKey, series)
  return series
}

/**
 * In live mode, only the newest point changes — the historical path remains
 * stable so the chart animates smoothly instead of jumping around.
 */
export function withLivePrice(
  series: MarketPoint[],
  currentPaise: number,
  mode: SimulationMode,
): MarketPoint[] {
  if (mode === 'static' || series.length === 0) return series

  const price = currentPaise / 100
  return series.map((point, index) =>
    index === series.length - 1
      ? { ...point, price, label: 'Now · simulated tick', axisLabel: 'Now' }
      : point,
  )
}

export interface MarketStats {
  referencePaise: number
  currentPaise: number
  openPaise: number
  highPaise: number
  lowPaise: number
  changePaise: number
  changePct: number
}

export function getMarketStats(
  series: MarketPoint[],
  marketId: MarketId,
  currentPaise: number,
): MarketStats {
  const market = MARKET_BY_ID[marketId]
  const prices = series.map((point) => Math.round(point.price * 100))

  if (prices.length > 0) {
    prices[prices.length - 1] = currentPaise
  }

  const openPaise = prices[0] ?? currentPaise
  const highPaise = Math.max(currentPaise, ...prices)
  const lowPaise = Math.min(currentPaise, ...prices)
  const changePaise = currentPaise - market.referencePaise

  return {
    referencePaise: market.referencePaise,
    currentPaise,
    openPaise,
    highPaise,
    lowPaise,
    changePaise,
    changePct: (changePaise / market.referencePaise) * 100,
  }
}

/** Small mean-reverting fictional tick used by Live Simulation Mode. */
export function nextLivePrice(
  referencePaise: number,
  currentPaise: number,
): number {
  const distance = (referencePaise - currentPaise) / referencePaise
  const drift = distance * 0.08
  const noise = (Math.random() * 2 - 1) * 0.0011
  const next = currentPaise * (1 + drift + noise)
  const floor = Math.round(referencePaise * 0.96)
  const ceiling = Math.round(referencePaise * 1.04)

  return Math.min(Math.max(Math.round(next), floor), ceiling)
}

export function getSimulationModeLabel(mode: SimulationMode): string {
  return mode === 'live' ? 'Live Simulation' : 'Static Demo'
}

export function getMarketStatus(mode: SimulationMode): string {
  return mode === 'live' ? 'Simulated · Live' : 'Simulated · Static'
}
