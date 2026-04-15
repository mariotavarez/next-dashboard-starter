'use client'

import { usePathname } from 'next/navigation'
import { Bell, Search, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

const breadcrumbMap: Record<string, string[]> = {
  '/dashboard': ['Dashboard'],
  '/users': ['Users'],
  '/analytics': ['Analytics'],
  '/settings': ['Settings'],
}

export function TopBar() {
  const pathname = usePathname()
  const crumbs = breadcrumbMap[pathname] ?? ['Dashboard']

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-gray-950 border-b border-gray-800 z-20 flex items-center justify-between px-4 md:px-6 gap-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm min-w-0">
        <span className="text-gray-500">Home</span>
        {crumbs.map((crumb) => (
          <span key={crumb} className="flex items-center gap-1.5">
            <ChevronRight size={14} className="text-gray-600 shrink-0" />
            <span className="font-medium text-gray-200 truncate">{crumb}</span>
          </span>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          />
          <input
            type="search"
            placeholder="Quick search…"
            className={clsx(
              'w-48 lg:w-64 rounded-lg border border-gray-700 bg-gray-800',
              'pl-8 pr-3 py-1.5 text-sm text-gray-200 placeholder-gray-500',
              'focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500',
              'transition-colors',
            )}
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-gray-200 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-gray-950" />
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-gray-800 transition-colors">
          <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-indigo-600 text-white text-xs font-semibold">
            MT
          </span>
          <span className="hidden lg:block text-sm font-medium text-gray-300">
            Mario
          </span>
        </button>
      </div>
    </header>
  )
}
