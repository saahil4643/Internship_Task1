import * as React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/shared/lib/utils'
import {
  LayoutDashboard,
  Users,
  FileText,
  Receipt,
  Coins,
  FileDown,
  Store,
  ClipboardList,
  FileMinus,
  CreditCard,
  Landmark,
  Box,
  Warehouse,
  Briefcase,
  Clock,
  BarChart3,
  Percent,
  Cpu,
  Network,
  Settings,
  Shield,
  Activity,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

interface SidebarProps {
  isCollapsed: boolean
  setIsCollapsed: (collapsed: boolean) => void
  isOpenMobile: boolean
  setIsOpenMobile: (open: boolean) => void
}

interface SidebarItem {
  name: string
  path: string
  icon: React.ComponentType<{ className?: string; fill?: string }>
}

interface SidebarGroup {
  title: string
  items: SidebarItem[]
}

const sidebarGroups: SidebarGroup[] = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Sales',
    items: [
      { name: 'Customers', path: '/customers', icon: Users },
      { name: 'Estimates', path: '/estimates', icon: FileText },
      { name: 'Invoices', path: '/invoices', icon: Receipt },
      { name: 'Payments Received', path: '/payments-received', icon: Coins },
      { name: 'Credit Notes', path: '/credit-notes', icon: FileDown },
    ],
  },
  {
    title: 'Purchases',
    items: [
      { name: 'Vendors', path: '/vendors', icon: Store },
      { name: 'Purchase Orders', path: '/purchase-orders', icon: ClipboardList },
      { name: 'Bills', path: '/bills', icon: FileMinus },
      { name: 'Expenses', path: '/expenses', icon: CreditCard },
    ],
  },
  {
    title: 'Banking',
    items: [
      { name: 'Banking', path: '/banking', icon: Landmark },
    ],
  },
  {
    title: 'Inventory',
    items: [
      { name: 'Items', path: '/items', icon: Box },
      { name: 'Inventory', path: '/inventory', icon: Warehouse },
    ],
  },
  {
    title: 'Projects & Time',
    items: [
      { name: 'Projects', path: '/projects', icon: Briefcase },
      { name: 'Time Tracking', path: '/time-tracking', icon: Clock },
    ],
  },
  {
    title: 'Reporting & Taxes',
    items: [
      { name: 'Reports', path: '/reports', icon: BarChart3 },
      { name: 'Taxes', path: '/taxes', icon: Percent },
    ],
  },
  {
    title: 'Connections',
    items: [
      { name: 'Automation', path: '/automation', icon: Cpu },
      { name: 'Integrations', path: '/integrations', icon: Network },
    ],
  },
  {
    title: 'Configuration',
    items: [
      { name: 'Settings', path: '/settings', icon: Settings },
      { name: 'Roles', path: '/roles', icon: Shield },
      { name: 'Audit Log', path: '/audit-log', icon: Activity },
    ],
  },
]

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  setIsCollapsed,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard'
    }
    // Handle settings subpaths
    if (path === '/settings') {
      return location.pathname.startsWith('/settings')
    }
    return location.pathname.startsWith(path)
  }

  const renderContent = () => (
    <div className="flex flex-col h-full bg-neutral-900 text-neutral-100 border-r border-neutral-700">
      {/* Brand Header */}
      <div className="h-[60px] flex items-center justify-between px-space-4 border-b border-neutral-700">
        <Link to="/dashboard" className="flex items-center gap-space-2 font-bold text-h2 text-neutral-0">
          <span className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-neutral-0">
            Z
          </span>
          {!isCollapsed && <span className="tracking-tight text-brand-accent">Z-Books</span>}
        </Link>
        {/* Toggle button on desktop */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex p-1 rounded-sm text-neutral-500 hover:text-neutral-0 hover:bg-neutral-700 transition-colors"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-space-2 py-space-4 flex flex-col gap-space-4 no-scrollbar">
        {sidebarGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="flex flex-col gap-space-1">
            {!isCollapsed && (
              <span className="px-space-3 text-[10px] uppercase font-bold tracking-widest text-neutral-500">
                {group.title}
              </span>
            )}
            <div className="flex flex-col gap-[2px]">
              {group.items.map((item, itemIdx) => {
                const active = isActive(item.path)
                const Icon = item.icon
                return (
                  <Link
                    key={itemIdx}
                    to={item.path}
                    onClick={() => setIsOpenMobile(false)}
                    className={cn(
                      'flex items-center gap-space-3 px-space-3 py-2 rounded-sm text-body transition-colors relative group',
                      active
                        ? 'bg-brand-primary text-neutral-0 font-medium'
                        : 'text-neutral-300 hover:bg-neutral-700 hover:text-neutral-0'
                    )}
                  >
                    <Icon
                      className="w-5 h-5 flex-shrink-0"
                      fill={active ? 'currentColor' : 'none'}
                    />
                    {!isCollapsed && <span className="truncate">{item.name}</span>}
                    
                    {/* Collapsed Tooltip */}
                    {isCollapsed && (
                      <span className="absolute left-[54px] z-50 hidden group-hover:block bg-neutral-900 border border-neutral-700 text-neutral-0 text-small px-2 py-1 rounded shadow-md whitespace-nowrap">
                        {item.name}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:block h-screen sticky top-0 transition-all duration-200 z-30',
          isCollapsed ? 'w-[64px]' : 'w-[240px]'
        )}
      >
        {renderContent()}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isOpenMobile && (
        <div
          onClick={() => setIsOpenMobile(false)}
          className="md:hidden fixed inset-0 z-40 bg-neutral-900/40 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={cn(
          'md:hidden fixed top-0 bottom-0 left-0 z-50 w-[240px] transition-transform duration-200 ease-in-out',
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {renderContent()}
      </aside>
    </>
  )
}
