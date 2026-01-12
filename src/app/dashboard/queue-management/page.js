'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Clock, 
  Users, 
  QrCode, 
  Bell, 
  UserPlus,
  ArrowRight,
  Pause,
  Play,
  SkipForward,
  Phone
} from 'lucide-react'

export default function QueueManagementPage() {
  const [currentQueue] = useState([
    {
      token: 'A001',
      patient: 'Ramesh Kumar',
      doctor: 'Dr. Rajesh Kumar',
      type: 'Appointment',
      time: '09:00 AM',
      status: 'In Progress',
      waitTime: '0 min',
      priority: 'Normal'
    },
    {
      token: 'A002',
      patient: 'Sunita Devi',
      doctor: 'Dr. Priya Sharma',
      type: 'Appointment',
      time: '09:30 AM',
      status: 'Waiting',
      waitTime: '15 min',
      priority: 'Normal'
    },
    {
      token: 'W001',
      patient: 'Arjun Singh',
      doctor: 'Dr. Anil Gupta',
      type: 'Walk-in',
      time: 'Walk-in',
      status: 'Waiting',
      waitTime: '25 min',
      priority: 'Urgent'
    },
    {
      token: 'A003',
      patient: 'Meera Sharma',
      doctor: 'Dr. Meera Patel',
      type: 'Appointment',
      time: '10:00 AM',
      status: 'Scheduled',
      waitTime: '0 min',
      priority: 'Normal'
    }
  ])

  const [doctorQueues] = useState([
    { doctor: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', current: 'A001', waiting: 2, avgWait: '15 min' },
    { doctor: 'Dr. Priya Sharma', specialty: 'Pediatrician', current: 'None', waiting: 1, avgWait: '10 min' },
    { doctor: 'Dr. Anil Gupta', specialty: 'General Medicine', current: 'None', waiting: 1, avgWait: '20 min' },
    { doctor: 'Dr. Meera Patel', specialty: 'Gynecologist', current: 'None', waiting: 1, avgWait: '12 min' }
  ])

  const [showNewToken, setShowNewToken] = useState(false)
  const [newPatient, setNewPatient] = useState({ name: '', phone: '', doctor: '', type: 'Walk-in' })

  const handleCallNext = (doctor) => {
    alert(`Calling next patient for ${doctor}`)
  }

  const handleCallPatient = (token) => {
    alert(`Calling patient with token ${token}`)
  }

  const handleSkipPatient = (token) => {
    alert(`Skipping patient with token ${token}`)
  }

  const handleGenerateToken = () => {
    if (!newPatient.name || !newPatient.phone || !newPatient.doctor) {
      alert('Please fill all required fields')
      return
    }
    alert(`Token generated for ${newPatient.name}`)
    setShowNewToken(false)
    setNewPatient({ name: '', phone: '', doctor: '', type: 'Walk-in' })
  }

  const handlePauseQueue = (doctor) => {
    alert(`Pausing queue for ${doctor}`)
  }

  const handleResumeQueue = (doctor) => {
    alert(`Resuming queue for ${doctor}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Queue Management
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Manage patient queues and token system
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" onClick={() => alert('Displaying queue on screen')} className="h-10">
              <QrCode className="h-4 w-4 mr-2" />
              Display Queue
            </Button>
            <Button onClick={() => setShowNewToken(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 h-10">
              <UserPlus className="h-4 w-4 mr-2" />
              Generate Token
            </Button>
          </div>
        </div>

        {/* Queue Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Total in Queue</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">4 appointments, 8 walk-ins</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Average Wait</CardTitle>
              <Clock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18 min</div>
              <p className="text-xs text-muted-foreground">-5 min from yesterday</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Currently Serving</CardTitle>
              <Bell className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Across all doctors</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Tokens Generated</CardTitle>
              <QrCode className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">Today</p>
            </CardContent>
          </Card>
        </div>

        {/* New Token Form */}
        {showNewToken && (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <QrCode className="h-5 w-5 text-blue-600" />
                Generate New Token
              </CardTitle>
              <CardDescription className="text-sm">
                Create a new token for walk-in patient
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Patient Name *</label>
                  <Input 
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                    placeholder="Enter patient name" 
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number *</label>
                  <Input 
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                    placeholder="Enter phone number" 
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Doctor *</label>
                  <select 
                    value={newPatient.doctor}
                    onChange={(e) => setNewPatient({...newPatient, doctor: e.target.value})}
                    className="w-full p-2 h-10 border rounded-md"
                  >
                    <option value="">Select Doctor</option>
                    <option value="Dr. Rajesh Kumar">Dr. Rajesh Kumar - Cardiologist</option>
                    <option value="Dr. Priya Sharma">Dr. Priya Sharma - Pediatrician</option>
                    <option value="Dr. Anil Gupta">Dr. Anil Gupta - General Medicine</option>
                    <option value="Dr. Meera Patel">Dr. Meera Patel - Gynecologist</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <select 
                    value={newPatient.type}
                    onChange={(e) => setNewPatient({...newPatient, type: e.target.value})}
                    className="w-full p-2 h-10 border rounded-md"
                  >
                    <option value="Walk-in">Walk-in</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleGenerateToken} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex-1">
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate Token
                </Button>
                <Button variant="outline" onClick={() => setShowNewToken(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 xl:grid-cols-2">
          {/* Current Queue */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Clock className="h-5 w-5 text-blue-600" />
                Patient Queue
              </CardTitle>
              <CardDescription className="text-sm">
                Current patient queue and token status
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentQueue.map((patient, index) => (
                <div key={patient.token} className="p-4 border rounded-lg space-y-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-xl font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                        {patient.token}
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">{patient.patient}</p>
                        <p className="text-sm text-muted-foreground">{patient.doctor}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant={patient.type === 'Walk-in' ? 'secondary' : 'outline'} 
                             className={patient.type === 'Walk-in' ? 'bg-gradient-to-r from-orange-600 to-red-600' : ''}>
                        {patient.type}
                      </Badge>
                      <Badge variant={
                        patient.status === 'In Progress' ? 'default' : 
                        patient.status === 'Waiting' ? 'secondary' : 'outline'
                      } className={patient.status === 'In Progress' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}>
                        {patient.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Wait time: {patient.waitTime}</span>
                    <span>{patient.time}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleCallPatient(patient.token)} className="flex-1">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleSkipPatient(patient.token)} className="flex-1">
                      <SkipForward className="h-4 w-4 mr-1" />
                      Skip
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Doctor Queues */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Users className="h-5 w-5 text-green-600" />
                Doctor Queues
              </CardTitle>
              <CardDescription className="text-sm">
                Queue status for each doctor
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {doctorQueues.map((queue, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{queue.doctor}</p>
                      <p className="text-sm text-muted-foreground">{queue.specialty}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm font-medium">
                        Current: {queue.current === 'None' ? 'None' : queue.current}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {queue.waiting} waiting • Avg: {queue.avgWait}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button size="sm" onClick={() => handleCallNext(queue.doctor)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex-1">
                      <ArrowRight className="h-4 w-4 mr-1" />
                      Next
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handlePauseQueue(queue.doctor)} className="flex-1">
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleResumeQueue(queue.doctor)} className="flex-1">
                      <Play className="h-4 w-4 mr-1" />
                      Resume
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}