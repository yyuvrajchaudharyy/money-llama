import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Gift,
  LineChart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
} from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { AuthModal, type AuthMode } from '../components/auth/AuthModal'
import { Button } from '../components/ui/Buttons'
import { GoldCoin } from '../components/ui/GoldCoin'
import { Logo, LogoMark } from '../components/ui/Logo'
import { ProgressRing } from '../components/ui/ProgressRing'
import { useApp } from '../app/AppContext'
import { DREAM } from '../data/demo'
import { formatINR } from '../lib/format'

const LlamaScene = lazy(() =>
  import('../components/three/LlamaScene').then((module) => ({ default: module.LlamaScene })),
)

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
}

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const pillarNotes = [
  {
    title: 'Lesson',
    copy: 'Money, made simple.',
    icon: BookOpen,
  },
  {
    title: 'Budget',
    copy: 'Practice without risk.',
    icon: LineChart,
  },
  {
    title: 'Investment',
    copy: 'Turn dreams into plans.',
    icon: Target,
  },
  {
    title: 'Dream Mode',
    copy: 'Make progress pay.',
    icon: Gift,
  },
]

export function WelcomeScreen() {
  const { enterDemo } = useApp()
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const reducedMotion = useReducedMotion()

  function openAuth(mode: AuthMode) {
    setAuthMode(mode)
    setAuthOpen(true)
  }

  return (
    <div className="peaceful-grain relative min-h-svh overflow-hidden bg-ink text-white" id="top">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_650px_at_72%_8%,rgba(201,149,50,0.11),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(760px_540px_at_8%_78%,rgba(7,24,50,0.82),transparent_72%)]" />
        <div className="subtle-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <motion.div
          className="absolute -right-28 top-24 h-[460px] w-[460px] rounded-full bg-gold/[0.08] blur-[130px]"
          animate={reducedMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute left-[43%] top-[18%] h-[55%] w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        <div className="absolute -bottom-24 left-[12%] h-[280px] w-[360px] rounded-full bg-[#0a203f]/45 blur-[100px]" />
        <div className="absolute left-[9%] top-[21%] h-1 w-1 rounded-full bg-champagne shadow-[0_0_16px_4px_rgba(243,210,122,0.55)]" />
        <div className="absolute right-[28%] top-[14%] h-0.5 w-0.5 rounded-full bg-champagne/70 shadow-[0_0_12px_3px_rgba(243,210,122,0.4)]" />
      </div>

      <header className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pb-2 pt-5 sm:px-8 lg:px-12 lg:pt-7">
        <a href="#top" className="rounded-xl" aria-label="MoneyLlama home">
          <span className="inline-flex sm:hidden">
            <Logo compact />
          </span>
          <span className="hidden sm:inline-flex">
            <Logo />
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openAuth('login')}
            className="h-9 px-2.5 text-[11.5px] font-semibold text-silver hover:text-white sm:px-4 sm:text-xs"
          >
            Log in
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => openAuth('signup')}
            className="h-9 rounded-full border-white/12 px-3.5 text-[11.5px] font-bold sm:px-4 sm:text-xs"
            trailing={<ArrowRight size={13} />}
          >
            Sign up
          </Button>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto grid w-full max-w-[1440px] items-center gap-2 px-5 pb-4 pt-6 sm:px-8 lg:min-h-[660px] lg:grid-cols-[1.04fr_0.96fr] lg:gap-6 lg:px-12 lg:pb-3 lg:pt-2">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-20 mx-auto w-full max-w-[590px] lg:mx-0 lg:pb-4"
          >
            <motion.div variants={rise} className="mb-6 flex sm:mb-7">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/20 bg-gold/[0.055] py-1.5 pl-2 pr-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-champagne/90 backdrop-blur-sm sm:text-[10px]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15">
                  <Sparkles size={11} strokeWidth={2} />
                </span>
                Financial literacy, reimagined
              </span>
            </motion.div>

            <motion.h1
              variants={rise}
              className="text-balance text-[clamp(3rem,8.8vw,5.75rem)] font-extrabold leading-[0.94] tracking-[-0.067em]"
            >
              <span className="block">Your money.</span>
              <span className="block">Your goals.</span>
              <span className="gold-text font-display block pr-2 text-[1.045em] font-normal italic leading-[1.02] tracking-[-0.04em]">
                Your future.
              </span>
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-6 max-w-[470px] text-pretty text-[14px] font-medium leading-[1.75] text-silver sm:mt-7 sm:text-[15px] lg:mt-7"
            >
              The premium money playground for young India. Learn the rules, test big
              decisions, and turn your dreams into a plan — without risking a single rupee.
            </motion.p>

            <motion.div
              variants={rise}
              className="mt-7 flex w-full flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center"
            >
              <Button
                size="lg"
                onClick={enterDemo}
                trailing={<ArrowRight size={16} strokeWidth={2.3} />}
                className="h-[50px] w-full rounded-[15px] sm:h-[52px] sm:w-auto sm:min-w-[174px]"
              >
                Get started
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => openAuth('login')}
                leading={<LockKeyhole size={14} strokeWidth={1.8} className="text-silver/70" />}
                className="h-[50px] w-full rounded-[15px] border-white/[0.09] bg-white/[0.025] text-[12.5px] sm:h-[52px] sm:w-auto"
              >
                Log in
              </Button>
            </motion.div>

            <motion.div
              variants={rise}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] font-semibold text-silver/50 sm:mt-6"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-gold/70" />
                100% simulated
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span className="inline-flex items-center gap-1.5">
                <Timer size={13} className="text-gold/70" />
                Lesson in 5-minute bites
              </span>
              <span className="h-3 w-px bg-white/10" />
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-gold/70" />
                Earn as you grow
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto h-[390px] w-full max-w-[560px] sm:h-[460px] lg:h-[625px] lg:max-w-none"
          >
            <div className="hero-vignette pointer-events-none absolute inset-0 rounded-[50%]" aria-hidden="true" />
            <div className="absolute left-1/2 top-[49%] h-[62%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,149,50,0.18),rgba(201,149,50,0.03)_52%,transparent_72%)] blur-2xl" />
            <div className="absolute left-1/2 top-[7%] h-[82%] w-[64%] -translate-x-1/2 rounded-t-[999px] border border-gold/[0.11] [mask-image:linear-gradient(to_bottom,black,transparent_94%)]" />
            <div className="absolute left-1/2 top-[9%] h-[80%] w-[72%] -translate-x-1/2 rounded-t-[999px] border border-white/[0.025] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />

            <Suspense
              fallback={
                <div className="absolute inset-0 z-10 grid place-items-center">
                  <div className="relative grid h-36 w-36 place-items-center">
                    <span className="absolute inset-0 animate-ping rounded-full border border-gold/20 [animation-duration:3s]" />
                    <span className="absolute inset-4 rounded-full border border-gold/15" />
                    <LogoMark className="h-12 w-12 opacity-70" />
                  </div>
                </div>
              }
            >
              <LlamaScene className="absolute inset-0 z-10 h-full w-full drop-shadow-[0_35px_80px_rgba(201,149,50,0.12)]" />
            </Suspense>

            <motion.div
              initial={{ opacity: 0, x: -12, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-[20%] z-20 sm:left-4 lg:left-0"
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                className="gold-border flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[#081323]/80 px-3 py-2.5 shadow-[0_16px_50px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:gap-3 sm:px-3.5"
              >
                <GoldCoin size={31} />
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/50">Llama Points</p>
                  <p className="mt-0.5 text-[13px] font-extrabold tracking-[-0.03em] text-white">1,250</p>
                </div>
                <span className="ml-0.5 rounded-full bg-gold/10 px-2 py-1 text-[8px] font-bold text-champagne">+50</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12, y: -8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.94, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-[12%] z-20 sm:right-4 lg:right-1"
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="rounded-2xl border border-white/[0.07] bg-[#081322]/75 px-3 py-2.5 text-center backdrop-blur-xl"
              >
                <div className="flex items-center justify-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_8px_1px_rgba(243,210,122,0.5)]" />
                  <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/55">Streak</p>
                </div>
                <p className="mt-1 text-[15px] font-extrabold text-white">
                  7 <span className="text-[9px] font-semibold text-silver/45">days</span>
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[1%] left-0 z-20 sm:bottom-[5%] sm:left-4 lg:bottom-[4%] lg:left-3"
            >
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="gold-border flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#081323]/88 p-2.5 pr-4 shadow-[0_18px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:gap-3.5 sm:p-3 sm:pr-4"
              >
                <ProgressRing value={25} size={56} strokeWidth={4}>
                  <span className="font-display text-[16px] italic text-champagne">25%</span>
                </ProgressRing>
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-silver/45">Dream in motion</p>
                  <p className="mt-1 text-[11.5px] font-bold tracking-[-0.01em] text-white">{DREAM.title}</p>
                  <p className="mt-0.5 text-[9px] font-medium text-silver/50">
                    {formatINR(DREAM.saved)} of {formatINR(DREAM.target)}
                  </p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute bottom-[1%] right-0 z-20 hidden rounded-full border border-white/[0.06] bg-black/25 px-3 py-2 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-silver/40 backdrop-blur-md sm:block sm:bottom-[5%] sm:right-3"
            >
              Meet your golden companion
            </motion.div>
          </motion.div>
        </section>

        <section
          id="experience"
          className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-4 sm:px-8 sm:pb-12 lg:px-12 lg:pt-0"
        >
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-champagne/55">Four ways to grow</p>
              <h2 className="mt-1.5 text-[20px] font-extrabold tracking-[-0.04em] text-white sm:text-[23px]">
                One home for your money journey.
              </h2>
            </div>
            <p className="hidden max-w-[230px] text-right text-[10.5px] leading-relaxed text-silver/40 md:block">
              Built for real life, not textbooks. Everything in one calm, guided space.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {pillarNotes.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.065] bg-white/[0.025] p-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-gold/20 hover:bg-gold/[0.035] sm:p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-gold/15 bg-gold/[0.06] text-champagne">
                      <Icon size={15} strokeWidth={1.7} />
                    </span>
                    <span className="text-[8px] font-bold tracking-[0.12em] text-silver/25">0{index + 1}</span>
                  </div>
                  <p className="mt-4 text-[13px] font-bold tracking-[-0.01em] text-white">{pillar.title}</p>
                  <p className="mt-0.5 text-[10.5px] font-medium text-silver/45">{pillar.copy}</p>
                  <div className="absolute -bottom-5 -right-4 h-14 w-14 rounded-full bg-gold/[0.035] blur-2xl transition-opacity group-hover:opacity-100" />
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.045] px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 text-[10px] leading-relaxed text-silver/35 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck size={13} className="shrink-0 text-gold/45" />
            <p>
              MoneyLlama is a financial literacy demo. Not a bank, broker or financial adviser.
              All returns shown are illustrative.
            </p>
          </div>
          <p className="shrink-0">© 2026 MoneyLlama · Made for India</p>
        </div>
      </footer>

      <AuthModal open={authOpen} mode={authMode} onClose={() => setAuthOpen(false)} />
    </div>
  )
}
