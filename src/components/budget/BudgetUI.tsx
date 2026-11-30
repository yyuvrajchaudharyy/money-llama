import type { ReactNode } from 'react'
import clsx from 'clsx'
import { BUDGET_CATEGORY_BY_ID, type BudgetCategoryId } from '../../data/budget'
import { BUDGET_CATEGORY_ICONS, BUDGET_STATUS_META } from '../../lib/budgetVisuals'
import type { BudgetStatus } from '../../lib/budget'

export const budgetPanelClass =
  'relative overflow-hidden rounded-[22px] border border-white/[0.065] bg-[linear-gradient(145deg,rgba(9,22,39,0.92),rgba(5,12,22,0.96))] shadow-[0_24px_70px_-42px_rgba(0,0,0,0.9)]'

interface CategoryIconProps {
  categoryId: BudgetCategoryId
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const categoryIconSizes = {
  sm: 'h-6 w-6 rounded-lg',
  md: 'h-8 w-8 rounded-[10px]',
  lg: 'h-10 w-10 rounded-xl',
}

export function CategoryIcon({ categoryId, size = 'md', className }: CategoryIconProps) {
  const category = BUDGET_CATEGORY_BY_ID[categoryId]
  const Icon = BUDGET_CATEGORY_ICONS[categoryId]
  const iconSize = size === 'sm' ? 11 : size === 'lg' ? 17 : 14
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'grid shrink-0 place-items-center border',
        categoryIconSizes[size],
        className,
      )}
      style={{
        backgroundColor: `${category.color}16`,
        borderColor: `${category.color}30`,
        color: category.color,
      }}
    >
      <Icon size={iconSize} strokeWidth={1.9} />
    </span>
  )
}

interface ProgressTrackProps {
  value: number
  tone?: BudgetStatus
  className?: string
  barClassName?: string
  color?: string
}

export function ProgressTrack({
  value,
  tone = 'safe',
  className,
  barClassName,
  color,
}: ProgressTrackProps) {
  const meta = BUDGET_STATUS_META[tone]
  return (
    <div
      className={clsx('overflow-hidden rounded-full bg-white/[0.065]', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(Math.min(100, Math.max(0, value)))}
    >
      <div
        className={clsx(
          'h-full rounded-full bg-gradient-to-r transition-[width] duration-700',
          !color && meta.barClass,
          barClassName,
        )}
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          ...(color
            ? { backgroundImage: `linear-gradient(90deg, ${color}99, ${color})` }
            : {}),
        }}
      />
    </div>
  )
}

export function StatusPill({
  status,
  className,
}: {
  status: BudgetStatus
  className?: string
}) {
  const meta = BUDGET_STATUS_META[status]
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.09em]',
        meta.badgeClass,
        className,
      )}
    >
      {meta.label}
    </span>
  )
}

export function BudgetSectionHeading({
  eyebrow,
  title,
  description,
  action,
  id,
  icon,
}: {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
  id?: string
  icon?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.18em] text-champagne/50">
          {icon}
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-1 text-[19px] font-extrabold tracking-[-0.04em] text-white sm:text-[21px]"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-1 max-w-[580px] text-[9.5px] font-medium leading-relaxed text-silver/33">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function BudgetEmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center px-5 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/15 bg-gold/[0.055] text-champagne/70">
        {icon}
      </span>
      <p className="mt-3 text-[13px] font-bold text-white">{title}</p>
      <p className="mt-1 max-w-[340px] text-[9.5px] font-medium leading-relaxed text-silver/35">
        {description}
      </p>
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  )
}

export function BudgetHint({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={clsx(
        'flex items-start gap-1.5 rounded-xl border border-white/[0.045] bg-white/[0.015] px-3 py-2 text-[7.5px] font-medium leading-relaxed text-silver/24',
        className,
      )}
    >
      {children}
    </p>
  )
}
