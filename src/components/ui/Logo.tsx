import clsx from 'clsx'
import { useId } from 'react'

interface LogoMarkProps {
  className?: string
}

export function LogoMark({ className }: LogoMarkProps) {
  const gradientId = `llama-logo-gold-${useId().replace(/:/g, '')}`

  return (
    <span
      className={clsx(
        'relative grid shrink-0 place-items-center overflow-hidden rounded-[30%] border border-gold/35 bg-[#07101e] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_24px_-12px_rgba(201,149,50,0.6)]',
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(243,210,122,0.18),transparent_55%)]" />
      <svg viewBox="0 0 48 48" fill="none" className="relative h-[78%] w-[78%]">
        <defs>
          <linearGradient id={gradientId} x1="12" y1="8" x2="37" y2="41" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F9E7AE" />
            <stop offset=".5" stopColor="#D8A845" />
            <stop offset="1" stopColor="#B97E24" />
          </linearGradient>
        </defs>
        <path
          d="M15.2 18.1V8.6l6.1 4.9h5.4l6.1-4.9v9.5A10.8 10.8 0 0 1 37 26.8V35c0 3.9-3.2 7.1-7.1 7.1H18.1A7.1 7.1 0 0 1 11 35v-8.2a10.8 10.8 0 0 1 4.2-8.7Z"
          fill={`url(#${gradientId})`}
        />
        <ellipse cx="24" cy="33.4" rx="6.2" ry="4.7" fill="#07101E" fillOpacity=".88" />
        <circle cx="18.9" cy="26.4" r="1.55" fill="#07101E" />
        <circle cx="29.1" cy="26.4" r="1.55" fill="#07101E" />
        <circle cx="19.4" cy="25.9" r=".45" fill="#FFF8E3" />
        <circle cx="29.6" cy="25.9" r=".45" fill="#FFF8E3" />
        <path d="M21.6 33.1c.7.6 1.6.9 2.4.9s1.7-.3 2.4-.9" stroke="#F3D27A" strokeWidth=".9" strokeLinecap="round" />
      </svg>
    </span>
  )
}

interface LogoProps {
  className?: string
  markClassName?: string
  textClassName?: string
  compact?: boolean
}

export function Logo({ className, markClassName, textClassName, compact = false }: LogoProps) {
  return (
    <span className={clsx('inline-flex items-center gap-2.5', className)} aria-label="MoneyLlama">
      <LogoMark className={clsx(compact ? 'h-8 w-8' : 'h-10 w-10', markClassName)} />
      <span
        className={clsx(
          'font-extrabold uppercase leading-none tracking-[-0.045em] text-white',
          compact ? 'text-[15px]' : 'text-[18px]',
          textClassName,
        )}
      >
        Money<span className="gold-text">Llama</span>
      </span>
    </span>
  )
}
