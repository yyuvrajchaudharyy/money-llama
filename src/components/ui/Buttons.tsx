import clsx from 'clsx'
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

type ButtonVariant = 'gold' | 'outline' | 'ghost' | 'dark'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  leading?: ReactNode
  trailing?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  gold: 'gold-button border border-champagne/30 text-[#120d04] hover:brightness-[1.04]',
  outline:
    'border border-white/14 bg-white/[0.035] text-white hover:border-gold/40 hover:bg-gold/[0.07]',
  ghost: 'border border-transparent bg-transparent text-silver hover:bg-white/[0.055] hover:text-white',
  dark: 'border border-white/10 bg-[#0a1321] text-white hover:border-gold/30 hover:bg-[#0d1a2d]',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 rounded-xl px-3.5 text-[12.5px] font-semibold',
  md: 'h-11 rounded-[14px] px-5 text-[13px] font-bold',
  lg: 'h-[52px] rounded-2xl px-6 text-sm font-bold',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'gold',
    size = 'md',
    className,
    children,
    leading,
    trailing,
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={clsx(
        'group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap transition-all duration-300 active:scale-[0.975] disabled:pointer-events-none disabled:opacity-45',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {leading ? <span className="relative z-10 flex shrink-0 items-center">{leading}</span> : null}
      <span className="relative z-10">{children}</span>
      {trailing ? <span className="relative z-10 flex shrink-0 items-center">{trailing}</span> : null}
    </button>
  )
})
