'use client'

import { useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import SuperAdminDashboard from '@/components/dashboard/SuperAdminDashboard'
import ClinicAdminDashboard from '@/components/dashboard/ClinicAdminDashboard'
import DoctorDashboard from '@/components/dashboard/DoctorDashboard'
import LabStaffDashboard from '@/components/dashboard/LabStaffDashboard'
import ReceptionDashboard from '@/components/dashboard/ReceptionDashboard'
import PatientDashboard from '@/components/dashboard/PatientDashboard'

export default function DashboardPreview() {
  const [selectedRole, setSelectedRole] = useState('patient')

  const roles = [
    { value: 'super_admin', label: 'Super Admin' },
    { value: 'clinic_admin', label: 'Clinic Admin' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'lab_staff', label: 'Lab Staff' },
    { value: 'receptionist', label: 'Reception' },
    { value: 'patient', label: 'Patient' }
  ]

  const renderDashboard = () => {
    switch (selectedRole) {
      case 'super_admin':
        return <SuperAdminDashboard />
      case 'clinic_admin':
        return <ClinicAdminDashboard />
      case 'doctor':
        return <DoctorDashboard />
      case 'lab_staff':
        return <LabStaffDashboard />
      case 'receptionist':
        return <ReceptionDashboard />
      case 'patient':
      default:
        return <PatientDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b p-4">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">Dashboard Preview</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Switch Role:</span>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="container mx-auto p-6">
        {renderDashboard()}
      </div>
    </div>
  )
}