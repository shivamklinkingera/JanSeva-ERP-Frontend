'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { User, Search, FileText, Heart, Calendar, Phone, Mail, MapPin, Edit } from 'lucide-react'

export default function PatientRecordsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const patients = [
    {
      id: 'PAT001',
      name: 'Ramesh Kumar',
      age: 45,
      gender: 'Male',
      phone: '+91 98765 43210',
      email: 'ramesh.kumar@email.com',
      address: 'Mumbai, Maharashtra',
      bloodGroup: 'B+',
      lastVisit: '2024-12-25',
      condition: 'Hypertension, Diabetes',
      doctor: 'Dr. Rajesh Kumar'
    },
    {
      id: 'PAT002',
      name: 'Sunita Devi',
      age: 32,
      gender: 'Female',
      phone: '+91 87654 32109',
      email: 'sunita.devi@email.com',
      address: 'Delhi, India',
      bloodGroup: 'A+',
      lastVisit: '2024-12-24',
      condition: 'Thyroid Disorder',
      doctor: 'Dr. Priya Sharma'
    },
    {
      id: 'PAT003',
      name: 'Arjun Singh',
      age: 28,
      gender: 'Male',
      phone: '+91 76543 21098',
      email: 'arjun.singh@email.com',
      address: 'Bangalore, Karnataka',
      bloodGroup: 'O+',
      lastVisit: '2024-12-23',
      condition: 'Healthy',
      doctor: 'Dr. Anil Gupta'
    }
  ]

  const medicalHistory = [
    { date: '2024-12-25', diagnosis: 'Hypertension Follow-up', treatment: 'Medication adjustment', doctor: 'Dr. Rajesh Kumar' },
    { date: '2024-11-20', diagnosis: 'Diabetes Checkup', treatment: 'Blood sugar monitoring', doctor: 'Dr. Rajesh Kumar' },
    { date: '2024-10-15', diagnosis: 'Annual Health Checkup', treatment: 'Routine tests', doctor: 'Dr. Rajesh Kumar' }
  ]

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Patient Records</h1>
          <p className="text-muted-foreground">Manage patient medical records and history</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-64"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <User className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.length}</div>
            <p className="text-xs text-muted-foreground">Registered patients</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.filter(p => p.condition !== 'Healthy').length}</div>
            <p className="text-xs text-muted-foreground">Under treatment</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Visits</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
            <Heart className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{patient.name}</CardTitle>
                    <CardDescription>
                      {patient.id} • {patient.age}y • {patient.gender}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-red-600 border-red-300">
                    {patient.bloodGroup}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">CONTACT INFORMATION</h4>
                  <div className="space-y-1">
                    <p className="text-sm flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      {patient.phone}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      {patient.email}
                    </p>
                    <p className="text-sm flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      {patient.address}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">MEDICAL INFORMATION</h4>
                  <div className="space-y-1">
                    <p className="text-sm">Last Visit: {patient.lastVisit}</p>
                    <p className="text-sm">Condition: {patient.condition}</p>
                    <p className="text-sm">Primary Doctor: {patient.doctor}</p>
                  </div>
                </div>
              </div>
              
              <Tabs defaultValue="history" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="history">Medical History</TabsTrigger>
                  <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                  <TabsTrigger value="reports">Lab Reports</TabsTrigger>
                </TabsList>
                
                <TabsContent value="history" className="space-y-2">
                  {medicalHistory.map((record, index) => (
                    <div key={index} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-sm">{record.diagnosis}</p>
                          <p className="text-sm text-muted-foreground">{record.treatment}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{record.date}</p>
                          <p className="text-xs text-muted-foreground">{record.doctor}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                
                <TabsContent value="prescriptions" className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-muted-foreground">No recent prescriptions</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="reports" className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-muted-foreground">No recent lab reports</p>
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="flex gap-2">
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  <FileText className="h-4 w-4 mr-2" />
                  View Full Record
                </Button>
                <Button size="sm" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}