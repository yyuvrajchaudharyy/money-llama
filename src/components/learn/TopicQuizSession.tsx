import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import clsx from 'clsx'
import { useApp } from '../../app/AppContext'
import { useLanguage } from '../../app/LanguageContext'
import { getTopicLevel, type Topic, type TopicId, type TopicLevel, type LearnLevelId } from '../../data/topics'
import { formatPoints } from '../../lib/format'
import { Button } from '../ui/Buttons'
import { Modal } from '../ui/Modal'
import { ProgressRing } from '../ui/ProgressRing'
import { GoldCoin } from '../ui/GoldCoin'

const optionLetters = ['A', 'B', 'C', 'D'] as const

interface TopicQuizSessionProps {
  topicId: TopicId
  levelId: LearnLevelId
  onBack: () => void
  onFinish: (result: { totalPoints: number }) => void
}

interface TopicQuizResult {
  ok: true
  correct: number
  incorrect: number
  total: number
  accuracy: number
  pointsEarned: number
  newlyMastered: number
  totalPoints: number
}

export function TopicQuizSession({ topicId, levelId, onBack, onFinish }: TopicQuizSessionProps) {
  const { completeTopicLevel, topics } = useApp()
  const { language, t } = useLanguage()
  const { topic, level } = getTopicLevel(topicId, levelId)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<TopicQuizResult | null>(null)
  const [exitOpen, setExitOpen] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submittedRef = useRef(false)

  const question = level.questions[currentIndex]
  const displayPrompt = language === 'hi' ? question.promptHi : question.prompt
  const displayOptions = language === 'hi' ? question.optionsHi : question.options
  const displayExplanation = language === 'hi' ? question.explanationHi : question.explanation
  const selectedAnswer = answers[question.id]
  const answered = selectedAnswer !== undefined
  const isLastQuestion = currentIndex === level.questions.length - 1
  const isCorrect = answered && selectedAnswer === question.correctIndex
  const progress = ((currentIndex + 1) / level.questions.length) * 100

  const closeExit = useCallback(() => setExitOpen(false), [])

  function scrollQuizTop() {
    document.getElementById('topic-quiz-session')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function selectAnswer(index: number) {
    if (answered) return
    setAnswers((previous) => ({ ...previous, [question.id]: index }))
  }

  function handleFinish() {
    if (submittedRef.current) return
    submittedRef.current = true
    setSubmitting(true)
    setError('')
    const outcome = completeTopicLevel(topic.id, level.level, answers)
    setSubmitting(false)

    if (!outcome.ok) {
      submittedRef.current = false
      setError(
        outcome.reason === 'incomplete'
          ? 'Please answer every question before finishing.'
          : 'We could not save this result. Please try again.',
      )
      return
    }

    setResult(outcome)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleNext() {
    if (!answered || submitting) return
    if (isLastQuestion) {
      handleFinish()
      return
    }
    setCurrentIndex((index) => index + 1)
    setError('')
    window.setTimeout(scrollQuizTop, 20)
  }

  function handleRetake() {
    submittedRef.current = false
    setAnswers({})
    setCurrentIndex(0)
    setResult(null)
    setError('')
    setSubmitting(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (result) {
    return (
      <TopicQuizResults
        topic={topic}
        level={level}
        result={result}
        topics={topics}
        onRetake={handleRetake}
        onBack={onBack}
        onFinish={onFinish}
      />
    )
  }

  return (
    <>
      <div id="topic-quiz-session" className="mx-auto w-full max-w-[920px] scroll-mt-24">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExitOpen(true)}
            className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} />
            {t('quiz.topic.levels')}
          </button>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.055] px-2.5 text-[8px] font-bold uppercase tracking-[0.09em] text-champagne/70">
              <span className="h-1 w-1 rounded-full bg-champagne" />
              {topic.title} · {level.title}
            </span>
          </div>
        </div>

        <div className="gold-border relative mt-4 overflow-hidden rounded-[26px] border border-white/[0.075] bg-[linear-gradient(145deg,rgba(11,28,49,0.97),rgba(6,13,24,0.98))] shadow-[0_30px_95px_-42px_rgba(0,0,0,0.95)]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/[0.09] blur-[80px]" />
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.12] [mask-image:linear-gradient(135deg,black,transparent_45%)]" />

          <div className="relative border-b border-white/[0.05] px-5 py-4 sm:px-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[8px] font-bold uppercase tracking-[0.17em] text-champagne/55">
                Question {String(currentIndex + 1).padStart(2, '0')} of{' '}
                {String(level.questions.length).padStart(2, '0')}
              </p>
              <p className="text-[8.5px] font-semibold text-silver/30">
                {answered ? t('quiz.explanation.unlocked') : t('quiz.choose.answer')}
              </p>
            </div>
            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4] shadow-[0_0_12px_rgba(243,210,122,0.3)]"
              />
            </div>
          </div>

          <div className="relative p-5 sm:p-7 lg:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={question.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-silver/30">
                      <Sparkles size={10} className="text-gold/55" />
                      {level.subtitle}
                    </p>
                    <h1
                      id="topic-quiz-question"
                      className="mt-2.5 max-w-[730px] text-balance text-[21px] font-extrabold leading-[1.28] tracking-[-0.035em] text-white sm:text-[27px]"
                    >
                      {displayPrompt}
                    </h1>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 text-[7.5px] font-bold uppercase tracking-[0.11em] text-silver/25 sm:inline-flex">
                    Single choice
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-labelledby="topic-quiz-question"
                  className="mt-5 grid gap-2.5 sm:mt-6"
                >
                  {displayOptions.map((option, index) => {
                    const isSelected = selectedAnswer === index
                    const revealCorrect = answered && index === question.correctIndex
                    const revealWrong = answered && isSelected && index !== question.correctIndex
                    const dimmed = answered && !revealCorrect && !revealWrong

                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={answered}
                        onClick={() => selectAnswer(index)}
                        className={clsx(
                          'group flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:items-center sm:p-4',
                          !answered &&
                            'border-white/[0.075] bg-white/[0.022] hover:border-gold/35 hover:bg-gold/[0.045] active:scale-[0.995]',
                          revealCorrect && 'border-emerald-400/45 bg-emerald-400/[0.08]',
                          revealWrong && 'border-rose-400/45 bg-rose-400/[0.075]',
                          dimmed && 'border-white/[0.04] bg-white/[0.012] opacity-45',
                        )}
                      >
                        <span
                          className={clsx(
                            'grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border text-[10px] font-extrabold transition-colors',
                            !answered &&
                              'border-white/[0.08] bg-white/[0.03] text-silver/45 group-hover:border-gold/25 group-hover:bg-gold/[0.08] group-hover:text-champagne',
                            revealCorrect &&
                              'border-emerald-400/30 bg-emerald-400/15 text-emerald-300',
                            revealWrong && 'border-rose-400/30 bg-rose-400/15 text-rose-300',
                            dimmed && 'border-white/[0.05] bg-white/[0.02] text-silver/25',
                          )}
                        >
                          {optionLetters[index]}
                        </span>
                        <span
                          className={clsx(
                            'min-w-0 flex-1 text-[12px] font-semibold leading-[1.55] sm:text-[12.5px]',
                            revealCorrect
                              ? 'text-white'
                              : revealWrong
                                ? 'text-rose-50/90'
                                : dimmed
                                  ? 'text-silver/40'
                                  : 'text-silver/75',
                          )}
                        >
                          {option}
                        </span>
                        {revealCorrect ? (
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-300 sm:mt-0" />
                        ) : revealWrong ? (
                          <XCircle size={17} className="mt-0.5 shrink-0 text-rose-300 sm:mt-0" />
                        ) : (
                          <span
                            className={clsx(
                              'mt-0.5 h-4 w-4 shrink-0 rounded-full border sm:mt-0',
                              isSelected
                                ? 'border-gold/60 bg-gold/20'
                                : 'border-white/[0.09] group-hover:border-gold/30',
                            )}
                          />
                        )}
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {answered ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      role="status"
                      aria-live="polite"
                      className={clsx(
                        'mt-4 rounded-2xl border p-3.5 sm:p-4',
                        isCorrect
                          ? 'border-emerald-400/20 bg-emerald-400/[0.045]'
                          : 'border-rose-400/18 bg-rose-400/[0.035]',
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={clsx(
                            'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border',
                            isCorrect
                              ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                              : 'border-rose-400/20 bg-rose-400/10 text-rose-300',
                          )}
                        >
                    {isCorrect ? (
                        <Check size={14} strokeWidth={2.6} />
                      ) : (
                        <X size={14} strokeWidth={2.6} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={clsx(
                          'text-[11px] font-extrabold',
                          isCorrect ? 'text-emerald-200' : 'text-rose-200',
                        )}
                      >
                        {isCorrect ? t('quiz.correct') : t('quiz.incorrect')}
                      </p>
                          {!isCorrect ? (
                          <p className="mt-1 text-[10px] font-semibold leading-[1.55] text-white/70">
                            {t('quiz.correct.answer')} {displayOptions[question.correctIndex]}
                          </p>
                          ) : null}
                          <p className="mt-1.5 flex items-start gap-1.5 text-[9.5px] font-medium leading-[1.65] text-silver/45">
                            <Lightbulb size={11} className="mt-0.5 shrink-0 text-gold/55" />
                            {displayExplanation}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 flex items-center gap-1.5 text-[8.5px] font-medium text-silver/25"
                    >
                      <Lightbulb size={11} className="text-gold/35" />
                      Pick one answer to reveal the explanation. Your answer cannot be changed.
                    </motion.p>
                  )}
                </AnimatePresence>

                {error ? (
                  <p
                    role="alert"
                    className="mt-3 rounded-xl border border-rose-400/20 bg-rose-400/[0.055] px-3 py-2 text-[9.5px] font-semibold text-rose-200"
                  >
                    {error}
                  </p>
                ) : null}

                <div className="mt-5 flex flex-col-reverse gap-3 border-t border-white/[0.05] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[8.5px] font-medium text-silver/28">
                    {answered
                      ? t('quiz.lp.mastered')
                      : t('quiz.finish.all')}
                  </p>
                  <Button
                    size="md"
                    onClick={handleNext}
                    disabled={!answered || submitting}
                    trailing={<ArrowRight size={14} />}
                    className="h-11 w-full rounded-xl px-5 text-[11px] sm:w-auto"
                  >
                    {isLastQuestion ? t('quiz.see.result') : t('quiz.next.question')}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-1 text-[8px] font-medium text-silver/22">
          <span>{level.questions.length} questions · {level.questions.length * 10} LP max</span>
        </div>
      </div>

      <Modal
        open={exitOpen}
        onClose={closeExit}
        ariaLabel="Leave this quiz?"
        className="max-w-[430px]"
      >
        <div className="p-6 pt-8 sm:p-7">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/18 bg-gold/[0.07] text-champagne/75">
            <ArrowLeft size={18} />
          </span>
          <h2 className="mt-4 text-[23px] font-extrabold tracking-[-0.045em] text-white">
            {t('quiz.leave.title')}
          </h2>
          <p className="mt-2 text-[10.5px] font-medium leading-[1.7] text-silver/42">
            {t('quiz.leave.body')}
          </p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Button
              size="md"
              onClick={closeExit}
              leading={<Check size={13} />}
              className="h-10 rounded-xl text-[10px]"
            >
              {t('quiz.keep.learning')}
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                closeExit()
                onBack()
              }}
              className="h-10 rounded-xl border-white/[0.09] text-[10px] text-silver/65"
            >
              {t('quiz.leave.quiz')}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

interface TopicQuizResultsProps {
  topic: Topic
  level: TopicLevel
  result: TopicQuizResult
  topics: ReturnType<typeof useApp>['topics']
  onRetake: () => void
  onBack: () => void
  onFinish: (result: { totalPoints: number }) => void
}

function getMotivationalMessage(accuracy: number): string {
  if (accuracy === 100) return 'Perfect score. You have mastered this level.'
  if (accuracy >= 80) return 'Strong work. Your money instincts are getting sharp.'
  if (accuracy >= 60) return 'Solid progress. Review the explanations and keep building.'
  return 'Every attempt builds understanding. Retake this level when you are ready.'
}

export function TopicQuizResults({
  topic,
  level,
  result,
  topics,
  onRetake,
  onBack,
  onFinish,
}: TopicQuizResultsProps) {
  const { points } = useApp()
  const { t } = useLanguage()
  const levelRecord = topics.levels[topic.id]?.[level.level]

  return (
    <div className="mx-auto w-full max-w-[920px]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="gold-border relative overflow-hidden rounded-[26px] border border-gold/20 bg-[linear-gradient(145deg,rgba(13,31,52,0.98),rgba(6,13,24,0.98))] shadow-[0_32px_100px_-40px_rgba(0,0,0,0.95)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gold/[0.14] blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-gold/[0.055] blur-[80px]" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-15 [mask-image:linear-gradient(140deg,black,transparent_55%)]" />

        <div className="relative p-5 sm:p-7 lg:p-8">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
            <ArrowLeft size={13} />
            {t('quiz.topic.levels')}
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-emerald-300">
              <CheckCircle2 size={11} strokeWidth={2.4} />
              {t('quiz.level.completed')}
            </span>
          </div>

          <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                {topic.title} · {level.title}
              </p>
              <h1 className="mt-2 text-[35px] font-extrabold leading-[0.98] tracking-[-0.055em] text-white sm:text-[44px]">
                {level.title} cleared.
              </h1>
              <p className="font-display mt-2 max-w-[500px] text-[20px] italic leading-snug text-champagne/80 sm:text-[23px]">
                {getMotivationalMessage(result.accuracy)}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { label: t('quiz.stat.correct'), value: String(result.correct), tone: 'emerald' },
                  { label: t('quiz.stat.incorrect'), value: String(result.incorrect), tone: 'silver' },
                  { label: t('quiz.stat.accuracy'), value: `${result.accuracy}%`, tone: 'gold' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-2.5 py-3 text-center"
                  >
                    <p
                      className={
                        stat.tone === 'emerald'
                          ? 'text-[18px] font-extrabold tracking-[-0.04em] text-emerald-300'
                          : stat.tone === 'gold'
                            ? 'text-[18px] font-extrabold tracking-[-0.04em] text-champagne'
                            : 'text-[18px] font-extrabold tracking-[-0.04em] text-white'
                      }
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[7.5px] font-bold uppercase tracking-[0.1em] text-silver/30">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="justify-self-center lg:pr-2">
              <ProgressRing value={result.accuracy} size={168} strokeWidth={9} delay={0.2}>
                <div className="text-center">
                  <p className="text-[34px] font-extrabold leading-none tracking-[-0.06em] text-white">
                    {result.accuracy}
                    <span className="text-[17px] text-champagne">%</span>
                  </p>
                  <p className="mt-1.5 text-[7.5px] font-bold uppercase tracking-[0.17em] text-silver/35">
                    {t('quiz.stat.accuracy')}
                  </p>
                </div>
              </ProgressRing>
              <p className="mt-1 text-center text-[8.5px] font-semibold text-silver/30">
                {result.correct} of {result.total} answers correct
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 rounded-2xl border border-gold/18 bg-gold/[0.055] p-3.5"
            >
              <GoldCoin size={38} />
              <div className="min-w-0">
                <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-champagne/55">
                  {t('quiz.lp.earned')}
                </p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.04em] text-white">
                  +{formatPoints(result.pointsEarned)} LP
                </p>
                <p className="mt-1 truncate text-[8.5px] font-medium text-silver/35">
                  New correct answers added to your total
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.26 }}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.065] bg-white/[0.025] p-3.5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/15 bg-gold/[0.07] text-champagne">
                <Sparkles size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-silver/30">
                  {t('quiz.lp.total')}
                </p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.04em] text-white">
                  {formatPoints(points)}
                </p>
                <p className="mt-1 truncate text-[8.5px] font-medium text-silver/32">
                  Level record: {levelRecord?.earnedPoints ?? 0} of {level.questions.length * 10} LP earned
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="md"
              onClick={onRetake}
              leading={<RotateCcw size={13} />}
              className="h-10 rounded-xl border-white/[0.09] text-[10px] text-silver/70"
            >
              {t('quiz.retake')}
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                onBack()
                onFinish(result)
              }}
              className="h-10 rounded-xl text-[10px] text-silver/45"
            >
              {t('quiz.back.levels')}
            </Button>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.045] px-3 py-2.5">
            <X size={11} className="mt-0.5 shrink-0 text-gold/35" />
            <p className="text-[8px] font-medium leading-[1.65] text-silver/27">
              Points are awarded once per question. Retaking a level can raise your accuracy and
              unlock new mastery, but already-earned LP will not be added again. All quiz rewards
              are illustrative demo points.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
