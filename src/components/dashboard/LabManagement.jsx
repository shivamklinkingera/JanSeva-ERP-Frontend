'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { 
  FlaskConical, 
  User, 
  Clock, 
  FileText, 
  CheckCircle,
  AlertCircle,
  Calendar,
  Phone,
  Upload,
  Download,
  Eye
} from 'lucide-react'

const testStatusConfig = {
  ordered: { color: 'bg-gray-100 text-gray-800', icon: Clock, label: 'Ordered' },
  sample_collected: { color: 'bg-blue-100 text-blue-800', icon: FlaskConical, label: 'Sample Collected' },
  in_progress: { color: 'bg-orange-100 text-orange-800', icon: Clock, label: 'In Progress' },
  completed: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Completed' },
  cancelled: { color: 'bg-red-100 text-red-800', icon: AlertCircle, label: 'Cancelled' }
}

const priorityConfig = {
  normal: { color: 'bg-blue-100 text-blue-800', label: 'Normal' },
  urgent: { color: 'bg-orange-100 text-orange-800', label: 'Urgent' },
  stat: { color: 'bg-red-100 text-red-800', label: 'STAT' }
}

export default function LabManagement({ userRole }) {
  const [appointments, setAppointments] = useState([])
  const [labTests, setLabTests] = useState([])
  const [selectedTest, setSelectedTest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('lab_pending')
  const [testResults, setTestResults] = useState({
    values: [],
    summary: '',
    recommendations: ''
  })

  useEffect(() => {
    fetchData()
  }, [filter])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch appointments with lab tests pending
      const appointmentsResponse = await fetch(`/api/v1/appointments?status=${filter}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      const appointmentsData = await appointmentsResponse.json()
      if (appointmentsData.success) {
        setAppointments(appointmentsData.appointments)
      }
      
      // Fetch lab tests
      const labResponse = await fetch('/api/v1/labs', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      const labData = await labResponse.json()
      if (labData.success) {
        setLabTests(labData.tests)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const assignLabTests = async (appointmentId, assignedTo) => {
    try {
      const response = await fetch(`/api/v1/appointments/${appointmentId}/assign-lab`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ assignedTo })
      })
      
      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Error assigning lab tests:', error)
    }
  }

  const updateTestStatus = async (testId, status, additionalData = {}) => {
    try {
      const response = await fetch(`/api/v1/labs/${testId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status, ...additionalData })
      })
      
      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Error updating test status:', error)
    }
  }

  const completeLabTests = async (appointmentId) => {
    try {
      const response = await fetch(`/api/v1/appointments/${appointmentId}/complete-lab`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ reportUrl: 'generated-report-url' })
      })
      
      if (response.ok) {
        fetchData()
        setSelectedTest(null)
      }
    } catch (error) {
      console.error('Error completing lab tests:', error)
    }
  }

  const addTestValue = () => {
    setTestResults(prev => ({
      ...prev,
      values: [...prev.values, { parameter: '', value: '', unit: '', normalRange: '', status: 'normal' }]
    }))
  }

  const updateTestValue = (index, field, value) => {
    setTestResults(prev => ({
      ...prev,
      values: prev.values.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }))
  }

  const removeTestValue = (index) => {
    setTestResults(prev => ({
      ...prev,
      values: prev.values.filter((_, i) => i !== index)
    }))
  }

  const TestResultsDialog = () => (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5" />
          Lab Test Results - {selectedTest?.patientInfo?.name}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Test Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Test Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <Label className="text-gray-600">Patient</Label>
                <p className="font-medium">{selectedTest?.patientInfo?.name}</p>
              </div>
              <div>
                <Label className="text-gray-600">Test ID</Label>
                <p className="font-medium">{selectedTest?.appointmentId}</p>
              </div>
              <div>
                <Label className="text-gray-600">Ordered Date</Label>
                <p className="font-medium">{new Date(selectedTest?.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <Label className="text-gray-600">Priority</Label>
                <Badge className={priorityConfig[selectedTest?.priority || 'normal']?.color}>
                  {priorityConfig[selectedTest?.priority || 'normal']?.label}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Values */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Test Values
              <Button onClick={addTestValue} size="sm" variant="outline">
                Add Parameter
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {testResults.values.map((value, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="font-medium">Parameter {index + 1}</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTestValue(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <div>
                    <Label>Parameter</Label>
                    <Input
                      value={value.parameter}
                      onChange={(e) => updateTestValue(index, 'parameter', e.target.value)}
                      placeholder="e.g., Hemoglobin"
                    />
                  </div>
                  
                  <div>
                    <Label>Value</Label>
                    <Input
                      value={value.value}
                      onChange={(e) => updateTestValue(index, 'value', e.target.value)}
                      placeholder="e.g., 12.5"
                    />
                  </div>
                  
                  <div>
                    <Label>Unit</Label>
                    <Input
                      value={value.unit}
                      onChange={(e) => updateTestValue(index, 'unit', e.target.value)}
                      placeholder="e.g., g/dL"
                    />
                  </div>
                  
                  <div>
                    <Label>Normal Range</Label>
                    <Input
                      value={value.normalRange}
                      onChange={(e) => updateTestValue(index, 'normalRange', e.target.value)}
                      placeholder="e.g., 12-16"
                    />
                  </div>
                  
                  <div>
                    <Label>Status</Label>
                    <Select 
                      value={value.status} 
                      onValueChange={(val) => updateTestValue(index, 'status', val)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="abnormal">Abnormal</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={testResults.summary}
                onChange={(e) => setTestResults(prev => ({ ...prev, summary: e.target.value }))}
                placeholder="Enter test summary..."
                rows={4}
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={testResults.recommendations}
                onChange={(e) => setTestResults(prev => ({ ...prev, recommendations: e.target.value }))}
                placeholder="Enter recommendations..."
                rows={4}
              />
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => setSelectedTest(null)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => completeLabTests(selectedTest.appointmentId)}
            className="bg-green-600 hover:bg-green-700"
          >
            Complete Test & Generate Report
          </Button>
        </div>
      </div>
    </DialogContent>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Lab Management</h2>
        <div className="flex gap-2">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lab_pending">Pending Tests</SelectItem>
              <SelectItem value="lab_completed">Completed Tests</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p>Loading lab data...</p>
        </div>
      ) : appointments.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <FlaskConical className="h-12 w-12 mx-auto mb-2 text-gray-400" />
            <p className="text-gray-500">No lab tests found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <Card key={appointment._id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{appointment.patientInfo.name}</h3>
                      <Badge className="bg-orange-100 text-orange-800">
                        <FlaskConical className="h-3 w-3 mr-1" />
                        Lab Tests Required
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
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
                    
                    {/* Ordered Tests */}
                    {appointment.workflow?.doctor?.labTestsOrdered && (
                      <div className="mb-3">
                        <Label className="text-sm font-medium">Ordered Tests:</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {appointment.workflow.doctor.labTestsOrdered.map((test, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {test.testName} ({test.testType})
                              {test.priority !== 'normal' && (
                                <span className={`ml-1 px-1 rounded text-xs ${
                                  test.priority === 'urgent' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                                }`}>
                                  {test.priority.toUpperCase()}
                                </span>
                              )}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Doctor Info */}
                    {appointment.doctorId && (
                      <p className="text-sm text-gray-600">
                        <strong>Ordered by:</strong> Dr. {appointment.doctorId.fullName}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {appointment.status === 'lab_pending' && !appointment.workflow?.lab?.assignedTo && (
                      <Button
                        onClick={() => assignLabTests(appointment._id, 'current-user-id')}
                        variant="outline"
                      >
                        Assign to Me
                      </Button>
                    )}
                    
                    {appointment.status === 'lab_pending' && appointment.workflow?.lab?.assignedTo && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            onClick={() => setSelectedTest({
                              ...appointment,
                              patientInfo: appointment.patientInfo,
                              appointmentId: appointment._id
                            })}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            Enter Results
                          </Button>
                        </DialogTrigger>
                        {selectedTest && <TestResultsDialog />}
                      </Dialog>
                    )}
                    
                    {appointment.status === 'lab_completed' && (
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Report
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}