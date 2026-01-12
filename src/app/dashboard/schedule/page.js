'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar, Clock, Users, Plus, Edit } from 'lucide-react'

export default function SchedulePage() {
  const [showAddSchedule, setShowAddSchedule] = useState(false)

  const schedules = [
    { doctor: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', shift: 'Morning', time: '09:00 - 13:00', days: 'Mon-Fri', patients: 8 },
    { doctor: 'Dr. Priya Sharma', specialty: 'Pediatrician', shift: 'Full Day', time: '08:30 - 18:30', days: 'Mon-Sat', patients: 12 },
    { doctor: 'Dr. Anil Gupta', specialty: 'General Medicine', shift: 'Evening', time: '14:00 - 20:00', days: 'Mon-Fri', patients: 6 },
    { doctor: 'Dr. Meera Patel', specialty: 'Gynecologist', shift: 'Morning', time: '09:00 - 14:00', days: 'Tue,Thu,Sat', patients: 9 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Schedule Management</h1>
          <p className="text-muted-foreground">Manage doctor schedules and appointments</p>
        </div>
        <Button onClick={() => setShowAddSchedule(true)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Schedule
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{schedules.length}</div>
            <p className="text-xs text-muted-foreground">Scheduled today</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Slots</CardTitle>
            <Calendar className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">35</div>
            <p className="text-xs text-muted-foreground">Available today</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Booked Slots</CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">80% utilization</p>
          </CardContent>
        </Card>
      </div>

      {showAddSchedule && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Add New Schedule</CardTitle>
            <CardDescription>Create a new doctor schedule</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Doctor</Label>
                <select className="w-full p-2 border rounded-md">
                  <option>Select Doctor</option>
                  <option>Dr. Rajesh Kumar</option>
                  <option>Dr. Priya Sharma</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Shift Type</Label>
                <select className="w-full p-2 border rounded-md">
                  <option>Morning</option>
                  <option>Evening</option>
                  <option>Full Day</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input type="time" />
              </div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input type="time" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setShowAddSchedule(false)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                Save Schedule
              </Button>
              <Button variant="outline" onClick={() => setShowAddSchedule(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Doctor Schedules</CardTitle>
          <CardDescription>Current doctor schedules and availability</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {schedules.map((schedule, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{schedule.doctor}</h4>
                    <p className="text-sm text-muted-foreground">{schedule.specialty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{schedule.shift}</Badge>
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">{schedule.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Days</p>
                    <p className="font-medium">{schedule.days}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Patients Today</p>
                    <p className="font-medium">{schedule.patients}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}