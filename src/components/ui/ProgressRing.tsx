import { motion, useReducedMotion } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import clsx from 'clsx'

interface ProgressRingProps {
  value: number
  size?: number
  strokeWidth?: number
  children?: ReactNode
  className?: string
  trackClassName?: string
  delay?: number
}

export function ProgressRing({
  value,
  size = 152,
  strokeWidth = 9,
  children,
  className,
  trackClassName,
  delay = 0.18,
}: ProgressRingProps) {
  const id = useId().replace(/:/g, '')
  const reducedMotion = useReducedMotion()
  const safeValue = Math.min(Math.max(value, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (safeValue / 100) * circumference
  const gradientId = `ring-gradient-${id}`
  const glowId = `ring-glow-${id}`

  return (
    <div
      className={clsx('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${Math.round(safeValue)} percent complete`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E4A5" />
            <stop offset="48%" stopColor="#F3D27A" />
            <stop offset="100%" stopColor="#B97E24" />
          </linearGradient>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={strokeWidth}
          className={trackClassName}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: reducedMotion ? 0 : 1.5, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
          filter={`url(#${glowId})`}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - strokeWidth - 2}
          fill="none"
          stroke="rgba(243,210,122,0.08)"
          strokeWidth="1"
          strokeDasharray="1 7"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}
