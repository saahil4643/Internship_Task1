import * as React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/features/auth/context/AuthContext'
import { cn } from '@/shared/lib/utils'
import {
  Menu,
  Search,
  Plus,
  Bell,
  ChevronDown,
  Building,
  LogOut,
} from 'lucide-react'

interface TopHeaderProps {
  setIsOpenMobile: (open: boolean) => void
  openCommandPalette: () => void
}

export const TopHeader: React.FC<TopHeaderProps> = ({ setIsOpenMobile, openCommandPalette }) => {
  const { user, organization, logout, switchOrganization } = useAuth()
  const navigate = useNavigate()

  const [showOrgMenu, setShowOrgMenu] = React.useState(false)
  const [showProfileMenu, setShowProfileMenu] = React.useState(false)
  const [showNewMenu, setShowNewMenu] = React.useState(false)
  const [showNotifications, setShowNotifications] = React.useState(false)

  const orgMenuRef = React.useRef<HTMLDivElement>(null)
  const profileMenuRef = React.useRef<HTMLDivElement>(null)
  const newMenuRef = React.useRef<HTMLDivElement>(null)
  const notificationRef = React.useRef<HTMLDivElement>(null)

  // Close menus when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (orgMenuRef.current && !orgMenuRef.current.contains(event.target as Node)) {
        setShowOrgMenu(false)
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false)
      }
      if (newMenuRef.current && !newMenuRef.current.contains(event.target as Node)) {
        setShowNewMenu(false)
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const organizations = [
    { id: 'org_1', name: 'Acme Holdings Ltd' },
    { id: 'org_2', name: 'Acme Tech Ltd' },
    { id: 'org_3', name: 'Alpha Builders Inc' },
  ]

  const handleOrgSwitch = (id: string, name: string) => {
    switchOrganization(id, name)
    setShowOrgMenu(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="h-[60px] bg-neutral-0 border-b border-neutral-300 sticky top-0 z-20 px-space-4 md:px-space-6 flex items-center justify-between shadow-sm">
      {/* Mobile Drawer Trigger & Search */}
      <div className="flex items-center gap-space-3 flex-1 md:flex-initial">
        <button
          onClick={() => setIsOpenMobile(true)}
          className="md:hidden p-1.5 rounded-sm hover:bg-neutral-100 text-neutral-700"
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        {/* Global Search box with Cmd+K indicator */}
        <button
          onClick={openCommandPalette}
          className="flex items-center gap-space-2 text-left bg-neutral-100 border border-neutral-300 rounded-sm px-space-3 py-1.5 h-[36px] w-[200px] md:w-[280px] text-neutral-500 hover:bg-neutral-100/80 transition-colors"
        >
          <Search size={16} className="text-neutral-500 flex-shrink-0" />
          <span className="text-body flex-1 truncate select-none">Search transactions...</span>
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-neutral-300 bg-neutral-0 px-1.5 font-mono text-[10px] font-medium text-neutral-500">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Action Items */}
      <div className="flex items-center gap-space-3">
        {/* "+ New" Dropdown */}
        <div className="relative" ref={newMenuRef}>
          <button
            onClick={() => setShowNewMenu(!showNewMenu)}
            className="flex items-center gap-1.5 bg-brand-primary text-neutral-0 hover:bg-brand-primary-hover px-space-3 py-1.5 rounded-sm h-[36px] text-body font-medium shadow-sm transition-colors"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New</span>
            <ChevronDown size={14} />
          </button>
          
          {showNewMenu && (
            <div className="absolute right-0 mt-2 w-52 bg-neutral-0 border border-neutral-300 rounded-md shadow-lg py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
              <span className="block px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500 border-b border-neutral-100">
                Sales Transactions
              </span>
              <Link
                to="/invoices/new"
                onClick={() => setShowNewMenu(false)}
                className="block px-4 py-2 text-body text-neutral-700 hover:bg-neutral-100 text-left"
              >
                New Invoice
              </Link>
              <Link
                to="/estimates/new"
                onClick={() => setShowNewMenu(false)}
                className="block px-4 py-2 text-body text-neutral-700 hover:bg-neutral-100 text-left"
              >
                New Estimate
              </Link>
              <Link
                to="/payments-received"
                onClick={() => setShowNewMenu(false)}
                className="block px-4 py-2 text-body text-neutral-700 hover:bg-neutral-100 text-left"
              >
                Record Payment
              </Link>
              <span className="block px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500 border-t border-b border-neutral-100">
                Purchase & Expenses
              </span>
              <Link
                to="/bills"
                onClick={() => setShowNewMenu(false)}
                className="block px-4 py-2 text-body text-neutral-700 hover:bg-neutral-100 text-left"
              >
                New Bill
              </Link>
              <Link
                to="/expenses"
                onClick={() => setShowNewMenu(false)}
                className="block px-4 py-2 text-body text-neutral-700 hover:bg-neutral-100 text-left"
              >
                Record Expense
              </Link>
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-neutral-700 hover:bg-neutral-100 rounded-sm relative transition-colors h-[36px] w-[36px] flex items-center justify-center"
            aria-label="View notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-neutral-0 border border-neutral-300 rounded-md shadow-lg py-2 z-30 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
              <div className="px-4 py-1.5 border-b border-neutral-100 flex justify-between items-center">
                <span className="font-semibold text-body text-neutral-900">Notifications</span>
                <span className="text-[10px] text-brand-primary font-medium cursor-pointer">Mark all as read</span>
              </div>
              <div className="max-h-60 overflow-y-auto">
                <div className="px-4 py-3 border-b border-neutral-100 hover:bg-neutral-100 cursor-pointer">
                  <p className="text-small text-neutral-700 font-medium">Invoice #INV-2026-004 overdued</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">3 hours ago</p>
                </div>
                <div className="px-4 py-3 border-b border-neutral-100 hover:bg-neutral-100 cursor-pointer">
                  <p className="text-small text-neutral-700">Payment received for Estimate #EST-102</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">1 day ago</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Org Switcher */}
        <div className="relative" ref={orgMenuRef}>
          <button
            onClick={() => setShowOrgMenu(!showOrgMenu)}
            className="flex items-center gap-1.5 hover:bg-neutral-100 px-space-2 py-1.5 rounded-sm h-[36px] border border-neutral-300 transition-colors"
          >
            <Building size={16} className="text-brand-primary" />
            <span className="hidden md:inline text-body font-medium text-neutral-700 truncate max-w-[120px]">
              {organization?.name || 'Loading org...'}
            </span>
            <ChevronDown size={14} className="text-neutral-500" />
          </button>

          {showOrgMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-neutral-0 border border-neutral-300 rounded-md shadow-lg py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
              <span className="block px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500 border-b border-neutral-100">
                Switch Organization
              </span>
              {organizations.map(org => (
                <button
                  key={org.id}
                  onClick={() => handleOrgSwitch(org.id, org.name)}
                  className={cn(
                    'w-full text-left px-4 py-2 text-body hover:bg-neutral-100 flex items-center justify-between',
                    organization?.id === org.id ? 'text-brand-primary font-semibold' : 'text-neutral-700'
                  )}
                >
                  <span>{org.name}</span>
                  {organization?.id === org.id && <span className="w-1.5 h-1.5 bg-brand-primary rounded-full" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative" ref={profileMenuRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 hover:bg-neutral-100 p-1.5 rounded-sm h-[36px] transition-colors"
          >
            <div className="w-[28px] h-[28px] rounded-full bg-brand-primary/10 text-brand-primary font-semibold flex items-center justify-center text-small uppercase">
              {user?.name ? user.name.slice(0, 2) : 'US'}
            </div>
            <span className="hidden lg:inline text-body text-neutral-700 font-medium">
              {user?.name || 'User'}
            </span>
            <ChevronDown size={14} className="text-neutral-500" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-neutral-0 border border-neutral-300 rounded-md shadow-lg py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
              <div className="px-4 py-2 border-b border-neutral-100">
                <p className="text-body font-semibold text-neutral-900 truncate">{user?.name}</p>
                <p className="text-small text-neutral-500 truncate">{user?.email}</p>
                <span className="inline-block mt-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase">
                  {user?.role || 'Admin'}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-body text-danger hover:bg-danger/10 flex items-center gap-2"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
