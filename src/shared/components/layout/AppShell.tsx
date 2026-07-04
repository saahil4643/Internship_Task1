import * as React from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'
import { Breadcrumbs } from './Breadcrumbs'
import { CommandPalette } from '@/shared/components/ui/CommandPalette'

export const AppShell: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState<boolean>(false)
  const [isOpenMobile, setIsOpenMobile] = React.useState<boolean>(false)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = React.useState<boolean>(false)

  // Listen for Ctrl+K or Cmd+K global shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsCommandPaletteOpen(open => !open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="flex min-h-screen bg-neutral-100 text-neutral-900 font-sans antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isOpenMobile={isOpenMobile}
        setIsOpenMobile={setIsOpenMobile}
      />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Header */}
        <TopHeader
          setIsOpenMobile={setIsOpenMobile}
          openCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Dynamic Breadcrumbs */}
        <Breadcrumbs />

        {/* Dynamic Router Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Global Command Palette Dialog */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />
    </div>
  )
}
export default AppShell
