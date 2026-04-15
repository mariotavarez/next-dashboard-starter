import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'DashStarter',
    template: '%s | DashStarter',
  },
  description: 'Production-ready Next.js 15 admin dashboard starter.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} bg-gray-950 text-gray-200 antialiased min-h-screen`}
      >
        {/* Sidebar */}
        <Sidebar />

        {/* Top bar */}
        <TopBar />

        {/* Main content */}
        <main className="md:ml-64 pt-16 pb-20 md:pb-0 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">{children}</div>
        </main>
      </body>
    </html>
  )
}
