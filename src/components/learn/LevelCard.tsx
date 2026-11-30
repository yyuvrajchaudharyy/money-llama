import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  LockKeyhole,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import clsx from 'clsx'
import { getQuizLevel, type QuizLevel } from '../../data/quiz'
import type { QuizLevelProgress } from '../../lib/quizProgress'
import { formatPoints } from '../../lib/format'

interface LevelCardProps {
  level: QuizLevel
  progress: QuizLevelProgress
  unlocked: boolean
  isNext: boolean
  onStart: () => void
}

export function LevelCard({ level, progress, unlocked, isNext, onStart }: LevelCardProps) {
  const completed = progress.completed
  const mastery = Math.round(
    (progress.awardedQuestionIds.length / level.questions.length) * 100,
  )
  const previousLevel = level.unlockAfter ? getQuizLevel(level.unlockAfter) : null

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        'relative flex flex-col overflow-hidden rounded-[24px] border p-5 shadow-[0_22px_70px_-40px_rgba(0,0,0,0.9)]',
        completed
          ? 'border-gold/28 bg-[linear-gradient(150deg,rgba(22,38,52,0.94),rgba(8,18,31,0.96))]'
          : unlocked
            ? isNext
              ? 'border-gold/28 bg-[linear-gradient(150deg,rgba(20,36,58,0.96),rgba(7,15,28,0.96))]'
              : 'border-white/[0.08] bg-[linear-gradient(150deg,rgba(11,26,46,0.9),rgba(7,15,28,0.94))]'
            : 'border-white/[0.045] bg-[linear-gradient(150deg,rgba(8,16,29,0.82),rgba(6,12,22,0.9))]',
      )}
      aria-labelledby={`quiz-level-${level.id}-heading`}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gold/[0.075] blur-[46px]" />
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.12] [mask-image:linear-gradient(145deg,black,transparent_52%)]" />
      {isNext && unlocked && !completed ? (
        <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-champagne/80 to-transparent" />
      ) : null}

      <div className="relative flex items-center justify-between gap-2">
        <span className="font-display text-[22px] italic leading-none text-champagne/45">
          {level.index}
        </span>
        {completed ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-300/85">
            <CheckCircle2 size={10} strokeWidth={2.2} />
            Completed
          </span>
        ) : unlocked ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.07] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-champagne/80">
            <Sparkles size={10} strokeWidth={2.2} />
            {isNext ? 'Up next' : 'Ready'}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-silver/35">
            <LockKeyhole size={10} strokeWidth={2.2} />
            Locked
          </span>
        )}
      </div>

      <div className="relative mt-4">
        <h3
          id={`quiz-level-${level.id}-heading`}
          className={clsx(
            'text-[25px] font-extrabold leading-none tracking-[-0.05em]',
            unlocked ? 'text-white' : 'text-silver/55',
          )}
        >
          {level.title}
        </h3>
        <p className="font-display mt-1.5 text-[16px] italic leading-tight text-champagne/70">
          {level.subtitle}
        </p>
        <p className="mt-2.5 text-[10.5px] font-medium leading-[1.65] text-silver/42">
          {level.description}
        </p>
      </div>

      <div className="relative mt-4 grid grid-cols-3 divide-x divide-white/[0.055] rounded-xl border border-white/[0.055] bg-black/15 py-2.5">
        {[
          [`${level.questions.length}`, 'questions'],
          [`${level.pointsPerCorrect} LP`, 'per correct'],
          [`${level.maxPoints} LP`, 'max reward'],
        ].map(([value, label]) => (
          <div key={label} className="px-2 text-center">
            <p className="text-[12px] font-extrabold tracking-[-0.02em] text-white/90">{value}</p>
            <p className="mt-0.5 text-[7.5px] font-semibold uppercase tracking-[0.09em] text-silver/28">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-4">
        <div className="flex items-center justify-between gap-2 text-[8.5px] font-semibold">
          <span className="text-silver/30">
            {completed
              ? `Best score ${progress.bestCorrect} of ${level.questions.length}`
              : unlocked
                ? 'Not started yet'
                : 'Finish the level before this one'}
          </span>
          <span className={unlocked ? 'text-champagne/70' : 'text-silver/25'}>
            {progress.earnedPoints > 0
              ? `${formatPoints(progress.earnedPoints)} / ${level.maxPoints} LP`
              : `${mastery}% mastery`}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(mastery, completed ? 4 : 0)}%` }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className={clsx(
              'h-full rounded-full',
              unlocked
                ? 'bg-gradient-to-r from-gold via-champagne to-[#FFF1C4]'
                : 'bg-silver/15',
            )}
          />
        </div>
      </div>

      <div className="relative mt-auto pt-5">
        {unlocked ? (
          <button
            type="button"
            onClick={onStart}
            className={clsx(
              'group flex h-11 w-full items-center justify-between gap-2 rounded-xl px-4 text-[11px] font-extrabold transition-all active:scale-[0.985]',
              completed
                ? 'border border-gold/18 bg-gold/[0.055] text-champagne hover:border-gold/35 hover:bg-gold/[0.09]'
                : 'gold-button border border-champagne/25 text-[#171105]',
            )}
          >
            <span className="flex items-center gap-2">
              {completed ? <RotateCcw size={13} /> : <Play size={12} fill="currentColor" />}
              {completed ? 'Review & retake' : isNext ? 'Start this level' : 'Start level'}
            </span>
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        ) : (
          <div className="rounded-xl border border-white/[0.055] bg-white/[0.018] p-3">
            <p className="flex items-center gap-1.5 text-[9px] font-bold text-silver/40">
              <LockKeyhole size={11} className="text-champagne/45" />
              Complete {previousLevel?.title ?? 'the previous level'} to unlock
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 text-[8px] font-medium text-silver/25">
              <Check size={9} />
              {previousLevel
                ? `${previousLevel.title} · ${previousLevel.maxPoints} LP available`
                : 'Available from the start'}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  )
}
