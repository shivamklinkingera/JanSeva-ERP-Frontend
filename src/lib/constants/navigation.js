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
 User,
 UserCog,
 Clock
} from 'lucide-react'

export const roleMenuItems = {
 super_admin: [
 { name: 'Dashboard', href: '/dashboard', icon: Home },
 { name: 'Admin Panel', href: '/admin', icon: UserCog },
 { name: 'Clinics', href: '/dashboard/clinic-settings', icon: Building2 },
 { name: 'Users', href: '/dashboard/user-management', icon: Users },
 { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
 { name: 'Security', href: '/dashboard/security-center', icon: Shield },
 { name: 'System Config', href: '/dashboard/system-config', icon: Settings }
 ],
 clinic_admin: [
 { name: 'Dashboard', href: '/dashboard', icon: Home },
 { name: 'Staff', href: '/dashboard/staff-management', icon: Users },
 { name: 'Reports', href: '/dashboard/reports', icon: FileText },
 { name: 'Billing', href: '/dashboard/billing', icon: CreditCard }
 ],
 doctor: [
 { name: 'Dashboard', href: '/dashboard', icon: Home },
 { name: 'Appointments', href: '#appointments', icon: Calendar },
 { name: 'Prescriptions', href: '#prescriptions', icon: Pill },
 { name: 'Lab Reports', href: '#lab-reports', icon: TestTube },
 { name: 'Schedule', href: '#schedule', icon: Clock }
 ],
 lab_staff: [
 { name: 'Dashboard', href: '/dashboard', icon: Home },
 { name: 'Test Requests', href: '#test-requests', icon: TestTube },
 { name: 'Lab Reports', href: '#lab-reports', icon: FileText },
 { name: 'Equipment', href: '/dashboard/inventory', icon: Activity }
 ],
 receptionist: [
 { name: 'Dashboard', href: '/dashboard', icon: Home },
 { name: 'Book Appointment', href: '#book-appointment', icon: Calendar },
 { name: 'Queue', href: '#queue', icon: Users },
 { name: 'Billing', href: '#billing', icon: CreditCard }
 ],

}