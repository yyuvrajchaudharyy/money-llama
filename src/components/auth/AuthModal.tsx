import { motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import clsx from 'clsx'
import { Modal } from '../ui/Modal'
import { LogoMark } from '../ui/Logo'
import { useApp } from '../../app/AppContext'
import { useToast } from '../../app/ToastContext'

export type AuthMode = 'login' | 'signup'

interface AuthModalProps {
  open: boolean
  mode: AuthMode
  onClose: () => void
}

const inputShell =
  'h-[50px] w-full rounded-[14px] border border-white/[0.09] bg-white/[0.035] pl-11 pr-11 text-[13px] font-medium text-white placeholder:text-silver/35 transition-colors focus:border-gold/55 focus:bg-gold/[0.035] focus:outline-none'

async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(`moneylama.local:${password}`),
    )
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
  }
  return `fallback:${password}`
}

export function AuthModal({ open, mode: initialMode, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { enterDemo, registerAccount, loginAccount } = useApp()
  const { showToast } = useToast()

  useEffect(() => {
    if (!open) return
    setMode(initialMode)
    setError('')
    setShowPassword(false)
  }, [open, initialMode])

  function switchMode(nextMode: AuthMode) {
    if (nextMode === mode) return
    setMode(nextMode)
    setError('')
  }

  function enterAsDemo() {
    enterDemo()
    showToast('Welcome back, Aarav. Your demo is ready.')
    onClose()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address to continue.')
      return
    }

    if (mode === 'signup' && name.trim().length < 2) {
      setError('Tell us your name — at least 2 characters.')
      return
    }

    if (password.length < 4) {
      setError('Use at least 4 characters for your local account password.')
      return
    }

    setBusy(true)
    try {
      const passwordHash = await hashPassword(password)
      const result =
        mode === 'signup'
          ? registerAccount({ name, email, passwordHash })
          : loginAccount({ email, passwordHash })

      if (!result.ok) {
        setError(result.error ?? 'Could not continue. Try again.')
        return
      }

      const displayName = result.session?.name ?? name.trim().split(/\s+/)[0] ?? 'friend'
      showToast(
        mode === 'signup'
          ? `Welcome to MoneyLlama, ${displayName}.`
          : `Welcome back, ${displayName}.`,
      )
      onClose()
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={mode === 'login' ? 'Log in to MoneyLlama' : 'Create a local MoneyLlama account'}
      className="max-w-[460px]"
    >
      <div className="relative overflow-hidden px-5 pb-6 pt-9 sm:px-8 sm:pb-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-gold/15 blur-[80px]" />
        <div className="pointer-events-none absolute -left-24 top-28 h-48 w-48 rounded-full bg-[#12315c]/60 blur-[70px]" />

        <div className="relative">
          <div className="mb-5 flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.23em] text-champagne/65">
                Your money companion
              </p>
              <h2 className="mt-0.5 text-[21px] font-extrabold tracking-[-0.035em] text-white">
                {mode === 'login' ? 'Welcome back.' : 'Start your money story.'}
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/[0.065] bg-black/20 p-1">
            {(
              [
                ['login', 'Log in'],
                ['signup', 'Create account'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => switchMode(value)}
                aria-pressed={mode === value}
                className={clsx(
                  'relative h-9 rounded-[9px] text-[12px] font-bold transition-colors',
                  mode === value ? 'text-[#171105]' : 'text-silver hover:text-white',
                )}
              >
                {mode === value ? (
                  <motion.span
                    layoutId="auth-tab"
                    className="absolute inset-0 rounded-[9px] bg-gradient-to-br from-champagne to-gold shadow-[0_5px_20px_-8px_rgba(201,149,50,0.7)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {mode === 'signup' ? (
              <label htmlFor="auth-name" className="block">
                <span className="mb-1.5 block text-[11px] font-semibold text-silver/80">First name</span>
                <span className="relative block">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-silver/45" size={16} strokeWidth={1.7} />
                  <input
                    id="auth-name"
                    name="name"
                    autoComplete="given-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Aarav"
                    className={inputShell}
                  />
                </span>
              </label>
            ) : null}

            <label htmlFor="auth-email" className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-silver/80">Email</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-silver/45" size={16} strokeWidth={1.7} />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={inputShell}
                />
              </span>
            </label>

            <label htmlFor="auth-password" className="block">
              <span className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-silver/80">
                Password
                <span className="font-medium normal-case text-silver/40">
                  {mode === 'signup' ? '4+ characters' : 'Your local password'}
                </span>
              </span>
              <span className="relative block">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-silver/45" size={16} strokeWidth={1.7} />
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className={inputShell}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-silver/55 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </span>
            </label>

            {error ? (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-gold/20 bg-gold/[0.07] px-3 py-2 text-[11.5px] font-medium text-champagne"
                role="alert"
              >
                {error}
              </motion.p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="gold-button mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-[14px] border border-champagne/25 text-[13px] font-extrabold disabled:pointer-events-none disabled:opacity-60"
            >
              {busy
                ? 'Please wait…'
                : mode === 'login'
                  ? 'Enter MoneyLlama'
                  : 'Create account'}
              <ArrowRight size={15} strokeWidth={2.2} />
            </button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <span className="soft-divider flex-1" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-silver/35">or</span>
            <span className="soft-divider flex-1" />
          </div>

          <button
            type="button"
            onClick={enterAsDemo}
            className="flex h-[46px] w-full items-center justify-center gap-2.5 rounded-[13px] border border-gold/20 bg-gold/[0.055] text-[12px] font-bold text-champagne transition-colors hover:border-gold/40 hover:bg-gold/[0.1]"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15">
              <ShieldCheck size={12} />
            </span>
            Continue as Aarav · demo profile
          </button>

          <p className="mt-4 text-center text-[10px] leading-relaxed text-silver/35">
            Accounts and progress are saved only in this browser. Nothing is sent to a server, and
            no real bank data is connected. Please never enter a real banking password.
          </p>
        </div>
      </div>
    </Modal>
  )
}
