import clsx from 'clsx'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  initials: string
  size?: AvatarSize
  color?: string
  className?: string
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-11 w-11 text-base',
  xl: 'h-14 w-14 text-lg',
}

const colors = [
  'bg-indigo-600',
  'bg-violet-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-teal-600',
  'bg-pink-600',
]

function getColor(initials: string): string {
  let sum = 0
  for (const ch of initials) sum += ch.charCodeAt(0)
  return colors[sum % colors.length]!
}

export function Avatar({ initials, size = 'md', color, className }: AvatarProps) {
  const bg = color ?? getColor(initials)
  return (
    <span
      className={clsx(
        'inline-flex items-center justify-center rounded-full font-semibold text-white select-none shrink-0',
        bg,
        sizeClasses[size],
        className,
      )}
    >
      {initials.slice(0, 2).toUpperCase()}
    </span>
  )
}
