import clsx from 'clsx'

interface LogoMarkProps {
  className?: string
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <img
      src="/final logo.webp"
      alt="MoneyLlama logo"
      className={clsx(
        'shrink-0 rounded-[30%] border border-gold/35 shadow-[0_8px_24px_-12px_rgba(201,149,50,0.6)] object-cover',
        className,
      )}
    />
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
