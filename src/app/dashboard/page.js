'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api/client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import SuperAdminDashboard from '@/components/dashboard/SuperAdminDashboard'
import ClinicAdminDashboard from '@/components/dashboard/ClinicAdminDashboard'
import DoctorDashboard from '@/components/dashboard/DoctorDashboard'
import LabStaffDashboard from '@/components/dashboard/LabStaffDashboard'
import ReceptionDashboard from '@/components/dashboard/ReceptionDashboard'

export default function DashboardPage() {
 const [user, setUser] = useState(null)
 const [role, setRole] = useState('doctor')
 const [loading, setLoading] = useState(true)
 const router = useRouter()

 useEffect(() => {
 const checkAuth = async () => {
 if (!apiClient.isAuthenticated()) {
 router.push('/login')
 return
 }

 try {
 const userData = await apiClient.getMe()
 setUser(userData)
 setRole(userData.role || 'doctor')
 } catch (error) {
 console.error('Error fetching user data:', error)
 apiClient.logout()
 router.push('/login')
 } finally {
 setLoading(false)
 }
 }

 checkAuth()
 }, [router])

 if (loading) {
 return (
 <div className="min-h-screen flex items-center justify-center">
 <div className="text-lg">Loading...</div>
 </div>
 )
 }

 if (!user) {
 return null
 }

 const renderDashboard = () => {
 switch (role) {
 case 'super_admin':
 return <SuperAdminDashboard user={user} />
 case 'clinic_admin':
 return <ClinicAdminDashboard user={user} />
 case 'doctor':
 return <DoctorDashboard user={user} />
 case 'lab_staff':
 return <LabStaffDashboard user={user} />
 case 'receptionist':
 return <ReceptionDashboard user={user} />
 default:
 return <DoctorDashboard user={user} />
 }
 }

 return (
 <DashboardLayout role={role} user={user}>
 {renderDashboard()}
 </DashboardLayout>
 )
}
