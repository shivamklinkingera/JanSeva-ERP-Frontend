'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TestTube, FileText, Clock, CheckCircle, AlertCircle, User, FlaskConical } from 'lucide-react'
import { apiClient } from '@/lib/api/client'
import LabManagement from './LabManagement'

const StatCard = ({ title, value, icon: Icon, color = 'blue' }) => (
 <Card>
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div>
 <p className="text-sm font-medium text-gray-600">{title}</p>
 <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
 </div>
 <div className={`p-3 bg-${color}-100 rounded-full`}>
 <Icon className={`h-6 w-6 text-${color}-600`} />
 </div>
 </div>
 </CardContent>
 </Card>
)

export default function LabStaffDashboard({ user }) {
 const [stats, setStats] = useState({
 pendingTests: 8,
 completedTests: 15,
 urgentTests: 3,
 equipmentStatus: 95
 })
 const [activeSection, setActiveSection] = useState('overview')
 const [testRequests, setTestRequests] = useState([])
 const [labReports, setLabReports] = useState([])

 useEffect(() => {
 const handleHashChange = () => {
 const hash = window.location.hash.replace('#', '')
 if (hash) setActiveSection(hash)
 }

 window.addEventListener('hashchange', handleHashChange)
 handleHashChange()

 return () => window.removeEventListener('hashchange', handleHashChange)
 }, [])

 useEffect(() => {
 fetchTestRequests()
 fetchLabReports()
 }, [])

 const fetchTestRequests = async () => {
 try {
 const data = await apiClient.request('/labs/requests')
 setTestRequests(data)
 } catch (error) {
 setTestRequests([
 { id: 1, patientName: 'John Smith', testName: 'Blood Test', priority: 'urgent', requestedBy: 'Dr. Kumar', status: 'pending' },
 { id: 2, patientName: 'Sarah Johnson', testName: 'X-Ray', priority: 'normal', requestedBy: 'Dr. Sharma', status: 'in_progress' }
 ])
 }
 }

 const fetchLabReports = async () => {
 try {
 const data = await apiClient.request('/labs/reports')
 setLabReports(data)
 } catch (error) {
 setLabReports([
 { id: 1, patientName: 'Mike Johnson', testName: 'CBC', result: 'Normal', status: 'completed', date: '2024-01-15' },
 { id: 2, patientName: 'Emily Davis', testName: 'Urine Test', result: 'Abnormal', status: 'completed', date: '2024-01-14' }
 ])
 }
 }

 const updateTestStatus = (testId, status) => {
 setTestRequests(prev => prev.map(test =>
 test.id === testId ? { ...test, status } : test
 ))
 alert(`Test ${testId} status updated to ${status}`)
 }

 const renderOverview = () => (
 <div className="space-y-6">
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard title="Pending Tests" value={stats.pendingTests} icon={Clock} color="orange" />
 <StatCard title="Completed Tests" value={stats.completedTests} icon={CheckCircle} color="green" />
 <StatCard title="Urgent Tests" value={stats.urgentTests} icon={AlertCircle} color="red" />
 <StatCard title="Equipment Status" value={`${stats.equipmentStatus}%`} icon={TestTube} color="blue" />
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('lab-workflow'); window.location.hash = 'lab-workflow' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-blue-100 rounded-lg">
 <FlaskConical className="h-5 w-5 text-blue-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Lab Workflow</h3>
 <p className="text-sm text-gray-600">Manage test workflow</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('test-requests'); window.location.hash = 'test-requests' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-orange-100 rounded-lg">
 <TestTube className="h-5 w-5 text-orange-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Test Requests</h3>
 <p className="text-sm text-gray-600">Process incoming test requests</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('lab-reports'); window.location.hash = 'lab-reports' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-green-100 rounded-lg">
 <FileText className="h-5 w-5 text-green-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Lab Reports</h3>
 <p className="text-sm text-gray-600">Manage completed reports</p>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 )

 const renderTestRequests = () => (
 <div className="space-y-6">
 <div className="flex justify-between items-center">
 <h2 className="text-xl font-semibold">Test Requests</h2>
 </div>
 <div className="grid gap-4">
 {testRequests.map((test) => (
 <Card key={test.id}>
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-blue-100 rounded-full">
 <User className="h-6 w-6 text-blue-600" />
 </div>
 <div>
 <h3 className="text-lg font-semibold">{test.patientName}</h3>
 <p className="text-sm text-gray-600">{test.testName}</p>
 <p className="text-sm text-gray-500">Requested by: {test.requestedBy}</p>
 </div>
 </div>
 <div className="flex items-center space-x-3">
 <Badge variant={test.priority === 'urgent' ? 'destructive' : 'secondary'}>
 {test.priority}
 </Badge>
 <Badge variant={test.status === 'completed' ? 'default' : 'secondary'}>
 {test.status}
 </Badge>
 <div className="flex space-x-2">
 <Button size="sm" onClick={() => updateTestStatus(test.id, 'in_progress')}>
 Start Test
 </Button>
 <Button size="sm" variant="outline" onClick={() => updateTestStatus(test.id, 'completed')}>
 Complete
 </Button>
 </div>
 </div>
 </div>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 )

 const renderLabReports = () => (
 <div className="space-y-6">
 <div className="flex justify-between items-center">
 <h2 className="text-xl font-semibold">Lab Reports</h2>
 </div>
 <div className="grid gap-4">
 {labReports.map((report) => (
 <Card key={report.id}>
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-green-100 rounded-full">
 <FileText className="h-6 w-6 text-green-600" />
 </div>
 <div>
 <h3 className="text-lg font-semibold">{report.patientName}</h3>
 <p className="text-sm text-gray-600">{report.testName}</p>
 <p className="text-sm text-gray-500">{report.date}</p>
 </div>
 </div>
 <div className="flex items-center space-x-3">
 <Badge variant={report.result === 'Normal' ? 'default' : 'destructive'}>
 {report.result}
 </Badge>
 <Button size="sm" variant="outline">
 Send to Doctor
 </Button>
 </div>
 </div>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 )

 const renderLabWorkflow = () => (
 <LabManagement userRole="lab_staff" />
 )

 return (
 <div className="space-y-6">
 <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white">
 <h1 className="text-2xl font-bold mb-2">Lab Staff Dashboard</h1>
 <p className="text-purple-100">Manage lab tests and reports</p>
 </div>

 {activeSection === 'overview' && renderOverview()}
 {activeSection === 'lab-workflow' && renderLabWorkflow()}
 {activeSection === 'test-requests' && renderTestRequests()}
 {activeSection === 'lab-reports' && renderLabReports()}
 </div>
 )
}