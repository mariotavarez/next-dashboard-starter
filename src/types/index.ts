export type UserRole = 'admin' | 'editor' | 'viewer' | 'moderator'
export type UserStatus = 'active' | 'inactive' | 'pending' | 'suspended'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  avatar: string
  joinedAt: string
}

export interface KpiMetric {
  id: string
  label: string
  value: string
  rawValue: number
  change: number
  changeLabel: string
  icon: string
  trend: 'up' | 'down' | 'neutral'
}

export interface ActivityItem {
  id: string
  user: string
  avatar: string
  action: string
  target: string
  timestamp: string
  type: 'create' | 'update' | 'delete' | 'login' | 'export'
}

export interface NavItem {
  label: string
  href: string
  icon: string
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: unknown, row: T) => React.ReactNode
}
