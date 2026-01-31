'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Building2, Activity, TrendingUp, Shield, Settings, AlertCircle, CheckCircle } from 'lucide-react'
import { apiClient } from '@/lib/api/client'

const StatCard = ({ title, value, icon: Icon, trend, color = 'blue' }) => (
 <Card className="hover:shadow-md transition-shadow duration-200">
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="space-y-2">
 <p className="text-sm font-medium text-gray-600">{title}</p>
 <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
 {trend && (
 <p className="text-sm text-gray-500">
 <span className={`text-${trend > 0 ? 'green' : 'red'}-600 font-medium`}>
 {trend > 0 ? '+' : ''}{trend}%
 </span>
 {' from last month'}
 </p>
 )}
 </div>
 <div className={`p-4 bg-${color}-100 rounded-xl`}>
 <Icon className={`h-8 w-8 text-${color}-600`} />
 </div>
 </div>
 </CardContent>
 </Card>
)

export default function SuperAdminDashboard({ user }) {
 const [stats, setStats] = useState({
 totalClinics: 0,
 totalUsers: 0,
 systemHealth: 100,
 activeUsers: 0
 })
 const [loading, setLoading] = useState(true)

 useEffect(() => {
 fetchStats()
 }, [])

 const fetchStats = async () => {
 try {
 const data = await apiClient.request('/dashboard/super-admin-stats')
 setStats(data)
 } catch (error) {
 console.error('Failed to fetch stats:', error)
 } finally {
 setLoading(false)
 }
 }

 return (
 <div className="space-y-8">
 {/* Welcome Header */}
 <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
 <h1 className="text-3xl font-bold mb-3">
 Super Admin Dashboard
 </h1>
 <p className="text-purple-100 text-lg">
 System-wide overview and management
 </p>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard
 title="Total Clinics"
 value={stats.totalClinics}
 icon={Building2}
 trend={5}
 color="blue"
 />
 <StatCard
 title="Total Users"
 value={stats.totalUsers}
 icon={Users}
 trend={12}
 color="green"
 />
 <StatCard
 title="System Health"
 value={`${stats.systemHealth}%`}
 icon={Activity}
 color="orange"
 />
 <StatCard
 title="Active Sessions"
 value={stats.activeUsers}
 icon={CheckCircle}
 trend={8}
 color="purple"
 />
 </div>

 {/* Quick Actions */}
 <div className="space-y-6">
 <h2 className="text-2xl font-semibold text-gray-900">System Management</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-blue-100 rounded-xl">
 <Users className="h-6 w-6 text-blue-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">User Management</h3>
 <p className="text-sm text-gray-600">Manage all system users</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-green-100 rounded-xl">
 <Building2 className="h-6 w-6 text-green-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">Clinic Management</h3>
 <p className="text-sm text-gray-600">Configure clinic settings</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-purple-100 rounded-xl">
 <TrendingUp className="h-6 w-6 text-purple-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">Analytics</h3>
 <p className="text-sm text-gray-600">System-wide reports</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-red-100 rounded-xl">
 <Shield className="h-6 w-6 text-red-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">Security Center</h3>
 <p className="text-sm text-gray-600">Monitor system security</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-orange-100 rounded-xl">
 <Settings className="h-6 w-6 text-orange-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">System Config</h3>
 <p className="text-sm text-gray-600">Configure system settings</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105">
 <CardContent className="p-6">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-yellow-100 rounded-xl">
 <AlertCircle className="h-6 w-6 text-yellow-600" />
 </div>
 <div className="space-y-1">
 <h3 className="font-semibold text-gray-900 text-lg">System Monitor</h3>
 <p className="text-sm text-gray-600">Monitor system performance</p>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>

 {/* System Overview */}
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
 <Card className="shadow-sm">
 <CardHeader className="pb-4">
 <CardTitle className="text-xl font-semibold">Recent System Activities</CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
 <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
 <div className="flex-1 space-y-1">
 <p className="text-sm font-medium text-gray-900">New clinic registered</p>
 <p className="text-xs text-gray-600">5 minutes ago</p>
 </div>
 </div>
 <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
 <div className="w-3 h-3 bg-green-600 rounded-full flex-shrink-0"></div>
 <div className="flex-1 space-y-1">
 <p className="text-sm font-medium text-gray-900">System backup completed</p>
 <p className="text-xs text-gray-600">1 hour ago</p>
 </div>
 </div>
 <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-lg">
 <div className="w-3 h-3 bg-orange-600 rounded-full flex-shrink-0"></div>
 <div className="flex-1 space-y-1">
 <p className="text-sm font-medium text-gray-900">Security scan completed</p>
 <p className="text-xs text-gray-600">2 hours ago</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="shadow-sm">
 <CardHeader className="pb-4">
 <CardTitle className="text-xl font-semibold">System Health</CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
 <div className="flex items-center space-x-3">
 <CheckCircle className="h-6 w-6 text-green-600" />
 <span className="text-sm font-medium text-gray-900">Database</span>
 </div>
 <span className="text-sm font-semibold text-green-600">Healthy</span>
 </div>
 <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
 <div className="flex items-center space-x-3">
 <CheckCircle className="h-6 w-6 text-green-600" />
 <span className="text-sm font-medium text-gray-900">API Services</span>
 </div>
 <span className="text-sm font-semibold text-green-600">Running</span>
 </div>
 <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
 <div className="flex items-center space-x-3">
 <Activity className="h-6 w-6 text-blue-600" />
 <span className="text-sm font-medium text-gray-900">Server Load</span>
 </div>
 <span className="text-sm font-semibold text-blue-600">Normal</span>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 )
}