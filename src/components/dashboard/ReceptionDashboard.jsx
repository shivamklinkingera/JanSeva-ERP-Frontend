'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  Users, 
  Clock, 
  Phone,
  UserCheck,
  CreditCard,
  FileText,
  AlertCircle,
  CheckCircle,
  UserPlus
} from 'lucide-react'

export default function ReceptionDashboard({ user }) {
  const router = useRouter()

  const stats = [
    { title: "Today's Appointments", value: "32", change: "+8", icon: Calendar, color: "text-blue-600" },
    { title: "Checked In", value: "18", change: "+5", icon: UserCheck, color: "text-green-600" },
    { title: "Waiting Patients", value: "7", change: "+2", icon: Clock, color: "text-orange-600" },
    { title: "Pending Payments", value: "5", change: "-2", icon: CreditCard, color: "text-red-600" }
  ]

  const todayAppointments = [
    { time: "09:00 AM", patient: "John Doe", doctor: "Dr. Smith", status: "Checked In", phone: "9876543210" },
    { time: "09:30 AM", patient: "Jane Smith", doctor: "Dr. Johnson", status: "Waiting", phone: "9876543211" },
    { time: "10:00 AM", patient: "Bob Wilson", doctor: "Dr. Brown", status: "In Progress", phone: "9876543212" },
    { time: "10:30 AM", patient: "Alice Brown", doctor: "Dr. Davis", status: "Scheduled", phone: "9876543213" }
  ]

  const waitingQueue = [
    { patient: "Sarah Johnson", doctor: "Dr. Smith", waitTime: "15 mins", priority: "Normal" },
    { patient: "Michael Chen", doctor: "Dr. Johnson", waitTime: "25 mins", priority: "Urgent" },
    { patient: "Emily Davis", doctor: "Dr. Brown", waitTime: "10 mins", priority: "Normal" },
    { patient: "Robert Wilson", doctor: "Dr. Davis", waitTime: "30 mins", priority: "High" }
  ]

  const pendingPayments = [
    { patient: "John Doe", amount: "₹2,400", service: "Consultation", time: "2 hours ago" },
    { patient: "Jane Smith", amount: "₹1,800", service: "Lab Tests", time: "1 hour ago" },
    { patient: "Bob Wilson", amount: "₹3,200", service: "X-Ray + Consultation", time: "30 mins ago" },
    { patient: "Alice Brown", amount: "₹1,500", service: "Follow-up", time: "15 mins ago" }
  ]

  const recentActivities = [
    { action: "Patient checked in", patient: "John Doe", time: "5 mins ago", type: "checkin" },
    { action: "Appointment scheduled", patient: "New Patient", time: "10 mins ago", type: "schedule" },
    { action: "Payment received", patient: "Sarah Johnson", time: "15 mins ago", type: "payment" },
    { action: "Patient called", patient: "Michael Chen", time: "20 mins ago", type: "call" }
  ]

  const handleQuickAction = (action) => {
    const routes = {
      'New Appointment': '/dashboard/appointments',
      'Check In': '/dashboard/queue-management',
      'Billing': '/dashboard/billing',
      'Patient Records': '/dashboard/patients'
    }
    if (routes[action]) {
      router.push(routes[action])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Reception Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'Reception Staff'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('New Appointment')} className="w-full sm:w-auto">
              <Calendar className="h-4 w-4 mr-2" />
              New Appointment
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 w-full sm:w-auto" onClick={() => handleQuickAction('Check In')}>
              <UserCheck className="h-4 w-4 mr-2" />
              Check In Patient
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
                  <span className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{stat.change}</span> from yesterday
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Appointments */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Today's Appointments
              </CardTitle>
              <CardDescription>Scheduled appointments for today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {todayAppointments.map((appointment, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{appointment.patient}</p>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Phone className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {appointment.time} • {appointment.doctor}
                      </p>
                    </div>
                    <Badge variant={
                      appointment.status === 'In Progress' ? 'default' : 
                      appointment.status === 'Checked In' ? 'secondary' : 
                      appointment.status === 'Waiting' ? 'outline' : 'outline'
                    } className={`w-fit ${
                      appointment.status === 'In Progress' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 
                      appointment.status === 'Checked In' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''
                    }`}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={() => router.push('/dashboard/appointments')}>
                View All Appointments
              </Button>
            </CardContent>
          </Card>

          {/* Waiting Queue */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-600" />
                Waiting Queue
              </CardTitle>
              <CardDescription>Patients currently waiting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {waitingQueue.map((patient, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{patient.patient}</p>
                        {patient.priority === 'Urgent' && (
                          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {patient.doctor} • Waiting: {patient.waitTime}
                      </p>
                    </div>
                    <Badge variant={
                      patient.priority === 'Urgent' ? 'destructive' : 
                      patient.priority === 'High' ? 'secondary' : 'outline'
                    } className={`w-fit ${
                      patient.priority === 'High' ? 'bg-gradient-to-r from-orange-600 to-red-600' : ''
                    }`}>
                      {patient.priority}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700" onClick={() => router.push('/dashboard/queue-management')}>
                Manage Queue
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Payments */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-green-600" />
                Pending Payments
              </CardTitle>
              <CardDescription>Outstanding patient payments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {pendingPayments.map((payment, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{payment.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {payment.service} • {payment.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-green-600">{payment.amount}</span>
                      <Button size="sm" variant="outline">
                        Collect
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => router.push('/dashboard/billing')}>
                View All Payments
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Recent Activities
              </CardTitle>
              <CardDescription>Latest reception activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-slate-50 transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === 'checkin' ? 'bg-green-500' : 
                      activity.type === 'schedule' ? 'bg-blue-500' : 
                      activity.type === 'payment' ? 'bg-emerald-500' : 'bg-purple-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.patient} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-slate-50 to-pink-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used reception functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col hover:bg-blue-50 hover:border-blue-300 transition-all" onClick={() => router.push('/dashboard/appointments')}>
                <UserPlus className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-xs text-center">New Patient</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-green-50 hover:border-green-300 transition-all" onClick={() => handleQuickAction('Check In')}>
                <CheckCircle className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-xs text-center">Check In</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-purple-50 hover:border-purple-300 transition-all" onClick={() => handleQuickAction('Billing')}>
                <CreditCard className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-xs text-center">Billing</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-orange-50 hover:border-orange-300 transition-all" onClick={() => router.push('/dashboard/queue-management')}>
                <Users className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-xs text-center">Queue</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}