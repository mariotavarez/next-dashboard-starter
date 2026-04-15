import {
  Users,
  DollarSign,
  Activity,
  TrendingUp,
  TrendingDown,
  LucideIcon,
} from 'lucide-react'
import clsx from 'clsx'
import type { KpiMetric } from '@/types'

const iconMap: Record<string, LucideIcon> = {
  Users,
  DollarSign,
  Activity,
  TrendingUp,
}

interface KpiCardProps {
  metric: KpiMetric
}

export function KpiCard({ metric }: KpiCardProps) {
  const Icon = iconMap[metric.icon] ?? Activity
  const isUp = metric.trend === 'up'
  const isDown = metric.trend === 'down'

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 flex flex-col gap-4 hover:border-gray-700 transition-colors">
      {/* Icon + trend */}
      <div className="flex items-start justify-between">
        <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-indigo-600/15 text-indigo-400">
          <Icon size={20} />
        </span>
        <span
          className={clsx(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
            isUp && 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
            isDown && 'bg-red-500/15 text-red-400 ring-red-500/30',
            !isUp && !isDown && 'bg-gray-500/15 text-gray-400 ring-gray-500/30',
          )}
        >
          {isUp ? <TrendingUp size={11} /> : isDown ? <TrendingDown size={11} /> : null}
          {Math.abs(metric.change)}%
        </span>
      </div>

      {/* Value + label */}
      <div>
        <p className="text-2xl font-bold text-gray-50 tabular-nums">{metric.value}</p>
        <p className="mt-1 text-sm text-gray-500">{metric.label}</p>
      </div>

      {/* Footer */}
      <p className="text-xs text-gray-600 border-t border-gray-800 pt-3">
        {metric.changeLabel}
      </p>
    </div>
  )
}
