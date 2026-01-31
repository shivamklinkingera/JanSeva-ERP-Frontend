'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, Calendar, Pill, TestTube, Clock, Activity, FileText, AlertCircle, Plus, Stethoscope } from 'lucide-react'
import { apiClient } from '@/lib/api/client'
import ConsultationManagement from './ConsultationManagement'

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
 {' from last week'}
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

export default function DoctorDashboard({ user }) {
 const [stats, setStats] = useState({
 todayAppointments: 0,
 totalAppointments: 0,
 prescriptions: 0,
 labRequests: 0
 })
 const [appointments, setAppointments] = useState([])
 const [prescriptions, setPrescriptions] = useState([])
 const [labReports, setLabReports] = useState([])
 const [loading, setLoading] = useState(true)
 const [activeSection, setActiveSection] = useState('overview')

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
 fetchStats()
 fetchTodayAppointments()
 fetchPrescriptions()
 fetchLabReports()
 }, [])

 const fetchStats = async () => {
 try {
 const data = await apiClient.request('/dashboard/doctor-stats')
 setStats(data)
 } catch (error) {
 console.error('Failed to fetch stats:', error)
 } finally {
 setLoading(false)
 }
 }

 const fetchTodayAppointments = async () => {
 try {
 const data = await apiClient.request('/appointments')
 setAppointments(data.slice(0, 10))
 } catch (error) {
 console.error('Failed to fetch appointments:', error)
 setAppointments([
 { id: 1, time: '09:00 AM', reason: 'Regular Checkup', status: 'scheduled', doctorName: 'Dr. Smith' },
 { id: 2, time: '10:30 AM', reason: 'Follow-up', status: 'completed', doctorName: 'Dr. Johnson' },
 { id: 3, time: '02:00 PM', reason: 'Consultation', status: 'in-progress', doctorName: 'Dr. Brown' }
 ])
 }
 }

 const fetchPrescriptions = async () => {
 try {
 const data = await apiClient.request('/prescriptions')
 setPrescriptions(data.slice(0, 10))
 } catch (error) {
 console.error('Failed to fetch prescriptions:', error)
 setPrescriptions([
 { id: 1, diagnosis: 'Hypertension', medications: [{ name: 'Lisinopril', dosage: '10mg' }], date: '2024-01-15' },
 { id: 2, diagnosis: 'Diabetes', medications: [{ name: 'Metformin', dosage: '500mg' }], date: '2024-01-14' },
 { id: 3, diagnosis: 'Common Cold', medications: [{ name: 'Paracetamol', dosage: '500mg' }], date: '2024-01-13' }
 ])
 }
 }

 const fetchLabReports = async () => {
 try {
 const data = await apiClient.request('/labs')
 setLabReports(data.slice(0, 10))
 } catch (error) {
 console.error('Failed to fetch lab reports:', error)
 setLabReports([
 { id: 1, testName: 'Complete Blood Count', status: 'completed', result: 'Normal', date: '2024-01-15' },
 { id: 2, testName: 'Chest X-Ray', status: 'pending', result: 'Pending Review', date: '2024-01-14' },
 { id: 3, testName: 'Urinalysis', status: 'in_progress', result: 'In Progress', date: '2024-01-13' }
 ])
 }
 }

 const renderOverview = () => (
 <div className="space-y-6">
 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard title="Today's Appointments" value={stats.todayAppointments} icon={Users} trend={5} color="blue" />
 <StatCard title="Total Appointments" value={stats.totalAppointments} icon={Activity} trend={12} color="green" />
 <StatCard title="Prescriptions" value={stats.prescriptions} icon={Pill} trend={8} color="purple" />
 <StatCard title="Lab Requests" value={stats.labRequests} icon={TestTube} trend={-2} color="orange" />
 </div>

 {/* Quick Actions */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('consultations'); window.location.hash = 'consultations' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-green-100 rounded-lg">
 <Stethoscope className="h-5 w-5 text-green-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Consultations</h3>
 <p className="text-sm text-gray-600">Active patient consultations</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('appointments'); window.location.hash = 'appointments' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-blue-100 rounded-lg">
 <Users className="h-5 w-5 text-blue-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Appointments</h3>
 <p className="text-sm text-gray-600">View scheduled appointments</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('prescriptions'); window.location.hash = 'prescriptions' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-purple-100 rounded-lg">
 <Pill className="h-5 w-5 text-purple-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Prescriptions</h3>
 <p className="text-sm text-gray-600">Manage prescriptions</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('lab-reports'); window.location.hash = 'lab-reports' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-orange-100 rounded-lg">
 <TestTube className="h-5 w-5 text-orange-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Lab Reports</h3>
 <p className="text-sm text-gray-600">View lab results</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('schedule'); window.location.hash = 'schedule' }}>
 <CardContent className="p-4">
 <div className="flex items-center space-x-3">
 <div className="p-2 bg-cyan-100 rounded-lg">
 <Clock className="h-5 w-5 text-cyan-600" />
 </div>
 <div>
 <h3 className="font-semibold text-gray-900">Schedule</h3>
 <p className="text-sm text-gray-600">Manage availability</p>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 )

 const renderAppointments = () => (
 <div className="space-y-6">
 <div className="flex justify-between items-center">
 <h2 className="text-xl font-semibold">Appointments</h2>
 <Button size="sm"><Plus className="h-4 w-4 mr-2" />New Appointment</Button>
 </div>
 <div className="grid gap-4">
 {appointments.map((appointment) => (
 <Card key={appointment.id} className="hover:shadow-md transition-shadow">
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-blue-100 rounded-full">
 <Calendar className="h-6 w-6 text-blue-600" />
 </div>
 <div>
 <h3 className="text-lg font-semibold">{appointment.patientName || 'Patient'}</h3>
 <p className="text-sm text-gray-600">{appointment.reason}</p>
 <p className="text-sm text-gray-500">{appointment.time}</p>
 <p className="text-sm text-gray-400">Phone: {appointment.phone}</p>
 </div>
 </div>
 <div className="flex items-center space-x-2">
 <Badge variant={appointment.status === 'completed' ? 'default' : 'secondary'}>
 {appointment.status}
 </Badge>
 <Button size="sm" variant="outline">
 View Details
 </Button>
 </div>
 </div>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 )

 const renderPrescriptions = () => (
 <div className="space-y-6">
 <div className="flex justify-between items-center">
 <h2 className="text-xl font-semibold">Prescriptions</h2>
 <Button size="sm"><Plus className="h-4 w-4 mr-2" />New Prescription</Button>
 </div>
 <div className="grid gap-4">
 {prescriptions.map((prescription) => (
 <Card key={prescription.id}>
 <CardContent className="p-6">
 <div className="flex justify-between items-start mb-4">
 <div>
 <h3 className="text-lg font-semibold">{prescription.diagnosis}</h3>
 <p className="text-sm text-gray-500">{prescription.date}</p>
 </div>
 <Button variant="outline" size="sm">Edit</Button>
 </div>
 <div className="space-y-2">
 <h4 className="font-medium text-gray-700">Medications:</h4>
 {prescription.medications.map((med, idx) => (
 <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded">
 <span className="font-medium">{med.name}</span>
 <span className="text-sm text-gray-600">{med.dosage}</span>
 </div>
 ))}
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
 <Button size="sm"><Plus className="h-4 w-4 mr-2" />Order Test</Button>
 </div>
 <div className="grid gap-4">
 {labReports.map((report) => (
 <Card key={report.id}>
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="flex items-center space-x-4">
 <div className="p-3 bg-purple-100 rounded-full">
 <TestTube className="h-6 w-6 text-purple-600" />
 </div>
 <div>
 <h3 className="text-lg font-semibold">{report.testName}</h3>
 <p className="text-sm text-gray-600">{report.date}</p>
 </div>
 </div>
 <div className="text-right">
 <Badge variant={report.status === 'completed' ? 'default' : 'secondary'}>
 {report.status}
 </Badge>
 <p className="text-sm text-gray-600 mt-1">{report.result}</p>
 </div>
 </div>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 )

 const renderSchedule = () => (
 <div className="space-y-6">
 <div className="flex justify-between items-center">
 <h2 className="text-xl font-semibold">Schedule Management</h2>
 <Button size="sm"><Plus className="h-4 w-4 mr-2" />Block Time</Button>
 </div>
 <Card>
 <CardContent className="p-6">
 <div className="grid grid-cols-7 gap-4 mb-6">
 {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
 <div key={index} className="text-center p-4 border rounded-lg">
 <p className="font-semibold text-gray-900">{day}</p>
 <p className="text-sm text-green-600 mt-2">9AM-5PM</p>
 <p className="text-xs text-gray-500 mt-1">8 slots</p>
 </div>
 ))}
 </div>
 <div className="space-y-4">
 <h3 className="font-medium text-gray-700">Available Time Slots Today:</h3>
 <div className="grid grid-cols-4 gap-3">
 {['10:00 AM', '11:30 AM', '2:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'].map((slot, index) => (
 <div key={index} className="p-3 border rounded-lg text-center hover:bg-gray-50 cursor-pointer">
 <p className="font-medium">{slot}</p>
 <p className="text-xs text-green-600">Available</p>
 </div>
 ))}
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 )

 const renderConsultations = () => (
 <ConsultationManagement userRole="doctor" />
 )

 return (
 <div className="space-y-6">
 {/* Welcome Header */}
 <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-6 text-white">
 <h1 className="text-2xl font-bold mb-2">Doctor Dashboard</h1>
 <p className="text-blue-100">Manage your appointments and medical practice</p>
 </div>

 {/* Content Sections */}
 {activeSection === 'overview' && renderOverview()}
 {activeSection === 'consultations' && renderConsultations()}
 {activeSection === 'appointments' && renderAppointments()}
 {activeSection === 'prescriptions' && renderPrescriptions()}
 {activeSection === 'lab-reports' && renderLabReports()}
 {activeSection === 'schedule' && renderSchedule()}
 </div>
 )
}