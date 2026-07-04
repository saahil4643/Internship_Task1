import * as React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export const Breadcrumbs: React.FC = () => {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter(x => x)

  // Map route segments to human-readable names
  const routeMap: Record<string, string> = {
    dashboard: 'Overview',
    customers: 'Customers',
    vendors: 'Vendors',
    estimates: 'Estimates',
    invoices: 'Invoices',
    'payments-received': 'Payments Received',
    'credit-notes': 'Credit Notes',
    expenses: 'Expenses',
    'purchase-orders': 'Purchase Orders',
    bills: 'Bills',
    banking: 'Banking',
    items: 'Products & Services',
    inventory: 'Inventory Tracking',
    projects: 'Projects',
    'time-tracking': 'Time Tracking',
    reports: 'Financial Reports',
    taxes: 'Tax Setup',
    automation: 'Workflow Automation',
    integrations: 'App Integrations',
    settings: 'Organization Settings',
    roles: 'User Roles & Permissions',
    'audit-log': 'Audit Log',
    new: 'New Transaction',
  }

  const formatSegment = (segment: string): string => {
    // If it's a known mapped route segment
    if (routeMap[segment]) {
      return routeMap[segment]
    }
    
    // If it looks like a database/mongo ID (hash, numeric, etc.)
    if (segment.startsWith('usr_') || segment.startsWith('org_') || /^\d+$/.test(segment) || segment.length > 10) {
      return 'Record Detail'
    }

    // Otherwise format camelCase or kebab-case
    return segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  if (pathnames.length === 0 || location.pathname === '/dashboard') {
    return null
  }

  return (
    <nav className="flex items-center gap-space-2 text-small text-neutral-500 py-space-3 px-space-6 bg-neutral-0 border-b border-neutral-100">
      <Link
        to="/dashboard"
        className="flex items-center gap-1 hover:text-brand-primary transition-colors"
      >
        <Home size={14} />
        <span>Overview</span>
      </Link>

      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1
        const to = `/${pathnames.slice(0, index + 1).join('/')}`

        return (
          <React.Fragment key={to}>
            <ChevronRight size={12} className="text-neutral-300 flex-shrink-0" />
            {last ? (
              <span className="font-semibold text-neutral-900 truncate">
                {formatSegment(value)}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-brand-primary transition-colors truncate"
              >
                {formatSegment(value)}
              </Link>
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}
