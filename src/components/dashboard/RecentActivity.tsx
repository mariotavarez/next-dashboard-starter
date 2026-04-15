import { FilePlus, Pencil, Trash2, LogIn, FileDown } from 'lucide-react'
import clsx from 'clsx'
import { Avatar } from '@/components/ui/Avatar'
import type { ActivityItem } from '@/types'

const typeConfig = {
  create: {
    icon: FilePlus,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  update: {
    icon: Pencil,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
  },
  delete: {
    icon: Trash2,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
  },
  login: {
    icon: LogIn,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  export: {
    icon: FileDown,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
}

interface RecentActivityProps {
  items: ActivityItem[]
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <ul className="space-y-0 divide-y divide-gray-800">
      {items.map((item) => {
        const { icon: TypeIcon, color, bg } = typeConfig[item.type]
        return (
          <li key={item.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
            {/* Avatar */}
            <Avatar initials={item.avatar} size="sm" />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-300 leading-snug">
                <span className="font-medium text-gray-100">{item.user}</span>{' '}
                {item.action}{' '}
                <span className="font-medium text-indigo-400">{item.target}</span>
              </p>
              <p className="mt-0.5 text-xs text-gray-500">{item.timestamp}</p>
            </div>

            {/* Type icon */}
            <span
              className={clsx(
                'shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-lg mt-0.5',
                bg,
              )}
            >
              <TypeIcon size={13} className={color} />
            </span>
          </li>
        )
      })}
    </ul>
  )
}
