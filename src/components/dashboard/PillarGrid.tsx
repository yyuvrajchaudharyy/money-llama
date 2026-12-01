import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PILLARS, type PillarId } from '../../data/demo'
import { PILLAR_ICONS } from '../../lib/pillars'
import { formatINR, formatPoints } from '../../lib/format'

interface PillarGridProps {
  points: number
  levelsCompleted: number
  onSelect: (id: PillarId) => void
}

function getPillarStat(
  id: PillarId,
  points: number,
  levelsCompleted: number,
): { value: string; label: string } {
  switch (id) {
    case 'lesson':
      return { value: `${levelsCompleted} / 3`, label: 'levels complete' }
    case 'budget':
      return { value: formatINR(35000), label: 'monthly plan' }
    case 'investment':
      return { value: formatINR(100000), label: 'virtual cash' }
    case 'dream':
      return { value: formatPoints(points), label: 'Llama Points' }
  }
}

export function PillarGrid({ points, levelsCompleted, onSelect }: PillarGridProps) {
  return (
    <section aria-labelledby="pillars-heading" className="sm:col-span-2 lg:col-span-12">
      <div className="mb-3.5 flex items-end justify-between gap-4">
        <div>
          <p className="text-[8.5px] font-bold uppercase tracking-[0.21em] text-champagne/55">Quick access</p>
          <h2 id="pillars-heading" className="mt-1 text-[19px] font-extrabold tracking-[-0.04em] text-white sm:text-[21px]">
            Your four pillars.
          </h2>
        </div>
        <p className="hidden max-w-[250px] text-right text-[9.5px] font-medium leading-relaxed text-silver/32 md:block">
          A complete money toolkit, built one thoughtful chapter at a time.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
        {PILLARS.map((pillar, index) => {
          const Icon = PILLAR_ICONS[pillar.id]
          const stat = getPillarStat(pillar.id, points, levelsCompleted)
          const isLive =
            pillar.id === 'lesson' ||
            pillar.id === 'budget' ||
            pillar.id === 'investment' ||
            pillar.id === 'dream'
          return (
            <motion.button
              key={pillar.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.13 + index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelect(pillar.id)}
              className="group relative flex min-h-[174px] flex-col overflow-hidden rounded-[20px] border border-white/[0.065] bg-[linear-gradient(150deg,rgba(11,26,46,0.9),rgba(7,15,28,0.92))] p-3.5 text-left shadow-[0_18px_55px_-34px_rgba(0,0,0,0.8)] transition-colors duration-300 hover:border-gold/25 sm:min-h-[188px] sm:p-4"
              aria-label={
                isLive
                  ? `Open ${pillar.title}: ${pillar.description}`
                  : `Preview ${pillar.title}: ${pillar.description}`
              }
            >
              <div className="pointer-events-none absolute -right-8 -top-7 h-24 w-24 rounded-full bg-gold/[0.06] blur-2xl transition-all duration-500 group-hover:bg-gold/[0.12]" />
              <div className="pointer-events-none absolute -bottom-9 -right-3 opacity-[0.035] transition-opacity duration-500 group-hover:opacity-[0.07]">
                <Icon size={108} strokeWidth={1} />
              </div>

              <div className="relative flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-gold/15 bg-gold/[0.07] text-champagne shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <Icon size={15} strokeWidth={1.8} />
                </span>
                {isLive ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/18 bg-emerald-400/[0.055] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.09em] text-emerald-300/75">
                    <span className="h-1 w-1 rounded-full bg-emerald-300" />
                    Live
                  </span>
                ) : (
                  <span className="text-[8px] font-bold tracking-[0.12em] text-silver/25">
                    {pillar.index}
                  </span>
                )}
              </div>

              <div className="relative mt-3.5">
                <h3 className="text-[18px] font-extrabold tracking-[-0.04em] text-white sm:text-[20px]">
                  {pillar.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[10.5px] font-medium leading-[1.55] text-silver/42">
                  {pillar.description}
                </p>
              </div>

              <div className="relative mt-auto flex items-end justify-between border-t border-white/[0.05] pt-3">
                <div>
                  <p className="text-[13px] font-extrabold tracking-[-0.03em] text-champagne sm:text-[14px]">{stat.value}</p>
                  <p className="mt-0.5 text-[8.5px] font-medium text-silver/32">{stat.label}</p>
                </div>
                <span className="grid h-7 w-7 place-items-center rounded-full border border-white/[0.075] bg-white/[0.025] text-silver/40 transition-all group-hover:border-gold/25 group-hover:bg-gold/[0.08] group-hover:text-champagne">
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
