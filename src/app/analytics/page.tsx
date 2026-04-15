import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Download, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import clsx from 'clsx'

export const metadata: Metadata = { title: 'Analytics' }

const topPages = [
  { path: '/home', views: 38420, change: 4.2, trend: 'up' as const },
  { path: '/products', views: 24810, change: 11.5, trend: 'up' as const },
  { path: '/checkout', views: 18930, change: -3.8, trend: 'down' as const },
  { path: '/blog', views: 14200, change: 22.1, trend: 'up' as const },
  { path: '/pricing', views: 9870, change: -1.2, trend: 'down' as const },
  { path: '/about', views: 5300, change: 0.8, trend: 'up' as const },
]

const trafficSources = [
  { source: 'Organic Search', sessions: 21400, pct: 44 },
  { source: 'Direct', sessions: 12300, pct: 26 },
  { source: 'Referral', sessions: 7600, pct: 16 },
  { source: 'Social Media', sessions: 5100, pct: 10 },
  { source: 'Email', sessions: 1900, pct: 4 },
]

const monthlyData = [
  { month: 'Oct', users: 9800, revenue: 38400 },
  { month: 'Nov', users: 10200, revenue: 41200 },
  { month: 'Dec', users: 11100, revenue: 43600 },
  { month: 'Jan', users: 10700, revenue: 40100 },
  { month: 'Feb', users: 11800, revenue: 45900 },
  { month: 'Mar', users: 12485, revenue: 48290 },
]

const maxUsers = Math.max(...monthlyData.map((d) => d.users))
const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue))

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Platform performance for the last 6 months"
        action={
          <Button variant="secondary" size="sm">
            <Download size={14} />
            Export CSV
          </Button>
        }
      />

      {/* Summary stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Pageviews', value: '1.24M', change: 9.1, trend: 'up' as const },
          { label: 'Unique Visitors', value: '284k', change: 6.4, trend: 'up' as const },
          { label: 'Bounce Rate', value: '38.2%', change: -2.3, trend: 'down' as const },
          { label: 'Avg. Session', value: '4m 38s', change: 1.1, trend: 'up' as const },
        ].map(({ label, value, change, trend }) => (
          <div
            key={label}
            className="bg-gray-900 border border-gray-800 rounded-xl p-4"
          >
            <p className="text-2xl font-bold text-gray-50 tabular-nums">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{label}</p>
            <div
              className={clsx(
                'mt-2 inline-flex items-center gap-1 text-xs font-medium',
                trend === 'up' ? 'text-emerald-400' : 'text-red-400',
              )}
            >
              {trend === 'up' ? (
                <ArrowUpRight size={13} />
              ) : (
                <ArrowDownRight size={13} />
              )}
              {Math.abs(change)}% vs prev. period
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* User growth bar chart (CSS-based) */}
        <Card>
          <CardHeader title="Monthly Active Users" subtitle="Oct 2023 – Mar 2024" />
          <CardBody>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((d) => {
                const pct = Math.round((d.users / maxUsers) * 100)
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500 tabular-nums">
                      {(d.users / 1000).toFixed(1)}k
                    </span>
                    <div
                      className="w-full rounded-t-md bg-indigo-600/80 hover:bg-indigo-500 transition-colors"
                      style={{ height: `${pct}%` }}
                      title={`${d.month}: ${d.users.toLocaleString()} users`}
                    />
                    <span className="text-xs text-gray-500">{d.month}</span>
                  </div>
                )
              })}
            </div>
          </CardBody>
        </Card>

        {/* Revenue bar chart */}
        <Card>
          <CardHeader title="Monthly Revenue" subtitle="Oct 2023 – Mar 2024" />
          <CardBody>
            <div className="flex items-end gap-2 h-40">
              {monthlyData.map((d) => {
                const pct = Math.round((d.revenue / maxRevenue) * 100)
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-500 tabular-nums">
                      ${(d.revenue / 1000).toFixed(0)}k
                    </span>
                    <div
                      className="w-full rounded-t-md bg-emerald-600/80 hover:bg-emerald-500 transition-colors"
                      style={{ height: `${pct}%` }}
                      title={`${d.month}: $${d.revenue.toLocaleString()}`}
                    />
                    <span className="text-xs text-gray-500">{d.month}</span>
                  </div>
                )
              })}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Top pages */}
        <Card className="lg:col-span-3">
          <CardHeader title="Top Pages" subtitle="By pageviews this month" />
          <CardBody noPadding>
            <table className="min-w-full divide-y divide-gray-800">
              <thead>
                <tr className="bg-gray-900/80">
                  <th className="px-5 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Page
                  </th>
                  <th className="px-5 py-2.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="px-5 py-2.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Change
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {topPages.map((p) => (
                  <tr key={p.path} className="hover:bg-gray-800/40 transition-colors">
                    <td className="px-5 py-3 text-sm font-mono text-indigo-400">
                      {p.path}
                    </td>
                    <td className="px-5 py-3 text-sm text-right text-gray-300 tabular-nums">
                      {p.views.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 text-sm text-right tabular-nums">
                      <span
                        className={clsx(
                          'inline-flex items-center gap-0.5 font-medium',
                          p.trend === 'up' ? 'text-emerald-400' : 'text-red-400',
                        )}
                      >
                        {p.trend === 'up' ? (
                          <ArrowUpRight size={13} />
                        ) : (
                          <ArrowDownRight size={13} />
                        )}
                        {Math.abs(p.change)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardBody>
        </Card>

        {/* Traffic sources */}
        <Card className="lg:col-span-2">
          <CardHeader title="Traffic Sources" subtitle="Sessions by channel" />
          <CardBody>
            <ul className="space-y-3">
              {trafficSources.map(({ source, sessions, pct }) => (
                <li key={source}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-300">{source}</span>
                    <span className="text-sm text-gray-500 tabular-nums">
                      {sessions.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-0.5 text-xs text-gray-600 text-right">{pct}%</p>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    </>
  )
}
