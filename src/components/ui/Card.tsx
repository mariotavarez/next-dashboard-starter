import clsx from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
}

interface CardHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
}

interface CardBodyProps {
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

interface CardFooterProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-gray-900 rounded-xl border border-gray-800 overflow-hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div
      className={clsx(
        'flex items-start justify-between gap-4 px-5 py-4 border-b border-gray-800',
        className,
      )}
    >
      <div>
        <h3 className="text-sm font-semibold text-gray-100">{title}</h3>
        {subtitle ? <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function CardBody({ children, className, noPadding = false }: CardBodyProps) {
  return (
    <div className={clsx(!noPadding && 'px-5 py-4', className)}>{children}</div>
  )
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div
      className={clsx(
        'px-5 py-3 border-t border-gray-800 bg-gray-900/50',
        className,
      )}
    >
      {children}
    </div>
  )
}
