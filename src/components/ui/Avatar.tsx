import clsx from 'clsx'
import { getInitials } from '../../lib/format'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showStatus?: boolean
}

const sizes = {
  sm: 'h-8 w-8 text-[12px]',
  md: 'h-10 w-10 text-[14px]',
  lg: 'h-14 w-14 text-[20px]',
}

export function Avatar({ name, size = 'md', className, showStatus = false }: AvatarProps) {
  return (
    <span
      className={clsx(
        'relative inline-grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#916924] via-[#3a2c14] to-[#0b1625] p-px',
        sizes[size],
        className,
      )}
      aria-hidden="true"
    >
      <span className="font-display grid h-full w-full place-items-center rounded-full border border-white/[0.08] bg-[radial-gradient(circle_at_35%_25%,#19334f,#081321_72%)] italic leading-none tracking-[-0.02em] text-champagne">
        {getInitials(name) || 'A'}
      </span>
      {showStatus ? (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-[2px] border-[#07101d] bg-champagne" />
      ) : null}
    </span>
  )
}
