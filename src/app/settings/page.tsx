'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Avatar } from '@/components/ui/Avatar'
import { Save, Bell, Palette, Shield, Camera } from 'lucide-react'
import clsx from 'clsx'

type TabId = 'profile' | 'notifications' | 'appearance' | 'security'

const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'profile', label: 'Profile', icon: Save },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield },
]

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  return (
    <label className="flex items-start gap-4 cursor-pointer group">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative mt-0.5 inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-950',
          checked ? 'bg-indigo-600' : 'bg-gray-700',
        )}
      >
        <span
          className={clsx(
            'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow ring-0 transition duration-200',
            checked ? 'translate-x-5' : 'translate-x-0',
          )}
        />
      </button>
      <div>
        <p className="text-sm font-medium text-gray-200">{label}</p>
        {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
      </div>
    </label>
  )
}

export default function SettingsPage() {
  const [tab, setTab] = useState<TabId>('profile')
  const [saving, setSaving] = useState(false)

  // Profile state
  const [name, setName] = useState('Mario Tavarez')
  const [email, setEmail] = useState('mario@example.com')
  const [bio, setBio] = useState(
    'Full-stack engineer building products that matter. Fan of clean code and great UX.',
  )
  const [company, setCompany] = useState('Maxi LLC')
  const [website, setWebsite] = useState('https://mariotavarez.dev')

  // Notification state
  const [notif, setNotif] = useState({
    email_security: true,
    email_product: true,
    email_digest: false,
    push_mentions: true,
    push_comments: false,
    push_updates: true,
  })

  // Appearance
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark')
  const [density, setDensity] = useState<'compact' | 'default' | 'comfortable'>(
    'default',
  )

  // Security
  const [twoFactor, setTwoFactor] = useState(false)
  const [sessions] = useState([
    { device: 'MacBook Pro 16"', location: 'Mexico City, MX', current: true, ago: 'Now' },
    { device: 'iPhone 15 Pro', location: 'Mexico City, MX', current: false, ago: '2 hours ago' },
    { device: 'Chrome on Windows', location: 'Monterrey, MX', current: false, ago: '5 days ago' },
  ])

  function handleSave() {
    setSaving(true)
    setTimeout(() => setSaving(false), 1400)
  }

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your account preferences and configuration"
      />

      {/* Tab strip */}
      <div className="flex items-center gap-1 mb-6 bg-gray-900 border border-gray-800 rounded-xl p-1 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={clsx(
              'flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
              tab === id
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800',
            )}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {tab === 'profile' && (
        <Card className="max-w-2xl">
          <CardHeader title="Profile Information" subtitle="Update your personal details" />
          <CardBody>
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-800">
              <Avatar initials="MT" size="xl" />
              <div>
                <p className="text-sm font-medium text-gray-200">{name}</p>
                <p className="text-xs text-gray-500 mb-2">{email}</p>
                <Button variant="secondary" size="sm">
                  <Camera size={13} />
                  Change photo
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                label="Company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <Input
                label="Website"
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-300">Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className={clsx(
                    'block w-full rounded-lg border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-500',
                    'px-3 py-2 text-sm resize-none',
                    'focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-colors',
                  )}
                />
              </div>
            </div>
          </CardBody>
          <CardFooter>
            <Button onClick={handleSave} loading={saving}>
              <Save size={14} />
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Notifications Tab */}
      {tab === 'notifications' && (
        <Card className="max-w-2xl">
          <CardHeader
            title="Notification Preferences"
            subtitle="Choose how and when you receive notifications"
          />
          <CardBody>
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Email Notifications
                </h4>
                <div className="space-y-4">
                  <Toggle
                    checked={notif.email_security}
                    onChange={(v) => setNotif((n) => ({ ...n, email_security: v }))}
                    label="Security alerts"
                    description="Get notified about login attempts and suspicious activity"
                  />
                  <Toggle
                    checked={notif.email_product}
                    onChange={(v) => setNotif((n) => ({ ...n, email_product: v }))}
                    label="Product updates"
                    description="News about new features and improvements"
                  />
                  <Toggle
                    checked={notif.email_digest}
                    onChange={(v) => setNotif((n) => ({ ...n, email_digest: v }))}
                    label="Weekly digest"
                    description="A summary of activity sent every Monday morning"
                  />
                </div>
              </div>
              <div className="border-t border-gray-800 pt-6">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Push Notifications
                </h4>
                <div className="space-y-4">
                  <Toggle
                    checked={notif.push_mentions}
                    onChange={(v) => setNotif((n) => ({ ...n, push_mentions: v }))}
                    label="Mentions"
                    description="When someone @mentions you in a comment or discussion"
                  />
                  <Toggle
                    checked={notif.push_comments}
                    onChange={(v) => setNotif((n) => ({ ...n, push_comments: v }))}
                    label="New comments"
                    description="Notify when someone comments on your posts"
                  />
                  <Toggle
                    checked={notif.push_updates}
                    onChange={(v) => setNotif((n) => ({ ...n, push_updates: v }))}
                    label="Platform status"
                    description="Real-time updates about downtime or incidents"
                  />
                </div>
              </div>
            </div>
          </CardBody>
          <CardFooter>
            <Button onClick={handleSave} loading={saving}>
              <Save size={14} />
              Save Preferences
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Appearance Tab */}
      {tab === 'appearance' && (
        <Card className="max-w-2xl">
          <CardHeader title="Appearance" subtitle="Customize the look and feel of your dashboard" />
          <CardBody>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-gray-300 mb-3">Theme</p>
                <div className="grid grid-cols-3 gap-3">
                  {(['dark', 'light', 'system'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={clsx(
                        'flex flex-col items-center gap-2 p-4 rounded-xl border text-sm font-medium capitalize transition-colors',
                        theme === t
                          ? 'border-indigo-500 bg-indigo-600/10 text-indigo-400'
                          : 'border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-800',
                      )}
                    >
                      <span className="text-2xl">
                        {t === 'dark' ? '🌙' : t === 'light' ? '☀️' : '💻'}
                      </span>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-gray-800 pt-6">
                <p className="text-sm font-medium text-gray-300 mb-3">Density</p>
                <div className="grid grid-cols-3 gap-3">
                  {(['compact', 'default', 'comfortable'] as const).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDensity(d)}
                      className={clsx(
                        'px-4 py-2.5 rounded-lg border text-sm font-medium capitalize transition-colors',
                        density === d
                          ? 'border-indigo-500 bg-indigo-600/10 text-indigo-400'
                          : 'border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-800',
                      )}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Controls spacing in tables and lists throughout the dashboard.
                </p>
              </div>
            </div>
          </CardBody>
          <CardFooter>
            <Button onClick={handleSave} loading={saving}>
              <Save size={14} />
              Apply Settings
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Security Tab */}
      {tab === 'security' && (
        <div className="max-w-2xl space-y-4">
          <Card>
            <CardHeader title="Password" subtitle="Update your account password" />
            <CardBody>
              <div className="space-y-3">
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" hint="At least 12 characters with a mix of letters, numbers, and symbols." />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" />
              </div>
            </CardBody>
            <CardFooter>
              <Button onClick={handleSave} loading={saving}>
                Update Password
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader title="Two-Factor Authentication" subtitle="Add an extra layer of security" />
            <CardBody>
              <Toggle
                checked={twoFactor}
                onChange={setTwoFactor}
                label="Enable 2FA via authenticator app"
                description="Use Google Authenticator, Authy, or any TOTP-compatible app."
              />
              {twoFactor && (
                <div className="mt-4 p-4 bg-indigo-600/10 border border-indigo-500/30 rounded-lg">
                  <p className="text-sm text-indigo-300 font-medium">2FA is enabled</p>
                  <p className="text-xs text-indigo-400/70 mt-1">
                    Your account is protected. You will be asked for a 6-digit code on
                    each new login.
                  </p>
                </div>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Active Sessions" subtitle="Manage devices where you're logged in" />
            <CardBody noPadding>
              <ul className="divide-y divide-gray-800">
                {sessions.map((s, i) => (
                  <li key={i} className="flex items-center justify-between gap-4 px-5 py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-200">
                        {s.device}
                        {s.current && (
                          <span className="ml-2 text-xs bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30 ring-inset rounded-full px-2 py-0.5">
                            Current
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500">
                        {s.location} · {s.ago}
                      </p>
                    </div>
                    {!s.current && (
                      <Button variant="ghost" size="sm">
                        Revoke
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      )}
    </>
  )
}
