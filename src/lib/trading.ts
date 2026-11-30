/**
 * Virtual trading ledger for the MoneyLlama educational simulator.
 *
 * This project is a static, client-side demo with no backend or database.
 * Every balance below is VIRTUAL, validated in the local ledger, stored only
 * in this browser, and keyed by the signed-in demo email. Values are kept in
 * integer paise so money never drifts through floating-point arithmetic.
 */

import { useEffect, useRef, useState } from 'react'
import {
  getMarketSeries,
  MARKET_BY_ID,
  type MarketId,
  type RangeKey,
  type SimulationMode,
} from './market'

export type TradeSide = 'BUY' | 'SELL'

export const VIRTUAL_STARTING_CASH_PAISE = 10_000_000 // ₹1,00,000.00
export const SIMULATED_FEE_RATE = 0.001 // 0.10% simulated transaction charge
export const SIMULATED_FEE_PERCENT = SIMULATED_FEE_RATE * 100

const STORAGE_PREFIX = 'moneylama.trading.v1'
const MAX_QUANTITY = 100_000

export interface Holding {
  quantity: number
  /** Weighted average cost per share, including simulated buy charges. */
  avgCostPaise: number
}

export interface TradeTransaction {
  id: string
  marketId: MarketId
  side: TradeSide
  quantity: number
  pricePaise: number
  grossPaise: number
  feePaise: number
  /** Total debit for a buy, or net credit for a sell. */
  netPaise: number
  realizedPnlPaise: number | null
  mode: SimulationMode
  createdAt: string
}

export interface TradingState {
  version: 1
  ownerKey: string
  initialCashPaise: number
  cashPaise: number
  holdings: Partial<Record<MarketId, Holding>>
  transactions: TradeTransaction[]
  createdAt: string
}

export interface TradeSuccess {
  ok: true
  transaction: TradeTransaction
  state: TradingState
}

export interface TradeFailure {
  ok: false
  error: string
}

export type TradeResult = TradeSuccess | TradeFailure

export interface HoldingView extends Holding {
  marketId: MarketId
  currentPricePaise: number
  investedPaise: number
  currentValuePaise: number
  pnlPaise: number
  pnlPct: number
}

export interface PortfolioMetrics {
  cashPaise: number
  holdingsValuePaise: number
  totalEquityPaise: number
  investedPaise: number
  unrealizedPnlPaise: number
  realizedPnlPaise: number
  totalPnlPaise: number
  returnPct: number
  holdings: HoldingView[]
}

export interface PortfolioPoint {
  label: string
  axisLabel: string
  value: number
}

export interface TradeEstimate {
  grossPaise: number
  feePaise: number
  debitPaise: number
  creditPaise: number
  realizedPnlPaise: number | null
}

function createTransactionId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function getStorageKey(ownerKey: string): string {
  return `${STORAGE_PREFIX}.${encodeURIComponent(ownerKey.trim().toLowerCase())}`
}

export function createInitialTradingState(ownerKey: string): TradingState {
  return {
    version: 1,
    ownerKey,
    initialCashPaise: VIRTUAL_STARTING_CASH_PAISE,
    cashPaise: VIRTUAL_STARTING_CASH_PAISE,
    holdings: {},
    transactions: [],
    createdAt: new Date().toISOString(),
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isMarketId(value: unknown): value is MarketId {
  return value === 'BSE' || value === 'NSE'
}

function isTradeSide(value: unknown): value is TradeSide {
  return value === 'BUY' || value === 'SELL'
}

function isSimulationMode(value: unknown): value is SimulationMode {
  return value === 'static' || value === 'live'
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function sanitizeHolding(value: unknown): Holding | null {
  if (!isRecord(value)) return null
  if (!isPositiveInteger(value.quantity)) return null
  if (!isPositiveInteger(value.avgCostPaise)) return null
  return {
    quantity: value.quantity,
    avgCostPaise: value.avgCostPaise,
  }
}

function sanitizeTransaction(value: unknown): TradeTransaction | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || value.id.length === 0) return null
  if (!isMarketId(value.marketId)) return null
  if (!isTradeSide(value.side)) return null
  if (!isPositiveInteger(value.quantity)) return null
  if (!isPositiveInteger(value.pricePaise)) return null
  if (!isPositiveInteger(value.grossPaise)) return null
  if (!isNonNegativeInteger(value.feePaise)) return null
  if (!isNonNegativeInteger(value.netPaise)) return null
  if (
    value.realizedPnlPaise !== null &&
    !Number.isInteger(value.realizedPnlPaise)
  ) {
    return null
  }
  if (!isSimulationMode(value.mode)) return null
  if (typeof value.createdAt !== 'string' || value.createdAt.length === 0) {
    return null
  }

  return {
    id: value.id,
    marketId: value.marketId,
    side: value.side,
    quantity: value.quantity,
    pricePaise: value.pricePaise,
    grossPaise: value.grossPaise,
    feePaise: value.feePaise,
    netPaise: value.netPaise,
    realizedPnlPaise: value.realizedPnlPaise as number | null,
    mode: value.mode,
    createdAt: value.createdAt,
  }
}

export function loadTradingState(ownerKey: string): TradingState {
  const fallback = createInitialTradingState(ownerKey)
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(getStorageKey(ownerKey))
    if (!raw) return fallback

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1) return fallback
    if (parsed.ownerKey !== ownerKey) return fallback
    if (!isNonNegativeInteger(parsed.cashPaise)) return fallback
    if (typeof parsed.createdAt !== 'string') return fallback

    const holdings: Partial<Record<MarketId, Holding>> = {}
    if (isRecord(parsed.holdings)) {
      for (const marketId of ['BSE', 'NSE'] as const) {
        const holding = sanitizeHolding(parsed.holdings[marketId])
        if (holding) holdings[marketId] = holding
      }
    }

    const transactions: TradeTransaction[] = []
    if (Array.isArray(parsed.transactions)) {
      for (const entry of parsed.transactions) {
        const transaction = sanitizeTransaction(entry)
        if (transaction) transactions.push(transaction)
      }
    }

    return {
      version: 1,
      ownerKey,
      initialCashPaise: VIRTUAL_STARTING_CASH_PAISE,
      cashPaise: parsed.cashPaise,
      holdings,
      transactions,
      createdAt: parsed.createdAt,
    }
  } catch {
    return fallback
  }
}

function persistTradingState(state: TradingState) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      getStorageKey(state.ownerKey),
      JSON.stringify(state),
    )
  } catch {
    // The simulator remains usable for this session if storage is unavailable.
  }
}

export function calculateFeePaise(grossPaise: number): number {
  return Math.round(grossPaise * SIMULATED_FEE_RATE)
}

export function estimateTrade(
  side: TradeSide,
  pricePaise: number,
  quantity: number,
  avgCostPaise = 0,
): TradeEstimate {
  const grossPaise = Math.max(0, Math.round(pricePaise * quantity))
  const feePaise = calculateFeePaise(grossPaise)
  return {
    grossPaise,
    feePaise,
    debitPaise: side === 'BUY' ? grossPaise + feePaise : 0,
    creditPaise: side === 'SELL' ? grossPaise - feePaise : 0,
    realizedPnlPaise:
      side === 'SELL'
        ? grossPaise - avgCostPaise * quantity - feePaise
        : null,
  }
}

export function getMaxBuyQuantity(
  cashPaise: number,
  pricePaise: number,
): number {
  if (!Number.isFinite(cashPaise) || !Number.isFinite(pricePaise)) return 0
  if (cashPaise <= 0 || pricePaise <= 0) return 0
  return Math.max(
    0,
    Math.floor(cashPaise / (pricePaise * (1 + SIMULATED_FEE_RATE))),
  )
}

function validateTradeInput(
  marketId: MarketId,
  quantity: number,
  pricePaise: number,
): string | null {
  if (!MARKET_BY_ID[marketId]) return 'Choose a simulated market to trade.'
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return 'Enter a whole quantity of at least 1 share.'
  }
  if (quantity > MAX_QUANTITY) {
    return `The demo allows a maximum of ${MAX_QUANTITY.toLocaleString('en-IN')} shares per order.`
  }
  if (!Number.isInteger(pricePaise) || pricePaise <= 0) {
    return 'The simulated price is unavailable. Please try again.'
  }
  return null
}

export function buyShares(
  state: TradingState,
  marketId: MarketId,
  quantity: number,
  pricePaise: number,
  mode: SimulationMode,
): TradeResult {
  const inputError = validateTradeInput(marketId, quantity, pricePaise)
  if (inputError) return { ok: false, error: inputError }

  const grossPaise = pricePaise * quantity
  const feePaise = calculateFeePaise(grossPaise)
  const debitPaise = grossPaise + feePaise

  if (debitPaise > state.cashPaise) {
    return {
      ok: false,
      error: 'Not enough virtual cash for this purchase. Reduce the quantity.',
    }
  }

  const existing = state.holdings[marketId]
  const existingQuantity = existing?.quantity ?? 0
  const existingCost = (existing?.avgCostPaise ?? 0) * existingQuantity
  const nextQuantity = existingQuantity + quantity
  const nextAvgCost = Math.round(
    (existingCost + grossPaise + feePaise) / nextQuantity,
  )

  const transaction: TradeTransaction = {
    id: createTransactionId(),
    marketId,
    side: 'BUY',
    quantity,
    pricePaise,
    grossPaise,
    feePaise,
    netPaise: debitPaise,
    realizedPnlPaise: null,
    mode,
    createdAt: new Date().toISOString(),
  }

  const nextState: TradingState = {
    ...state,
    cashPaise: state.cashPaise - debitPaise,
    holdings: {
      ...state.holdings,
      [marketId]: {
        quantity: nextQuantity,
        avgCostPaise: nextAvgCost,
      },
    },
    transactions: [...state.transactions, transaction],
  }

  persistTradingState(nextState)
  return { ok: true, transaction, state: nextState }
}

export function sellShares(
  state: TradingState,
  marketId: MarketId,
  quantity: number,
  pricePaise: number,
  mode: SimulationMode,
): TradeResult {
  const inputError = validateTradeInput(marketId, quantity, pricePaise)
  if (inputError) return { ok: false, error: inputError }

  const holding = state.holdings[marketId]
  if (!holding) {
    return { ok: false, error: 'You do not own any shares in this market yet.' }
  }
  if (quantity > holding.quantity) {
    return {
      ok: false,
      error: `You only own ${holding.quantity.toLocaleString('en-IN')} share${holding.quantity === 1 ? '' : 's'} in ${marketId}.`,
    }
  }

  const grossPaise = pricePaise * quantity
  const feePaise = calculateFeePaise(grossPaise)
  const creditPaise = grossPaise - feePaise
  const realizedPnlPaise = grossPaise - holding.avgCostPaise * quantity - feePaise
  const remainingQuantity = holding.quantity - quantity

  const nextHoldings = { ...state.holdings }
  if (remainingQuantity === 0) {
    delete nextHoldings[marketId]
  } else {
    nextHoldings[marketId] = {
      quantity: remainingQuantity,
      avgCostPaise: holding.avgCostPaise,
    }
  }

  const transaction: TradeTransaction = {
    id: createTransactionId(),
    marketId,
    side: 'SELL',
    quantity,
    pricePaise,
    grossPaise,
    feePaise,
    netPaise: creditPaise,
    realizedPnlPaise,
    mode,
    createdAt: new Date().toISOString(),
  }

  const nextState: TradingState = {
    ...state,
    cashPaise: state.cashPaise + creditPaise,
    holdings: nextHoldings,
    transactions: [...state.transactions, transaction],
  }

  persistTradingState(nextState)
  return { ok: true, transaction, state: nextState }
}

export function getPortfolioMetrics(
  state: TradingState,
  currentPricesPaise: Record<MarketId, number>,
): PortfolioMetrics {
  const holdings: HoldingView[] = []
  let holdingsValuePaise = 0
  let investedPaise = 0

  for (const marketId of ['BSE', 'NSE'] as const) {
    const holding = state.holdings[marketId]
    if (!holding) continue

    const currentPricePaise = currentPricesPaise[marketId]
    const invested = holding.avgCostPaise * holding.quantity
    const currentValue = currentPricePaise * holding.quantity
    const pnl = currentValue - invested

    investedPaise += invested
    holdingsValuePaise += currentValue
    holdings.push({
      ...holding,
      marketId,
      currentPricePaise,
      investedPaise: invested,
      currentValuePaise: currentValue,
      pnlPaise: pnl,
      pnlPct: invested === 0 ? 0 : (pnl / invested) * 100,
    })
  }

  const realizedPnlPaise = state.transactions.reduce(
    (total, transaction) => total + (transaction.realizedPnlPaise ?? 0),
    0,
  )
  const totalEquityPaise = state.cashPaise + holdingsValuePaise
  const totalPnlPaise = totalEquityPaise - state.initialCashPaise

  return {
    cashPaise: state.cashPaise,
    holdingsValuePaise,
    totalEquityPaise,
    investedPaise,
    unrealizedPnlPaise: holdingsValuePaise - investedPaise,
    realizedPnlPaise,
    totalPnlPaise,
    returnPct:
      state.initialCashPaise === 0
        ? 0
        : (totalPnlPaise / state.initialCashPaise) * 100,
    holdings,
  }
}

/**
 * Illustrative performance curve for currently held quantities. It uses the
 * same deterministic market history as the charts and ends at the live value.
 */
export function buildPortfolioHistory(
  state: TradingState,
  range: RangeKey,
  currentPricesPaise: Record<MarketId, number>,
): PortfolioPoint[] {
  const bseSeries = getMarketSeries('BSE', range)
  const nseSeries = getMarketSeries('NSE', range)
  const count = Math.min(bseSeries.length, nseSeries.length)
  const points: PortfolioPoint[] = []

  for (let index = 0; index < count; index += 1) {
    let valuePaise = state.cashPaise
    const isLast = index === count - 1

    for (const marketId of ['BSE', 'NSE'] as const) {
      const holding = state.holdings[marketId]
      if (!holding) continue
      const series = marketId === 'BSE' ? bseSeries : nseSeries
      const pricePaise = isLast
        ? currentPricesPaise[marketId]
        : Math.round(series[index].price * 100)
      valuePaise += pricePaise * holding.quantity
    }

    points.push({
      label: bseSeries[index].label,
      axisLabel: bseSeries[index].axisLabel,
      value: valuePaise / 100,
    })
  }

  return points
}

export function useTrading(ownerKey: string) {
  const [state, setState] = useState<TradingState>(() => loadTradingState(ownerKey))
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    if (state.ownerKey !== ownerKey) {
      const next = loadTradingState(ownerKey)
      stateRef.current = next
      setState(next)
      return
    }
    persistTradingState(state)
  }, [state, ownerKey])

  const buy = (
    marketId: MarketId,
    quantity: number,
    pricePaise: number,
    mode: SimulationMode,
  ): TradeResult => {
    const result = buyShares(
      stateRef.current,
      marketId,
      quantity,
      pricePaise,
      mode,
    )
    if (result.ok) {
      stateRef.current = result.state
      setState(result.state)
    }
    return result
  }

  const sell = (
    marketId: MarketId,
    quantity: number,
    pricePaise: number,
    mode: SimulationMode,
  ): TradeResult => {
    const result = sellShares(
      stateRef.current,
      marketId,
      quantity,
      pricePaise,
      mode,
    )
    if (result.ok) {
      stateRef.current = result.state
      setState(result.state)
    }
    return result
  }

  return { state, buy, sell }
}
