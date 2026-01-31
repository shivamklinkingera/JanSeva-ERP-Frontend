'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Search, TestTube, Plus, Calendar, Clock, CheckCircle, AlertTriangle, FileText } from 'lucide-react'

const StatCard = ({ title, value, icon: Icon, color = 'blue' }) => (
 <Card className="hover:shadow-md transition-shadow duration-200">
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="space-y-2">
 <p className="text-sm font-medium text-gray-600">{title}</p>
 <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
 </div>
 <div className={`p-4 bg-${color}-100 rounded-xl`}>
 <Icon className={`h-8 w-8 text-${color}-600`} />
 </div>
 </div>
 </CardContent>
 </Card>
)

const LabRequestCard = ({ labRequest }) => {
 const getStatusColor = (status) => {
 switch (status) {
 case 'completed': return 'bg-green-100 text-green-800'
 case 'in-progress': return 'bg-blue-100 text-blue-800'
 case 'pending': return 'bg-yellow-100 text-yellow-800'
 case 'urgent': return 'bg-red-100 text-red-800'
 default: return 'bg-gray-100 text-gray-800'
 }
 }

 const getStatusIcon = (status) => {
 switch (status) {
 case 'completed': return CheckCircle
 case 'urgent': return AlertTriangle
 default: return Clock
 }
 }

 const StatusIcon = getStatusIcon(labRequest.status)

 return (
 <Card className="hover:shadow-lg transition-all duration-200">
 <CardContent className="p-6">
 <div className="flex items-start justify-between">
 <div className="flex items-start space-x-4">
 <Avatar className="h-12 w-12">
 <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold">
 {labRequest.patientName.split(' ').map(n => n[0]).join('')}
 </AvatarFallback>
 </Avatar>

 <div className="flex-1 space-y-3">
 <div>
 <h3 className="text-lg font-semibold text-gray-900">{labRequest.patientName}</h3>
 <p className="text-sm text-gray-600">Request ID: {labRequest.id}</p>
 </div>

 <div className="space-y-2">
 <div className="flex items-center space-x-2 text-sm text-gray-600">
 <Calendar className="h-4 w-4" />
 <span>Requested: {labRequest.requestDate}</span>
 </div>
 {labRequest.completedDate && (
 <div className="flex items-center space-x-2 text-sm text-gray-600">
 <CheckCircle className="h-4 w-4" />
 <span>Completed: {labRequest.completedDate}</span>
 </div>
 )}
 </div>

 <Badge className={getStatusColor(labRequest.status)}>
 <StatusIcon className="h-3 w-3 mr-1" />
 {labRequest.status}
 </Badge>
 </div>
 </div>

 <div className="flex space-x-2">
 <Button size="sm" variant="outline">
 View
 </Button>
 {labRequest.status === 'completed' && (
 <Button size="sm">
 Results
 </Button>
 )}
 </div>
 </div>

 <div className="mt-4 pt-4 border-t border-gray-100">
 <h4 className="font-medium text-gray-900 mb-2">Tests Requested:</h4>
 <div className="flex flex-wrap gap-2">
 {labRequest.tests.map((test, index) => (
 <Badge key={index} variant="outline" className="bg-gray-50">
 {test}
 </Badge>
 ))}
 </div>
 </div>
 </CardContent>
 </Card>
 )
}

export default function LabRequestsPage() {
 const [labRequests, setLabRequests] = useState([])
 const [loading, setLoading] = useState(true)
 const [searchTerm, setSearchTerm] = useState('')
 const [stats, setStats] = useState({
 totalRequests: 0,
 pending: 0,
 completed: 0,
 urgent: 0
 })

 useEffect(() => {
 fetchLabRequests()
 }, [])

 const fetchLabRequests = async () => {
 try {
 const mockLabRequests = [
 {
 id: 'LAB001',
 patientName: 'John Smith',
 requestDate: '2024-01-12',
 completedDate: '2024-01-14',
 status: 'completed',
 tests: ['Complete Blood Count', 'Lipid Profile', 'Blood Sugar']
 },
 {
 id: 'LAB002',
 patientName: 'Sarah Johnson',
 requestDate: '2024-01-14',
 status: 'in-progress',
 tests: ['Thyroid Function Test', 'Vitamin D']
 },
 {
 id: 'LAB003',
 patientName: 'Michael Brown',
 requestDate: '2024-01-15',
 status: 'pending',
 tests: ['Urine Analysis', 'Kidney Function Test']
 },
 {
 id: 'LAB004',
 patientName: 'Emily Davis',
 requestDate: '2024-01-15',
 status: 'urgent',
 tests: ['Cardiac Enzymes', 'Troponin']
 },
 {
 id: 'LAB005',
 patientName: 'Robert Wilson',
 requestDate: '2024-01-13',
 completedDate: '2024-01-15',
 status: 'completed',
 tests: ['Liver Function Test', 'HbA1c']
 }
 ]

 setLabRequests(mockLabRequests)

 const totalRequests = mockLabRequests.length
 const pending = mockLabRequests.filter(r => r.status === 'pending').length
 const completed = mockLabRequests.filter(r => r.status === 'completed').length
 const urgent = mockLabRequests.filter(r => r.status === 'urgent').length

 setStats({ totalRequests, pending, completed, urgent })
 } catch (error) {
 console.error('Failed to fetch lab requests:', error)
 } finally {
 setLoading(false)
 }
 }

 const filteredLabRequests = labRequests.filter(request =>
 request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
 request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
 request.tests.some(test => test.toLowerCase().includes(searchTerm.toLowerCase()))
 )

 return (
 <div className="space-y-8">
 {/* Header */}
 <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-white">
 <h1 className="text-3xl font-bold mb-3">Lab Reports</h1>
 <p className="text-purple-100 text-lg">Manage laboratory test requests and results</p>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard
 title="Total Requests"
 value={stats.totalRequests}
 icon={FileText}
 color="blue"
 />
 <StatCard
 title="Pending"
 value={stats.pending}
 icon={Clock}
 color="yellow"
 />
 <StatCard
 title="Completed"
 value={stats.completed}
 icon={CheckCircle}
 color="green"
 />
 <StatCard
 title="Urgent"
 value={stats.urgent}
 icon={AlertTriangle}
 color="red"
 />
 </div>

 {/* Search and Actions */}
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
 <div className="flex-1 max-w-md">
 <div className="relative">
 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
 <Input
 placeholder="Search lab requests..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 className="pl-10"
 />
 </div>
 </div>
 <Button className="bg-purple-600 hover:bg-purple-700">
 <Plus className="h-4 w-4 mr-2" />
 New Lab Request
 </Button>
 </div>

 {/* Lab Requests List */}
 <Card>
 <CardHeader>
 <CardTitle className="text-xl font-semibold">
 Lab Requests ({filteredLabRequests.length})
 </CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 {loading ? (
 <div className="text-center py-12">
 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
 <p className="mt-4 text-gray-600">Loading lab requests...</p>
 </div>
 ) : filteredLabRequests.length === 0 ? (
 <div className="text-center py-12">
 <TestTube className="h-12 w-12 text-gray-300 mx-auto mb-4" />
 <p className="text-gray-500">No lab requests found</p>
 </div>
 ) : (
 <div className="space-y-4">
 {filteredLabRequests.map((request) => (
 <LabRequestCard key={request.id} labRequest={request} />
 ))}
 </div>
 )}
 </CardContent>
 </Card>
 </div>
 </div>
 )
}