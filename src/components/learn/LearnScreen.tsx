import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GraduationCap,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../../app/AppContext'
import { getQuizLevel, QUIZ_LEVELS, QUIZ_TOTAL_POINTS, type QuizLevelId } from '../../data/quiz'
import {
  getQuizSummary,
  isQuizLevelUnlocked,
} from '../../lib/quizProgress'
import { formatPoints } from '../../lib/format'
import { LevelCard } from './LevelCard'
import { QuizSession } from './QuizSession'

interface LearnScreenProps {
  onExit: () => void
}

export function LearnScreen({ onExit }: LearnScreenProps) {
  const { points, quiz } = useApp()
  const [activeLevelId, setActiveLevelId] = useState<QuizLevelId | null>(null)
  const summary = getQuizSummary(quiz)
  const activeLevel = activeLevelId ? getQuizLevel(activeLevelId) : null
  const nextLevel = summary.nextLevelId ? getQuizLevel(summary.nextLevelId) : null

  function startLevel(levelId: QuizLevelId) {
    setActiveLevelId(levelId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function exitQuiz() {
    setActiveLevelId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (activeLevel) {
    return (
      <QuizSession
        key={activeLevel.id}
        level={activeLevel}
        onBack={exitQuiz}
        onStartNextLevel={startLevel}
      />
    )
  }

  return (
    <section aria-labelledby="learn-heading" className="relative">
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/18 bg-emerald-400/[0.055] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-emerald-300/80">
              <span className="h-1 w-1 rounded-full bg-emerald-300" />
              Phase 1 · Live
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_370px] lg:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                <GraduationCap size={13} className="text-gold/70" />
                Money school
              </p>
              <h1
                id="learn-heading"
                className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]"
              >
                Three levels.{' '}
                <span className="gold-text font-display text-[1.06em] font-normal italic tracking-[-0.025em]">
                  One sharper money mind.
                </span>
              </h1>
              <p className="mt-3 max-w-[520px] text-[11.5px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
                Twenty questions across budgeting, banking, investing and risk. Learn from instant
                feedback, earn Llama Points for first-time correct answers, and unlock the next
                level as you go.
              </p>

              <div className="mt-5 max-w-[480px]">
                <div className="flex items-center justify-between text-[9px] font-semibold">
                  <span className="text-silver/35">
                    {summary.masteredQuestions} of {summary.totalQuestions} concepts mastered
                  </span>
                  <span className="text-champagne/70">{summary.overallProgress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.065]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${summary.overallProgress}%` }}
                    transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4] shadow-[0_0_12px_rgba(243,210,122,0.3)]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                ['Total LP', formatPoints(points), 'coins'],
                ['Levels cleared', `${summary.levelsCompleted} / 3`, 'levels'],
                ['Quiz accuracy', `${summary.accuracy}%`, 'accuracy'],
              ].map(([label, value, key]) => (
                <div
                  key={key}
                  className="rounded-xl border border-white/[0.065] bg-white/[0.028] px-2.5 py-3 text-center backdrop-blur-sm"
                >
                  <p className="text-[17px] font-extrabold leading-none tracking-[-0.04em] text-white">
                    {value}
                  </p>
                  <p className="mt-1.5 text-[7px] font-bold uppercase tracking-[0.1em] text-silver/30">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-gold/[0.13] bg-gold/[0.035] p-3.5 sm:flex-row sm:items-center">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/18 bg-gold/[0.08] text-champagne">
              {nextLevel ? (
                <Trophy size={17} strokeWidth={1.8} />
              ) : (
                <Check size={17} strokeWidth={2.4} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-champagne/55">
                {nextLevel ? 'Available next' : 'Full path cleared'}
              </p>
              <p className="mt-0.5 text-[11.5px] font-bold text-white">
                {nextLevel
                  ? `${nextLevel.title} · ${nextLevel.subtitle}`
                  : 'Every level is complete. Review any level to keep improving.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 text-[8px] font-semibold text-silver/30 sm:inline-flex">
                <Sparkles size={10} className="text-gold/55" />
                {formatPoints(QUIZ_TOTAL_POINTS)} LP in the full path
              </span>
              <button
                type="button"
                onClick={() => {
                  if (nextLevel) startLevel(nextLevel.id)
                  else document.getElementById('quiz-levels')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="gold-button flex h-9 items-center gap-2 rounded-xl border border-champagne/25 px-3.5 text-[9.5px] font-extrabold text-[#171105]"
              >
                {nextLevel ? `Start ${nextLevel.title}` : 'Review levels'}
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <div id="quiz-levels" className="mt-4 scroll-mt-24">
        <div className="mb-2.5 flex items-end justify-between gap-3 px-1">
          <div>
            <p className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/45">
              Your learning path
            </p>
            <h2 className="mt-1 text-[18px] font-extrabold tracking-[-0.04em] text-white">
              Start where you are. Unlock what is next.
            </h2>
          </div>
          <p className="hidden text-right text-[8.5px] font-medium leading-relaxed text-silver/25 sm:block">
            Answer all questions in a level to complete it.
            <br />
            Locked levels open in order.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {QUIZ_LEVELS.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              progress={quiz.levels[level.id]}
              unlocked={isQuizLevelUnlocked(level.id, quiz)}
              isNext={summary.nextLevelId === level.id}
              onStart={() => startLevel(level.id)}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          {
            icon: Sparkles,
            title: 'Earn as you learn',
            copy: '10 LP, 20 LP, then 30 LP for every correct answer at each level.',
          },
          {
            icon: LockKeyhole,
            title: 'Unlock in order',
            copy: 'Finish every question in a level to complete it and open the next.',
          },
          {
            icon: ShieldCheck,
            title: 'Progress that stays',
            copy: 'Level records and points save automatically in this demo profile.',
          },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="flex items-start gap-2.5 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-3.5"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-gold/12 bg-gold/[0.055] text-champagne/70">
                <Icon size={14} strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-[10px] font-bold text-white">{item.title}</p>
                <p className="mt-0.5 text-[8.5px] font-medium leading-[1.6] text-silver/32">
                  {item.copy}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-3 flex items-start gap-2 px-1 text-[8px] font-medium leading-[1.6] text-silver/20">
        <ShieldCheck size={10} className="mt-0.5 shrink-0 text-gold/30" />
        MoneyLlama is an educational demo. Quiz rewards are illustrative Llama Points, not cash or
        real financial returns. No banking credentials are requested.
      </p>
    </section>
  )
}
