
'use client'

import { useState } from 'react'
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
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { fetchApi } from '@/lib/api'
import { Plus } from 'lucide-react'

export function CreatePatientDialog({ onPatientCreated }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    contact_number: '',
    date_of_birth: '',
    gender: '',
    address: '',
    medical_history: ''
  })

  // We need clinic_id.
  // Ideally backend infers it from the logged-in doctor.
  // patientController line 46 extracts clinic_id from req.body?
  // Check controller: const { ..., clinic_id } = req.body.
  // We should pass it or backend should infer it from req.user.clinic_id.
  // For now, let's assumes backend *should* infer it but currently reads from body.
  // I'll update controller or Pass it if I know it. Frontend doesn't essentially know it unless in user object.
  // Let's rely on backend fix (I will invoke a quick fix to controller next). 
  // Wait, I just edited controller to NOT fix clinic_id inference. 
  // I should essentially fix controller to use req.user.clinic_id if not provided.
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetchApi('/patients', {
        method: 'POST',
        body: JSON.stringify(formData),
      })
      setOpen(false)
      setFormData({ full_name: '', contact_number: '', date_of_birth: '', gender: '', address: '', medical_history: '' })
      if (onPatientCreated) onPatientCreated()
    } catch (error) {
       alert('Failed to create patient: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
            <Plus className="mr-2 h-4 w-4" /> Add Patient
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Patient</DialogTitle>
          <DialogDescription>
            Register a new patient to the clinic.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                   id="name" 
                   value={formData.full_name} 
                   onChange={(e) => setFormData({...formData, full_name: e.target.value})} 
                   required
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input 
                   id="contact" 
                   value={formData.contact_number} 
                   onChange={(e) => setFormData({...formData, contact_number: e.target.value})} 
                   required
                />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input 
                   id="dob" 
                   type="date"
                   value={formData.date_of_birth} 
                   onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})} 
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(val) => setFormData({...formData, gender: val})}>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
           <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Textarea 
                   id="address" 
                   value={formData.address} 
                   onChange={(e) => setFormData({...formData, address: e.target.value})} 
                />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="history">Medical History</Label>
                <Textarea 
                   id="history" 
                   value={formData.medical_history} 
                   onChange={(e) => setFormData({...formData, medical_history: e.target.value})} 
                />
            </div>

          <DialogFooter>
            <Button type="submit" disabled={loading}>
                {loading ? 'Adding...' : 'Add Patient'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
