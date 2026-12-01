import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import { useApp, type QuizCompletionSuccess } from '../../app/AppContext'
import { getQuizLevel, type QuizLevel, type QuizLevelId } from '../../data/quiz'
import { isQuizLevelUnlocked } from '../../lib/quizProgress'
import { formatPoints } from '../../lib/format'
import { GoldCoin } from '../ui/GoldCoin'
import { ProgressRing } from '../ui/ProgressRing'
import { Button } from '../ui/Buttons'

interface QuizResultsProps {
  level: QuizLevel
  result: QuizCompletionSuccess
  onRetake: () => void
  onBack: () => void
  onStartNextLevel: (levelId: QuizLevelId) => void
}

function getMotivationalMessage(accuracy: number): string {
  if (accuracy === 100) return 'Perfect score. You have mastered this level.'
  if (accuracy >= 80) return 'Strong work. Your money instincts are getting sharp.'
  if (accuracy >= 60) return 'Solid progress. Review the explanations and keep building.'
  return 'Every attempt builds understanding. Retake this level when you are ready.'
}

export function QuizResults({
  level,
  result,
  onRetake,
  onBack,
  onStartNextLevel,
}: QuizResultsProps) {
  const { quiz } = useApp()
  const nextLevel = result.nextLevelId ? getQuizLevel(result.nextLevelId) : null
  const nextUnlocked = nextLevel ? isQuizLevelUnlocked(nextLevel.id, quiz) : false
  const levelRecord = quiz.levels[level.id]
  const grossPoints = result.correct * level.pointsPerCorrect
  const previouslyEarned = grossPoints - result.pointsEarned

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
              Learning path
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-emerald-300">
              <CheckCircle2 size={11} strokeWidth={2.4} />
              Level completed
            </span>
          </div>

          <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
                Level {level.index} · {level.subtitle}
              </p>
              <h1 className="mt-2 text-[35px] font-extrabold leading-[0.98] tracking-[-0.055em] text-white sm:text-[44px]">
                {level.title} cleared.
              </h1>
              <p className="font-display mt-2 max-w-[500px] text-[20px] italic leading-snug text-champagne/80 sm:text-[23px]">
                {getMotivationalMessage(result.accuracy)}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { label: 'Correct', value: String(result.correct), tone: 'emerald' },
                  { label: 'Incorrect', value: String(result.incorrect), tone: 'silver' },
                  { label: 'Accuracy', value: `${result.accuracy}%`, tone: 'gold' },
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
                    Accuracy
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
                  Llama Points earned
                </p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.04em] text-white">
                  +{formatPoints(result.pointsEarned)} LP
                </p>
                <p className="mt-1 truncate text-[8.5px] font-medium text-silver/35">
                  {previouslyEarned > 0
                    ? `${formatPoints(previouslyEarned)} LP was already mastered earlier`
                    : 'New correct answers added to your total'}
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
                  Total Llama Points
                </p>
                <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.04em] text-white">
                  {formatPoints(result.totalPoints)}
                </p>
                <p className="mt-1 truncate text-[8.5px] font-medium text-silver/32">
                  Level record: {levelRecord.earnedPoints} of {level.maxPoints} LP earned
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="mt-4 rounded-2xl border border-gold/20 bg-[linear-gradient(120deg,rgba(201,149,50,0.1),rgba(201,149,50,0.025))] p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/20 bg-gold/[0.1] text-champagne">
                {nextLevel && nextUnlocked ? (
                  <Trophy size={19} strokeWidth={1.7} />
                ) : (
                  <Check size={19} strokeWidth={2.4} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-extrabold text-white">
                  {nextLevel
                    ? nextUnlocked
                      ? `${nextLevel.title} unlocked`
                      : `${nextLevel.title} is still locked`
                    : 'All three levels complete'}
                </p>
                <p className="mt-1 text-[9px] font-medium leading-[1.55] text-silver/40">
                  {nextLevel
                    ? nextUnlocked
                      ? `${nextLevel.subtitle} · ${nextLevel.questions.length} questions · up to ${nextLevel.maxPoints} LP`
                      : `Complete this level's requirements to continue.`
                    : 'You have cleared the full money school. Retake any level to sharpen your accuracy.'}
                </p>
              </div>
              {nextLevel ? (
                <Button
                  size="md"
                  onClick={() => onStartNextLevel(nextLevel.id)}
                  disabled={!nextUnlocked}
                  trailing={<ArrowRight size={14} />}
                  className="h-10 shrink-0 rounded-xl px-4 text-[10px] sm:ml-2"
                >
                  Start {nextLevel.title}
                </Button>
              ) : null}
            </div>
          </motion.div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="md"
              onClick={onRetake}
              leading={<RotateCcw size={13} />}
              className="h-10 rounded-xl border-white/[0.09] text-[10px] text-silver/70"
            >
              Retake this level
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={onBack}
              leading={<ArrowLeft size={13} />}
              className="h-10 rounded-xl text-[10px] text-silver/45"
            >
              Back to learning path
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
