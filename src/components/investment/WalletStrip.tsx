import { motion } from 'framer-motion'
import {
  Activity,
  PieChart,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react'
import clsx from 'clsx'
import {
  formatINRPrecise,
  formatSignedINRPrecise,
  formatSignedPercent,
} from '../../lib/format'
import type { PortfolioMetrics } from '../../lib/trading'

interface WalletStripProps {
  metrics: PortfolioMetrics
}

function toneClass(value: number): string {
  if (value > 0) return 'text-emerald-300'
  if (value < 0) return 'text-rose-300'
  return 'text-silver/70'
}

export function WalletStrip({ metrics }: WalletStripProps) {
  const pnlTone = toneClass(metrics.totalPnlPaise)
  const returnTone = toneClass(metrics.returnPct)
  const PnlIcon = metrics.totalPnlPaise >= 0 ? TrendingUp : TrendingDown

  const cards = [
    {
      label: 'Available cash',
      value: formatINRPrecise(metrics.cashPaise / 100),
      note: 'Virtual money · not withdrawable',
      icon: Wallet,
      tone: 'text-champagne',
      iconClass: 'border-gold/18 bg-gold/[0.08] text-champagne',
      badge: 'VIRTUAL',
      testId: 'wallet-cash',
    },
    {
      label: 'Portfolio value',
      value: formatINRPrecise(metrics.totalEquityPaise / 100),
      note: 'Cash + simulated holdings',
      icon: PieChart,
      tone: 'text-white',
      iconClass: 'border-white/[0.08] bg-white/[0.035] text-silver/70',
      testId: 'wallet-portfolio-value',
    },
    {
      label: 'Total invested',
      value: formatINRPrecise(metrics.investedPaise / 100),
      note: 'Cost of open positions',
      icon: Activity,
      tone: 'text-white',
      iconClass: 'border-white/[0.08] bg-white/[0.035] text-silver/70',
      testId: 'wallet-invested',
    },
    {
      label: 'Total profit / loss',
      value: formatSignedINRPrecise(metrics.totalPnlPaise / 100),
      note: 'Since the ₹1,00,000 grant',
      icon: PnlIcon,
      tone: pnlTone,
      iconClass:
        metrics.totalPnlPaise > 0
          ? 'border-emerald-400/18 bg-emerald-400/[0.07] text-emerald-300'
          : metrics.totalPnlPaise < 0
            ? 'border-rose-400/18 bg-rose-400/[0.07] text-rose-300'
            : 'border-white/[0.08] bg-white/[0.035] text-silver/60',
      testId: 'wallet-pnl',
    },
    {
      label: 'Overall return',
      value: formatSignedPercent(metrics.returnPct),
      note: 'On virtual capital',
      icon: metrics.returnPct >= 0 ? TrendingUp : TrendingDown,
      tone: returnTone,
      iconClass:
        metrics.returnPct > 0
          ? 'border-emerald-400/18 bg-emerald-400/[0.07] text-emerald-300'
          : metrics.returnPct < 0
            ? 'border-rose-400/18 bg-rose-400/[0.07] text-rose-300'
            : 'border-white/[0.08] bg-white/[0.035] text-silver/60',
      testId: 'wallet-return',
    },
  ]

  return (
    <section aria-labelledby="virtual-wallet-heading" className="mt-3">
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[8px] font-bold uppercase tracking-[0.19em] text-champagne/50">
            Virtual wallet
          </p>
          <h2
            id="virtual-wallet-heading"
            className="mt-0.5 text-[15px] font-extrabold tracking-[-0.03em] text-white"
          >
            Your simulated trading capital
          </h2>
        </div>
        <span className="rounded-full border border-gold/15 bg-gold/[0.05] px-2.5 py-1 text-[7.5px] font-bold uppercase tracking-[0.12em] text-champagne/55">
          Virtual money · ₹1,00,000 start
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
        {cards.map((card, index) => {
          const Icon = card.icon
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: index * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={clsx(
                'relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[linear-gradient(145deg,rgba(9,22,39,0.9),rgba(5,12,22,0.94))] p-3.5',
                index === cards.length - 1 && 'col-span-2 sm:col-span-1',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[7.5px] font-bold uppercase tracking-[0.13em] text-silver/35">
                  {card.label}
                </p>
                <span
                  className={clsx(
                    'grid h-6 w-6 shrink-0 place-items-center rounded-lg border',
                    card.iconClass,
                  )}
                >
                  <Icon size={11} strokeWidth={1.9} />
                </span>
              </div>
              <p
                data-testid={card.testId}
                className={clsx(
                  'mt-2 truncate text-[16px] font-extrabold leading-none tracking-[-0.04em] sm:text-[17px]',
                  card.tone,
                )}
              >
                {card.value}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                {card.badge ? (
                  <span className="rounded-full border border-gold/15 bg-gold/[0.055] px-1.5 py-0.5 text-[6.5px] font-bold uppercase tracking-[0.1em] text-champagne/55">
                    {card.badge}
                  </span>
                ) : null}
                <p className="truncate text-[7.5px] font-medium text-silver/25">
                  {card.note}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
