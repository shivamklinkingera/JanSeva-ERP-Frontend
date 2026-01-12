'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Settings, Shield, Users, Building2, Activity, Server } from 'lucide-react'
import StatsCard from './components/StatsCard'
import ClinicManagement from './components/ClinicManagement'
import SystemActivity from './components/SystemActivity'
import QuickActions from './components/QuickActions'

const stats = [
  { title: "Total Clinics", value: "5", change: "+2", icon: Building2, color: "text-blue-600" },
  { title: "Active Users", value: "247", change: "+89", icon: Users, color: "text-green-600" },
  { title: "System Health", value: "99.9%", change: "0%", icon: Activity, color: "text-emerald-600" },
  { title: "System Uptime", value: "99.8%", change: "0%", icon: Server, color: "text-purple-600" }
]

const clinics = [
  { name: "Janseva Demo Clinic", users: 45, status: "Active", contact: "9876543210" },
  { name: "Apollo Care Center", users: 32, status: "Active", contact: "9876543211" },
  { name: "Max Healthcare", users: 28, status: "Active", contact: "9876543212" },
  { name: "Fortis Hospital", users: 67, status: "Active", contact: "9876543213" }
]

const recentActivities = [
  { action: "New clinic registered", clinic: "Apollo Care Center", time: "2 hours ago", type: "success" },
  { action: "User role updated", user: "Dr. Sharma", time: "4 hours ago", type: "info" },
  { action: "Security alert resolved", issue: "Failed login attempts", time: "6 hours ago", type: "warning" },
  { action: "System backup completed", size: "1.2TB", time: "12 hours ago", type: "success" }
]

export default function SuperAdminDashboard({ user }) {
  const router = useRouter()

  const handleQuickAction = (action) => {
    const routes = {
      'System Config': '/dashboard/system-config',
      'Security Center': '/dashboard/security-center',
      'User Management': '/dashboard/user-management',
      'Analytics': '/dashboard/analytics',
      'System Monitor': '/dashboard/system-monitor',
      'Alerts & Logs': '/dashboard/alerts-logs',
      'Backup & Restore': '/dashboard/backup-restore'
    }
    if (routes[action]) {
      router.push(routes[action])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Super Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'Super Admin'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('System Config')} className="w-full sm:w-auto">
              <Settings className="h-4 w-4 mr-2" />
              System Config
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 w-full sm:w-auto" onClick={() => handleQuickAction('Security Center')}>
              <Shield className="h-4 w-4 mr-2" />
              Security Center
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ClinicManagement 
            clinics={clinics} 
            onViewAll={() => router.push('/dashboard/clinic-settings')} 
          />
          <SystemActivity 
            activities={recentActivities} 
            onViewLogs={() => router.push('/dashboard/alerts-logs')} 
          />
        </div>

        {/* Quick Actions */}
        <QuickActions onActionClick={handleQuickAction} />
      </div>
    </div>
  )
}