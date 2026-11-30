import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleCheck,
  CircleHelp,
  Flame,
  GraduationCap,
  Info,
  Lightbulb,
  Medal,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import clsx from 'clsx'
import {
  BUDGET_BADGES,
  BUDGET_BUCKETS,
  BUDGET_GLOSSARY,
  BUDGET_LESSONS,
  BUDGET_QUIZ_QUESTIONS,
  BUDGET_QUIZ_TOTAL_POINTS,
  BUDGET_REWARDS,
  WEEKLY_CHALLENGE,
} from '../../data/budget'
import type { BudgetActionResult, BudgetSnapshot, BudgetState } from '../../lib/budget'
import { formatINR, formatPoints } from '../../lib/format'
import {
  BUDGET_BADGE_ICONS,
  BUDGET_BADGE_TONE_CLASSES,
  BUDGET_LESSON_ICONS,
} from '../../lib/budgetVisuals'
import { Button } from '../ui/Buttons'
import {
  budgetPanelClass,
  BudgetHint,
  BudgetSectionHeading,
  ProgressTrack,
} from './BudgetUI'

interface BudgetLearnProps {
  state: BudgetState
  snapshot: BudgetSnapshot
  onAnswerQuiz: (questionId: string, optionIndex: number) => BudgetActionResult
  onClaimChallenge: () => BudgetActionResult
  onAddTransaction: () => void
  onOpenPlanner: () => void
}

export function BudgetLearn({
  state,
  snapshot,
  onAnswerQuiz,
  onClaimChallenge,
  onAddTransaction,
  onOpenPlanner,
}: BudgetLearnProps) {
  const [openLessonId, setOpenLessonId] = useState<string | null>(
    BUDGET_LESSONS[0]?.id ?? null,
  )
  const [questionIndex, setQuestionIndex] = useState(0)
  const [quizError, setQuizError] = useState('')
  const [challengeError, setChallengeError] = useState('')

  const challenge = snapshot.challenge
  const earnedBadgeIds = new Set(state.badges.map((badge) => badge.id))
  const correctCount = BUDGET_QUIZ_QUESTIONS.filter(
    (question) => state.quizAnswers[question.id] === question.correctIndex,
  ).length
  const question = BUDGET_QUIZ_QUESTIONS[questionIndex]
  const selectedAnswer = state.quizAnswers[question.id]
  const answered = selectedAnswer !== undefined
  const isCorrect = selectedAnswer === question.correctIndex
  const lockedCorrect = isCorrect
  const incomeBasis = snapshot.incomePaise > 0 ? snapshot.incomePaise : 3_500_000

  function chooseAnswer(optionIndex: number) {
    if (lockedCorrect) return
    setQuizError('')
    const result = onAnswerQuiz(question.id, optionIndex)
    if (!result.ok) setQuizError(result.error ?? 'Could not record that answer.')
  }

  function handleClaimChallenge() {
    setChallengeError('')
    const result = onClaimChallenge()
    if (!result.ok) setChallengeError(result.error ?? 'The challenge is not ready yet.')
  }

  return (
    <section aria-labelledby="learn-heading" className="mt-3">
      <div className="grid gap-2.5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-[22px] border border-gold/[0.14] bg-[linear-gradient(130deg,rgba(201,149,50,0.12),rgba(8,20,38,0.92)_55%,rgba(5,12,22,0.96))] p-4 sm:p-5">
          <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/[0.12] blur-[70px]" />
          <div className="relative">
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/55">
              <GraduationCap size={11} className="text-gold/70" />
              Budget school
            </p>
            <h2
              id="learn-heading"
              className="mt-1.5 text-[25px] font-extrabold leading-none tracking-[-0.05em] text-white sm:text-[28px]"
            >
              Learn the habit.
              <span className="gold-text font-display ml-1 text-[1.04em] font-normal italic tracking-[-0.02em]">
                Keep the habit.
              </span>
            </h2>
            <p className="mt-2 max-w-[480px] text-[9.5px] font-medium leading-relaxed text-silver/35">
              Short lessons, plain-language terms and quick checks. Every correct answer and
              challenge earns Llama Points and a badge.
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.055] px-2.5 py-1 text-[8px] font-bold text-champagne/75">
                <Sparkles size={10} />
                {formatPoints(state.pointsEarned)} LP earned in Budget
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/38">
                <Medal size={10} className="text-gold/55" />
                {state.badges.length} of {BUDGET_BADGES.length} badges
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[8px] font-semibold text-silver/38">
                {correctCount} of {BUDGET_QUIZ_QUESTIONS.length} quiz answers correct
              </span>
            </div>
          </div>
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <Flame size={11} className="text-gold/70" />
                Weekly challenge
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                {WEEKLY_CHALLENGE.title}
              </h3>
              <p className="mt-1 text-[8.5px] font-medium leading-relaxed text-silver/33">
                {WEEKLY_CHALLENGE.description}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-gold/18 bg-gold/[0.06] px-2 py-1 text-[7.5px] font-bold uppercase tracking-[0.09em] text-champagne/75">
              +{WEEKLY_CHALLENGE.rewardPoints} LP
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            {[
              {
                done: challenge.weeklyBudgetPaise > 0,
                label:
                  challenge.weeklyBudgetPaise > 0
                    ? `Weekly budget set at ${formatINR(challenge.weeklyBudgetPaise / 100)}`
                    : 'Set a weekly budget first',
              },
              {
                done: challenge.entryCount >= WEEKLY_CHALLENGE.minimumEntries,
                label:
                  challenge.entryCount > 0
                    ? `${challenge.entryCount} ${challenge.entryCount === 1 ? 'expense' : 'expenses'} logged this week`
                    : 'Log at least one expense this week',
              },
              {
                done:
                  challenge.weeklyBudgetPaise > 0 &&
                  challenge.spentPaise <= challenge.targetPaise,
                label:
                  challenge.weeklyBudgetPaise > 0
                    ? `Keep spending under ${formatINR(challenge.targetPaise / 100)} (80%)`
                    : '80% target appears after a weekly budget is set',
              },
            ].map((criterion) => (
              <div key={criterion.label} className="flex items-center gap-2">
                <span
                  className={clsx(
                    'grid h-4 w-4 shrink-0 place-items-center rounded-full border',
                    criterion.done
                      ? 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300'
                      : 'border-white/[0.08] bg-white/[0.02] text-silver/20',
                  )}
                >
                  {criterion.done ? <Check size={8} strokeWidth={2.7} /> : null}
                </span>
                <span
                  className={clsx(
                    'text-[8px] font-medium',
                    criterion.done ? 'text-silver/50' : 'text-silver/26',
                  )}
                >
                  {criterion.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-white/[0.05] bg-black/20 p-2.5">
            <div className="flex items-center justify-between text-[7.5px] font-semibold">
              <span className="text-silver/28">
                {formatINR(challenge.spentPaise / 100)} of{' '}
                {formatINR(challenge.targetPaise / 100)} target
              </span>
              <span className={challenge.eligible ? 'text-emerald-300' : 'text-champagne/60'}>
                {Math.min(100, Math.round(challenge.progressPct))}%
              </span>
            </div>
            <ProgressTrack
              value={challenge.progressPct}
              tone={challenge.eligible ? 'safe' : 'near'}
              className="mt-1.5 h-1.5"
            />
            <p className="mt-1.5 text-[7px] font-medium text-silver/23">
              {challenge.weekLabel} · {challenge.daysRemaining} days left
            </p>
          </div>

          {challengeError ? (
            <p className="mt-2 text-[8px] font-semibold text-rose-300/75">{challengeError}</p>
          ) : null}

          <Button
            size="sm"
            onClick={handleClaimChallenge}
            disabled={!challenge.eligible || challenge.claimed}
            className="mt-2.5 h-8 w-full rounded-lg text-[8.5px] font-bold"
          >
            {challenge.claimed
              ? 'Reward claimed this week'
              : challenge.eligible
                ? 'Claim weekly reward'
                : 'Keep spending under target'}
          </Button>
          {!challenge.claimed && !challenge.eligible ? (
            <div className="mt-2 flex gap-1.5">
              {challenge.weeklyBudgetPaise <= 0 ? (
                <button
                  type="button"
                  onClick={onOpenPlanner}
                  className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 text-[7.5px] font-bold text-silver/35 hover:text-champagne"
                >
                  Set weekly plan
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onAddTransaction}
                  className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 text-[7.5px] font-bold text-silver/35 hover:text-champagne"
                >
                  Add an expense
                </button>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[1.15fr_0.85fr]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <BudgetSectionHeading
            eyebrow="The 50/30/20 rule"
            title="A simple starting split."
            icon={<CircleHelp size={11} className="text-gold/65" />}
            description="Use this as a guide, then adjust it to your income, city and responsibilities."
          />

          <div className="mt-4 flex h-3 overflow-hidden rounded-full border border-white/[0.05] bg-white/[0.03]">
            {BUDGET_BUCKETS.map((bucket) => (
              <div
                key={bucket.id}
                className="h-full"
                style={{
                  width: `${bucket.targetPercent}%`,
                  backgroundColor: bucket.color,
                }}
                title={`${bucket.label} ${bucket.targetPercent}%`}
              />
            ))}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {BUDGET_BUCKETS.map((bucket) => {
              const amount = Math.round(
                (incomeBasis * bucket.targetPercent) / 100,
              )
              return (
                <div
                  key={bucket.id}
                  className="rounded-xl border border-white/[0.05] bg-white/[0.018] p-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: bucket.color }}
                    />
                    <p className="text-[8px] font-bold text-white/65">{bucket.label}</p>
                    <span className="ml-auto text-[7px] font-bold text-silver/30">
                      {bucket.targetPercent}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] font-extrabold tracking-[-0.03em] text-white">
                    {formatINR(amount / 100)}
                  </p>
                  <p className="mt-0.5 text-[7px] font-medium leading-relaxed text-silver/24">
                    {bucket.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-gold/[0.1] bg-gold/[0.025] px-3 py-2.5">
            <Lightbulb size={11} className="mt-0.5 shrink-0 text-champagne/70" />
            <p className="text-[8px] font-medium leading-relaxed text-silver/35">
              On {formatINR(incomeBasis / 100)} monthly income, the guide suggests{' '}
              <span className="font-bold text-champagne/75">
                {formatINR((incomeBasis * 0.5) / 100)}
              </span>{' '}
              for needs,{' '}
              <span className="font-bold text-champagne/75">
                {formatINR((incomeBasis * 0.3) / 100)}
              </span>{' '}
              for wants and{' '}
              <span className="font-bold text-champagne/75">
                {formatINR((incomeBasis * 0.2) / 100)}
              </span>{' '}
              for savings.
            </p>
          </div>
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <BookOpen size={11} className="text-gold/65" />
                Mini lessons
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Practical, not preachy.
              </h3>
            </div>
            <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[7px] font-bold text-silver/30">
              {BUDGET_LESSONS.length} lessons
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            {BUDGET_LESSONS.map((lesson) => {
              const Icon = BUDGET_LESSON_ICONS[lesson.icon]
              const open = openLessonId === lesson.id
              return (
                <div
                  key={lesson.id}
                  className={clsx(
                    'overflow-hidden rounded-xl border transition-colors',
                    open
                      ? 'border-gold/18 bg-gold/[0.03]'
                      : 'border-white/[0.05] bg-white/[0.015]',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenLessonId(open ? null : lesson.id)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-gold/15 bg-gold/[0.055] text-champagne">
                      <Icon size={12} strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[7px] font-bold uppercase tracking-[0.1em] text-champagne/40">
                        {lesson.eyebrow}
                      </span>
                      <span className="mt-0.5 block truncate text-[9.5px] font-bold text-white/80">
                        {lesson.title}
                      </span>
                    </span>
                    <ChevronDown
                      size={12}
                      className={clsx(
                        'shrink-0 text-silver/30 transition-transform',
                        open && 'rotate-180 text-champagne/70',
                      )}
                    />
                  </button>
                  {open ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="border-t border-white/[0.045] px-3 pb-3 pt-2.5"
                    >
                      <p className="text-[8.5px] font-medium leading-[1.7] text-silver/38">
                        {lesson.summary}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {lesson.takeaways.map((takeaway) => (
                          <li
                            key={takeaway}
                            className="flex items-start gap-1.5 text-[8px] font-medium leading-relaxed text-silver/30"
                          >
                            <Check
                              size={9}
                              className="mt-0.5 shrink-0 text-emerald-300/70"
                            />
                            {takeaway}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 rounded-lg border border-white/[0.045] bg-black/20 px-2.5 py-2">
                        <p className="text-[7px] font-bold uppercase tracking-[0.09em] text-champagne/40">
                          Example
                        </p>
                        <p className="mt-0.5 text-[8px] font-medium leading-relaxed text-silver/32">
                          {lesson.example}
                        </p>
                      </div>
                      <p className="mt-2 text-[7.5px] font-medium leading-relaxed text-silver/24">
                        <span className="font-bold text-silver/45">{lesson.term.name}:</span>{' '}
                        {lesson.term.definition}
                      </p>
                    </motion.div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-[0.9fr_1.1fr]">
        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <Trophy size={11} className="text-gold/65" />
                Quick check
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Answer. Learn. Earn.
              </h3>
              <p className="mt-1 text-[8.5px] font-medium leading-relaxed text-silver/31">
                {BUDGET_REWARDS.quizQuestion} LP per correct answer. Three correct answers unlock
                Budget Scholar.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-gold/15 bg-gold/[0.045] px-2 py-1 text-[7px] font-bold text-champagne/65">
              {correctCount}/{BUDGET_QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-1">
            {BUDGET_QUIZ_QUESTIONS.map((item, index) => {
              const correct = state.quizAnswers[item.id] === item.correctIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQuestionIndex(index)}
                  aria-label={`Question ${index + 1}`}
                  aria-current={questionIndex === index}
                  className={clsx(
                    'h-1.5 flex-1 rounded-full transition-colors',
                    correct
                      ? 'bg-emerald-300/70'
                      : questionIndex === index
                        ? 'bg-gold/60'
                        : 'bg-white/[0.07]',
                  )}
                />
              )
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-[7px] font-bold uppercase tracking-[0.1em] text-champagne/40">
              {question.topic}
            </span>
            <span className="text-[7px] font-semibold text-silver/25">
              Question {questionIndex + 1} of {BUDGET_QUIZ_QUESTIONS.length}
            </span>
          </div>
          <p className="mt-1.5 text-[11.5px] font-bold leading-snug text-white/85">
            {question.question}
          </p>

          <div className="mt-3 space-y-1.5">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrectOption = index === question.correctIndex
              const showCorrect = answered && isCorrectOption
              const showWrong = answered && isSelected && !isCorrectOption
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => chooseAnswer(index)}
                  disabled={lockedCorrect}
                  className={clsx(
                    'flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[8.5px] font-semibold leading-relaxed transition-colors',
                    showCorrect
                      ? 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-100'
                      : showWrong
                        ? 'border-rose-400/25 bg-rose-400/[0.06] text-rose-100'
                        : 'border-white/[0.055] bg-white/[0.018] text-silver/45 hover:border-gold/18 hover:bg-gold/[0.025] hover:text-white',
                  )}
                >
                  <span
                    className={clsx(
                      'grid h-5 w-5 shrink-0 place-items-center rounded-md border text-[7px] font-extrabold',
                      showCorrect
                        ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300'
                        : showWrong
                          ? 'border-rose-400/25 bg-rose-400/10 text-rose-300'
                          : 'border-white/[0.08] bg-white/[0.03] text-silver/30',
                    )}
                  >
                    {showCorrect ? (
                      <Check size={9} />
                    ) : (
                      String.fromCharCode(65 + index)
                    )}
                  </span>
                  {option}
                </button>
              )
            })}
          </div>

          {answered ? (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={clsx(
                'mt-3 rounded-xl border px-3 py-2.5',
                isCorrect
                  ? 'border-emerald-400/15 bg-emerald-400/[0.04]'
                  : 'border-rose-400/15 bg-rose-400/[0.04]',
              )}
            >
              <p
                className={clsx(
                  'text-[8px] font-bold',
                  isCorrect ? 'text-emerald-300' : 'text-rose-300',
                )}
              >
                {isCorrect ? `Correct · +${BUDGET_REWARDS.quizQuestion} LP` : 'Not quite yet'}
              </p>
              <p className="mt-1 text-[8px] font-medium leading-relaxed text-silver/35">
                {question.explanation}
              </p>
              {!isCorrect ? (
                <p className="mt-1 text-[7px] font-medium text-silver/24">
                  Choose another answer to try again. Points are awarded once per correct
                  answer.
                </p>
              ) : null}
            </motion.div>
          ) : null}

          {quizError ? (
            <p className="mt-2 text-[8px] font-semibold text-rose-300/75">{quizError}</p>
          ) : null}

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.045] pt-3">
            <button
              type="button"
              onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))}
              disabled={questionIndex === 0}
              className="inline-flex items-center gap-1 text-[8px] font-bold text-silver/35 transition-colors hover:text-white disabled:opacity-25"
            >
              <ArrowLeft size={10} />
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setQuestionIndex((index) =>
                  Math.min(BUDGET_QUIZ_QUESTIONS.length - 1, index + 1),
                )
              }
              disabled={questionIndex === BUDGET_QUIZ_QUESTIONS.length - 1}
              className="inline-flex items-center gap-1 text-[8px] font-bold text-champagne/60 transition-colors hover:text-champagne disabled:opacity-25"
            >
              Next question
              <ArrowRight size={10} />
            </button>
          </div>

          <p className="mt-2 text-[7px] font-medium text-silver/22">
            {BUDGET_QUIZ_TOTAL_POINTS} LP available from all quiz answers and the scholar badge.
          </p>
        </div>

        <div className={clsx(budgetPanelClass, 'p-4 sm:p-5')}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
                <Medal size={11} className="text-gold/65" />
                Badge collection
              </p>
              <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
                Small wins, made visible.
              </h3>
            </div>
            <span className="rounded-full border border-gold/15 bg-gold/[0.045] px-2 py-1 text-[7px] font-bold text-champagne/65">
              {state.badges.length}/{BUDGET_BADGES.length}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 xl:grid-cols-2">
            {BUDGET_BADGES.map((badge) => {
              const Icon = BUDGET_BADGE_ICONS[badge.id]
              const earned = earnedBadgeIds.has(badge.id)
              const tone = BUDGET_BADGE_TONE_CLASSES[badge.tone]
              return (
                <div
                  key={badge.id}
                  className={clsx(
                    'relative overflow-hidden rounded-xl border p-2.5 transition-colors',
                    earned
                      ? 'border-gold/18 bg-gold/[0.03]'
                      : 'border-white/[0.045] bg-white/[0.012] opacity-65',
                  )}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={clsx(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border',
                        earned
                          ? `${tone.surface} ${tone.border} ${tone.text}`
                          : 'border-white/[0.06] bg-white/[0.02] text-silver/22',
                      )}
                    >
                      <Icon size={14} strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={clsx(
                          'truncate text-[8.5px] font-bold',
                          earned ? 'text-white/80' : 'text-silver/35',
                        )}
                      >
                        {badge.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[7px] font-medium leading-relaxed text-silver/25">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[6.5px] font-bold uppercase tracking-[0.08em] text-champagne/45">
                      +{badge.rewardPoints} LP
                    </span>
                    {earned ? (
                      <span className="inline-flex items-center gap-0.5 text-[6.5px] font-bold uppercase tracking-[0.06em] text-emerald-300/65">
                        <CircleCheck size={8} />
                        Earned
                      </span>
                    ) : (
                      <span className="text-[6.5px] font-semibold uppercase tracking-[0.06em] text-silver/20">
                        Locked
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-3 rounded-xl border border-white/[0.045] bg-white/[0.015] px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[7.5px] font-bold uppercase tracking-[0.1em] text-champagne/40">
              <Target size={9} />
              Next badge
            </p>
            <p className="mt-1 text-[8px] font-medium leading-relaxed text-silver/28">
              {state.badges.length >= BUDGET_BADGES.length
                ? 'You have collected the full Budget Mode set. Beautifully consistent.'
                : correctCount < 3
                  ? `Get ${3 - correctCount} more quiz ${3 - correctCount === 1 ? 'answer' : 'answers'} right to unlock Budget Scholar.`
                  : challenge.claimed
                    ? 'Create a new goal or add to an existing one to keep the badge wall growing.'
                    : 'Complete the weekly 80% challenge to unlock Week Warrior.'}
            </p>
          </div>
        </div>
      </div>

      <div className={clsx(budgetPanelClass, 'mt-2.5 p-4 sm:p-5')}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/50">
              <BookOpen size={11} className="text-gold/65" />
              Plain-language glossary
            </p>
            <h3 className="mt-1 text-[17px] font-extrabold tracking-[-0.035em] text-white">
              The words, without the jargon.
            </h3>
          </div>
          <span className="hidden rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[7px] font-bold uppercase tracking-[0.08em] text-silver/28 sm:inline-flex">
            Save this for later
          </span>
        </div>
        <div className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
          {BUDGET_GLOSSARY.map((entry) => (
            <div
              key={entry.term}
              className="rounded-xl border border-white/[0.05] bg-white/[0.015] p-3"
            >
              <p className="text-[9px] font-bold text-white/75">{entry.term}</p>
              <p className="mt-1 text-[8px] font-medium leading-relaxed text-silver/30">
                {entry.definition}
              </p>
              <p className="mt-1.5 text-[7px] font-medium italic leading-relaxed text-champagne/35">
                e.g. {entry.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      <BudgetHint className="mt-2">
        <Info size={9} className="mt-0.5 shrink-0" />
        Lessons and quizzes are general financial education, not personalised advice. Points and
        badges have no cash value and exist only inside this demo.
      </BudgetHint>
    </section>
  )
}
