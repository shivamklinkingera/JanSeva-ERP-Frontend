import { 
  Home,
  Users,
  Calendar,
  TestTube,
  FileText,
  Activity,
  Building2,
  Pill,
  CreditCard,
  BarChart3,
  Shield,
  Settings,
  User
} from 'lucide-react'

export const roleMenuItems = {
  super_admin: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Clinics', href: '/dashboard/clinic-settings', icon: Building2 },
    { name: 'Users', href: '/dashboard/user-management', icon: Users },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Security', href: '/dashboard/security-center', icon: Shield },
    { name: 'System Config', href: '/dashboard/system-config', icon: Settings }
  ],
  clinic_admin: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Staff', href: '/dashboard/staff-management', icon: Users },
    { name: 'Patients', href: '/dashboard/patients', icon: User },
    { name: 'Appointments', href: '/dashboard/appointments', icon: Calendar },
    { name: 'Reports', href: '/dashboard/reports', icon: FileText },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard }
  ],
  doctor: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Patients', href: '/dashboard/patients', icon: User },
    { name: 'Appointments', href: '/dashboard/appointments', icon: Calendar },
    { name: 'Prescriptions', href: '/dashboard/prescriptions', icon: Pill },
    { name: 'Lab Reports', href: '/dashboard/lab-requests', icon: TestTube },
    { name: 'Schedule', href: '/dashboard/schedule', icon: Calendar }
  ],
  lab_staff: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Lab Tests', href: '/dashboard/lab-tests', icon: TestTube },
    { name: 'Lab Reports', href: '/dashboard/lab-requests', icon: FileText },
    { name: 'Equipment', href: '/dashboard/inventory', icon: Activity },
    { name: 'Patients', href: '/dashboard/patients', icon: User }
  ],
  receptionist: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Patients', href: '/dashboard/patients', icon: User },
    { name: 'Appointments', href: '/dashboard/appointments', icon: Calendar },
    { name: 'Queue', href: '/dashboard/queue-management', icon: Users },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard }
  ],
  patient: [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Appointments', href: '/dashboard/appointments', icon: Calendar },
    { name: 'Prescriptions', href: '/dashboard/prescriptions', icon: Pill },
    { name: 'Lab Reports', href: '/dashboard/lab-requests', icon: TestTube },
    { name: 'Medical Records', href: '/dashboard/patient-records', icon: FileText }
  ]
}