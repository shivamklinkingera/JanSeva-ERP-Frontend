'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Calendar, Activity, TrendingUp, UserCheck, Clock, FileText, CreditCard } from 'lucide-react'
import { apiClient } from '@/lib/api/client'

const StatCard = ({ title, value, icon: Icon, trend, color = 'blue' }) => (
 <Card>
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div>
 <p className="text-sm font-medium text-gray-600">{title}</p>
 <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
 {trend && (
 <p className="text-sm text-gray-500 mt-1">
 <span className={`text-${trend > 0 ? 'green' : 'red'}-600`}>
 {trend > 0 ? '+' : ''}{trend}%
 </span>
 {' from last month'}
 </p>
 )}
 </div>
 <div className={`p-3 bg-${color}-100 rounded-full`}>
 <Icon className={`h-6 w-6 text-${color}-600`} />
 </div>
 </div>
 </CardContent>
 </Card>
)

export default function ClinicAdminDashboard({ user }) {
 const [stats, setStats] = useState({
 totalStaff: 0,
 totalStaff: 0,
 todayAppointments: 0,
 monthlyRevenue: 0
 })
 const [loading, setLoading] = useState(true)

 useEffect(() => {
 fetchStats()
 }, [])

 const fetchStats = async () => {
 try {
 const data = await apiClient.request('/dashboard/clinic-admin-stats')
 setStats(data)
 } catch (error) {
 console.error('Failed to fetch stats:', error)
 } finally {
 setLoading(false)
 }
 }

 return (
 <div className="space-y-6">
 {/* Welcome Header */}
 <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-6 text-white">
 <h1 className="text-2xl font-bold mb-2">
 Clinic Administration
 </h1>
 <p className="text-green-100">
 Manage your clinic operations efficiently
 </p>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard
 title="Total Staff"
 value={stats.totalStaff}
 icon={Users}
 trend={5}
 color="blue"
 />
 <StatCard
 title="Total Staff"
 value={stats.totalStaff}
 icon={UserCheck}
 trend={12}
 color="green"
 />
 <StatCard
 title="Today's Appointments"
 value={stats.todayAppointments}
 icon={Calendar}
 trend={-3}
 color="orange"
 />
 <StatCard
 title="Monthly Revenue"
 value={`₹${stats.monthlyRevenue}`}
 icon={TrendingUp}
 trend={18}
 color="purple"
 />
 </div>

 {/* Quick Actions */}
 <div>
 <h2 className="text-xl font-semibold text-gray-900 mb-4">Clinic Management</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
 <Card className="cursor-pointer hover:shadow-md transition-shadow">
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-blue-100 rounded-lg">
 <Users className="h-5 w-5 text-blue-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Staff Management</h3>
 <p className="text-sm text-gray-600">Manage clinic staff</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow">
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-green-100 rounded-lg">
 <UserCheck className="h-5 w-5 text-green-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Staff Records</h3>
 <p className="text-sm text-gray-600">View staff database</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow">
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-purple-100 rounded-lg">
 <Calendar className="h-5 w-5 text-purple-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Appointments</h3>
 <p className="text-sm text-gray-600">Schedule management</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow">
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-orange-100 rounded-lg">
 <FileText className="h-5 w-5 text-orange-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Reports</h3>
 <p className="text-sm text-gray-600">Generate clinic reports</p>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>

 {/* Clinic Overview */}
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
 <Card>
 <CardHeader>
 <CardTitle>Today's Schedule</CardTitle>
 </CardHeader>
 <CardContent>
 <div className="space-y-4">
 <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Morning Appointments</p>
 <p className="text-xs text-gray-600">9:00 AM - 12:00 PM</p>
 </div>
 <span className="text-sm font-semibold text-blue-600">8 staff</span>
 </div>
 <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Afternoon Appointments</p>
 <p className="text-xs text-gray-600">2:00 PM - 6:00 PM</p>
 </div>
 <span className="text-sm font-semibold text-green-600">12 staff</span>
 </div>
 <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Emergency Cases</p>
 <p className="text-xs text-gray-600">Walk-ins</p>
 </div>
 <span className="text-sm font-semibold text-orange-600">3 staff</span>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card>
 <CardHeader>
 <CardTitle>Staff Performance</CardTitle>
 </CardHeader>
 <CardContent>
 <div className="space-y-4">
 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Dr. Smith</p>
 <p className="text-xs text-gray-600">Cardiologist</p>
 </div>
 <div className="text-right">
 <p className="text-sm font-semibold text-green-600">15 appointments</p>
 <p className="text-xs text-gray-600">Today</p>
 </div>
 </div>
 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Dr. Johnson</p>
 <p className="text-xs text-gray-600">General Medicine</p>
 </div>
 <div className="text-right">
 <p className="text-sm font-semibold text-green-600">12 appointments</p>
 <p className="text-xs text-gray-600">Today</p>
 </div>
 </div>
 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
 <div>
 <p className="text-sm font-medium text-gray-900">Lab Team</p>
 <p className="text-xs text-gray-600">Laboratory</p>
 </div>
 <div className="text-right">
 <p className="text-sm font-semibold text-blue-600">25 tests</p>
 <p className="text-xs text-gray-600">Completed</p>
 </div>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 )
}