'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { createClient } from '@/lib/supabase/client'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout({ children, role = 'patient', user }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const handleMenuClick = () => {
    setIsSidebarOpen(true)
  }

  const handleSidebarItemClick = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-gray-200 shadow-sm">
        <Sidebar role={role} user={user} />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-white">
          <Sidebar role={role} user={user} mobile onItemClick={handleSidebarItemClick} />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        <Header 
          user={user} 
          onMenuClick={handleMenuClick} 
          onSignOut={handleSignOut} 
        />
        
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}