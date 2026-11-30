import { motion } from 'framer-motion'
import { ArrowLeft, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { useApp } from '../../app/AppContext'
import { TOPICS, type TopicId } from '../../data/topics'
import { getTopicCompletionPercent } from '../../lib/topicProgress'
import { formatPoints } from '../../lib/format'

interface TopicSelectionScreenProps {
  onExit: () => void
  onTopicSelect: (topicId: TopicId) => void
}

export function TopicSelectionScreen({ onExit, onTopicSelect }: TopicSelectionScreenProps) {
  const { topics } = useApp()
  const [pressed, setPressed] = useState<TopicId | null>(null)

  return (
    <section aria-labelledby="topic-heading" className="relative">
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
              Learning path
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/18 bg-emerald-400/[0.055] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em] text-emerald-300/80">
              <TrendingUp size={11} />
              Practice by topic
            </span>
          </div>

          <div className="mt-6">
            <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
              Choose a topic
            </p>
            <h1 id="topic-heading" className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]">
              Learn by topic.{' '}
              <span className="gold-text font-display text-[1.06em] font-normal italic tracking-[-0.025em]">
                Pick what matters to you.
              </span>
            </h1>
            <p className="mt-3 max-w-[520px] text-[11.5px] font-medium leading-[1.7] text-silver/48 sm:text-[12px]">
              Each topic has beginner, intermediate and pro levels with six questions per level.
              Pick a topic, choose your level, and start.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((topic, index) => {
              const levels = topics.levels[topic.id]
              const beginnerPct = levels?.beginner ? getTopicCompletionPercent(topic.id, 'beginner', topics) : 0
              const intermediatePct = levels?.intermediate ? getTopicCompletionPercent(topic.id, 'intermediate', topics) : 0
              const proPct = levels?.pro ? getTopicCompletionPercent(topic.id, 'pro', topics) : 0
              const maxPct = Math.max(beginnerPct, intermediatePct, proPct)
              const anyCompleted = [beginnerPct, intermediatePct, proPct].some((p) => p === 100)

              return (
                <motion.article
                  key={topic.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
                  whileTap={pressed === topic.id ? { scale: 0.98 } : undefined}
                  onPointerDown={() => setPressed(topic.id)}
                  onPointerUp={() => setPressed(null)}
                  onPointerLeave={() => setPressed(null)}
                  onClick={() => onTopicSelect(topic.id)}
                  className={clsx(
                    'relative flex flex-col overflow-hidden rounded-[24px] border p-5 h-full transition-all duration-200',
                    pressed
                      ? 'border-gold/35 bg-gold/[0.1] shadow-[0_0_0_1px_rgba(201,149,50,0.35)]'
                      : 'border-white/[0.065] bg-[linear-gradient(150deg,rgba(11,26,46,0.88),rgba(7,15,28,0.92))] hover:border-gold/25 hover:bg-gold/[0.05]',
                  )}
                >
                  <div className="relative flex flex-col h-full">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/[0.07] blur-[40px]" />
                    <div className="relative z-10 flex flex-col gap-3 p-5 h-full">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.06] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.09em] text-champagne/70">
                        {topic.subtitle.split(' ')[0]}
                      </span>
                      <h3 className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-white">
                        {topic.title}
                      </h3>
                      <p className="mt-1.5 text-[10px] font-medium leading-[1.6] text-silver/42">
                        {topic.description}
                      </p>

                      <div className="mt-3 grid grid-cols-3 divide-x divide-white/[0.055] rounded-xl border border-white/[0.055] bg-black/15 py-2">
                        {[
                          [`${topic.levels[0].questions.length}`, 'Qs per level'],
                          ['3', 'levels'],
                          [`${formatPoints(180)}`, 'max LP'],
                        ].map(([value, label]) => (
                          <div key={label} className="px-2 text-center">
                            <p className="text-[11px] font-extrabold tracking-[-0.02em] text-white/90">{value}</p>
                            <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.09em] text-silver/28">
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto pt-4">
                        <div className="flex items-center justify-between text-[8.5px] font-semibold text-silver/30 mb-2">
                          <span>Your progress</span>
                          <span className="text-champagne/70">{maxPct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${maxPct}%` }}
                            transition={{ duration: 0.8 }}
                            className="h-full rounded-full bg-gradient-to-r from-gold via-champagne to-[#FFF1C4]"
                          />
                        </div>
                        {anyCompleted ? (
                          <p className="mt-2 flex items-center gap-1 text-[8px] font-bold text-emerald-400/80">
                            Level mastered
                          </p>
                        ) : null}
                      </div>

                      <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                        <span className="text-[8px] font-bold text-silver/40">
                          Start topic
                        </span>
                        <span className="text-[10px] font-bold text-gold/70">
                          ▸
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>

          <p className="mt-4 flex items-start gap-2 px-1 text-[8px] font-medium leading-[1.6] text-silver/20">
            <span className="mt-0.5 shrink-0 text-gold/30">●</span>
            Topic practice rewards are illustrative Llama Points, not cash or real financial returns.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
