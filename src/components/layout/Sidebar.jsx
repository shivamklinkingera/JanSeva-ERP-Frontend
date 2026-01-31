'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Stethoscope, ChevronLeft, ChevronRight } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { roleMenuItems } from '@/lib/constants/navigation'

export default function Sidebar({ role = 'doctor', user, mobile = false, onItemClick, isMinimized = false, onToggleMinimize }) {
 const pathname = usePathname()
 const menuItems = roleMenuItems[role] || roleMenuItems.doctor
 const userInitials = user?.user_metadata?.full_name?.split(' ').map(n => n[0]).join('') || user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'

 return (
 <div className={`flex flex-col h-full transition-all duration-300 ${mobile ? 'p-4' : isMinimized ? 'p-3' : 'p-6'}`}>
 {/* Logo and Toggle */}
 <div className={`flex items-center mb-8 ${isMinimized ? 'justify-center' : 'justify-between'}`}>
 <div className={`flex items-center ${isMinimized ? 'justify-center' : 'gap-3'}`}>
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
 <Stethoscope className="h-6 w-6" />
 </div>
 {!isMinimized && (
 <div className="flex flex-col">
 <span className="text-lg font-bold text-gray-900">JanSeva</span>
 <span className="text-xs text-gray-500 uppercase tracking-wide">
 {role.replace('_', ' ')}
 </span>
 </div>
 )}
 </div>
 {!mobile && (
 <div className={`flex items-center ${isMinimized ? 'mt-4' : ''}`}>
 <Button
 variant="ghost"
 size="sm"
 onClick={onToggleMinimize}
 className="h-8 w-8 p-0 hover:bg-gray-100 rounded-lg transition-colors duration-200"
 title={isMinimized ? 'Expand sidebar' : 'Minimize sidebar'}
 >
 <div className="flex items-center justify-center w-full h-full">
 {isMinimized ? (
 <ChevronRight className="h-4 w-4 text-gray-600" />
 ) : (
 <ChevronLeft className="h-4 w-4 text-gray-600" />
 )}
 </div>
 </Button>
 </div>
 )}
 </div>

 {/* Navigation */}
 <nav className="flex-1 space-y-2">
 {menuItems.map((item) => {
 const isActive = pathname === item.href
 return (
 <Link
 key={item.href}
 href={item.href.startsWith('#') ? item.href : item.href}
 className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
 (item.href.startsWith('#') ? window.location.hash === item.href : pathname === item.href)
 ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
 : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
 } ${isMinimized ? 'justify-center' : ''}`}
 onClick={(e) => {
 if (item.href.startsWith('#')) {
 e.preventDefault()
 window.location.hash = item.href
 }
 onItemClick?.()
 }}
 title={isMinimized ? item.name : ''}
 >
 <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'} ${isMinimized ? 'mx-auto' : ''}`} />
 {!isMinimized && (
 <span className="truncate">{item.name}</span>
 )}
 </Link>
 )
 })}
 </nav>

 {/* User Info */}
 <div className="mt-auto pt-6 border-t border-gray-200">
 <div className={`flex items-center rounded-lg bg-gray-50 transition-all duration-200 ${
 isMinimized ? 'p-2 justify-center' : 'gap-3 p-3'
 }`}>
 <Avatar className="h-8 w-8 flex-shrink-0">
 <AvatarFallback className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm">
 {userInitials}
 </AvatarFallback>
 </Avatar>
 {!isMinimized && (
 <div className="flex-1 min-w-0">
 <p className="text-sm font-medium text-gray-900 truncate">
 {user?.user_metadata?.full_name || user?.fullName || 'User'}
 </p>
 <p className="text-xs text-gray-500 capitalize truncate">
 {role.replace('_', ' ')}
 </p>
 </div>
 )}
 </div>
 </div>
 </div>
 )
}