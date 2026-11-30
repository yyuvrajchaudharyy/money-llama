import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  History,
  PieChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import clsx from 'clsx'
import { useApp } from '../app/AppContext'
import { useToast } from '../app/ToastContext'
import { MarketCard } from '../components/investment/MarketCard'
import { TradeModal } from '../components/investment/TradeModal'
import { WalletStrip } from '../components/investment/WalletStrip'
import { PortfolioPanel } from '../components/investment/PortfolioPanel'
import { HistoryPanel } from '../components/investment/HistoryPanel'
import {
  MARKET_BY_ID,
  MARKETS,
  nextLivePrice,
  type MarketId,
  type SimulationMode,
} from '../lib/market'
import {
  getPortfolioMetrics,
  useTrading,
  type TradeResult,
  type TradeSide,
} from '../lib/trading'
import { formatINRPrecise } from '../lib/format'

type InvestmentTab = 'markets' | 'portfolio' | 'history'

interface TradeTicket {
  side: TradeSide
  marketId: MarketId
}

interface InvestmentScreenProps {
  onExit: () => void
}

const REFERENCE_PRICES: Record<MarketId, number> = {
  BSE: MARKET_BY_ID.BSE.referencePaise,
  NSE: MARKET_BY_ID.NSE.referencePaise,
}

const TABS: Array<{ id: InvestmentTab; label: string; icon: typeof TrendingUp }> = [
  { id: 'markets', label: 'Markets', icon: TrendingUp },
  { id: 'portfolio', label: 'Portfolio', icon: PieChart },
  { id: 'history', label: 'History', icon: History },
]

export function InvestmentScreen({ onExit }: InvestmentScreenProps) {
  const { session } = useApp()
  const { showToast } = useToast()
  const ownerKey = session?.email ?? 'demo@moneylama.local'
  const { state, buy, sell } = useTrading(ownerKey)

  const [mode, setMode] = useState<SimulationMode>('static')
  const [livePrices, setLivePrices] =
    useState<Record<MarketId, number>>(REFERENCE_PRICES)
  const [activeTab, setActiveTab] = useState<InvestmentTab>('markets')
  const [ticket, setTicket] = useState<TradeTicket | null>(null)

  useEffect(() => {
    if (mode !== 'live') {
      setLivePrices(REFERENCE_PRICES)
      return
    }

    const timer = window.setInterval(() => {
      setLivePrices((previous) => ({
        BSE: nextLivePrice(MARKET_BY_ID.BSE.referencePaise, previous.BSE),
        NSE: nextLivePrice(MARKET_BY_ID.NSE.referencePaise, previous.NSE),
      }))
    }, 2_400)

    return () => window.clearInterval(timer)
  }, [mode])

  const currentPricesPaise = useMemo<Record<MarketId, number>>(
    () => (mode === 'live' ? livePrices : REFERENCE_PRICES),
    [mode, livePrices],
  )

  const metrics = useMemo(
    () => getPortfolioMetrics(state, currentPricesPaise),
    [state, currentPricesPaise],
  )

  function handleConfirmTrade(quantity: number): TradeResult {
    if (!ticket) {
      return { ok: false, error: 'Choose a simulated market to trade.' }
    }

    const pricePaise = currentPricesPaise[ticket.marketId]
    const result =
      ticket.side === 'BUY'
        ? buy(ticket.marketId, quantity, pricePaise, mode)
        : sell(ticket.marketId, quantity, pricePaise, mode)

    if (result.ok) {
      if (ticket.side === 'BUY') {
        showToast(
          `Bought ${quantity} × ${ticket.marketId} for ${formatINRPrecise(result.transaction.netPaise / 100)} virtual.`,
        )
      } else {
        showToast(
          `Sold ${quantity} × ${ticket.marketId} · ${formatINRPrecise(result.transaction.netPaise / 100)} credited (virtual).`,
        )
      }
      setTicket(null)
    }

    return result
  }

  return (
    <section aria-labelledby="investment-heading" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="gold-border relative overflow-hidden rounded-[26px] border border-gold/18 bg-[linear-gradient(128deg,#0b1c32_0%,#071321_55%,#081426_100%)] shadow-[0_30px_90px_-38px_rgba(0,0,0,0.92)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gold/[0.13] blur-[85px]" />
        <div className="pointer-events-none absolute -bottom-28 left-[18%] h-64 w-64 rounded-full bg-[#0a203f]/45 blur-[80px]" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-20 [mask-image:linear-gradient(130deg,black,transparent_58%)]" />

        <div className="relative p-5 sm:p-6 lg:p-7">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} />
              Dashboard
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/20 bg-champagne/[0.06] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-champagne/80">
              <ShieldCheck size={10} />
              <span className="hidden sm:inline">Simulated · not real market data</span>
              <span className="sm:hidden">Simulated market</span>
            </span>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_350px] lg:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                <TrendingUp size={13} className="text-gold/70" />
                Virtual markets · BSE & NSE
              </p>
              <h1
                id="investment-heading"
                className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]"
              >
                Two markets.{' '}
                <span className="gold-text font-display text-[1.06em] font-normal italic tracking-[-0.025em]">
                  Zero real risk.
                </span>
              </h1>
              <p className="mt-3 max-w-[560px] text-[11.5px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
                Start with {formatINRPrecise(100000)} in virtual cash, trade fictional BSE and
                NSE prices, and learn how markets move — without a real rupee, broker or
                exchange order. Fixed baselines:{' '}
                <span className="font-bold text-champagne/75">BSE ₹3,983.40</span> and{' '}
                <span className="font-bold text-champagne/75">NSE ₹2,347.00</span>.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/40">
                  <span className="h-1 w-1 rounded-full bg-emerald-300" />
                  0.10% simulated charge
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/40">
                  <Sparkles size={9} className="text-gold/60" />
                  BSE and NSE charts move independently
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-black/20 p-3.5 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/35">
                  Market engine
                </p>
                <span
                  className={clsx(
                    'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.1em]',
                    mode === 'live'
                      ? 'border-emerald-400/18 bg-emerald-400/[0.06] text-emerald-300/80'
                      : 'border-champagne/18 bg-champagne/[0.05] text-champagne/65',
                  )}
                >
                  <span
                    className={clsx(
                      'h-1 w-1 rounded-full',
                      mode === 'live'
                        ? 'animate-pulse bg-emerald-300'
                        : 'bg-champagne/70',
                    )}
                  />
                  {mode === 'live' ? 'Live simulation' : 'Static demo'}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-xl border border-white/[0.06] bg-black/25 p-1">
                {(
                  [
                    ['static', 'Static Demo'],
                    ['live', 'Live Simulation'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMode(value)}
                    aria-pressed={mode === value}
                    className={clsx(
                      'relative h-8 rounded-lg text-[9px] font-bold transition-colors',
                      mode === value
                        ? 'bg-gold/15 text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.14)]'
                        : 'text-silver/40 hover:text-silver/75',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <p className="mt-2.5 text-[8px] font-medium leading-relaxed text-silver/30">
                {mode === 'live'
                  ? 'Fictional prices tick every ~2.4 seconds around the fixed references. Nothing here is connected to a real exchange feed.'
                  : 'Charts end at the fixed reference values. Switching modes never changes your virtual wallet or holdings.'}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <WalletStrip metrics={metrics} />

      <div
        role="tablist"
        aria-label="Investment dashboard sections"
        className="mt-3 flex items-center gap-1 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#080f1b]/75 p-1"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          const count =
            tab.id === 'portfolio'
              ? metrics.holdings.length
              : tab.id === 'history'
                ? state.transactions.length
                : null
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`investment-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                'relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[10px] font-bold transition-colors sm:px-4',
                isActive
                  ? 'bg-gold/[0.12] text-champagne shadow-[inset_0_0_0_1px_rgba(243,210,122,0.14)]'
                  : 'text-silver/40 hover:bg-white/[0.035] hover:text-silver/75',
              )}
            >
              <Icon size={12} strokeWidth={1.9} />
              {tab.label}
              {count !== null ? (
                <span
                  className={clsx(
                    'rounded-full px-1.5 py-0.5 text-[7px] font-bold',
                    isActive ? 'bg-gold/15 text-champagne/75' : 'bg-white/[0.05] text-silver/35',
                  )}
                >
                  {count}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div
        id="investment-panel-markets"
        role="tabpanel"
        hidden={activeTab !== 'markets'}
        className="mt-3"
      >
        <div className="grid gap-2.5 xl:grid-cols-2">
          {MARKETS.map((market) => (
            <MarketCard
              key={market.id}
              market={market}
              mode={mode}
              currentPricePaise={currentPricesPaise[market.id]}
              cashPaise={state.cashPaise}
              holdingQuantity={state.holdings[market.id]?.quantity ?? 0}
              onBuy={() => setTicket({ side: 'BUY', marketId: market.id })}
              onSell={() => setTicket({ side: 'SELL', marketId: market.id })}
            />
          ))}
        </div>

        <div className="mt-2.5 flex flex-col gap-2 rounded-xl border border-gold/[0.1] bg-gold/[0.025] px-3.5 py-2.5 text-[8px] font-medium leading-relaxed text-silver/30 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Every order executes at the current fictional price. Charges are simulated at
            0.10%. Your wallet, holdings and order log persist in this browser.
          </p>
          <p className="shrink-0 font-bold uppercase tracking-[0.1em] text-champagne/35">
            ₹1,00,000 virtual grant
          </p>
        </div>
      </div>

      <div
        id="investment-panel-portfolio"
        role="tabpanel"
        hidden={activeTab !== 'portfolio'}
      >
        <PortfolioPanel
          state={state}
          metrics={metrics}
          currentPricesPaise={currentPricesPaise}
          onBrowseMarkets={() => setActiveTab('markets')}
          onViewHistory={() => setActiveTab('history')}
        />
      </div>

      <div
        id="investment-panel-history"
        role="tabpanel"
        hidden={activeTab !== 'history'}
      >
        <HistoryPanel
          transactions={state.transactions}
          onBrowseMarkets={() => setActiveTab('markets')}
        />
      </div>

      <footer className="mt-3 flex flex-col gap-2 border-t border-white/[0.045] pb-1 pt-4 text-[8px] font-medium leading-relaxed text-silver/22 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[660px]">
          MoneyLlama&apos;s BSE and NSE experience is a fictional educational simulation. It is
          not affiliated with, endorsed by, or connected to the Bombay Stock Exchange or
          National Stock Exchange. No real market data, money, payments, brokerage accounts or
          trades are involved.
        </p>
        <p className="shrink-0 uppercase tracking-[0.16em]">Simulated market · Phase 2</p>
      </footer>

      {ticket ? (
        <TradeModal
          open
          side={ticket.side}
          marketId={ticket.marketId}
          mode={mode}
          pricePaise={currentPricesPaise[ticket.marketId]}
          cashPaise={state.cashPaise}
          holding={state.holdings[ticket.marketId]}
          onClose={() => setTicket(null)}
          onConfirm={handleConfirmTrade}
        />
      ) : null}
    </section>
  )
}
