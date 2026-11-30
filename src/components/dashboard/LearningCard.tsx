import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Check, ChevronRight, LockKeyhole, Play } from 'lucide-react'
import { useApp } from '../../app/AppContext'
import { getQuizLevel, QUIZ_LEVELS } from '../../data/quiz'
import { getQuizSummary, isQuizLevelUnlocked } from '../../lib/quizProgress'
import { formatPoints } from '../../lib/format'

interface LearningCardProps {
  onOpenLearn: () => void
}

export function LearningCard({ onOpenLearn }: LearningCardProps) {
  const { quiz } = useApp()
  const summary = getQuizSummary(quiz)
  const nextLevel = summary.nextLevelId ? getQuizLevel(summary.nextLevelId) : null

  return (
    <motion.section
      id="learning"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="learning-heading"
      className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,23,41,0.92),rgba(6,13,24,0.95))] p-5 shadow-[0_26px_80px_-38px_rgba(0,0,0,0.9)] sm:col-span-1 sm:p-6 lg:col-span-7"
    >
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-gold/[0.04] blur-[70px]" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.19em] text-champagne/55">
            <BookOpen size={11} strokeWidth={1.8} />
            Learning journey
          </p>
          <h2 id="learning-heading" className="mt-1.5 text-[19px] font-extrabold tracking-[-0.04em] text-white">
            Your money school.
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-gold/15 bg-gold/[0.06] px-2.5 py-1 text-[8px] font-bold text-champagne/65">
          {summary.levelsCompleted} of 3 levels
        </span>
      </div>

      <div className="relative mt-4">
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
            transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4]"
          />
        </div>
      </div>

      <div className="relative mt-4 space-y-1.5">
        {QUIZ_LEVELS.map((level) => {
          const progress = quiz.levels[level.id]
          const unlocked = isQuizLevelUnlocked(level.id, quiz)
          const isNext = summary.nextLevelId === level.id
          const completed = progress.completed
          return (
            <button
              key={level.id}
              type="button"
              onClick={onOpenLearn}
              className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                completed
                  ? 'border-gold/18 bg-gold/[0.04] hover:border-gold/30'
                  : isNext
                    ? 'border-gold/22 bg-gold/[0.055] hover:bg-gold/[0.08]'
                    : unlocked
                      ? 'border-white/[0.06] bg-white/[0.022] hover:border-gold/20'
                      : 'border-white/[0.045] bg-white/[0.014] hover:border-white/[0.08]'
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                  completed
                    ? 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300'
                    : unlocked
                      ? 'border-gold/20 bg-gold/[0.09] text-champagne'
                      : 'border-white/[0.07] bg-white/[0.025] text-silver/25'
                }`}
              >
                {completed ? (
                  <Check size={13} strokeWidth={2.5} />
                ) : unlocked ? (
                  <Play size={10} fill="currentColor" />
                ) : (
                  <LockKeyhole size={11} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`truncate text-[11px] font-bold ${
                      completed || unlocked ? 'text-white' : 'text-silver/35'
                    }`}
                  >
                    {level.title}
                    <span className="ml-1.5 font-medium text-silver/30">
                      · {level.questions.length} Qs
                    </span>
                  </p>
                  <span
                    className={`shrink-0 text-[8.5px] font-semibold ${
                      completed
                        ? 'text-emerald-300/80'
                        : isNext
                          ? 'text-champagne/75'
                          : unlocked
                            ? 'text-silver/35'
                            : 'text-silver/25'
                    }`}
                  >
                    {completed
                      ? `${progress.bestCorrect}/${level.questions.length} best`
                      : isNext
                        ? 'Up next'
                        : unlocked
                          ? 'Ready'
                          : 'Locked'}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="truncate text-[8px] font-medium text-silver/27">
                    {level.subtitle} · {level.pointsPerCorrect} LP per correct
                  </p>
                  <span className="shrink-0 text-[7.5px] font-semibold text-silver/20">
                    {progress.earnedPoints > 0 ? `+${formatPoints(progress.earnedPoints)} LP` : ''}
                  </span>
                </div>
              </div>
              <ChevronRight
                size={12}
                className="shrink-0 text-silver/20 transition-transform group-hover:translate-x-0.5"
              />
            </button>
          )
        })}
      </div>

      <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-white/[0.05] pt-4">
        <div className="flex min-w-0 items-center gap-3 text-[8.5px] font-semibold text-silver/32">
          <span>{summary.accuracy}% quiz accuracy</span>
          <span className="h-2.5 w-px bg-white/[0.08]" />
          <span className="truncate">
            {summary.totalEarned > 0
              ? `${formatPoints(summary.totalEarned)} LP from quizzes`
              : '380 LP available'}
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenLearn}
          className="group inline-flex shrink-0 items-center gap-1.5 text-[9px] font-bold text-champagne/65 transition-colors hover:text-champagne"
        >
          {nextLevel ? `Continue ${nextLevel.title}` : 'Review levels'}
          <ArrowUpRight
            size={12}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </motion.section>
  )
}
