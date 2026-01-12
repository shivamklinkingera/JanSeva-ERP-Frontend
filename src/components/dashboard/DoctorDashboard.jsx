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
  Stethoscope,
  FileText,
  Activity,
  AlertCircle,
  Pill
} from 'lucide-react'

export default function DoctorDashboard({ user }) {
  const router = useRouter()

  const stats = [
    { title: "Today's Appointments", value: "8", change: "+3", icon: Calendar, color: "text-blue-600" },
    { title: "Total Patients", value: "156", change: "+12", icon: Users, color: "text-green-600" },
    { title: "Prescriptions", value: "23", change: "+5", icon: FileText, color: "text-purple-600" },
    { title: "Avg Consultation", value: "45min", change: "-5min", icon: Clock, color: "text-orange-600" }
  ]

  const todayAppointments = [
    { name: "Sarah Johnson", time: "09:00 AM", type: "Consultation", status: "Confirmed", priority: "Normal" },
    { name: "Michael Chen", time: "10:30 AM", type: "Follow-up", status: "In Progress", priority: "Normal" },
    { name: "Emily Davis", time: "11:15 AM", type: "Check-up", status: "Waiting", priority: "Urgent" },
    { name: "Robert Wilson", time: "02:00 PM", type: "Consultation", status: "Confirmed", priority: "Normal" }
  ]

  const recentPrescriptions = [
    { patient: "Sarah Johnson", medication: "Amoxicillin 500mg", date: "Today", status: "Active" },
    { patient: "Michael Chen", medication: "Lisinopril 10mg", date: "Yesterday", status: "Active" },
    { patient: "Emily Davis", medication: "Metformin 850mg", date: "2 days ago", status: "Completed" },
    { patient: "Robert Wilson", medication: "Atorvastatin 20mg", date: "3 days ago", status: "Active" }
  ]

  const handleQuickAction = (action) => {
    const routes = {
      'View Schedule': '/dashboard/schedule',
      'Patient Records': '/dashboard/patient-records',
      'Prescriptions': '/dashboard/prescriptions',
      'Lab Requests': '/dashboard/lab-requests'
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
              Doctor Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'Dr. John Smith'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('View Schedule')} className="w-full sm:w-auto">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 w-full sm:w-auto" onClick={() => handleQuickAction('Patient Records')}>
              <Stethoscope className="h-4 w-4 mr-2" />
              Patient Records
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
              <CardDescription>Your scheduled appointments for today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {todayAppointments.map((appointment, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{appointment.name}</p>
                        {appointment.priority === 'Urgent' && (
                          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {appointment.time} • {appointment.type}
                      </p>
                    </div>
                    <Badge variant={appointment.status === 'In Progress' ? 'default' : appointment.status === 'Confirmed' ? 'secondary' : 'outline'} 
                           className={`w-fit ${appointment.status === 'In Progress' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : ''}`}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={() => handleQuickAction('View Schedule')}>
                View Full Schedule
              </Button>
            </CardContent>
          </Card>

          {/* Recent Prescriptions */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Recent Prescriptions
              </CardTitle>
              <CardDescription>Recently written prescriptions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentPrescriptions.map((prescription, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      prescription.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{prescription.patient}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {prescription.medication} • {prescription.date}
                      </p>
                    </div>
                    <Badge variant={prescription.status === 'Active' ? 'default' : 'secondary'} 
                           className={`flex-shrink-0 ${prescription.status === 'Active' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}`}>
                      {prescription.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => handleQuickAction('Prescriptions')}>
                Write New Prescription
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used medical functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col hover:bg-blue-50 hover:border-blue-300 transition-all" onClick={() => router.push('/dashboard/appointments')}>
                <Calendar className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-xs text-center">Appointments</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-green-50 hover:border-green-300 transition-all" onClick={() => router.push('/dashboard/patients')}>
                <Users className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-xs text-center">Patients</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-purple-50 hover:border-purple-300 transition-all" onClick={() => handleQuickAction('Prescriptions')}>
                <Pill className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-xs text-center">Prescriptions</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-orange-50 hover:border-orange-300 transition-all" onClick={() => handleQuickAction('Lab Requests')}>
                <Activity className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-xs text-center">Lab Requests</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}