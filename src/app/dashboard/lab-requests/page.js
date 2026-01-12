'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { TestTube, Plus, Search, FileText, Calendar, User } from 'lucide-react'

export default function LabRequestsPage() {
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const requests = [
    {
      id: 'REQ001',
      patient: 'Ramesh Kumar',
      age: 45,
      tests: ['Complete Blood Count', 'Lipid Profile'],
      requestDate: '2024-12-25',
      priority: 'Normal',
      status: 'Pending',
      notes: 'Routine checkup'
    },
    {
      id: 'REQ002',
      patient: 'Sunita Devi',
      age: 32,
      tests: ['Thyroid Function Test'],
      requestDate: '2024-12-24',
      priority: 'Urgent',
      status: 'Completed',
      notes: 'Follow-up test'
    },
    {
      id: 'REQ003',
      patient: 'Arjun Singh',
      age: 28,
      tests: ['Liver Function Test', 'Kidney Function Test'],
      requestDate: '2024-12-23',
      priority: 'Normal',
      status: 'In Progress',
      notes: 'Pre-employment medical'
    }
  ]

  const filteredRequests = requests.filter(request =>
    request.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Lab Requests</h1>
          <p className="text-muted-foreground">Request and track laboratory tests</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button onClick={() => setShowNewRequest(true)} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <TestTube className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requests.length}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <FileText className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requests.filter(r => r.status === 'Pending').length}</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <TestTube className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requests.filter(r => r.status === 'In Progress').length}</div>
            <p className="text-xs text-muted-foreground">Being processed</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requests.filter(r => r.status === 'Completed').length}</div>
            <p className="text-xs text-muted-foreground">Results available</p>
          </CardContent>
        </Card>
      </div>

      {showNewRequest && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-purple-600" />
              New Lab Request
            </CardTitle>
            <CardDescription>Request laboratory tests for a patient</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name</Label>
                <Input id="patientName" placeholder="Enter patient name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientAge">Age</Label>
                <Input id="patientAge" placeholder="Enter age" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <select id="priority" className="w-full p-2 border rounded-md">
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent</option>
                  <option value="STAT">STAT</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="requestDate">Request Date</Label>
                <Input id="requestDate" type="date" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tests">Requested Tests</Label>
              <Textarea id="tests" placeholder="List the tests to be performed" rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Clinical Notes</Label>
              <Textarea id="notes" placeholder="Clinical indication and notes" rows={3} />
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setShowNewRequest(false)} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                Submit Request
              </Button>
              <Button variant="outline" onClick={() => setShowNewRequest(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <TestTube className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{request.id}</CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {request.patient} ({request.age}y)
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {request.requestDate}
                      </span>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={request.priority === 'Urgent' ? 'destructive' : 'outline'}>
                    {request.priority}
                  </Badge>
                  <Badge variant={
                    request.status === 'Completed' ? 'default' : 
                    request.status === 'In Progress' ? 'secondary' : 'outline'
                  } className={request.status === 'Completed' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}>
                    {request.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-2">REQUESTED TESTS</h4>
                <div className="flex flex-wrap gap-2">
                  {request.tests.map((test, index) => (
                    <Badge key={index} variant="outline" className="text-blue-600 border-blue-300">
                      {test}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-sm text-muted-foreground mb-1">CLINICAL NOTES</h4>
                <p className="text-sm">{request.notes}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                {request.status === 'Completed' && (
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    View Results
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}