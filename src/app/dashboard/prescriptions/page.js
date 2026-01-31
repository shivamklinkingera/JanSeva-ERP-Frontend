'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Search, Pill, Plus, Calendar, User, FileText, Clock } from 'lucide-react'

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

const PrescriptionCard = ({ prescription }) => {
 const getStatusColor = (status) => {
 switch (status) {
 case 'active': return 'bg-green-100 text-green-800'
 case 'completed': return 'bg-blue-100 text-blue-800'
 case 'expired': return 'bg-red-100 text-red-800'
 default: return 'bg-yellow-100 text-yellow-800'
 }
 }

 return (
 <Card className="hover:shadow-lg transition-all duration-200">
 <CardContent className="p-6">
 <div className="flex items-start justify-between">
 <div className="flex items-start space-x-4">
 <Avatar className="h-12 w-12">
 <AvatarFallback className="bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold">
 {prescription.patientName.split(' ').map(n => n[0]).join('')}
 </AvatarFallback>
 </Avatar>

 <div className="flex-1 space-y-3">
 <div>
 <h3 className="text-lg font-semibold text-gray-900">{prescription.patientName}</h3>
 <p className="text-sm text-gray-600">Prescription ID: {prescription.id}</p>
 </div>

 <div className="space-y-2">
 <div className="flex items-center space-x-2 text-sm text-gray-600">
 <Calendar className="h-4 w-4" />
 <span>Prescribed: {prescription.date}</span>
 </div>
 <div className="flex items-center space-x-2 text-sm text-gray-600">
 <Clock className="h-4 w-4" />
 <span>Duration: {prescription.duration}</span>
 </div>
 </div>

 <Badge className={getStatusColor(prescription.status)}>
 {prescription.status}
 </Badge>
 </div>
 </div>

 <div className="flex space-x-2">
 <Button size="sm" variant="outline">
 View
 </Button>
 <Button size="sm" variant="outline">
 Edit
 </Button>
 </div>
 </div>

 <div className="mt-4 pt-4 border-t border-gray-100">
 <h4 className="font-medium text-gray-900 mb-2">Medications:</h4>
 <div className="space-y-1">
 {prescription.medications.map((med, index) => (
 <div key={index} className="text-sm text-gray-600">
 <span className="font-medium">{med.name}</span> - {med.dosage} ({med.frequency})
 </div>
 ))}
 </div>
 </div>
 </CardContent>
 </Card>
 )
}

export default function PrescriptionsPage() {
 const [prescriptions, setPrescriptions] = useState([])
 const [loading, setLoading] = useState(true)
 const [searchTerm, setSearchTerm] = useState('')
 const [stats, setStats] = useState({
 totalPrescriptions: 0,
 activePrescriptions: 0,
 completedPrescriptions: 0,
 expiredPrescriptions: 0
 })

 useEffect(() => {
 fetchPrescriptions()
 }, [])

 const fetchPrescriptions = async () => {
 try {
 const mockPrescriptions = [
 {
 id: 'RX001',
 patientName: 'John Smith',
 date: '2024-01-10',
 duration: '7 days',
 status: 'active',
 medications: [
 { name: 'Amoxicillin', dosage: '500mg', frequency: '3 times daily' },
 { name: 'Paracetamol', dosage: '650mg', frequency: 'As needed' }
 ]
 },
 {
 id: 'RX002',
 patientName: 'Sarah Johnson',
 date: '2024-01-08',
 duration: '14 days',
 status: 'active',
 medications: [
 { name: 'Metformin', dosage: '500mg', frequency: '2 times daily' },
 { name: 'Vitamin D3', dosage: '1000 IU', frequency: 'Once daily' }
 ]
 },
 {
 id: 'RX003',
 patientName: 'Michael Brown',
 date: '2024-01-05',
 duration: '5 days',
 status: 'completed',
 medications: [
 { name: 'Azithromycin', dosage: '250mg', frequency: 'Once daily' }
 ]
 },
 {
 id: 'RX004',
 patientName: 'Emily Davis',
 date: '2023-12-20',
 duration: '10 days',
 status: 'expired',
 medications: [
 { name: 'Cough Syrup', dosage: '10ml', frequency: '3 times daily' }
 ]
 }
 ]

 setPrescriptions(mockPrescriptions)

 const totalPrescriptions = mockPrescriptions.length
 const activePrescriptions = mockPrescriptions.filter(p => p.status === 'active').length
 const completedPrescriptions = mockPrescriptions.filter(p => p.status === 'completed').length
 const expiredPrescriptions = mockPrescriptions.filter(p => p.status === 'expired').length

 setStats({ totalPrescriptions, activePrescriptions, completedPrescriptions, expiredPrescriptions })
 } catch (error) {
 console.error('Failed to fetch prescriptions:', error)
 } finally {
 setLoading(false)
 }
 }

 const filteredPrescriptions = prescriptions.filter(prescription =>
 prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
 prescription.id.toLowerCase().includes(searchTerm.toLowerCase())
 )

 return (
 <div className="space-y-8">
 {/* Header */}
 <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-8 text-white">
 <h1 className="text-3xl font-bold mb-3">Prescriptions</h1>
 <p className="text-green-100 text-lg">Manage patient prescriptions and medications</p>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard
 title="Total Prescriptions"
 value={stats.totalPrescriptions}
 icon={FileText}
 color="blue"
 />
 <StatCard
 title="Active"
 value={stats.activePrescriptions}
 icon={Pill}
 color="green"
 />
 <StatCard
 title="Completed"
 value={stats.completedPrescriptions}
 icon={FileText}
 color="purple"
 />
 <StatCard
 title="Expired"
 value={stats.expiredPrescriptions}
 icon={Clock}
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
 placeholder="Search prescriptions..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 className="pl-10"
 />
 </div>
 </div>
 <Button className="bg-green-600 hover:bg-green-700">
 <Plus className="h-4 w-4 mr-2" />
 New Prescription
 </Button>
 </div>

 {/* Prescriptions List */}
 <Card>
 <CardHeader>
 <CardTitle className="text-xl font-semibold">
 Prescriptions ({filteredPrescriptions.length})
 </CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 {loading ? (
 <div className="text-center py-12">
 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
 <p className="mt-4 text-gray-600">Loading prescriptions...</p>
 </div>
 ) : filteredPrescriptions.length === 0 ? (
 <div className="text-center py-12">
 <Pill className="h-12 w-12 text-gray-300 mx-auto mb-4" />
 <p className="text-gray-500">No prescriptions found</p>
 </div>
 ) : (
 <div className="space-y-4">
 {filteredPrescriptions.map((prescription) => (
 <PrescriptionCard key={prescription.id} prescription={prescription} />
 ))}
 </div>
 )}
 </CardContent>
 </Card>
 </div>
 </div>
 )
}