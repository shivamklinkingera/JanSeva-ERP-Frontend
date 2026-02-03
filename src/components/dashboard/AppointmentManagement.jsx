'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { WorkflowManager } from './WorkflowManager'
import AppointmentBookingForm from './AppointmentBookingForm'
import { SuccessPopup } from '@/components/ui/success-popup'
import { 
  Calendar, Clock, User, Search, Plus, Eye, Phone
} from 'lucide-react'

export function AppointmentManagement() {
  const [appointments, setAppointments] = useState([])
  const [filteredAppointments, setFilteredAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [showWorkflow, setShowWorkflow] = useState(false)
  const [filters, setFilters] = useState({
    status: 'all',
    date: '',
    doctor: 'all',
    search: ''
  })
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [successData, setSuccessData] = useState({})

  useEffect(() => {
    fetchAppointments()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [appointments, filters])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/v1/appointments', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setAppointments(data.appointments)
        }
      }
    } catch (error) {
      console.error('Failed to fetch appointments:', error)
      setAppointments([
        {
          _id: '1',
          appointmentId: 'APT20241201001',
          patientInfo: {
            name: 'John Doe',
            phone: '9876543210',
            email: 'john@example.com',
            age: 35
          },
          doctorId: {
            _id: 'doc1',
            fullName: 'Sarah Mitchell',
            profile: { specialization: 'General Medicine' }
          },
          appointmentDate: new Date().toISOString(),
          appointmentTime: '10:00',
          status: 'scheduled',
          appointmentType: 'consultation',
          priority: 'normal',
          billing: {
            consultationFee: 500,
            totalAmount: 500,
            paymentStatus: 'pending'
          },
          createdAt: new Date().toISOString()
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...appointments]

    if (filters.status !== 'all') {
      filtered = filtered.filter(apt => apt.status === filters.status)
    }

    if (filters.date) {
      filtered = filtered.filter(apt => 
        new Date(apt.appointmentDate).toDateString() === new Date(filters.date).toDateString()
      )
    }

    if (filters.doctor !== 'all') {
      filtered = filtered.filter(apt => apt.doctorId._id === filters.doctor)
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(apt => 
        apt.patientInfo.name.toLowerCase().includes(searchTerm) ||
        apt.patientInfo.phone.includes(searchTerm) ||
        apt.appointmentId.toLowerCase().includes(searchTerm)
      )
    }

    setFilteredAppointments(filtered)
  }

  const handleBookingSuccess = (appointmentData) => {
    setShowBookingForm(false)
    fetchAppointments()
    
    setSuccessData({
      queueNumber: appointmentData.queueNumber || Math.floor(Math.random() * 50) + 1,
      patientName: appointmentData.patientInfo?.name || appointmentData.patientInfo?.name,
      doctorName: appointmentData.doctorInfo?.fullName || 'Dr. Smith',
      date: new Date().toLocaleDateString(),
      time: appointmentData.appointmentDetails?.appointmentTime || '10:00',
      fee: appointmentData.billing?.consultationFee || 500,
      onViewQueue: () => setShowSuccessPopup(false),
      onPrintReceipt: () => window.print()
    })
    setShowSuccessPopup(true)
  }

  const handleAppointmentUpdate = (updatedAppointment) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt._id === updatedAppointment._id ? updatedAppointment : apt
      )
    )
    setSelectedAppointment(updatedAppointment)
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { color: 'bg-blue-500', text: 'Scheduled' },
      checked_in: { color: 'bg-green-500', text: 'Checked In' },
      with_doctor: { color: 'bg-purple-500', text: 'With Doctor' },
      lab_pending: { color: 'bg-orange-500', text: 'Lab Pending' },
      lab_completed: { color: 'bg-teal-500', text: 'Lab Completed' },
      completed: { color: 'bg-gray-500', text: 'Completed' },
      cancelled: { color: 'bg-red-500', text: 'Cancelled' }
    }
    
    const config = statusConfig[status] || statusConfig.scheduled
    return (
      <Badge className={`${config.color} text-white text-xs`}>
        {config.text}
      </Badge>
    )
  }

  if (showBookingForm) {
    return (
      <AppointmentBookingForm
        onClose={() => setShowBookingForm(false)}
        onSuccess={handleBookingSuccess}
      />
    )
  }

  if (showWorkflow && selectedAppointment) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Appointment Workflow</h1>
              <p className="text-gray-600">Manage appointment progress and workflow</p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => setShowWorkflow(false)}
              className="flex items-center gap-2"
            >
              ← Back to Appointments
            </Button>
          </div>
          
          <WorkflowManager 
            appointment={selectedAppointment}
            onUpdate={handleAppointmentUpdate}
          />
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Appointment Management</h1>
              <p className="text-gray-600">Manage patient appointments and workflow</p>
            </div>
            <Button 
              onClick={() => setShowBookingForm(true)}
              className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Book Appointment
            </Button>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, phone, ID..."
                      value={filters.search}
                      onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Status</label>
                  <Select value={filters.status} onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="checked_in">Checked In</SelectItem>
                      <SelectItem value="with_doctor">With Doctor</SelectItem>
                      <SelectItem value="lab_pending">Lab Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Date</label>
                  <Input
                    type="date"
                    value={filters.date}
                    onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Doctor</label>
                  <Select value={filters.doctor} onValueChange={(value) => setFilters(prev => ({ ...prev, doctor: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Doctors</SelectItem>
                      <SelectItem value="doc1">Dr. Sarah Mitchell</SelectItem>
                      <SelectItem value="doc2">Dr. John Smith</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-end">
                  <Button 
                    variant="outline" 
                    onClick={() => setFilters({ status: 'all', date: '', doctor: 'all', search: '' })}
                    className="w-full"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {loading ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">Loading appointments...</p>
                </CardContent>
              </Card>
            ) : filteredAppointments.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments found</h3>
                  <p className="text-gray-600 mb-4">No appointments match your current filters.</p>
                  <Button onClick={() => setShowBookingForm(true)}>
                    Book New Appointment
                  </Button>
                </CardContent>
              </Card>
            ) : (
              filteredAppointments.map((appointment) => (
                <Card key={appointment._id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6 flex-1">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{appointment.patientInfo.name}</h3>
                            <p className="text-sm text-gray-600 flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {appointment.patientInfo.phone}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(appointment.appointmentDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{appointment.appointmentTime}</span>
                          </div>
                          <div>
                            <span className="font-medium">Dr. {appointment.doctorId.fullName}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {getStatusBadge(appointment.status)}
                        </div>

                        <div className="text-right">
                          <p className="font-semibold text-gray-900">₹{appointment.billing.totalAmount}</p>
                          <p className="text-xs text-gray-600">{appointment.billing.paymentStatus}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedAppointment(appointment)
                            setShowWorkflow(true)
                          }}
                          className="flex items-center gap-1"
                        >
                          <Eye className="h-4 w-4" />
                          Manage
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        type="appointment"
        data={successData}
        autoClose={false}
      />
    </>
  )
}