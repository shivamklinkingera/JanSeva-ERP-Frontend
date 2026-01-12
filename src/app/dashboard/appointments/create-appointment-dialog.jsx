
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { fetchApi } from '@/lib/api'
import { Plus } from 'lucide-react'

export function CreateAppointmentDialog({ onAppointmentCreated }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])

  const [formData, setFormData] = useState({
    patient_id: '',
    doctor_id: '',
    appointment_date: '',
    reason: '',
  })

  // Load preliminary data for dropdowns
  useEffect(() => {
    if (open) {
      async function loadData() {
        try {
          const [pts, docs] = await Promise.all([
             fetchApi('/patients'),
             fetchApi('/clinics/doctors')
          ])
          setPatients(pts)
          setDoctors(docs)
        } catch (e) {
          console.error("Failed to load dropdowns", e)
        }
      }
      loadData()
    }
  }, [open])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetchApi('/appointments', {
        method: 'POST',
        body: JSON.stringify(formData),
      })
      setOpen(false)
      setFormData({ patient_id: '', doctor_id: '', appointment_date: '', reason: '' })
      if (onAppointmentCreated) onAppointmentCreated()
    } catch (error) {
       alert('Failed to create appointment: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
            <Plus className="mr-2 h-4 w-4" /> New Appointment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>New Appointment</DialogTitle>
          <DialogDescription>
            Schedule a new appointment for a patient.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="patient">Patient</Label>
            <Select 
              value={formData.patient_id} 
              onValueChange={(val) => setFormData({...formData, patient_id: val})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                {patients.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="doctor">Doctor</Label>
             <Select 
              value={formData.doctor_id} 
              onValueChange={(val) => setFormData({...formData, doctor_id: val})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map(d => (
                    <SelectItem key={d.id} value={d.id}>{d.users?.full_name || 'Unknown'}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="date">Date & Time</Label>
            <Input 
                id="date" 
                type="datetime-local" 
                value={formData.appointment_date}
                onChange={(e) => setFormData({...formData, appointment_date: e.target.value})}
                required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="reason">Reason</Label>
            <Textarea 
                id="reason" 
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Appointment'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
