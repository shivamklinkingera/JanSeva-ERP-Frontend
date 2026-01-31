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
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Stethoscope, 
  User, 
  Clock, 
  FileText, 
  FlaskConical, 
  Calendar,
  Phone,
  Plus,
  Trash2,
  Save
} from 'lucide-react'

const labTestTypes = [
  { value: 'blood', label: 'Blood Test' },
  { value: 'urine', label: 'Urine Test' },
  { value: 'stool', label: 'Stool Test' },
  { value: 'imaging', label: 'Imaging (X-Ray, CT, MRI)' },
  { value: 'biopsy', label: 'Biopsy' },
  { value: 'other', label: 'Other' }
]

const commonLabTests = [
  { name: 'Complete Blood Count (CBC)', type: 'blood' },
  { name: 'Blood Sugar (Fasting)', type: 'blood' },
  { name: 'Lipid Profile', type: 'blood' },
  { name: 'Liver Function Test', type: 'blood' },
  { name: 'Kidney Function Test', type: 'blood' },
  { name: 'Thyroid Function Test', type: 'blood' },
  { name: 'Urine Routine', type: 'urine' },
  { name: 'Chest X-Ray', type: 'imaging' },
  { name: 'ECG', type: 'other' }
]

export default function ConsultationManagement({ userRole }) {
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [consultationData, setConsultationData] = useState({
    diagnosis: '',
    prescription: '',
    labTests: [],
    followUpRequired: false,
    followUpDate: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/v1/appointments?status=checked_in,with_doctor', {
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

  const startConsultation = async (appointmentId) => {
    try {
      const response = await fetch(`/api/v1/appointments/${appointmentId}/start-consultation`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      
      if (response.ok) {
        fetchAppointments()
      }
    } catch (error) {
      console.error('Error starting consultation:', error)
    }
  }

  const addLabTest = () => {
    setConsultationData(prev => ({
      ...prev,
      labTests: [...prev.labTests, { testName: '', testType: 'blood', priority: 'normal', instructions: '' }]
    }))
  }

  const updateLabTest = (index, field, value) => {
    setConsultationData(prev => ({
      ...prev,
      labTests: prev.labTests.map((test, i) => 
        i === index ? { ...test, [field]: value } : test
      )
    }))
  }

  const removeLabTest = (index) => {
    setConsultationData(prev => ({
      ...prev,
      labTests: prev.labTests.filter((_, i) => i !== index)
    }))
  }

  const addCommonTest = (testName, testType) => {
    setConsultationData(prev => ({
      ...prev,
      labTests: [...prev.labTests, { testName, testType, priority: 'normal', instructions: '' }]
    }))
  }

  const completeConsultation = async () => {
    if (!selectedAppointment) return
    
    try {
      setSaving(true)
      const response = await fetch(`/api/v1/appointments/${selectedAppointment._id}/complete-consultation`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(consultationData)
      })
      
      if (response.ok) {
        setSelectedAppointment(null)
        setConsultationData({
          diagnosis: '',
          prescription: '',
          labTests: [],
          followUpRequired: false,
          followUpDate: ''
        })
        fetchAppointments()
      }
    } catch (error) {
      console.error('Error completing consultation:', error)
    } finally {
      setSaving(false)
    }
  }

  const ConsultationDialog = () => (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Stethoscope className="h-5 w-5" />
          Consultation - {selectedAppointment?.patientInfo.name}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Patient Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Patient Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <Label className="text-gray-600">Name</Label>
                <p className="font-medium">{selectedAppointment?.patientInfo.name}</p>
              </div>
              <div>
                <Label className="text-gray-600">Phone</Label>
                <p className="font-medium">{selectedAppointment?.patientInfo.phone}</p>
              </div>
              <div>
                <Label className="text-gray-600">Age</Label>
                <p className="font-medium">{selectedAppointment?.patientInfo.age || 'N/A'}</p>
              </div>
              <div>
                <Label className="text-gray-600">Gender</Label>
                <p className="font-medium">{selectedAppointment?.patientInfo.gender || 'N/A'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Diagnosis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Diagnosis</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={consultationData.diagnosis}
              onChange={(e) => setConsultationData(prev => ({ ...prev, diagnosis: e.target.value }))}
              placeholder="Enter diagnosis and clinical findings..."
              rows={4}
              className="w-full"
            />
          </CardContent>
        </Card>

        {/* Prescription */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Prescription</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={consultationData.prescription}
              onChange={(e) => setConsultationData(prev => ({ ...prev, prescription: e.target.value }))}
              placeholder="Enter medications, dosage, and instructions..."
              rows={4}
              className="w-full"
            />
          </CardContent>
        </Card>

        {/* Lab Tests */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FlaskConical className="h-5 w-5" />
                Lab Tests
              </span>
              <Button onClick={addLabTest} size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-1" />
                Add Test
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Common Tests */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Quick Add Common Tests:</Label>
              <div className="flex flex-wrap gap-2">
                {commonLabTests.map((test, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => addCommonTest(test.name, test.type)}
                    className="text-xs"
                  >
                    {test.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Custom Tests */}
            {consultationData.labTests.map((test, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <Label className="font-medium">Test {index + 1}</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLabTest(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Label>Test Name</Label>
                    <Input
                      value={test.testName}
                      onChange={(e) => updateLabTest(index, 'testName', e.target.value)}
                      placeholder="Enter test name"
                    />
                  </div>
                  
                  <div>
                    <Label>Test Type</Label>
                    <Select 
                      value={test.testType} 
                      onValueChange={(value) => updateLabTest(index, 'testType', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {labTestTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Label>Priority</Label>
                    <Select 
                      value={test.priority} 
                      onValueChange={(value) => updateLabTest(index, 'priority', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                        <SelectItem value="stat">STAT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Instructions</Label>
                    <Input
                      value={test.instructions}
                      onChange={(e) => updateLabTest(index, 'instructions', e.target.value)}
                      placeholder="Special instructions"
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Follow-up */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Follow-up</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="followUp"
                checked={consultationData.followUpRequired}
                onCheckedChange={(checked) => 
                  setConsultationData(prev => ({ ...prev, followUpRequired: checked }))
                }
              />
              <Label htmlFor="followUp">Follow-up required</Label>
            </div>
            
            {consultationData.followUpRequired && (
              <div>
                <Label>Follow-up Date</Label>
                <Input
                  type="date"
                  value={consultationData.followUpDate}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, followUpDate: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => setSelectedAppointment(null)}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            onClick={completeConsultation}
            disabled={saving || !consultationData.diagnosis.trim()}
            className="bg-green-600 hover:bg-green-700"
          >
            {saving ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Complete Consultation
              </div>
            )}
          </Button>
        </div>
      </div>
    </DialogContent>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Patient Consultations</h2>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p>Loading appointments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <Stethoscope className="h-12 w-12 mx-auto mb-2 text-gray-400" />
            <p className="text-gray-500">No patients waiting for consultation</p>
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
                      <Badge className={
                        appointment.status === 'checked_in' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-purple-100 text-purple-800'
                      }>
                        {appointment.status === 'checked_in' ? 'Waiting' : 'In Consultation'}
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
                    
                    {appointment.patientInfo.age && (
                      <p className="text-sm text-gray-600 mt-2">
                        Age: {appointment.patientInfo.age} | Gender: {appointment.patientInfo.gender || 'N/A'}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {appointment.status === 'checked_in' && (
                      <Button
                        onClick={() => startConsultation(appointment._id)}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Start Consultation
                      </Button>
                    )}
                    
                    {appointment.status === 'with_doctor' && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            onClick={() => setSelectedAppointment(appointment)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            Complete Consultation
                          </Button>
                        </DialogTrigger>
                        {selectedAppointment && <ConsultationDialog />}
                      </Dialog>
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