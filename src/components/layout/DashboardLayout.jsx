'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { apiClient } from '@/lib/api/client'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout({ children, role = 'doctor', user }) {
 const [isSidebarOpen, setIsSidebarOpen] = useState(false)
 const [sidebarMinimized, setSidebarMinimized] = useState(false)
 const router = useRouter()

 const handleSignOut = async () => {
 apiClient.logout()
 router.push('/login')
 }

 const handleMenuClick = () => {
 setIsSidebarOpen(true)
 }

 const handleSidebarItemClick = () => {
 setIsSidebarOpen(false)
 }

 const handleToggleMinimize = () => {
 setSidebarMinimized(!sidebarMinimized)
 }

 return (
 <div className="flex min-h-screen bg-gray-50">
 {/* Desktop Sidebar */}
 <aside className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-gray-200 shadow-sm transition-all duration-300 ${
 sidebarMinimized ? 'lg:w-20' : 'lg:w-64'
 }`}>
 <Sidebar
 role={role}
 user={user}
 isMinimized={sidebarMinimized}
 onToggleMinimize={handleToggleMinimize}
 />
 </aside>

 {/* Mobile Sidebar */}
 <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
 <SheetContent side="left" className="w-64 p-0 bg-white">
 <Sidebar role={role} user={user} mobile onItemClick={handleSidebarItemClick} />
 </SheetContent>
 </Sheet>

 {/* Main Content */}
 <div className={`flex-1 transition-all duration-300 ${
 sidebarMinimized ? 'lg:ml-20' : 'lg:ml-64'
 }`}>
 <Header
 user={user}
 onMenuClick={handleMenuClick}
 onSignOut={handleSignOut}
 sidebarMinimized={sidebarMinimized}
 />

 <main className="flex-1">
 <div className="p-6 lg:p-8 max-w-7xl mx-auto w-full">
 {children}
 </div>
 </main>
 </div>
 </div>
 )
}