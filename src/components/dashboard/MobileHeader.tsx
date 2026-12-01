import { Flame } from 'lucide-react'
import { Avatar } from '../ui/Avatar'
import { GoldCoin } from '../ui/GoldCoin'
import { Logo, LogoMark } from '../ui/Logo'
import { formatPoints } from '../../lib/format'

interface MobileHeaderProps {
  name: string
  points: number
  streak: number
  onProfile: () => void
  onRewards: () => void
}

export function MobileHeader({
  name,
  points,
  streak,
  onProfile,
  onRewards,
}: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex min-h-[66px] items-center justify-between border-b border-white/[0.05] bg-[#05070d]/82 px-4 pt-safe backdrop-blur-xl lg:hidden">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="rounded-lg"
        aria-label="Back to dashboard top"
      >
        <Logo compact markClassName="h-[30px] w-[30px]" />
      </button>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRewards}
          aria-label="Open Llama Points rewards vault"
          className="flex h-8 items-center gap-1.5 rounded-full border border-gold/[0.14] bg-gold/[0.055] px-2 transition-colors hover:border-gold/30"
        >
          <GoldCoin size={17} />
          <span className="text-[10px] font-extrabold text-white">{formatPoints(points)}</span>
          <span className="text-[7px] font-bold uppercase tracking-[0.06em] text-champagne/50">LP</span>
        </button>
        <div className="flex h-8 items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.03] px-2">
          <Flame size={13} className="text-champagne" />
          <span className="text-[10px] font-bold text-white">{streak}</span>
        </div>
        <button
          type="button"
          onClick={onProfile}
          aria-label="Open profile"
          className="ml-0.5 rounded-full"
        >
          <Avatar name={name} size="sm" />
        </button>
        <LogoMark className="h-8 w-8 shrink-0 ml-2" />
      </div>
    </header>
  )
}
