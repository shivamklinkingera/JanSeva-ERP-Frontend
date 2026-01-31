'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  CalendarIcon, Clock, User, Phone, Mail, MapPin, AlertCircle, CheckCircle, 
  Stethoscope, Search, Filter, Plus, Edit, Trash2, Eye, Calendar,
  UserCheck, FileText, Download, RefreshCw
} from 'lucide-react'

// Mock Data
const MOCK_DOCTORS = [
  { _id: '1', fullName: 'Dr. Smith', profile: { specialization: 'General Medicine' } },
  { _id: '2', fullName: 'Dr. Johnson', profile: { specialization: 'Cardiology' } },
  { _id: '3', fullName: 'Dr. Williams', profile: { specialization: 'Pediatrics' } },
  { _id: '4', fullName: 'Dr. Brown', profile: { specialization: 'Orthopedics' } }
]

const MOCK_APPOINTMENTS = [
  {
    _id: '1',
    appointmentId: 'APT20241201001',
    patientInfo: { name: 'John Doe', phone: '9876543210', email: 'john@email.com', age: 35, gender: 'male' },
    doctorId: { _id: '1', fullName: 'Dr. Smith', profile: { specialization: 'General Medicine' } },
    appointmentDate: '2024-12-01',
    appointmentTime: '10:00',
    appointmentType: 'consultation',
    status: 'scheduled',
    priority: 'normal',
    notes: 'Regular checkup',
    createdAt: '2024-11-30T10:00:00Z'
  },
  {
    _id: '2',
    appointmentId: 'APT20241201002',
    patientInfo: { name: 'Jane Smith', phone: '9876543211', email: 'jane@email.com', age: 28, gender: 'female' },
    doctorId: { _id: '2', fullName: 'Dr. Johnson', profile: { specialization: 'Cardiology' } },
    appointmentDate: '2024-12-01',
    appointmentTime: '14:30',
    appointmentType: 'follow_up',
    status: 'checked_in',
    priority: 'high',
    notes: 'Follow-up for heart condition',
    createdAt: '2024-11-30T11:00:00Z'
  }
]

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00'
]

const APPOINTMENT_TYPES = [
  { value: 'consultation', label: 'General Consultation' },
  { value: 'follow_up', label: 'Follow-up Visit' },
  { value: 'routine_checkup', label: 'Routine Checkup' },
  { value: 'emergency', label: 'Emergency' }
]

const STATUS_CONFIG = {
  scheduled: { color: 'bg-blue-100 text-blue-800', label: 'Scheduled' },
  checked_in: { color: 'bg-green-100 text-green-800', label: 'Checked In' },
  with_doctor: { color: 'bg-purple-100 text-purple-800', label: 'With Doctor' },
  completed: { color: 'bg-gray-100 text-gray-800', label: 'Completed' },
  cancelled: { color: 'bg-red-100 text-red-800', label: 'Cancelled' },
  no_show: { color: 'bg-orange-100 text-orange-800', label: 'No Show' }
}

const PRIORITY_CONFIG = {
  low: { color: 'bg-green-100 text-green-800', label: 'Low' },
  normal: { color: 'bg-blue-100 text-blue-800', label: 'Normal' },
  high: { color: 'bg-orange-100 text-orange-800', label: 'High' },
  emergency: { color: 'bg-red-100 text-red-800', label: 'Emergency' }
}

export default function AppointmentManagement() {
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS)
  const [filteredAppointments, setFilteredAppointments] = useState(MOCK_APPOINTMENTS)
  const [doctors] = useState(MOCK_DOCTORS)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [doctorFilter, setDoctorFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [activeTab, setActiveTab] = useState('list')

  // Form state
  const [formData, setFormData] = useState({
    patientInfo: {
      name: '',
      phone: '',
      email: '',
      age: '',
      gender: '',
      address: '',
      emergencyContact: ''
    },
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    appointmentType: 'consultation',
    priority: 'normal',
    notes: ''
  })
  const [formErrors, setFormErrors] = useState({})
  const [loading, setLoading] = useState(false)

  // Filter appointments
  useEffect(() => {
    let filtered = appointments

    if (searchTerm) {
      filtered = filtered.filter(apt => 
        apt.patientInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.appointmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.patientInfo.phone.includes(searchTerm)
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === statusFilter)
    }

    if (doctorFilter !== 'all') {
      filtered = filtered.filter(apt => apt.doctorId._id === doctorFilter)
    }

    if (dateFilter) {
      filtered = filtered.filter(apt => apt.appointmentDate === dateFilter)
    }

    setFilteredAppointments(filtered)
  }, [appointments, searchTerm, statusFilter, doctorFilter, dateFilter])

  const handleInputChange = (field, value, nested = null) => {
    if (nested) {
      setFormData(prev => ({
        ...prev,
        [nested]: { ...prev[nested], [field]: value }
      }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
    
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: null }))
    }
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.patientInfo.name.trim()) errors.name = 'Patient name is required'
    if (!formData.patientInfo.phone.trim()) errors.phone = 'Phone number is required'
    if (!formData.doctorId) errors.doctorId = 'Please select a doctor'
    if (!formData.appointmentDate) errors.appointmentDate = 'Please select appointment date'
    if (!formData.appointmentTime) errors.appointmentTime = 'Please select appointment time'
    
    if (formData.patientInfo.phone && !/^\d{10}$/.test(formData.patientInfo.phone.replace(/\D/g, ''))) {
      errors.phone = 'Please enter a valid 10-digit phone number'
    }
    
    if (formData.patientInfo.email && !/\S+@\S+\.\S+/.test(formData.patientInfo.email)) {
      errors.email = 'Please enter a valid email address'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newAppointment = {
        _id: Date.now().toString(),
        appointmentId: `APT${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${String(appointments.length + 1).padStart(3, '0')}`,
        ...formData,
        doctorId: doctors.find(d => d._id === formData.doctorId),
        status: 'scheduled',
        createdAt: new Date().toISOString()
      }
      
      setAppointments(prev => [newAppointment, ...prev])
      setShowBookingForm(false)
      resetForm()
    } catch (error) {
      setFormErrors({ submit: 'Failed to book appointment. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      patientInfo: {
        name: '', phone: '', email: '', age: '', gender: '', address: '', emergencyContact: ''
      },
      doctorId: '', appointmentDate: '', appointmentTime: '', appointmentType: 'consultation',
      priority: 'normal', notes: ''
    })
    setFormErrors({})
  }

  const updateAppointmentStatus = (appointmentId, newStatus) => {
    setAppointments(prev => prev.map(apt => 
      apt._id === appointmentId ? { ...apt, status: newStatus } : apt
    ))
  }

  const deleteAppointment = (appointmentId) => {
    setAppointments(prev => prev.filter(apt => apt._id !== appointmentId))
  }

  const getStats = () => {
    const today = new Date().toISOString().split('T')[0]
    return {
      total: appointments.length,
      today: appointments.filter(apt => apt.appointmentDate === today).length,
      scheduled: appointments.filter(apt => apt.status === 'scheduled').length,
      completed: appointments.filter(apt => apt.status === 'completed').length
    }
  }

  const stats = getStats()

  const renderBookingForm = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Patient Name *</Label>
          <Input
            id="name"
            value={formData.patientInfo.name}
            onChange={(e) => handleInputChange('name', e.target.value, 'patientInfo')}
            placeholder="Enter patient's full name"
            className={formErrors.name ? 'border-red-500' : ''}
          />
          {formErrors.name && <p className="text-sm text-red-600 mt-1">{formErrors.name}</p>}
        </div>
        
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            value={formData.patientInfo.phone}
            onChange={(e) => handleInputChange('phone', e.target.value, 'patientInfo')}
            placeholder="Enter 10-digit phone number"
            className={formErrors.phone ? 'border-red-500' : ''}
          />
          {formErrors.phone && <p className="text-sm text-red-600 mt-1">{formErrors.phone}</p>}
        </div>
        
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={formData.patientInfo.email}
            onChange={(e) => handleInputChange('email', e.target.value, 'patientInfo')}
            placeholder="Enter email address"
            className={formErrors.email ? 'border-red-500' : ''}
          />
          {formErrors.email && <p className="text-sm text-red-600 mt-1">{formErrors.email}</p>}
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              value={formData.patientInfo.age}
              onChange={(e) => handleInputChange('age', e.target.value, 'patientInfo')}
              placeholder="Age"
              min="1"
              max="120"
            />
          </div>
          
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select value={formData.patientInfo.gender} onValueChange={(value) => handleInputChange('gender', value, 'patientInfo')}>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div>
          <Label htmlFor="doctor">Select Doctor *</Label>
          <Select value={formData.doctorId} onValueChange={(value) => handleInputChange('doctorId', value)}>
            <SelectTrigger className={formErrors.doctorId ? 'border-red-500' : ''}>
              <SelectValue placeholder="Choose a doctor" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor._id} value={doctor._id}>
                  Dr. {doctor.fullName} - {doctor.profile?.specialization}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {formErrors.doctorId && <p className="text-sm text-red-600 mt-1">{formErrors.doctorId}</p>}
        </div>
        
        <div>
          <Label htmlFor="appointmentType">Appointment Type</Label>
          <Select value={formData.appointmentType} onValueChange={(value) => handleInputChange('appointmentType', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {APPOINTMENT_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label>Appointment Date *</Label>
          <Input
            type="date"
            value={formData.appointmentDate}
            onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className={formErrors.appointmentDate ? 'border-red-500' : ''}
          />
          {formErrors.appointmentDate && <p className="text-sm text-red-600 mt-1">{formErrors.appointmentDate}</p>}
        </div>
        
        <div>
          <Label htmlFor="time">Appointment Time *</Label>
          <Select value={formData.appointmentTime} onValueChange={(value) => handleInputChange('appointmentTime', value)}>
            <SelectTrigger className={formErrors.appointmentTime ? 'border-red-500' : ''}>
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((slot) => (
                <SelectItem key={slot} value={slot}>
                  {slot}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {formErrors.appointmentTime && <p className="text-sm text-red-600 mt-1">{formErrors.appointmentTime}</p>}
        </div>
      </div>
      
      <div>
        <Label htmlFor="priority">Priority Level</Label>
        <div className="flex gap-2 mt-2">
          {Object.entries(PRIORITY_CONFIG).map(([key, config]) => (
            <Button
              key={key}
              type="button"
              variant={formData.priority === key ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleInputChange('priority', key)}
              className={formData.priority === key ? config.color : ''}
            >
              {config.label}
            </Button>
          ))}
        </div>
      </div>
      
      <div>
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          placeholder="Any additional information"
          rows={3}
        />
      </div>

      {formErrors.submit && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-md">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <p className="text-red-600">{formErrors.submit}</p>
        </div>
      )}
    </div>
  )

  const renderAppointmentCard = (appointment) => (
    <Card key={appointment._id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-semibold text-lg">{appointment.patientInfo.name}</h3>
            <p className="text-sm text-gray-600">ID: {appointment.appointmentId}</p>
          </div>
          <div className="flex gap-2">
            <Badge className={STATUS_CONFIG[appointment.status]?.color}>
              {STATUS_CONFIG[appointment.status]?.label}
            </Badge>
            <Badge className={PRIORITY_CONFIG[appointment.priority]?.color}>
              {PRIORITY_CONFIG[appointment.priority]?.label}
            </Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Phone className="h-3 w-3" />
            {appointment.patientInfo.phone}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {new Date(appointment.appointmentDate).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {appointment.appointmentTime}
          </div>
          <div className="flex items-center gap-1">
            <Stethoscope className="h-3 w-3" />
            Dr. {appointment.doctorId.fullName}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            {appointment.appointmentType.replace('_', ' ')} • {appointment.doctorId.profile.specialization}
          </p>
          
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" onClick={() => setSelectedAppointment(appointment)}>
                  <Eye className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Appointment Details</DialogTitle>
                </DialogHeader>
                {selectedAppointment && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="font-medium">Patient Name</Label>
                        <p>{selectedAppointment.patientInfo.name}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Phone</Label>
                        <p>{selectedAppointment.patientInfo.phone}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Email</Label>
                        <p>{selectedAppointment.patientInfo.email || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Age</Label>
                        <p>{selectedAppointment.patientInfo.age || 'N/A'}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Doctor</Label>
                        <p>Dr. {selectedAppointment.doctorId.fullName}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Specialization</Label>
                        <p>{selectedAppointment.doctorId.profile.specialization}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Date & Time</Label>
                        <p>{new Date(selectedAppointment.appointmentDate).toLocaleDateString()} at {selectedAppointment.appointmentTime}</p>
                      </div>
                      <div>
                        <Label className="font-medium">Type</Label>
                        <p>{selectedAppointment.appointmentType.replace('_', ' ')}</p>
                      </div>
                    </div>
                    {selectedAppointment.notes && (
                      <div>
                        <Label className="font-medium">Notes</Label>
                        <p className="bg-gray-50 p-2 rounded">{selectedAppointment.notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </DialogContent>
            </Dialog>
            
            {appointment.status === 'scheduled' && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => updateAppointmentStatus(appointment._id, 'checked_in')}
              >
                <UserCheck className="h-4 w-4" />
              </Button>
            )}
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => deleteAppointment(appointment._id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Appointment Management</h2>
          <p className="text-gray-600">Manage patient appointments and scheduling</p>
        </div>
        <Button 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowBookingForm(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Appointment
        </Button>
      </div>

      {/* Booking Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Book New Appointment</h2>
              <Button variant="outline" onClick={() => setShowBookingForm(false)}>×</Button>
            </div>
            <form onSubmit={handleSubmit}>
              {renderBookingForm()}
              <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                <Button type="button" variant="outline" onClick={() => setShowBookingForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                  {loading ? 'Booking...' : 'Book Appointment'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Appointments</p>
                <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Appointments</p>
                <p className="text-2xl font-bold text-green-600">{stats.today}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Scheduled</p>
                <p className="text-2xl font-bold text-orange-600">{stats.scheduled}</p>
              </div>
              <UserCheck className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-purple-600">{stats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search appointments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                    <SelectItem key={key} value={key}>{config.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Doctor</Label>
              <Select value={doctorFilter} onValueChange={setDoctorFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor._id} value={doctor._id}>
                      Dr. {doctor.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Date</Label>
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </div>
            
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('')
                  setStatusFilter('all')
                  setDoctorFilter('all')
                  setDateFilter('')
                }}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p className="text-gray-500">No appointments found</p>
            </CardContent>
          </Card>
        ) : (
          filteredAppointments.map(renderAppointmentCard)
        )}
      </div>
    </div>
  )
}