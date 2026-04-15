import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { KpiCard } from '@/components/dashboard/KpiCard'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { kpiMetrics, recentActivity, mockUsers } from '@/data/mockData'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = { title: 'Dashboard' }

const statusVariant: Record<string, 'success' | 'danger' | 'warning' | 'neutral'> = {
  active: 'success',
  inactive: 'neutral',
  pending: 'warning',
  suspended: 'danger',
}

export default function DashboardPage() {
  const topUsers = mockUsers.slice(0, 5)

  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        subtitle="Welcome back, Mario. Here's what's happening today."
      />

      {/* KPI Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {kpiMetrics.map((metric) => (
          <KpiCard key={metric.id} metric={metric} />
        ))}
      </section>

      {/* Bottom grid: activity + top users */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Recent Activity — wider */}
        <Card className="lg:col-span-3">
          <CardHeader
            title="Recent Activity"
            subtitle="Latest actions across the platform"
          />
          <CardBody>
            <RecentActivity items={recentActivity} />
          </CardBody>
        </Card>

        {/* Top users */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Top Users"
            subtitle="Most active members this month"
          />
          <CardBody noPadding>
            <ul className="divide-y divide-gray-800">
              {topUsers.map((user) => (
                <li key={user.id} className="flex items-center gap-3 px-5 py-3">
                  <Avatar initials={user.avatar} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-200 truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <Badge variant={statusVariant[user.status] ?? 'neutral'}>
                    {user.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </section>

      {/* Quick stats bar */}
      <section className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'New signups today', value: '47' },
          { label: 'Support tickets open', value: '12' },
          { label: 'Avg. session duration', value: '4m 38s' },
          { label: 'Pages served today', value: '284k' },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 flex flex-col gap-1"
          >
            <p className="text-xl font-bold text-gray-50 tabular-nums">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </section>
    </>
  )
}
