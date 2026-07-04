import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  LayoutDashboard,
  Users,
  Receipt,
  FileText,
  Landmark,
  Settings,
  Plus,
  Coins,
  ClipboardList,
} from 'lucide-react'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandItem {
  name: string
  category: string
  action: () => void
  icon: React.ComponentType<{ className?: string }>
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const [search, setSearch] = React.useState('')
  const inputRef = React.useRef<HTMLInputElement>(null)

  // Listen for keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const commands: CommandItem[] = [
    {
      name: 'Go to Dashboard',
      category: 'Navigation',
      icon: LayoutDashboard,
      action: () => {
        navigate('/dashboard')
        onClose()
      },
    },
    {
      name: 'Go to Customers List',
      category: 'Navigation',
      icon: Users,
      action: () => {
        navigate('/customers')
        onClose()
      },
    },
    {
      name: 'Go to Invoices Ledger',
      category: 'Navigation',
      icon: Receipt,
      action: () => {
        navigate('/invoices')
        onClose()
      },
    },
    {
      name: 'Go to Estimates List',
      category: 'Navigation',
      icon: FileText,
      action: () => {
        navigate('/estimates')
        onClose()
      },
    },
    {
      name: 'Go to Banking Ledger',
      category: 'Navigation',
      icon: Landmark,
      action: () => {
        navigate('/banking')
        onClose()
      },
    },
    {
      name: 'Go to Settings',
      category: 'Navigation',
      icon: Settings,
      action: () => {
        navigate('/settings')
        onClose()
      },
    },
    {
      name: 'Create New Invoice',
      category: 'Quick Actions',
      icon: Plus,
      action: () => {
        navigate('/invoices/new')
        onClose()
      },
    },
    {
      name: 'Create New Estimate',
      category: 'Quick Actions',
      icon: Plus,
      action: () => {
        navigate('/estimates/new')
        onClose()
      },
    },
    {
      name: 'Record Payment Received',
      category: 'Quick Actions',
      icon: Coins,
      action: () => {
        navigate('/payments-received')
        onClose()
      },
    },
    {
      name: 'Create Purchase Order',
      category: 'Quick Actions',
      icon: ClipboardList,
      action: () => {
        navigate('/purchase-orders')
        onClose()
      },
    },
  ]

  const filteredCommands = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Search Dialog Box */}
      <div className="relative w-full max-w-[560px] bg-neutral-0 border border-neutral-300 rounded-md shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center border-b border-neutral-300 px-space-4 py-3">
          <Search size={18} className="text-neutral-500 mr-space-2 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or navigate..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full text-body bg-transparent text-neutral-900 border-none outline-none placeholder:text-neutral-500"
          />
          <span className="text-[10px] text-neutral-500 border border-neutral-300 bg-neutral-100 px-1.5 py-0.5 rounded">
            ESC
          </span>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-space-2">
          {filteredCommands.length > 0 ? (
            // Group by category
            Object.entries(
              filteredCommands.reduce<Record<string, CommandItem[]>>((acc, cmd) => {
                acc[cmd.category] = acc[cmd.category] || []
                acc[cmd.category].push(cmd)
                return acc
              }, {})
            ).map(([category, items]) => (
              <div key={category} className="mb-2">
                <div className="px-space-3 py-1 text-[10px] uppercase font-bold tracking-widest text-neutral-500">
                  {category}
                </div>
                <div className="flex flex-col gap-[2px] mt-1">
                  {items.map((cmd, idx) => {
                    const Icon = cmd.icon
                    return (
                      <button
                        key={idx}
                        onClick={cmd.action}
                        className="w-full flex items-center gap-space-3 px-space-3 py-2 rounded-sm text-body text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 text-left transition-colors"
                      >
                        <Icon className="w-4 h-4 text-neutral-500" />
                        <span className="flex-1 font-medium">{cmd.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="p-space-4 text-center text-body text-neutral-500">
              No matching commands or links found.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
