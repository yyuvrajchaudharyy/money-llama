import { Flame, LineChart, Target, Wallet } from 'lucide-react'
import { DEMO_USER, DREAM } from '../../data/demo'
import { formatINR } from '../../lib/format'

const metrics = [
  {
    label: 'Monthly income',
    value: formatINR(DEMO_USER.monthlyIncome),
    icon: Wallet,
  },
  {
    label: 'Practice portfolio',
    value: formatINR(DEMO_USER.virtualBalance),
    icon: LineChart,
  },
  {
    label: 'Dream target',
    value: formatINR(DREAM.target),
    icon: Target,
  },
  {
    label: 'Best streak',
    value: `${DEMO_USER.bestStreak} days`,
    icon: Flame,
  },
]

export function DemoSnapshot() {
  return (
    <section
      aria-labelledby="snapshot-heading"
      className="relative mt-3 overflow-hidden rounded-[20px] border border-white/[0.055] bg-[linear-gradient(120deg,rgba(8,21,38,0.82),rgba(5,12,22,0.9))]"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-10 [mask-image:linear-gradient(90deg,black,transparent_55%)]" />
      <div className="relative grid grid-cols-2 sm:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.label}
              className={`flex items-center gap-2.5 p-3.5 sm:p-4 ${
                index % 2 === 0 ? 'border-r border-white/[0.045]' : ''
              } ${index < 2 ? 'border-b border-white/[0.045] sm:border-b-0' : ''} ${
                index === 1 ? 'sm:border-r' : ''
              } ${index === 2 ? 'sm:border-r' : ''}`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-gold/12 bg-gold/[0.055] text-champagne/75">
                <Icon size={13} strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[8px] font-bold uppercase tracking-[0.12em] text-silver/30">
                  {metric.label}
                </p>
                <p className="mt-1 text-[13px] font-extrabold tracking-[-0.025em] text-white">{metric.value}</p>
              </div>
            </div>
          )
        })}
      </div>
      <div className="relative border-t border-white/[0.045] px-3.5 py-2 text-[8px] font-medium text-silver/25">
        <span id="snapshot-heading" className="mr-2 font-bold uppercase tracking-[0.13em] text-champagne/30">
          Demo snapshot
        </span>
        A complete illustration of Aarav’s starting point. No real balances are connected.
      </div>
    </section>
  )
}
