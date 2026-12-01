import { motion } from 'framer-motion'
import { ArrowRight, LogOut, RefreshCcw, ShieldCheck, Sparkles, Globe } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Modal } from '../ui/Modal'
import { Avatar } from '../ui/Avatar'
import { useApp } from '../../app/AppContext'
import { useLanguage } from '../../app/LanguageContext'
import { useToast } from '../../app/ToastContext'
import { DEMO_USER } from '../../data/demo'
import { Language } from '../../app/LanguageContext'
import { formatPoints } from '../../lib/format'
import { getQuizSummary } from '../../lib/quizProgress'
import { Button } from '../ui/Buttons'

interface ProfileModalProps {
  open: boolean
  onClose: () => void
}

export function ProfileModal({ open, onClose }: ProfileModalProps) {
  const { session, isDemo, points, challengeAwarded, quiz, resetDemo, signOut, getTimeSpent } = useApp()
  const { language, setLanguage, t } = useLanguage()
  const { showToast } = useToast()
  const [confirmReset, setConfirmReset] = useState(false)
  const name = session?.name ?? DEMO_USER.name
  const quizSummary = getQuizSummary(quiz)
  const totalSeconds = getTimeSpent()
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const timeDisplay = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`

  const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिन्दी (Hindi)' },
  ]

  function handleLanguageChange(value: string) {
    setLanguage(value as Language)
  }

  useEffect(() => {
    if (!open) setConfirmReset(false)
  }, [open])

  function handleReset() {
    resetDemo()
    setConfirmReset(false)
    showToast(isDemo ? 'Demo restored to its starting state.' : 'Your local progress has been reset.')
    onClose()
  }

  function handleSignOut() {
    signOut()
    showToast(isDemo ? 'You have left the demo.' : 'Signed out. Your data stays on this device.')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} ariaLabel="Profile and account options" className="max-w-[440px]">
      <div className="relative">
        <div className="relative overflow-hidden border-b border-white/[0.055] px-5 pb-6 pt-8 sm:px-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-gold/[0.14] blur-[60px]" />
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-15 [mask-image:linear-gradient(135deg,black,transparent_68%)]" />

          <div className="relative flex items-center gap-4">
            <Avatar name={name} size="lg" showStatus />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-[23px] font-extrabold tracking-[-0.045em] text-white">{name}</h2>
                <span className="rounded-full border border-gold/20 bg-gold/[0.08] px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.1em] text-champagne/70">
                  {isDemo ? 'Demo' : 'Local'}
                </span>
              </div>
              <p className="mt-1 truncate text-[10px] font-medium text-silver/40">{session?.email ?? DEMO_USER.email}</p>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.055] bg-white/[0.025] px-3 py-2">
                <div className="flex items-center gap-2">
                  <Globe size={13} className="text-gold/70" />
                  <span className="text-[9.5px] font-bold text-silver/10">{t('profile.language')}</span>
                </div>
                <select
                  value={language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="rounded bg-transparent border-none text-[9.5px] font-semibold text-white focus:ring-0 cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <p className="mt-1.5 text-[8.5px] font-semibold text-gold/50">
                {isDemo
                  ? `Level ${DEMO_USER.level} · ${DEMO_USER.tier} · ${DEMO_USER.city}`
                  : 'Saved only in this browser'}
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <div className="grid grid-cols-3 gap-2">
            {[
              ['Llama Points', formatPoints(points)],
              ['Day streak', String(isDemo ? DEMO_USER.streak : 0)],
              ['Levels done', `${quizSummary.levelsCompleted}/3`],
              ['Time spent', timeDisplay],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/[0.055] bg-white/[0.025] p-3 text-center">
                <p className="text-[17px] font-extrabold tracking-[-0.03em] text-white">{value}</p>
                <p className="mt-1 text-[8px] font-semibold text-silver/32">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-gold/[0.11] bg-gold/[0.035] px-3 py-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/[0.1] text-champagne">
              <Sparkles size={11} />
            </span>
            <p className="text-[9px] font-medium leading-[1.6] text-silver/45">
              {challengeAwarded
                ? 'Today’s challenge is complete. Your +50 LP is safe.'
                : 'Your daily challenge is ready. A small win is waiting.'}
            </p>
          </div>

          <div className="mt-4">
            {confirmReset ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-gold/18 bg-gold/[0.055] p-3.5"
              >
                <p className="text-[10px] font-bold text-champagne">
                  {isDemo ? 'Reset your demo progress?' : 'Reset your local progress?'}
                </p>
                <p className="mt-1 text-[9px] font-medium leading-relaxed text-silver/40">
                  {isDemo
                    ? 'Points, quiz levels, challenge completion and the demo identity return to the starting state.'
                    : 'Points, quiz levels and challenge completion return to the starting state. Your account and saved feature data stay on this device.'}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-8 flex-1 rounded-lg bg-gradient-to-r from-champagne to-gold text-[9px] font-extrabold text-[#171105]"
                  >
                    {isDemo ? 'Yes, reset demo' : 'Yes, reset progress'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="h-8 flex-1 rounded-lg border border-white/[0.09] text-[9px] font-bold text-silver/60 transition-colors hover:bg-white/[0.04]"
                  >
                    Keep progress
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/[0.075] bg-white/[0.025] text-[10px] font-bold text-silver/58 transition-colors hover:border-gold/20 hover:text-white"
                >
                  <RefreshCcw size={12} />
                  {isDemo ? 'Reset demo' : 'Reset progress'}
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/[0.075] bg-white/[0.025] text-[10px] font-bold text-silver/58 transition-colors hover:border-gold/20 hover:text-white"
                >
                  <LogOut size={12} />
                  Return to welcome
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-white/[0.045] px-3 py-2.5">
            <ShieldCheck size={12} className="mt-0.5 shrink-0 text-gold/50" />
            <p className="text-[8.5px] font-medium leading-[1.65] text-silver/30">
              {isDemo
                ? 'This is a local demo profile with illustrative data. Account settings, notifications and support arrive in Phase 6. No personal financial information is requested or stored.'
                : 'This local account is saved only in this browser. Your entries stay on this device and are never sent to a server.'}
            </p>
          </div>

          <Button
            variant="ghost"
            size="md"
            onClick={onClose}
            className="mt-3 h-10 w-full text-[10px] font-semibold text-silver/45"
            trailing={<ArrowRight size={12} />}
          >
            Back to my dashboard
          </Button>
        </div>
      </div>
    </Modal>
  )
}
