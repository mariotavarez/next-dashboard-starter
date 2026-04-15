import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataTable, type Column } from '@/components/dashboard/DataTable'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { mockUsers } from '@/data/mockData'
import type { User, UserStatus, UserRole } from '@/types'
import { UserPlus, Pencil, Trash2 } from 'lucide-react'

export const metadata: Metadata = { title: 'Users' }

const statusVariant: Record<
  UserStatus,
  'success' | 'danger' | 'warning' | 'neutral' | 'info'
> = {
  active: 'success',
  inactive: 'neutral',
  pending: 'warning',
  suspended: 'danger',
}

const roleVariant: Record<UserRole, 'default' | 'info' | 'neutral' | 'warning'> = {
  admin: 'default',
  editor: 'info',
  moderator: 'warning',
  viewer: 'neutral',
}

type UserRow = Record<string, unknown> & User

const columns: Column<UserRow>[] = [
  {
    key: 'name',
    label: 'User',
    sortable: true,
    render: (_value, row) => (
      <div className="flex items-center gap-3">
        <Avatar initials={row.avatar as string} size="sm" />
        <div>
          <p className="font-medium text-gray-100">{row.name as string}</p>
          <p className="text-xs text-gray-500">{row.email as string}</p>
        </div>
      </div>
    ),
  },
  {
    key: 'role',
    label: 'Role',
    sortable: true,
    render: (_value, row) => (
      <Badge variant={roleVariant[row.role as UserRole]}>
        {row.role as string}
      </Badge>
    ),
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (_value, row) => (
      <Badge variant={statusVariant[row.status as UserStatus]}>
        {row.status as string}
      </Badge>
    ),
  },
  {
    key: 'joinedAt',
    label: 'Joined',
    sortable: true,
    render: (_value, row) => (
      <span className="text-gray-400">
        {new Date(row.joinedAt as string).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </span>
    ),
  },
  {
    key: 'actions',
    label: 'Actions',
    render: () => (
      <div className="flex items-center gap-1.5">
        <Button variant="ghost" size="sm" title="Edit user">
          <Pencil size={13} />
          Edit
        </Button>
        <Button variant="ghost" size="sm" title="Delete user">
          <Trash2 size={13} className="text-red-400" />
        </Button>
      </div>
    ),
  },
]

export default function UsersPage() {
  const rows = mockUsers as UserRow[]

  return (
    <>
      <PageHeader
        title="Users"
        subtitle={`${mockUsers.length} registered members`}
        action={
          <Button size="sm">
            <UserPlus size={14} />
            Add User
          </Button>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          {
            label: 'Total',
            value: mockUsers.length,
            color: 'text-gray-100',
          },
          {
            label: 'Active',
            value: mockUsers.filter((u) => u.status === 'active').length,
            color: 'text-emerald-400',
          },
          {
            label: 'Pending',
            value: mockUsers.filter((u) => u.status === 'pending').length,
            color: 'text-amber-400',
          },
          {
            label: 'Suspended',
            value: mockUsers.filter((u) => u.status === 'suspended').length,
            color: 'text-red-400',
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3"
          >
            <p className={`text-2xl font-bold tabular-nums ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <DataTable
          data={rows}
          columns={columns}
          searchPlaceholder="Search by name or email…"
          searchKeys={['name', 'email', 'role', 'status']}
          rowsPerPage={8}
        />
      </div>
    </>
  )
}
