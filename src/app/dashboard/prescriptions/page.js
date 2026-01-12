'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Pill, 
  Plus, 
  Search, 
  FileText, 
  Calendar,
  User,
  Clock,
  Printer
} from 'lucide-react'

export default function PrescriptionsPage() {
  const [prescriptions] = useState([
    {
      id: 'RX001',
      patient: 'Ramesh Kumar',
      age: 45,
      date: '2024-12-25',
      medicines: [
        { name: 'Metformin 500mg', dosage: 'Twice daily', duration: '30 days' },
        { name: 'Lisinopril 10mg', dosage: 'Once daily', duration: '30 days' }
      ],
      diagnosis: 'Type 2 Diabetes, Hypertension',
      status: 'Active'
    },
    {
      id: 'RX002',
      patient: 'Sunita Devi',
      age: 32,
      date: '2024-12-24',
      medicines: [
        { name: 'Amoxicillin 500mg', dosage: 'Three times daily', duration: '7 days' },
        { name: 'Paracetamol 650mg', dosage: 'As needed for fever', duration: '5 days' }
      ],
      diagnosis: 'Upper Respiratory Infection',
      status: 'Completed'
    },
    {
      id: 'RX003',
      patient: 'Arjun Singh',
      age: 28,
      date: '2024-12-23',
      medicines: [
        { name: 'Omeprazole 20mg', dosage: 'Once daily before breakfast', duration: '14 days' }
      ],
      diagnosis: 'Gastritis',
      status: 'Active'
    }
  ])

  const [showNewPrescription, setShowNewPrescription] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPrescriptions = prescriptions.filter(prescription =>
    prescription.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handlePrint = (prescription) => {
    alert(`Printing prescription ${prescription.id} for ${prescription.patient}`)
  }

  const handleEdit = (prescription) => {
    alert(`Editing prescription ${prescription.id}`)
  }

  const handleNewPrescription = () => {
    setShowNewPrescription(true)
  }

  const handleSavePrescription = () => {
    alert('New prescription saved successfully!')
    setShowNewPrescription(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Prescriptions
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Manage patient prescriptions and medications
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search prescriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64 h-10"
              />
            </div>
            <Button onClick={handleNewPrescription} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-10">
              <Plus className="h-4 w-4 mr-2" />
              New Prescription
            </Button>
          </div>
        </div>

        {/* New Prescription Form */}
        {showNewPrescription && (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Plus className="h-5 w-5 text-green-600" />
                New Prescription
              </CardTitle>
              <CardDescription className="text-sm">
                Create a new prescription for a patient
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patient" className="text-sm font-medium">Patient Name</Label>
                  <Input id="patient" placeholder="Enter patient name" className="h-10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-sm font-medium">Age</Label>
                  <Input id="age" placeholder="Enter age" className="h-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="diagnosis" className="text-sm font-medium">Diagnosis</Label>
                <Input id="diagnosis" placeholder="Enter diagnosis" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medicines" className="text-sm font-medium">Medicines</Label>
                <Textarea id="medicines" placeholder="Enter medicines with dosage and duration" rows={4} className="resize-none" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-sm font-medium">Special Instructions</Label>
                <Textarea id="instructions" placeholder="Any special instructions for the patient" rows={3} className="resize-none" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleSavePrescription} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 flex-1">
                  <Pill className="h-4 w-4 mr-2" />
                  Save Prescription
                </Button>
                <Button variant="outline" onClick={() => setShowNewPrescription(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Prescriptions List */}
        <div className="grid gap-6">
          {filteredPrescriptions.map((prescription) => (
            <Card key={prescription.id} className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <Pill className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-lg md:text-xl">{prescription.id}</CardTitle>
                      <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {prescription.patient} ({prescription.age}y)
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {prescription.date}
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={prescription.status === 'Active' ? 'default' : 'secondary'} 
                           className={prescription.status === 'Active' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}>
                      {prescription.status}
                    </Badge>
                    <Button size="sm" variant="outline" onClick={() => handlePrint(prescription)}>
                      <Printer className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Diagnosis</h4>
                  <p className="text-sm bg-slate-50 p-3 rounded-lg">{prescription.diagnosis}</p>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Medicines</h4>
                  <div className="space-y-3">
                    {prescription.medicines.map((medicine, index) => (
                      <div key={index} className="p-4 bg-slate-50 rounded-lg">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div className="space-y-1">
                            <p className="font-medium text-sm md:text-base">{medicine.name}</p>
                            <p className="text-sm text-muted-foreground">{medicine.dosage}</p>
                          </div>
                          <Badge variant="outline" className="flex items-center gap-1 w-fit">
                            <Clock className="h-3 w-3" />
                            {medicine.duration}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(prescription)} className="flex-1">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handlePrint(prescription)} className="flex-1">
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}