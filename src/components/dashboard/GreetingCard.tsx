import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { LogoMark } from '../ui/Logo'
import { getLongDate, formatINR } from '../../lib/format'

const LlamaScene = lazy(() =>
  import('../three/LlamaScene').then((module) => ({ default: module.LlamaScene })),
)

interface GreetingCardProps {
  name: string
  onStartChallenge: () => void
  challengeAwarded: boolean
  isDemo: boolean
}

export function GreetingCard({ name, onStartChallenge, challengeAwarded, isDemo }: GreetingCardProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="gold-border relative h-full min-h-[310px] overflow-hidden rounded-[24px] border border-white/[0.075] bg-[linear-gradient(125deg,#0a1a2e_0%,#071220_52%,#081427_100%)] shadow-[0_26px_80px_-34px_rgba(0,0,0,0.9)] sm:col-span-2 sm:min-h-[320px] lg:col-span-8 lg:min-h-[326px]"
      aria-labelledby="greeting-heading"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30 [mask-image:linear-gradient(90deg,black,transparent_62%)]" />
      <div className="pointer-events-none absolute -left-16 bottom-[-120px] h-[310px] w-[310px] rounded-full bg-gold/[0.055] blur-[80px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[48%] bg-[radial-gradient(circle_at_60%_48%,rgba(201,149,50,0.13),transparent_65%)]" />

      <div className="relative z-10 flex h-full min-h-[310px] flex-col p-5 sm:min-h-[320px] sm:p-6 lg:min-h-[326px] lg:p-7">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.035] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.13em] text-silver/45">
            <span className="h-1 w-1 rounded-full bg-champagne" />
            {getLongDate()}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.055] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.13em] text-champagne/70">
            {isDemo ? 'Demo profile' : 'Local account'}
          </span>
        </div>

        <div className="relative z-10 mt-5 max-w-[75%] sm:max-w-[60%] lg:mt-6 lg:max-w-[56%]">
          <h1
            id="greeting-heading"
            className="text-balance text-[27px] font-extrabold leading-[1.08] tracking-[-0.05em] text-white sm:text-[30px] lg:text-[35px]"
          >
            Hey {name}! <span className="text-silver/85">Ready to grow</span>{' '}
            <span className="gold-text font-display text-[1.12em] font-normal italic tracking-[-0.025em]">smarter?</span>
          </h1>
          <p className="mt-3 max-w-[315px] text-pretty text-[11.5px] font-medium leading-[1.65] text-silver/50 sm:text-[12px]">
            Small money moves add up. Your next lesson is waiting whenever you are.
          </p>
        </div>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={onStartChallenge}
            className="gold-button group inline-flex h-9 items-center gap-2 rounded-xl border border-champagne/25 px-3.5 text-[11px] font-extrabold text-[#171105]"
          >
            {challengeAwarded ? 'Challenge complete' : "Take today's challenge"}
            <ArrowDownRight size={13} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/[0.065] bg-white/[0.025] px-3 text-[10px] font-semibold text-silver/42">
            <Sparkles size={11} className="text-gold/60" />
            {isDemo ? `${formatINR(35000)} monthly income` : 'Saved in this browser'}
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-7 right-[-24px] z-0 h-[185px] w-[150px] opacity-95 [mask-image:linear-gradient(to_bottom,black_73%,transparent_100%)] sm:bottom-[-18px] sm:right-[-14px] sm:h-[295px] sm:w-[270px] lg:-bottom-6 lg:right-[-8px] lg:h-[330px] lg:w-[330px]">
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full"
        >
          <Suspense
            fallback={
              <div className="grid h-full w-full place-items-center">
                <LogoMark className="h-10 w-10 opacity-40" />
              </div>
            }
          >
            <LlamaScene variant="bust" className="h-full w-full" />
          </Suspense>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-5 hidden items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.18em] text-silver/20 lg:flex">
        Meet your golden companion <ArrowRight size={10} />
      </div>
    </motion.section>
  )
}
