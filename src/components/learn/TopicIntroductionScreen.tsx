import { motion } from 'framer-motion'
import {
  ArrowLeft,
  AlertTriangle,
  Brain,
  Clock,
  FileText,
  PieChart,
  Play,
  Share2,
  Thermometer,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'
import { useLanguage } from '../../app/LanguageContext'
import {
  getTopicIntroduction,
  type TopicIntroductionId,
} from '../../data/topicIntroductions'

const ILLUSTRATION_ICONS: Record<string, React.ComponentType<any>> = {
  TrendingUp,
  Clock,
  Share2,
  Brain,
  FileText,
  AlertTriangle,
  PieChart,
  Thermometer,
}

interface TopicIntroductionScreenProps {
  introductionId: TopicIntroductionId
  onBack: () => void
  onStartLearning: (topicId: string) => void
}

export function TopicIntroductionScreen({
  introductionId,
  onBack,
  onStartLearning,
}: TopicIntroductionScreenProps) {
  const { language, t } = useLanguage()
  const introduction = getTopicIntroduction(introductionId, language)
  const IllustrationIcon =
    ILLUSTRATION_ICONS[introduction.illustration] ?? TrendingUp
  const [pressed, setPressed] = useState<boolean>(false)

  return (
    <section aria-labelledby="intro-heading" className="relative">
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
              {t('topic.back.topics')}
            </button>
            <span
              className={clsx(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.11em]',
                'border-gold/18 bg-gold/[0.06] text-champagne/70',
              )}
            >
              <span className="h-3 w-3 rounded-full bg-gold/40" />
              {t('topic.start')}
            </span>
          </div>

          <div className="mt-8">
            <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.2em] text-champagne/55">
              {t('topic.start.learning')}
            </p>
            <h1
              id="intro-heading"
              className="mt-2 text-balance text-[34px] font-extrabold leading-[1.02] tracking-[-0.055em] text-white sm:text-[42px]"
            >
              {introduction.heading}
            </h1>
            <p className="mt-4 max-w-[520px] text-[11.5px] font-medium leading-[1.75] text-silver/48 sm:text-[12px]">
              {introduction.summary}
            </p>

            <div className="mt-8 grid lg:grid-cols-2 gap-6 items-start">
              <div className="relative flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="pointer-events-none absolute -inset-2 rounded-full bg-gold/[0.12] blur-[30px]" />
                  <div className="relative z-10 grid h-28 w-28 place-items-center rounded-full border border-gold/20 bg-gold/[0.08] shadow-[0_0_0_1px_rgba(201,149,50,0.25)]">
                    <IllustrationIcon size={20} strokeWidth={2} fill="currentColor" />
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-bold text-silver/30">
                      {t('topic.reading.time')}
                    </span>
                    <span className="text-[10px] font-extrabold text-champagne">
                      {introduction.readingTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4">
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-silver/30 mb-2">
                    {t('topic.what.you.learn')}
                  </p>
                  <p className="text-[11px] font-medium leading-[1.7] text-silver/48">
                    This introduction explains the core idea behind{' '}
                    <span className="text-white font-semibold">{introduction.heading}</span>,
                    why it matters, and how it applies in real life before you move into the levels.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-[9.5px] font-bold text-silver/40 hover:border-white/[0.2] hover:text-white transition-colors"
              >
                <ArrowLeft size={12} />
                {t('topic.back.topics')}
              </button>
              <button
                type="button"
                onClick={() => onStartLearning(introduction.topicId)}
                className={clsx(
                  'gold-button flex h-10 items-center gap-2 rounded-xl border border-champagne/25 px-5 py-2.5 text-[10px] font-extrabold text-[#171105] transition-transform',
                  pressed ? 'scale-[0.97]' : undefined,
                )}
                onPointerDown={() => setPressed(true)}
                onPointerUp={() => setPressed(false)}
                onPointerLeave={() => setPressed(false)}
              >
                {t('topic.start.learning')}
                <Play size={12} fill="currentColor" />
              </button>
            </div>

            <p className="mt-5 flex items-start gap-2 px-1 text-[8px] font-medium leading-[1.6] text-silver/20">
              <span className="mt-0.5 shrink-0 text-gold/30">●</span>
              {t('topic.revisit')}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
