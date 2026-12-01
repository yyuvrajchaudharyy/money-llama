import { ArrowUpRight, ChevronRight, Flame, Gift, House, Sparkles } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { GoldCoin } from '../ui/GoldCoin'
import { Avatar } from '../ui/Avatar'
import { PILLAR_ICONS } from '../../lib/pillars'
import { PILLARS, STREAK_DAYS, type PillarId } from '../../data/demo'
import { formatPoints } from '../../lib/format'

interface SidebarProps {
  name: string
  points: number
  streak: number
  challengeAwarded: boolean
  isDemo: boolean
  activeSection: 'home' | 'lesson' | 'budget' | 'investment' | 'dream'
  onHome: () => void
  onLesson: () => void
  onBudget: () => void
  onInvest: () => void
  onDream: () => void
  onPreview: (id: PillarId) => void
  onProfile: () => void
  onRewards: () => void
}

export function Sidebar({
  name,
  points,
  streak,
  challengeAwarded,
  isDemo,
  activeSection,
  onHome,
  onLesson,
  onBudget,
  onInvest,
  onDream,
  onPreview,
  onProfile,
  onRewards,
}: SidebarProps) {
  const streakDays = isDemo
    ? STREAK_DAYS
    : STREAK_DAYS.map((day) => ({ ...day, done: false }))

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-white/[0.055] bg-[#060b14]/88 px-4 backdrop-blur-2xl lg:flex">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-20 h-64 w-64 rounded-full bg-gold/[0.04] blur-[90px]" />
        <div className="absolute inset-0 dot-grid opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_35%)]" />
      </div>

      <div className="relative flex h-[78px] shrink-0 items-center px-2">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-xl"
          aria-label="Back to dashboard top"
        >
          <Logo />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 overflow-y-auto pb-4">
        <p className="mb-2 px-3 text-[8.5px] font-bold uppercase tracking-[0.22em] text-silver/30">Your space</p>
        <nav aria-label="Main dashboard navigation" className="space-y-1">
          <button
            type="button"
            onClick={onHome}
            aria-current={activeSection === 'home' ? 'page' : undefined}
            className={
              activeSection === 'home'
                ? 'group flex h-10 w-full items-center gap-3 rounded-xl border border-gold/15 bg-gold/[0.08] px-3 text-left text-[11.5px] font-bold text-white'
                : 'group flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[11.5px] font-semibold text-silver/60 transition-colors hover:bg-white/[0.035] hover:text-white'
            }
          >
            <House size={15} className="text-champagne" strokeWidth={1.9} />
            Overview
            {activeSection === 'home' ? (
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_8px_1px_rgba(243,210,122,0.6)]" />
            ) : null}
          </button>

          {PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id]
            const isLive =
              pillar.id === 'lesson' ||
              pillar.id === 'budget' ||
              pillar.id === 'investment' ||
              pillar.id === 'dream'
            const isActive =
              (pillar.id === 'lesson' && activeSection === 'lesson') ||
              (pillar.id === 'budget' && activeSection === 'budget') ||
              (pillar.id === 'investment' && activeSection === 'investment') ||
              (pillar.id === 'dream' && activeSection === 'dream')
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={
                  pillar.id === 'lesson'
                    ? onLesson
                    : pillar.id === 'budget'
                      ? onBudget
                      : pillar.id === 'investment'
                        ? onInvest
                        : pillar.id === 'dream'
                          ? onDream
                          : () => onPreview(pillar.id)
                }
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'group flex h-10 w-full items-center gap-3 rounded-xl border border-gold/15 bg-gold/[0.08] px-3 text-left text-[11.5px] font-bold text-white'
                    : 'group flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[11.5px] font-semibold text-silver/60 transition-colors hover:bg-white/[0.035] hover:text-white'
                }
              >
                <Icon
                  size={15}
                  strokeWidth={1.8}
                  className={
                    isActive
                      ? 'text-champagne'
                      : 'text-silver/40 transition-colors group-hover:text-champagne'
                  }
                />
                {pillar.title}
                <span className="ml-auto flex items-center gap-1.5">
                  {isLive ? (
                    <span className="rounded-full border border-emerald-400/18 bg-emerald-400/[0.055] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.09em] text-emerald-300/75">
                      Live
                    </span>
                  ) : (
                    <span className="rounded-full border border-white/[0.055] px-1.5 py-0.5 text-[7.5px] font-bold uppercase tracking-[0.1em] text-silver/25">
                      Soon
                    </span>
                  )}
                  <ChevronRight size={12} className="text-silver/20 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            )
          })}
        </nav>

        <div className="mx-3 my-5 soft-divider" />

        <button
          type="button"
          onClick={onRewards}
          aria-label="Open Llama Points rewards vault"
          className="group mx-1 block w-[calc(100%-0.5rem)] overflow-hidden rounded-2xl border border-gold/[0.12] bg-[linear-gradient(145deg,rgba(201,149,50,0.09),rgba(7,18,35,0.78)_58%)] p-3.5 text-left transition-colors hover:border-gold/25"
        >
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/60">
              <Gift size={10} className="text-champagne/70" />
              Llama Points
            </p>
            <GoldCoin size={23} />
          </div>
          <p className="mt-2 text-[24px] font-extrabold tracking-[-0.05em] text-white">{formatPoints(points)}</p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold to-champagne transition-[width] duration-700"
              style={{ width: `${Math.min((points / 1500) * 100, 100)}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[8.5px] font-medium text-silver/35">
              {points >= 1500 ? 'Next tier unlocked' : `${formatPoints(1500 - points)} points to the next tier`}
            </p>
            <span className="inline-flex items-center gap-0.5 text-[7.5px] font-bold text-champagne/55 transition-colors group-hover:text-champagne">
              Vault
              <ChevronRight size={10} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </button>


        <div className="mx-1 mt-3 rounded-2xl border border-white/[0.055] bg-white/[0.025] p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gold/[0.08] text-champagne">
                <Flame size={14} />
              </span>
              <div>
                <p className="text-[10px] font-bold text-white">{streak}-day streak</p>
                <p className="text-[8px] font-medium text-silver/35">
                  {challengeAwarded ? 'Today is complete' : 'Keep the fire alive'}
                </p>
              </div>
            </div>
            <Sparkles size={13} className="text-gold/55" />
          </div>
          <div className="mt-3 flex items-center justify-between gap-1">
            {streakDays.map((day, index) => (
              <span key={`${day.label}-${index}`} className="flex flex-1 flex-col items-center gap-1">
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full text-[7px] font-bold ${
                    day.done
                      ? 'bg-gradient-to-br from-champagne to-gold text-[#171105]'
                      : 'border border-white/[0.08] bg-white/[0.025] text-silver/25'
                  }`}
                >
                  {day.done ? '✓' : ''}
                </span>
                <span className={`text-[7px] font-semibold ${day.done ? 'text-champagne/55' : 'text-silver/20'}`}>
                  {day.label}
                </span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onLesson}
          className="mx-1 mt-3 flex w-[calc(100%-0.5rem)] items-center justify-between rounded-xl border border-white/[0.045] px-3 py-2.5 text-left text-[9px] font-semibold text-silver/35 transition-colors hover:border-gold/15 hover:text-silver/65"
        >
          Continue the journey
          <ArrowUpRight size={12} />
        </button>
      </div>

      <div className="relative shrink-0 border-t border-white/[0.055] py-4">
        <button
          type="button"
          onClick={onProfile}
          className="group flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/[0.04]"
          aria-label="Open profile"
        >
          <Avatar name={name} size="md" showStatus />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[11px] font-bold text-white">{name}</span>
            <span className="block truncate text-[8.5px] font-medium text-silver/35">
              {isDemo ? 'Demo learner · Gold tier' : 'Local account · Saved in browser'}
            </span>
          </span>
          <ChevronRight size={14} className="text-silver/25 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="mt-3 px-2 text-[7.5px] font-medium uppercase tracking-[0.14em] text-silver/20">
          Phase 1 · Foundation
        </p>
      </div>
    </aside>
  )
}
