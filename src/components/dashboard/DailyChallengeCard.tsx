import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { DAILY_CHALLENGE } from '../../data/demo'
import { useApp } from '../../app/AppContext'
import { useToast } from '../../app/ToastContext'
import { GoldCoin } from '../ui/GoldCoin'

interface DailyChallengeCardProps {
  className?: string
}

type Feedback = 'idle' | 'incorrect' | 'correct'

const optionLetters = ['A', 'B', 'C', 'D']

export function DailyChallengeCard({ className }: DailyChallengeCardProps) {
  const { challengeAwarded, awardChallenge } = useApp()
  const { showToast } = useToast()
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<Feedback>('idle')

  const complete = challengeAwarded || feedback === 'correct'

  function chooseOption(index: number) {
    if (complete) return
    setSelected(index)
    if (feedback === 'incorrect') setFeedback('idle')
  }

  function checkAnswer() {
    if (selected === null || complete) return

    if (selected === DAILY_CHALLENGE.correctIndex) {
      const awarded = awardChallenge()
      setFeedback('correct')
      showToast(
        awarded
          ? `Correct. +${DAILY_CHALLENGE.reward} Llama Points added.`
          : 'You have already completed today’s challenge.',
      )
    } else {
      setFeedback('incorrect')
    }
  }

  return (
    <motion.section
      id="daily-challenge"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="challenge-heading"
      className={clsx(
        'relative flex h-full flex-col overflow-hidden rounded-[24px] sm:col-span-2 lg:col-span-7 border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,23,41,0.94),rgba(6,13,24,0.96))] p-5 shadow-[0_26px_80px_-38px_rgba(0,0,0,0.9)] sm:p-6',
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/[0.055] blur-[70px]" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-gold/15 bg-gold/[0.07] text-champagne">
            <Sparkles size={16} strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-[8.5px] font-bold uppercase tracking-[0.19em] text-champagne/55">
              Daily money challenge
            </p>
            <p className="mt-0.5 text-[9.5px] font-medium text-silver/34">One smart decision, every day.</p>
          </div>
        </div>
        <span
          className={clsx(
            'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[9px] font-extrabold',
            complete
              ? 'border-gold/25 bg-gold/[0.11] text-champagne'
              : 'border-white/[0.07] bg-white/[0.03] text-silver/45',
          )}
        >
          {complete ? <Check size={10} strokeWidth={2.4} /> : <GoldCoin size={13} />}
          {complete ? '+50 claimed' : '+50 LP'}
        </span>
      </div>

      <div className="relative mt-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-silver/32">
            {DAILY_CHALLENGE.category}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
        </div>
        <h2 id="challenge-heading" className="text-balance text-[21px] font-extrabold leading-[1.22] tracking-[-0.038em] text-white sm:text-[23px]">
          {DAILY_CHALLENGE.question}
        </h2>
      </div>

      <div className="relative mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Choose your answer">
        {DAILY_CHALLENGE.options.map((option, index) => {
          const isSelected = selected === index
          const isCorrect = complete && index === DAILY_CHALLENGE.correctIndex

          return (
            <label
              key={option}
              className={clsx(
                'group flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 pr-3 transition-all duration-200 focus-within:ring-1 focus-within:ring-champagne/60',
                complete ? 'cursor-default' : 'hover:border-gold/20 hover:bg-gold/[0.035]',
                isCorrect
                  ? 'border-gold/35 bg-gold/[0.095] shadow-[inset_0_1px_0_rgba(255,255,255,0.045)]'
                  : isSelected
                    ? 'border-champagne/35 bg-gold/[0.07]'
                    : 'border-white/[0.06] bg-white/[0.022]',
              )}
            >
              <input
                type="radio"
                name="daily-money-challenge"
                value={index}
                checked={isSelected || isCorrect}
                onChange={() => chooseOption(index)}
                disabled={complete}
                className="sr-only"
              />
              <span
                className={clsx(
                  'grid h-6 w-6 shrink-0 place-items-center rounded-lg border text-[8px] font-extrabold transition-colors',
                  isCorrect || isSelected
                    ? 'border-champagne/30 bg-gold/[0.16] text-champagne'
                    : 'border-white/[0.07] bg-black/15 text-silver/38',
                )}
              >
                {isCorrect ? <Check size={12} strokeWidth={2.4} /> : optionLetters[index]}
              </span>
              <span className="text-[11px] font-semibold leading-[1.4] text-silver/75">{option}</span>
            </label>
          )
        })}
      </div>

      <div className="relative mt-auto pt-4">
        <AnimatePresence mode="wait">
          {feedback === 'correct' || complete ? (
            <motion.div
              key="correct"
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-gold/20 bg-gold/[0.065] p-3.5"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-champagne to-gold text-[#1a1204]">
                  <Check size={11} strokeWidth={3} />
                </span>
                <p className="text-[11px] font-extrabold text-champagne">Spot on. Pay yourself first.</p>
                <span className="ml-auto text-[8px] font-bold uppercase tracking-[0.08em] text-champagne/45">
                  +{DAILY_CHALLENGE.reward} LP
                </span>
              </div>
              <p className="mt-2 text-[10px] font-medium leading-[1.6] text-silver/50">{DAILY_CHALLENGE.explanation}</p>
            </motion.div>
          ) : feedback === 'incorrect' ? (
            <motion.div
              key="incorrect"
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.075] bg-white/[0.028] p-3"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-silver/55">
                  <RotateCcw size={10} />
                </span>
                <p className="text-[10px] font-semibold text-silver/55">
                  Not quite yet. Read it once more and choose again.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelected(null)
                  setFeedback('idle')
                }}
                className="shrink-0 text-[8.5px] font-bold uppercase tracking-[0.08em] text-champagne/60 transition-colors hover:text-champagne"
              >
                Retry
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between gap-3"
            >
              <p className="text-[9px] font-medium text-silver/30">
                {completedMessage(challengeAwarded)}
              </p>
              <button
                type="button"
                onClick={checkAnswer}
                disabled={selected === null}
                className="gold-button inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-champagne/25 px-3.5 text-[10.5px] font-extrabold text-[#171105] disabled:opacity-35"
              >
                Lock in answer
                <ArrowRight size={12} strokeWidth={2.3} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}

function completedMessage(awarded: boolean): string {
  return awarded ? 'Come back tomorrow for a new challenge.' : 'Choose the answer you would actually make.'
}
