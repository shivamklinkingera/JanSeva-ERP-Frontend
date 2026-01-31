'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  Clock, 
  User, 
  UserCheck, 
  Stethoscope, 
  FlaskConical, 
  CheckCircle, 
  AlertCircle,
  Phone,
  Calendar,
  FileText,
  ArrowRight,
  Eye
} from 'lucide-react'

const statusConfig = {
  scheduled: { color: 'bg-gray-100 text-gray-800', icon: Calendar, label: 'Scheduled' },
  checked_in: { color: 'bg-blue-100 text-blue-800', icon: UserCheck, label: 'Checked In' },
  with_doctor: { color: 'bg-purple-100 text-purple-800', icon: Stethoscope, label: 'With Doctor' },
  lab_pending: { color: 'bg-orange-100 text-orange-800', icon: FlaskConical, label: 'Lab Pending' },
  lab_completed: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Lab Completed' },
  completed: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Completed' },
  cancelled: { color: 'bg-red-100 text-red-800', icon: AlertCircle, label: 'Cancelled' },
  no_show: { color: 'bg-red-100 text-red-800', icon: AlertCircle, label: 'No Show' }
}

const priorityConfig = {
  low: { color: 'bg-green-100 text-green-800', label: 'Low' },
  normal: { color: 'bg-blue-100 text-blue-800', label: 'Normal' },
  high: { color: 'bg-orange-100 text-orange-800', label: 'High' },
  emergency: { color: 'bg-red-100 text-red-800', label: 'Emergency' }
}

export default function WorkflowManagement({ userRole }) {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchAppointments()
  }, [filter])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filter !== 'all') params.append('status', filter)
      
      const response = await fetch(`/api/v1/appointments?${params}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      const data = await response.json()
      if (data.success) {
        setAppointments(data.appointments)
      }
    } catch (error) {
      console.error('Error fetching appointments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAction = async (appointmentId, action, payload = {}) => {
    try {
      setActionLoading(true)
      const response = await fetch(`/api/v1/appointments/${appointmentId}/${action}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload)
      })
      
      const data = await response.json()
      if (data.success) {
        fetchAppointments()
        setSelectedAppointment(null)
      }
    } catch (error) {
      console.error('Error performing action:', error)
    } finally {
      setActionLoading(false)
    }
  }

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.appointmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.patientInfo.phone.includes(searchTerm)
    return matchesSearch
  })

  const getAvailableActions = (appointment) => {
    const actions = []
    
    switch (appointment.status) {
      case 'scheduled':
        if (userRole === 'receptionist' || userRole === 'clinic_admin') {
          actions.push({ key: 'checkin', label: 'Check In', variant: 'default' })
        }
        break
      case 'checked_in':
        if (userRole === 'doctor') {
          actions.push({ key: 'start-consultation', label: 'Start Consultation', variant: 'default' })
        }
        break
      case 'with_doctor':
        if (userRole === 'doctor') {
          actions.push({ key: 'complete-consultation', label: 'Complete Consultation', variant: 'default' })
        }
        break
      case 'lab_pending':
        if (userRole === 'lab_staff' || userRole === 'clinic_admin') {
          actions.push({ key: 'assign-lab', label: 'Assign Lab Tests', variant: 'default' })
          actions.push({ key: 'complete-lab', label: 'Complete Lab Tests', variant: 'default' })
        }
        break
    }
    
    return actions
  }

  const WorkflowTimeline = ({ appointment }) => {
    const steps = [
      {
        key: 'scheduled',
        label: 'Scheduled',
        icon: Calendar,
        completed: true,
        timestamp: appointment.createdAt
      },
      {
        key: 'checked_in',
        label: 'Checked In',
        icon: UserCheck,
        completed: ['checked_in', 'with_doctor', 'lab_pending', 'lab_completed', 'completed'].includes(appointment.status),
        timestamp: appointment.workflow?.reception?.checkedInAt
      },
      {
        key: 'with_doctor',
        label: 'With Doctor',
        icon: Stethoscope,
        completed: ['with_doctor', 'lab_pending', 'lab_completed', 'completed'].includes(appointment.status),
        timestamp: appointment.workflow?.doctor?.consultationStarted
      },
      {
        key: 'lab_tests',
        label: 'Lab Tests',
        icon: FlaskConical,
        completed: ['lab_completed', 'completed'].includes(appointment.status),
        timestamp: appointment.workflow?.lab?.testsCompleted,
        optional: !appointment.workflow?.doctor?.labTestsOrdered?.length
      },
      {
        key: 'completed',
        label: 'Completed',
        icon: CheckCircle,
        completed: appointment.status === 'completed',
        timestamp: appointment.workflow?.doctor?.consultationCompleted
      }
    ]

    return (
      <div className="space-y-4">
        {steps.map((step, index) => {
          if (step.optional && !step.completed) return null
          
          const Icon = step.icon
          return (
            <div key={step.key} className="flex items-center gap-4">
              <div className={`p-2 rounded-full ${step.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
                <Icon className={`h-4 w-4 ${step.completed ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div className="flex-1">
                <p className={`font-medium ${step.completed ? 'text-green-600' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                {step.timestamp && (
                  <p className="text-sm text-gray-500">
                    {new Date(step.timestamp).toLocaleString()}
                  </p>
                )}
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-gray-300" />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  const CheckInDialog = ({ appointment, onSubmit }) => {
    const [notes, setNotes] = useState('')
    
    return (
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Check In Patient</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <p><strong>Patient:</strong> {appointment.patientInfo.name}</p>
            <p><strong>Phone:</strong> {appointment.patientInfo.phone}</p>
            <p><strong>Appointment:</strong> {new Date(appointment.appointmentDate).toLocaleDateString()} at {appointment.appointmentTime}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Check-in Notes</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any notes about the patient's arrival..."
              rows={3}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setSelectedAppointment(null)}>
              Cancel
            </Button>
            <Button 
              onClick={() => onSubmit(appointment._id, 'checkin', { notes })}
              disabled={actionLoading}
            >
              {actionLoading ? 'Checking In...' : 'Check In'}
            </Button>
          </div>
        </div>
      </DialogContent>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Workflow Management</h2>
        <div className="flex gap-2">
          <Input
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'scheduled', 'checked_in', 'with_doctor', 'lab_pending', 'lab_completed', 'completed'].map((status) => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(status)}
          >
            {status === 'all' ? 'All' : statusConfig[status]?.label || status}
          </Button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="grid gap-4">
        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p>Loading appointments...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p className="text-gray-500">No appointments found</p>
            </CardContent>
          </Card>
        ) : (
          filteredAppointments.map((appointment) => {
            const StatusIcon = statusConfig[appointment.status]?.icon || Clock
            const actions = getAvailableActions(appointment)
            
            return (
              <Card key={appointment._id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{appointment.patientInfo.name}</h3>
                        <Badge className={statusConfig[appointment.status]?.color}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusConfig[appointment.status]?.label}
                        </Badge>
                        <Badge className={priorityConfig[appointment.priority]?.color}>
                          {priorityConfig[appointment.priority]?.label}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          ID: {appointment.appointmentId}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {appointment.patientInfo.phone}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(appointment.appointmentDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {appointment.appointmentTime}
                        </div>
                      </div>
                      
                      {appointment.doctorId && (
                        <p className="text-sm text-gray-600 mt-2">
                          <strong>Doctor:</strong> Dr. {appointment.doctorId.fullName}
                          {appointment.doctorId.profile?.specialization && ` - ${appointment.doctorId.profile.specialization}`}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Appointment Details</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6">
                            <div>
                              <h4 className="font-semibold mb-2">Patient Information</h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <p><strong>Name:</strong> {appointment.patientInfo.name}</p>
                                <p><strong>Phone:</strong> {appointment.patientInfo.phone}</p>
                                <p><strong>Email:</strong> {appointment.patientInfo.email || 'N/A'}</p>
                                <p><strong>Age:</strong> {appointment.patientInfo.age || 'N/A'}</p>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold mb-2">Workflow Timeline</h4>
                              <WorkflowTimeline appointment={appointment} />
                            </div>
                            
                            {appointment.workflow?.doctor?.diagnosis && (
                              <div>
                                <h4 className="font-semibold mb-2">Diagnosis</h4>
                                <p className="text-sm bg-gray-50 p-3 rounded">
                                  {appointment.workflow.doctor.diagnosis}
                                </p>
                              </div>
                            )}
                            
                            {appointment.workflow?.doctor?.labTestsOrdered?.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-2">Lab Tests Ordered</h4>
                                <div className="space-y-2">
                                  {appointment.workflow.doctor.labTestsOrdered.map((test, index) => (
                                    <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                                      <p><strong>{test.testName}</strong> ({test.testType})</p>
                                      {test.instructions && <p className="text-gray-600">{test.instructions}</p>}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      {actions.map((action) => (
                        <Dialog key={action.key}>
                          <DialogTrigger asChild>
                            <Button variant={action.variant} size="sm">
                              {action.label}
                            </Button>
                          </DialogTrigger>
                          {action.key === 'checkin' && (
                            <CheckInDialog 
                              appointment={appointment} 
                              onSubmit={handleAction}
                            />
                          )}
                        </Dialog>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}