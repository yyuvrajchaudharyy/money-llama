import { motion, useReducedMotion } from 'framer-motion'
import { House } from 'lucide-react'
import clsx from 'clsx'
import { PILLARS, type PillarId } from '../../data/demo'
import { PILLAR_ICONS } from '../../lib/pillars'

export type DashboardTab = 'home' | PillarId

interface BottomNavProps {
  activeTab: DashboardTab
  onSelect: (tab: DashboardTab) => void
}

const navItems: Array<{ id: DashboardTab; label: string; icon: typeof House }> = [
  { id: 'home', label: 'Home', icon: House },
  ...PILLARS.map((pillar) => ({
    id: pillar.id as PillarId,
    label: pillar.title,
    icon: PILLAR_ICONS[pillar.id],
  })),
]

export function BottomNav({ activeTab, onSelect }: BottomNavProps) {
  const reducedMotion = useReducedMotion()

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.055] bg-[#060b14]/92 px-2 pb-safe pt-1.5 backdrop-blur-2xl lg:hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 -top-8 h-8 bg-gradient-to-t from-[#05070d] to-transparent" />
      <div className="relative mx-auto grid max-w-md grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="group relative flex h-[52px] flex-col items-center justify-center gap-1"
            >
              {isActive && !reducedMotion ? (
                <motion.span
                  layoutId="mobile-nav-glow"
                  className="absolute inset-x-2 inset-y-1 rounded-xl border border-gold/[0.13] bg-gold/[0.065]"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              ) : null}
              {isActive && reducedMotion ? (
                <span className="absolute inset-x-2 inset-y-1 rounded-xl border border-gold/[0.13] bg-gold/[0.065]" />
              ) : null}
              <Icon
                size={18}
                strokeWidth={isActive ? 2 : 1.65}
                className={clsx(
                  'relative z-10 transition-colors',
                  isActive ? 'text-champagne' : 'text-silver/45 group-hover:text-silver',
                )}
              />
              <span
                className={clsx(
                  'relative z-10 text-[8.5px] font-bold tracking-[-0.01em] transition-colors',
                  isActive ? 'text-champagne' : 'text-silver/40',
                )}
              >
                {item.label}
              </span>
              {isActive ? (
                <span className="absolute -top-[6px] h-[2px] w-5 rounded-full bg-gradient-to-r from-transparent via-champagne to-transparent" />
              ) : null}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
