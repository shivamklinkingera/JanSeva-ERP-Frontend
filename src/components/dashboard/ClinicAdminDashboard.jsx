'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Calendar, 
  Building2, 
  TrendingUp, 
  BarChart3,
  Settings,
  UserPlus,
  FileText,
  DollarSign,
  Activity
} from 'lucide-react'

export default function ClinicAdminDashboard({ user }) {
  const router = useRouter()

  const stats = [
    { title: "Total Staff", value: "24", change: "+3", icon: Users, color: "text-blue-600" },
    { title: "Today's Appointments", value: "45", change: "+12", icon: Calendar, color: "text-green-600" },
    { title: "Active Patients", value: "1,247", change: "+89", icon: Activity, color: "text-purple-600" },
    { title: "Monthly Revenue", value: "₹2.4L", change: "+15%", icon: DollarSign, color: "text-orange-600" }
  ]

  const staffMembers = [
    { name: "Dr. Sarah Johnson", role: "Cardiologist", status: "Available", patients: 8 },
    { name: "Dr. Michael Chen", role: "General Medicine", status: "Busy", patients: 12 },
    { name: "Nurse Emily Davis", role: "Head Nurse", status: "Available", patients: 0 },
    { name: "Lab Tech Robert", role: "Lab Technician", status: "Available", patients: 0 }
  ]

  const recentAppointments = [
    { patient: "John Doe", doctor: "Dr. Sarah Johnson", time: "09:00 AM", status: "Confirmed" },
    { patient: "Jane Smith", doctor: "Dr. Michael Chen", time: "10:30 AM", status: "In Progress" },
    { patient: "Bob Wilson", doctor: "Dr. Sarah Johnson", time: "11:15 AM", status: "Waiting" },
    { patient: "Alice Brown", doctor: "Dr. Michael Chen", time: "02:00 PM", status: "Confirmed" }
  ]

  const clinicMetrics = [
    { metric: "Patient Satisfaction", value: "4.8/5", trend: "up" },
    { metric: "Average Wait Time", value: "12 min", trend: "down" },
    { metric: "Appointment Completion", value: "94%", trend: "up" },
    { metric: "Staff Utilization", value: "87%", trend: "up" }
  ]

  const handleQuickAction = (action) => {
    const routes = {
      'Staff Management': '/dashboard/staff-management',
      'Reports': '/dashboard/reports',
      'Settings': '/dashboard/clinic-settings',
      'Analytics': '/dashboard/analytics'
    }
    if (routes[action]) {
      router.push(routes[action])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Clinic Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'Clinic Administrator'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('Staff Management')} className="w-full sm:w-auto">
              <Users className="h-4 w-4 mr-2" />
              Staff Management
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 w-full sm:w-auto" onClick={() => handleQuickAction('Reports')}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Reports
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">{stat.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Staff Overview */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Staff Overview
              </CardTitle>
              <CardDescription>Current staff status and availability</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {staffMembers.map((staff, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{staff.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {staff.role} {staff.patients > 0 && `• ${staff.patients} patients today`}
                      </p>
                    </div>
                    <Badge variant={staff.status === 'Available' ? 'default' : 'secondary'} 
                           className={`w-fit ${staff.status === 'Available' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-gradient-to-r from-orange-600 to-red-600'}`}>
                      {staff.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={() => handleQuickAction('Staff Management')}>
                Manage Staff
              </Button>
            </CardContent>
          </Card>

          {/* Recent Appointments */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-green-600" />
                Recent Appointments
              </CardTitle>
              <CardDescription>Latest appointment bookings and status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentAppointments.map((appointment, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{appointment.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.doctor} • {appointment.time}
                      </p>
                    </div>
                    <Badge variant={appointment.status === 'In Progress' ? 'default' : appointment.status === 'Confirmed' ? 'secondary' : 'outline'} 
                           className={`w-fit ${appointment.status === 'In Progress' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : ''}`}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => router.push('/dashboard/appointments')}>
                View All Appointments
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Clinic Metrics */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              Clinic Performance Metrics
            </CardTitle>
            <CardDescription>Key performance indicators for clinic operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {clinicMetrics.map((metric, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">{metric.metric}</p>
                    <TrendingUp className={`h-4 w-4 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <p className="text-2xl font-bold mt-2">{metric.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-slate-50 to-green-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used administrative functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col hover:bg-blue-50 hover:border-blue-300 transition-all" onClick={() => router.push('/dashboard/user-management')}>
                <UserPlus className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-xs text-center">Add Staff</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-green-50 hover:border-green-300 transition-all" onClick={() => router.push('/dashboard/appointments')}>
                <Calendar className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-xs text-center">Appointments</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-purple-50 hover:border-purple-300 transition-all" onClick={() => handleQuickAction('Reports')}>
                <FileText className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-xs text-center">Reports</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-orange-50 hover:border-orange-300 transition-all" onClick={() => handleQuickAction('Settings')}>
                <Settings className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-xs text-center">Settings</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}