import clsx from 'clsx'
import { useId } from 'react'

interface GoldCoinProps {
  className?: string
  size?: number
}

export function GoldCoin({ className, size = 40 }: GoldCoinProps) {
  const id = useId().replace(/:/g, '')
  const face = `coin-face-${id}`
  const rim = `coin-rim-${id}`

  return (
    <span
      className={clsx('relative inline-block shrink-0 drop-shadow-[0_6px_14px_rgba(201,149,50,0.28)]', className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full">
        <defs>
          <radialGradient id={face} cx="34%" cy="24%" r="78%">
            <stop offset="0%" stopColor="#FFF4C9" />
            <stop offset="28%" stopColor="#F4D483" />
            <stop offset="64%" stopColor="#D2A244" />
            <stop offset="100%" stopColor="#9E6920" />
          </radialGradient>
          <linearGradient id={rim} x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFE9A9" />
            <stop offset=".48" stopColor="#C99532" />
            <stop offset="1" stopColor="#815416" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="25" r="22" fill="#6B4413" opacity=".4" />
        <circle cx="24" cy="23" r="21" fill={`url(#${rim})`} />
        <circle cx="24" cy="23" r="18.2" fill={`url(#${face})`} stroke="#F7E5AA" strokeWidth=".55" />
        <circle cx="24" cy="23" r="14.5" fill="none" stroke="#8F621F" strokeWidth=".65" opacity=".5" />
        <path
          d="M19 17.6v-4.4l3 2.3h4l3-2.3v4.4c1.8 1.2 3 3.3 3 5.6v4.2a3.7 3.7 0 0 1-3.7 3.7h-8.6a3.7 3.7 0 0 1-3.7-3.7v-4.2c0-2.3 1.2-4.4 3-5.6Z"
          fill="#6F4615"
        />
        <ellipse cx="24" cy="26.2" rx="3.3" ry="2.3" fill="#F3D27A" opacity=".9" />
        <path d="M13.2 9.3c1.9-1.9 4.5-3.2 7.2-3.8" stroke="#FFF7D9" strokeWidth="1.3" strokeLinecap="round" opacity=".75" />
      </svg>
    </span>
  )
}
