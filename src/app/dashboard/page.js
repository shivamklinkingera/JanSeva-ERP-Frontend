
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DashboardLayout from '@/components/layout/DashboardLayout'
import SuperAdminDashboard from '@/components/dashboard/SuperAdminDashboard'
import ClinicAdminDashboard from '@/components/dashboard/ClinicAdminDashboard'
import DoctorDashboard from '@/components/dashboard/DoctorDashboard'
import LabStaffDashboard from '@/components/dashboard/LabStaffDashboard'
import ReceptionDashboard from '@/components/dashboard/ReceptionDashboard'
import PatientDashboard from '@/components/dashboard/PatientDashboard'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  // Get user role from user_metadata or fetch from database
  let role = user.user_metadata?.role || 'patient'
  
  // If role not in metadata, fetch from database
  if (!role || role === 'patient') {
    try {
      const { data: userData } = await supabase
        .from('users')
        .select('roles(name)')
        .eq('id', user.id)
        .single()
      
      if (userData?.roles?.name) {
        role = userData.roles.name
      }
    } catch (error) {
      console.error('Error fetching user role:', error)
    }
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
      case 'patient':
      default:
        return <PatientDashboard user={user} />
    }
  }

  return (
    <DashboardLayout role={role} user={user}>
       {renderDashboard()}
    </DashboardLayout>
  )
}
