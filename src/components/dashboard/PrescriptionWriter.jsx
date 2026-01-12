
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { fetchApi } from '@/lib/api'

export default function PrescriptionWriter({ appointment, onSuccess, onCancel }) {
  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '' }])
  const [instructions, setInstructions] = useState('')
  const [loading, setLoading] = useState(false)

  const addMedication = () => {
    setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '' }])
  }

  const updateMedication = (index, field, value) => {
    const newMeds = [...medications]
    newMeds[index][field] = value
    setMedications(newMeds)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetchApi('/prescriptions', {
        method: 'POST',
        body: JSON.stringify({
          appointment_id: appointment.id,
          medications,
          instructions
        })
      })
      if (onSuccess) onSuccess()
    } catch (error) {
      alert('Failed to save prescription: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Prescription for {appointment?.patients?.full_name}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Medications</Label>
            {medications.map((med, index) => (
              <div key={index} className="grid grid-cols-2 md:grid-cols-4 gap-2 border p-2 rounded">
                <Input 
                  placeholder="Medicine Name" 
                  value={med.name}
                  onChange={(e) => updateMedication(index, 'name', e.target.value)}
                  required
                />
                <Input 
                  placeholder="Dosage (e.g. 500mg)" 
                  value={med.dosage}
                  onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                />
                <Input 
                  placeholder="Freq (e.g. 1-0-1)" 
                  value={med.frequency}
                  onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                />
                <Input 
                  placeholder="Duration (e.g. 5 days)" 
                  value={med.duration}
                  onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                />
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addMedication}>
              + Add Medicine
            </Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="instructions">Instructions</Label>
            <Textarea 
              id="instructions" 
              placeholder="Take with food, etc."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Prescription'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
