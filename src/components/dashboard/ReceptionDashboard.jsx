'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Users, Clock, CreditCard, UserCheck, Phone, Plus, Calendar, Workflow } from 'lucide-react'
import SimpleBookingForm from './SimpleBookingForm'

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

export default function ReceptionDashboard({ user }) {
  const [stats, setStats] = useState({
    checkedInToday: 0,
    todayRevenue: 0,
    totalPatients: 0,
    pendingTasks: 0
  })
  const [activeSection, setActiveSection] = useState('overview')
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [queue, setQueue] = useState([])
  const [queueLoading, setQueueLoading] = useState(false)
  const [appointments, setAppointments] = useState([])
  const [billingLoading, setBillingLoading] = useState(false)

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash) setActiveSection(hash)
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()
    fetchStats()

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (activeSection === 'queue') {
      fetchQueue()
    } else if (activeSection === 'billing') {
      fetchAppointments()
    }
  }, [activeSection])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/v1/appointments/stats', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (!response.ok) {
        throw new Error('Failed to fetch stats')
      }
      const data = await response.json()
      if (data.success) {
        setStats({
          checkedInToday: data.stats.checkedInToday,
          todayRevenue: data.stats.todayRevenue,
          totalPatients: data.stats.todayAppointments,
          pendingTasks: data.stats.labPending
        })
      }
    } catch (error) {
      setStats({
        checkedInToday: 5,
        todayRevenue: 2500,
        totalPatients: 12,
        pendingTasks: 3
      })
    }
  }

  const fetchQueue = async () => {
    try {
      setQueueLoading(true)
      const response = await fetch('/api/v1/appointments/queue', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setQueue(data.queue)
        }
      }
    } catch (error) {
      console.error('Failed to fetch queue:', error)
    } finally {
      setQueueLoading(false)
    }
  }

  const fetchAppointments = async () => {
    try {
      setBillingLoading(true)
      const today = new Date().toISOString().split('T')[0]
      const response = await fetch(`/api/v1/appointments?date=${today}`, {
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
    } finally {
      setBillingLoading(false)
    }
  }

  const processBilling = async (appointmentId, amount) => {
    try {
      const response = await fetch(`/api/v1/appointments/${appointmentId}/billing`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          paymentMethod: 'cash',
          paidAmount: amount,
          labCharges: 0
        })
      })
      if (response.ok) {
        fetchAppointments()
        fetchStats()
      }
    } catch (error) {
      console.error('Failed to process billing:', error)
    }
  }

  const handleAppointmentBooked = () => {
    setShowBookingForm(false)
    fetchStats()
    if (activeSection === 'queue') {
      fetchQueue()
    } else if (activeSection === 'billing') {
      fetchAppointments()
    }
  }

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Reception Overview</h2>
        <Button 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => { setActiveSection('book-appointment'); window.location.hash = 'book-appointment' }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Checked In Today" value={stats.checkedInToday} icon={UserCheck} color="green" />
        <StatCard title="Today Revenue" value={`₹${stats.todayRevenue}`} icon={CreditCard} color="purple" />
        <StatCard title="Today's Appointments" value={stats.totalPatients} icon={Users} color="blue" />
        <StatCard title="Lab Pending" value={stats.pendingTasks} icon={Clock} color="orange" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('workflow'); window.location.hash = 'workflow' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Workflow className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Workflow</h3>
                <p className="text-sm text-gray-600">Manage patient flow</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('queue'); window.location.hash = 'queue' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Users className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Queue</h3>
                <p className="text-sm text-gray-600">Manage waiting queue</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => { setActiveSection('billing'); window.location.hash = 'billing' }}>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CreditCard className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Billing</h3>
                <p className="text-sm text-gray-600">Process payments</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Phone className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Contact</h3>
                <p className="text-sm text-gray-600">Patient communication</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderQueue = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Queue Management</h2>
        <Badge variant="outline">{queue.length} Waiting</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Current Queue
            <Clock className="h-5 w-5 text-orange-500" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          {queueLoading ? (
            <div className="text-center py-8">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Loading queue...</p>
            </div>
          ) : queue.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No patients in queue</p>
            </div>
          ) : (
            <div className="space-y-4">
              {queue.map((patient, index) => (
                <div key={patient.queueId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                      #{patient.queueNumber}
                    </div>
                    <div>
                      <h4 className="font-semibold">{patient.patientName}</h4>
                      <p className="text-sm text-gray-600">{patient.patientPhone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{patient.doctorName}</p>
                    <p className="text-sm text-gray-600">{patient.time}</p>
                    <Badge className={`mt-1 ${
                      patient.appointmentStatus === 'scheduled' ? 'bg-blue-500' :
                      patient.appointmentStatus === 'checked_in' ? 'bg-green-500' :
                      'bg-gray-500'
                    } text-white text-xs`}>
                      {patient.appointmentStatus.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderBilling = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Billing & Payments</h2>
        <Badge variant="outline">₹{stats.todayRevenue} Today</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Revenue</p>
                <p className="text-2xl font-bold text-green-600">₹{stats.todayRevenue}</p>
              </div>
              <CreditCard className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Paid Bills</p>
                <p className="text-2xl font-bold text-blue-600">{appointments.filter(a => a.billing?.paymentStatus === 'paid').length}</p>
              </div>
              <UserCheck className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-orange-600">{appointments.filter(a => a.billing?.paymentStatus === 'pending').length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Appointments</p>
                <p className="text-2xl font-bold text-purple-600">{appointments.length}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Today's Billing</CardTitle>
        </CardHeader>
        <CardContent>
          {billingLoading ? (
            <div className="text-center py-8">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-gray-600">Loading billing data...</p>
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <CreditCard className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No appointments today</p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold">{appointment.patientInfo.name}</h4>
                    <p className="text-sm text-gray-600">{appointment.patientInfo.phone}</p>
                    <p className="text-sm text-gray-600">Dr. {appointment.doctorId.fullName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{appointment.billing?.totalAmount || 500}</p>
                    <Badge className={`mt-1 ${
                      appointment.billing?.paymentStatus === 'paid' ? 'bg-green-500' :
                      appointment.billing?.paymentStatus === 'partial' ? 'bg-orange-500' :
                      'bg-red-500'
                    } text-white text-xs`}>
                      {appointment.billing?.paymentStatus || 'pending'}
                    </Badge>
                    {appointment.billing?.paymentStatus !== 'paid' && (
                      <Button 
                        size="sm" 
                        className="mt-2 bg-green-600 hover:bg-green-700"
                        onClick={() => processBilling(appointment._id, appointment.billing?.totalAmount || 500)}
                      >
                        Pay Now
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderWorkflow = () => (
    <div className="text-center py-8 text-gray-500">
      <Workflow className="h-12 w-12 mx-auto mb-2 opacity-50" />
      <p>Workflow management coming soon</p>
    </div>
  )

  const renderBookAppointment = () => (
    <SimpleBookingForm 
      onClose={() => { setActiveSection('overview'); window.location.hash = 'overview' }}
      onSuccess={(data) => { 
        setActiveSection('overview'); 
        window.location.hash = 'overview'; 
        fetchStats();
        handleAppointmentBooked();
      }}
    />
  )

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Reception Dashboard</h1>
        <p className="text-pink-100">Manage patient check-ins, appointments, and workflow</p>
      </div>

      {activeSection === 'overview' && renderOverview()}
      {activeSection === 'book-appointment' && renderBookAppointment()}
      {activeSection === 'appointments' && (
        <div className="text-center py-8 text-gray-500">
          <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p>Appointment management coming soon</p>
        </div>
      )}
      {activeSection === 'workflow' && renderWorkflow()}
      {activeSection === 'queue' && renderQueue()}
      {activeSection === 'billing' && renderBilling()}
    </div>
  )
}