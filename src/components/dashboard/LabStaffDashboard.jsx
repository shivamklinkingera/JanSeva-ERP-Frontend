'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  TestTube, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Activity,
  Microscope,
  Beaker,
  Timer,
  TrendingUp
} from 'lucide-react'

export default function LabStaffDashboard({ user }) {
  const router = useRouter()

  const stats = [
    { title: "Pending Tests", value: "23", change: "+5", icon: TestTube, color: "text-blue-600" },
    { title: "Completed Today", value: "47", change: "+12", icon: CheckCircle, color: "text-green-600" },
    { title: "Urgent Tests", value: "8", change: "+2", icon: AlertCircle, color: "text-red-600" },
    { title: "Avg Processing Time", value: "45min", change: "-5min", icon: Timer, color: "text-purple-600" }
  ]

  const pendingTests = [
    { patient: "John Doe", test: "Blood Sugar", priority: "Normal", time: "30 mins ago", doctor: "Dr. Smith" },
    { patient: "Jane Smith", test: "Complete Blood Count", priority: "Urgent", time: "1 hour ago", doctor: "Dr. Johnson" },
    { patient: "Bob Wilson", test: "Lipid Profile", priority: "Normal", time: "2 hours ago", doctor: "Dr. Brown" },
    { patient: "Alice Brown", test: "Thyroid Function", priority: "High", time: "3 hours ago", doctor: "Dr. Davis" }
  ]

  const recentResults = [
    { patient: "Sarah Johnson", test: "X-Ray Chest", result: "Normal", time: "10 mins ago", status: "Sent" },
    { patient: "Michael Chen", test: "ECG", result: "Abnormal", time: "25 mins ago", status: "Pending Review" },
    { patient: "Emily Davis", test: "Blood Pressure", result: "High", time: "45 mins ago", status: "Sent" },
    { patient: "Robert Wilson", test: "Urine Analysis", result: "Normal", time: "1 hour ago", status: "Sent" }
  ]

  const equipmentStatus = [
    { equipment: "Blood Analyzer", status: "Active", lastMaintenance: "2 days ago", nextService: "Next week" },
    { equipment: "X-Ray Machine", status: "Maintenance", lastMaintenance: "Today", nextService: "3 months" },
    { equipment: "ECG Machine", status: "Active", lastMaintenance: "1 week ago", nextService: "2 weeks" },
    { equipment: "Microscope", status: "Active", lastMaintenance: "3 days ago", nextService: "1 month" }
  ]

  const handleQuickAction = (action) => {
    const routes = {
      'Process Test': '/dashboard/lab-tests',
      'View Results': '/dashboard/lab-requests',
      'Equipment': '/dashboard/inventory',
      'Reports': '/dashboard/reports'
    }
    if (routes[action]) {
      router.push(routes[action])
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Lab Staff Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.user_metadata?.full_name || 'Lab Technician'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuickAction('Process Test')} className="w-full sm:w-auto">
              <TestTube className="h-4 w-4 mr-2" />
              Process Test
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 w-full sm:w-auto" onClick={() => handleQuickAction('View Results')}>
              <FileText className="h-4 w-4 mr-2" />
              View Results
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
          {/* Pending Tests */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="h-5 w-5 text-blue-600" />
                Pending Tests
              </CardTitle>
              <CardDescription>Tests waiting for processing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {pendingTests.map((test, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{test.patient}</p>
                        {test.priority === 'Urgent' && (
                          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {test.test} • {test.doctor} • {test.time}
                      </p>
                    </div>
                    <Badge variant={test.priority === 'Urgent' ? 'destructive' : test.priority === 'High' ? 'secondary' : 'outline'} 
                           className={`w-fit ${test.priority === 'Urgent' ? '' : test.priority === 'High' ? 'bg-gradient-to-r from-orange-600 to-red-600' : ''}`}>
                      {test.priority}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={() => router.push('/dashboard/lab-tests')}>
                View All Pending Tests
              </Button>
            </CardContent>
          </Card>

          {/* Recent Results */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Recent Results
              </CardTitle>
              <CardDescription>Recently completed test results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {recentResults.map((result, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
                    <div className="flex-1">
                      <p className="font-medium">{result.patient}</p>
                      <p className="text-sm text-muted-foreground">
                        {result.test} • {result.time}
                      </p>
                      <span className={`text-sm font-medium ${
                        result.result === 'Normal' ? 'text-green-600' : 
                        result.result === 'Abnormal' || result.result === 'High' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {result.result}
                      </span>
                    </div>
                    <Badge variant={result.status === 'Sent' ? 'default' : 'secondary'} 
                           className={`w-fit ${result.status === 'Sent' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}`}>
                      {result.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700" onClick={() => router.push('/dashboard/lab-requests')}>
                View All Results
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Equipment Status */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-600" />
              Equipment Status
            </CardTitle>
            <CardDescription>Laboratory equipment monitoring and maintenance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {equipmentStatus.map((equipment, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{equipment.equipment}</p>
                    <Badge variant={equipment.status === 'Active' ? 'default' : 'secondary'} 
                           className={equipment.status === 'Active' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-gradient-to-r from-orange-600 to-red-600'}>
                      {equipment.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Last: {equipment.lastMaintenance}</p>
                  <p className="text-xs text-muted-foreground">Next: {equipment.nextService}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-slate-50 to-cyan-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used laboratory functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col hover:bg-blue-50 hover:border-blue-300 transition-all" onClick={() => router.push('/dashboard/lab-tests')}>
                <TestTube className="h-6 w-6 mb-2 text-blue-600" />
                <span className="text-xs text-center">New Test</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-green-50 hover:border-green-300 transition-all" onClick={() => router.push('/dashboard/lab-requests')}>
                <Microscope className="h-6 w-6 mb-2 text-green-600" />
                <span className="text-xs text-center">View Results</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-purple-50 hover:border-purple-300 transition-all" onClick={() => handleQuickAction('Equipment')}>
                <Beaker className="h-6 w-6 mb-2 text-purple-600" />
                <span className="text-xs text-center">Equipment</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col hover:bg-orange-50 hover:border-orange-300 transition-all" onClick={() => handleQuickAction('Reports')}>
                <TrendingUp className="h-6 w-6 mb-2 text-orange-600" />
                <span className="text-xs text-center">Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}