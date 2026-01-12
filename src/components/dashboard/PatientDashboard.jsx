'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  FileText, 
  Activity, 
  Heart,
  Pill,
  TestTube,
  Clock,
  User,
  Phone,
  MapPin,
  Download
} from 'lucide-react'

export default function PatientDashboard({ user }) {
  const router = useRouter()

  const stats = [
    { title: "Upcoming Appointments", value: "2", change: "+1", icon: Calendar, color: "text-blue-600" },
    { title: "Active Prescriptions", value: "3", change: "0", icon: Pill, color: "text-green-600" },
    { title: "Pending Lab Results", value: "1", change: "+1", icon: TestTube, color: "text-orange-600" },
    { title: "Health Score", value: "85%", change: "+5%", icon: Heart, color: "text-red-600" }
  ]

  const upcomingAppointments = [
    { date: "Dec 28, 2024", time: "10:00 AM", doctor: "Dr. Sarah Johnson", type: "Follow-up", clinic: "Cardiology" },
    { date: "Jan 5, 2025", time: "02:30 PM", doctor: "Dr. Michael Chen", type: "Consultation", clinic: "General Medicine" }
  ]

  const recentPrescriptions = [
    { medication: "Lisinopril 10mg", dosage: "Once daily", doctor: "Dr. Sarah Johnson", date: "Dec 20, 2024", status: "Active" },
    { medication: "Metformin 500mg", dosage: "Twice daily", doctor: "Dr. Michael Chen", date: "Dec 15, 2024", status: "Active" },
    { medication: "Atorvastatin 20mg", dosage: "Once daily", doctor: "Dr. Sarah Johnson", date: "Dec 10, 2024", status: "Completed" }
  ]

  const labResults = [
    { test: "Blood Sugar", result: "Normal", value: "95 mg/dL", date: "Dec 22, 2024", doctor: "Dr. Michael Chen" },
    { test: "Blood Pressure", result: "High", value: "140/90 mmHg", date: "Dec 20, 2024", doctor: "Dr. Sarah Johnson" },
    { test: "Cholesterol", result: "Normal", value: "180 mg/dL", date: "Dec 18, 2024", doctor: "Dr. Sarah Johnson" }
  ]

  const healthMetrics = [
    { metric: "Blood Pressure", value: "140/90", status: "High", lastUpdated: "2 days ago" },
    { metric: "Heart Rate", value: "72 bpm", status: "Normal", lastUpdated: "2 days ago" },
    { metric: "Weight", value: "75 kg", status: "Normal", lastUpdated: "1 week ago" },
    { metric: "BMI", value: "24.5", status: "Normal", lastUpdated: "1 week ago" }
  ]

  const medicalHistory = [
    { condition: "Hypertension", diagnosed: "Jan 2023", status: "Ongoing", doctor: "Dr. Sarah Johnson" },
    { condition: "Type 2 Diabetes", diagnosed: "Mar 2022", status: "Controlled", doctor: "Dr. Michael Chen" },
    { condition: "High Cholesterol", diagnosed: "Jun 2021", status: "Controlled", doctor: "Dr. Sarah Johnson" }
  ]

  const handleQuickAction = (action) => {
    const routes = {
      'Book Appointment': '/dashboard/appointments',
      'View Records': '/dashboard/patient-records',
      'Prescriptions': '/dashboard/prescriptions',
      'Lab Results': '/dashboard/lab-requests'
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
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Patient Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'John Doe'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('Book Appointment')} className="w-full sm:w-auto">
              <Calendar className="h-4 w-4 mr-2" />
              Book Appointment
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 w-full sm:w-auto" onClick={() => handleQuickAction('View Records')}>
              <FileText className="h-4 w-4 mr-2" />
              Medical Records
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
                  <span className={stat.change.startsWith('+') ? 'text-green-600' : stat.change === '0' ? 'text-gray-600' : 'text-red-600'}>
                    {stat.change === '0' ? 'No change' : stat.change}
                  </span> this month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Appointments */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Upcoming Appointments
              </CardTitle>
              <CardDescription>Your scheduled medical appointments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {upcomingAppointments.map((appointment, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{appointment.doctor}</p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.date} • {appointment.time}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {appointment.clinic} • {appointment.type}
                      </p>
                    </div>
                    <Badge className="bg-gradient-to-r from-blue-600 to-indigo-600 w-fit">
                      Confirmed
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={() => handleQuickAction('Book Appointment')}>
                Book New Appointment
              </Button>
            </CardContent>
          </Card>

          {/* Recent Prescriptions */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-green-600" />
                Current Prescriptions
              </CardTitle>
              <CardDescription>Your active medications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentPrescriptions.map((prescription, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{prescription.medication}</p>
                      <p className="text-sm text-muted-foreground">
                        {prescription.dosage} • {prescription.doctor}
                      </p>
                      <p className="text-xs text-muted-foreground">{prescription.date}</p>
                    </div>
                    <Badge variant={prescription.status === 'Active' ? 'default' : 'secondary'} 
                           className={`w-fit ${prescription.status === 'Active' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}`}>
                      {prescription.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => handleQuickAction('Prescriptions')}>
                View All Prescriptions
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Health Metrics & Lab Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Health Metrics */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-600" />
                Health Metrics
              </CardTitle>
              <CardDescription>Your vital signs and health indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {healthMetrics.map((metric, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium">{metric.metric}</p>
                      <Badge variant={metric.status === 'Normal' ? 'default' : 'destructive'} 
                             className={`text-xs ${metric.status === 'Normal' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}`}>
                        {metric.status}
                      </Badge>
                    </div>
                    <p className="text-lg font-bold">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.lastUpdated}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Lab Results */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="h-5 w-5 text-purple-600" />
                Recent Lab Results
              </CardTitle>
              <CardDescription>Your latest test results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {labResults.map((result, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{result.test}</p>
                      <p className="text-sm text-muted-foreground">
                        {result.value} • {result.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={result.result === 'Normal' ? 'default' : 'destructive'} 
                             className={`${result.result === 'Normal' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}`}>
                        {result.result}
                      </Badge>
                      <Button size="sm" variant="ghost">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700" onClick={() => handleQuickAction('Lab Results')}>
                View All Results
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Medical History */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-orange-600" />
              Medical History
            </CardTitle>
            <CardDescription>Your medical conditions and treatment history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {medicalHistory.map((condition, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                  <p className="font-medium">{condition.condition}</p>
                  <p className="text-sm text-muted-foreground">Diagnosed: {condition.diagnosed}</p>
                  <p className="text-sm text-muted-foreground">Doctor: {condition.doctor}</p>
                  <Badge variant={condition.status === 'Controlled' ? 'default' : 'secondary'} 
                         className={`mt-2 ${condition.status === 'Controlled' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-gradient-to-r from-orange-600 to-red-600'}`}>
                    {condition.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used patient functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col hover:bg-blue-50 hover:border-blue-300 transition-all" onClick={() => handleQuickAction('Book Appointment')}>
                <Calendar className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-xs text-center">Book Appointment</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-green-50 hover:border-green-300 transition-all" onClick={() => handleQuickAction('Prescriptions')}>
                <Pill className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-xs text-center">Prescriptions</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-purple-50 hover:border-purple-300 transition-all" onClick={() => handleQuickAction('Lab Results')}>
                <TestTube className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-xs text-center">Lab Results</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-orange-50 hover:border-orange-300 transition-all" onClick={() => handleQuickAction('View Records')}>
                <FileText className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-xs text-center">Medical Records</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}