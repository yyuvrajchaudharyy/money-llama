import { motion } from 'framer-motion'
import { ArrowLeft, Play, CheckCircle2, Sparkles } from 'lucide-react'
import { useApp } from '../../app/AppContext'
import { getTopic, type TopicId, type LearnLevelId } from '../../data/topics'
import { getTopicCompletionPercent } from '../../lib/topicProgress'
import { formatPoints } from '../../lib/format'
import clsx from 'clsx'

interface TopicLevelSelectionScreenProps {
  topic: TopicId
  onBack: () => void
  onLevelSelect: (levelId: LearnLevelId) => void
}

const LEVEL_ORDER: LearnLevelId[] = ['beginner', 'intermediate', 'pro']

export function TopicLevelSelectionScreen({ topic, onBack, onLevelSelect }: TopicLevelSelectionScreenProps) {
  const { topics } = useApp()
  const topicData = getTopic(topic)
  const levels = topics.levels[topic]

  return (
    <section aria-labelledby="level-heading" className="relative">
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
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} />
              Topics
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/18 bg-gold/[0.06] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-champagne/70">
              {topicData.title}
            </span>
          </div>

          <div className="mt-6">
            <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
              Choose a level
            </p>
            <h1 id="level-heading" className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]">
              {topicData.title} · levels
            </h1>
            <p className="mt-3 max-w-[520px] text-[11.5px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
              Beginner covers the core idea. Intermediate shows how it works in practice. Pro goes
              into nuance and strategy. Each level has six questions.
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            {topicData.levels.map((level) => {
              const progress = levels?.[level.level]
              const pct = progress ? getTopicCompletionPercent(topic, level.level, topics) : 0
              const completed = progress?.completed ?? false
              return (
                <motion.article
                  key={level.level}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * LEVEL_ORDER.indexOf(level.level), ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onLevelSelect(level.level)}
                  className={clsxLevel(completed)}
                >
                  <div className="relative flex items-center justify-between gap-3 p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-[24px] italic leading-none text-champagne/40">
                          {LEVEL_ORDER.indexOf(level.level) + 1}
                        </span>
                        {completed ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-emerald-300/85">
                            <CheckCircle2 size={10} strokeWidth={2.2} />
                            Completed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-gold/20 bg-gold/[0.07] px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-champagne/80">
                            <Sparkles size={10} strokeWidth={2.2} />
                            Ready
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-[20px] font-extrabold leading-none tracking-[-0.04em] text-white">
                        {level.title}
                      </h3>
                      <p className="font-display mt-1 text-[15px] italic leading-tight text-champagne/70">
                        {level.subtitle}
                      </p>
                      <p className="mt-2.5 text-[10px] font-medium leading-[1.65] text-silver/42">
                        Six questions · {formatPoints(level.questions.length * 10)} max LP
                      </p>
                    </div>
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/15 bg-gold/[0.06] text-champagne">
                      <Play size={13} fill="currentColor" />
                    </div>
                  </div>
                  <div className="mt-4 border-t border-white/[0.05] pt-4">
                    <div className="flex items-center justify-between text-[8.5px] font-semibold mb-2">
                      <span className="text-silver/30">Your progress</span>
                      <span className={completed ? 'text-emerald-400/80' : 'text-champagne/70'}>
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4]"
                      />
                    </div>
                    {completed ? (
                      <p className="mt-2 flex items-center gap-1 text-[8px] font-bold text-emerald-400/80">
                        Level mastered · best {progress?.bestCorrect} of 6
                      </p>
                    ) : (
                      <p className="mt-2 flex items-center gap-1 text-[8px] font-bold text-silver/40">
                        Tap to start this level
                      </p>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>

          <p className="mt-4 flex items-start gap-2 px-1 text-[8px] font-medium leading-[1.6] text-silver/20">
            <span className="mt-0.5 shrink-0 text-gold/30">●</span>
            You can retake any level to improve your score. Points are awarded once per newly
            mastered question.
          </p>
        </div>
      </motion.div>
    </section>
  )
}

function clsxLevel(completed: boolean): string {
  return clsx(
    'relative overflow-hidden rounded-[24px] border p-5 transition-all duration-200',
    completed
      ? 'border-gold/28 bg-[linear-gradient(150deg,rgba(22,38,52,0.94),rgba(8,18,31,0.96))]'
      : 'border-white/[0.065] bg-[linear-gradient(150deg,rgba(11,26,46,0.88),rgba(7,15,28,0.92))] hover:border-gold/25 hover:bg-gold/[0.05]',
  )
}


