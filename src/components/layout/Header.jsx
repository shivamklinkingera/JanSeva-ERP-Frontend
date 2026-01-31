'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
 DropdownMenu,
 DropdownMenuContent,
 DropdownMenuItem,
 DropdownMenuLabel,
 DropdownMenuSeparator,
 DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, Search, Bell, User, Settings, LogOut, ChevronDown, Calendar, MessageSquare, HelpCircle } from 'lucide-react'

export default function Header({ user, onMenuClick, onSignOut, sidebarMinimized }) {
 const [searchFocused, setSearchFocused] = useState(false)
 const userInitials = user?.user_metadata?.full_name?.split(' ').map(n => n[0]).join('') || user?.fullName?.split(' ').map(n => n[0]).join('') || 'U'
 const userName = user?.user_metadata?.full_name || user?.fullName || 'User'
 const userEmail = user?.email || 'user@example.com'
 const userRole = user?.role?.replace('_', ' ') || 'User'

 return (
 <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
 <div className="flex items-center justify-between px-6 lg:px-8 h-16">
 {/* Left Side */}
 <div className="flex items-center gap-6">
 <Button
 variant="ghost"
 size="sm"
 className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
 onClick={onMenuClick}
 >
 <Menu className="h-5 w-5 text-gray-600" />
 </Button>

 <div className="hidden sm:flex items-center gap-4">
 <div className="flex flex-col">
 <h1 className="text-xl font-bold text-gray-900 tracking-tight">
 JanSeva ERM
 </h1>
 <p className="text-xs text-gray-500 capitalize font-medium">
 {userRole} Dashboard
 </p>
 </div>
 </div>
 </div>

 {/* Search Bar */}
 <div className="flex-1 max-w-lg mx-8">
 <div className="relative">
 <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors ${
 searchFocused ? 'text-blue-500' : 'text-gray-400'
 }`} />
 <Input
 placeholder="Search appointments, records, staff..."
 className="pl-12 pr-4 py-2.5 bg-gray-50 border-gray-200 rounded-xl focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
 onFocus={() => setSearchFocused(true)}
 onBlur={() => setSearchFocused(false)}
 />
 </div>
 </div>

 {/* Right Side */}
 <div className="flex items-center gap-3">
 {/* Quick Actions */}
 <div className="hidden md:flex items-center gap-2">
 <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-100 rounded-lg" title="Calendar">
 <Calendar className="h-5 w-5 text-gray-600" />
 </Button>
 <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-100 rounded-lg" title="Messages">
 <MessageSquare className="h-5 w-5 text-gray-600" />
 </Button>
 <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-100 rounded-lg" title="Help">
 <HelpCircle className="h-5 w-5 text-gray-600" />
 </Button>
 </div>

 {/* Notifications */}
 <div className="relative">
 <Button variant="ghost" size="sm" className="p-2.5 hover:bg-gray-100 rounded-lg relative" title="Notifications">
 <Bell className="h-5 w-5 text-gray-600" />
 <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white ring-2 ring-white">
 3
 </span>
 </Button>
 </div>

 {/* User Menu */}
 <DropdownMenu>
 <DropdownMenuTrigger asChild>
 <Button variant="ghost" className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors">
 <Avatar className="h-9 w-9 ring-2 ring-gray-200">
 <AvatarFallback className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold">
 {userInitials}
 </AvatarFallback>
 </Avatar>
 <div className="hidden sm:flex flex-col items-start">
 <span className="text-sm font-semibold text-gray-900 truncate max-w-32">
 {userName}
 </span>
 <span className="text-xs text-gray-500 capitalize">
 {userRole}
 </span>
 </div>
 <ChevronDown className="h-4 w-4 text-gray-400 hidden sm:block" />
 </Button>
 </DropdownMenuTrigger>
 <DropdownMenuContent align="end" className="w-64 p-2">
 <DropdownMenuLabel className="p-3">
 <div className="flex items-center gap-3">
 <Avatar className="h-12 w-12">
 <AvatarFallback className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-lg">
 {userInitials}
 </AvatarFallback>
 </Avatar>
 <div className="flex flex-col space-y-1">
 <p className="text-sm font-semibold text-gray-900">
 {userName}
 </p>
 <p className="text-xs text-gray-500">
 {userEmail}
 </p>
 <p className="text-xs text-blue-600 capitalize font-medium">
 {userRole}
 </p>
 </div>
 </div>
 </DropdownMenuLabel>
 <DropdownMenuSeparator className="my-2" />
 <DropdownMenuItem className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
 <User className="mr-3 h-4 w-4 text-gray-500" />
 <span className="text-sm">View Profile</span>
 </DropdownMenuItem>
 <DropdownMenuItem className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
 <Settings className="mr-3 h-4 w-4 text-gray-500" />
 <span className="text-sm">Account Settings</span>
 </DropdownMenuItem>
 <DropdownMenuItem className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
 <HelpCircle className="mr-3 h-4 w-4 text-gray-500" />
 <span className="text-sm">Help & Support</span>
 </DropdownMenuItem>
 <DropdownMenuSeparator className="my-2" />
 <DropdownMenuItem
 onClick={onSignOut}
 className="p-3 rounded-lg hover:bg-red-50 cursor-pointer text-red-600 hover:text-red-700"
 >
 <LogOut className="mr-3 h-4 w-4" />
 <span className="text-sm font-medium">Sign Out</span>
 </DropdownMenuItem>
 </DropdownMenuContent>
 </DropdownMenu>
 </div>
 </div>
 </header>
 )
}