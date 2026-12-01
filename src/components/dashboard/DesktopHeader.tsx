import { ShieldCheck } from 'lucide-react'
import { LogoMark } from '../ui/Logo'
import { Avatar } from '../ui/Avatar'
import { GoldCoin } from '../ui/GoldCoin'
import { getLongDate, formatPoints } from '../../lib/format'

interface DesktopHeaderProps {
  name: string
  points: number
  section: 'home' | 'learn' | 'budget' | 'investment' | 'dream'
  onProfile: () => void
  onRewards: () => void
}

export function DesktopHeader({
  name,
  points,
  section,
  onProfile,
  onRewards,
}: DesktopHeaderProps) {
  const title =
    section === 'learn'
      ? 'Learn'
      : section === 'budget'
        ? 'Budget'
        : section === 'investment'
          ? 'Investment'
          : section === 'dream'
            ? 'Dream Mode'
            : 'Overview'
  const subtitle =
    section === 'learn'
      ? 'Three levels · 380 LP available'
      : section === 'budget'
        ? 'Monthly & weekly plans · illustrative local data'
        : section === 'investment'
          ? 'Simulated BSE & NSE · ₹1,00,000 virtual cash'
          : section === 'dream'
            ? 'Aspirations into plans · illustrative local data'
            : getLongDate()

  return (
    <header className="sticky top-0 z-30 hidden h-[74px] items-center justify-between border-b border-white/[0.05] bg-[#05070d]/76 px-6 backdrop-blur-xl lg:flex xl:px-8">
      <div className="flex items-baseline gap-3">
        <LogoMark className="h-5 w-5 shrink-0" />
        <h2 className="text-[15px] font-extrabold tracking-[-0.03em] text-white">
          {title}
        </h2>
        <span className="h-3.5 w-px bg-white/10" />
        <p className="text-[10.5px] font-medium text-silver/40">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/[0.055] bg-white/[0.025] px-3 text-[9px] font-semibold text-silver/45">
          <ShieldCheck size={12} className="text-gold/65" />
          Safe, simulated space
        </span>
        <button
          type="button"
          onClick={onRewards}
          aria-label="Open Llama Points rewards vault"
          className="inline-flex h-8 items-center gap-2 rounded-full border border-gold/[0.13] bg-gold/[0.055] px-3 transition-colors hover:border-gold/30 hover:bg-gold/[0.09]"
        >
          <GoldCoin size={18} />
          <span className="text-[10.5px] font-extrabold text-white">{formatPoints(points)} LP</span>
          <span className="text-[7px] font-bold uppercase tracking-[0.08em] text-champagne/50">
            Vault
          </span>
        </button>
        <button
          type="button"
          onClick={onProfile}
          className="ml-1 flex items-center gap-2 rounded-full border border-transparent py-1 pl-1 pr-2 text-left transition-colors hover:border-white/[0.07] hover:bg-white/[0.025]"
          aria-label="Open profile"
        >
          <Avatar name={name} size="sm" showStatus />
          <span className="text-[10.5px] font-bold text-white">{name}</span>
        </button>
        <LogoMark className="h-7 w-7 shrink-0 ml-2" />
      </div>
    </header>
  )
}
