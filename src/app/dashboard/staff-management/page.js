'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2,
  UserCheck,
  Clock,
  Phone,
  Mail,
  Calendar,
  MapPin
} from 'lucide-react'

export default function StaffManagementPage() {
  const [staff] = useState([
    {
      id: 'STF001',
      name: 'Dr. Rajesh Kumar',
      role: 'Doctor',
      specialty: 'Cardiologist',
      email: 'rajesh.kumar@clinic.com',
      phone: '+91 98765 43210',
      status: 'Active',
      shift: 'Morning',
      joinDate: '2023-01-15',
      salary: 85000,
      experience: '12 years'
    },
    {
      id: 'STF002',
      name: 'Dr. Priya Sharma',
      role: 'Doctor',
      specialty: 'Pediatrician',
      email: 'priya.sharma@clinic.com',
      phone: '+91 87654 32109',
      status: 'Active',
      shift: 'Full Day',
      joinDate: '2023-03-20',
      salary: 75000,
      experience: '8 years'
    },
    {
      id: 'STF003',
      name: 'Nurse Kavitha',
      role: 'Nurse',
      specialty: 'General Nursing',
      email: 'kavitha@clinic.com',
      phone: '+91 76543 21098',
      status: 'Active',
      shift: 'Morning',
      joinDate: '2023-02-10',
      salary: 35000,
      experience: '5 years'
    },
    {
      id: 'STF004',
      name: 'Lab Tech Suresh',
      role: 'Lab Technician',
      specialty: 'Clinical Laboratory',
      email: 'suresh@clinic.com',
      phone: '+91 65432 10987',
      status: 'Active',
      shift: 'Full Day',
      joinDate: '2023-04-05',
      salary: 28000,
      experience: '3 years'
    },
    {
      id: 'STF005',
      name: 'Reception Staff',
      role: 'Receptionist',
      specialty: 'Front Desk',
      email: 'reception@clinic.com',
      phone: '+91 54321 09876',
      status: 'Active',
      shift: 'Full Day',
      joinDate: '2023-01-20',
      salary: 22000,
      experience: '2 years'
    }
  ])

  const [attendance] = useState([
    { staffId: 'STF001', name: 'Dr. Rajesh Kumar', date: '2024-12-25', checkIn: '09:00', checkOut: '17:00', status: 'Present' },
    { staffId: 'STF002', name: 'Dr. Priya Sharma', date: '2024-12-25', checkIn: '08:30', checkOut: '18:30', status: 'Present' },
    { staffId: 'STF003', name: 'Nurse Kavitha', date: '2024-12-25', checkIn: '09:15', checkOut: '17:15', status: 'Late' },
    { staffId: 'STF004', name: 'Lab Tech Suresh', date: '2024-12-25', checkIn: '08:45', checkOut: '18:45', status: 'Present' },
    { staffId: 'STF005', name: 'Reception Staff', date: '2024-12-25', checkIn: '08:00', checkOut: '20:00', status: 'Present' }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showAddStaff, setShowAddStaff] = useState(false)
  const [selectedStaff, setSelectedStaff] = useState(null)

  const filteredStaff = staff.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddStaff = () => {
    setShowAddStaff(true)
  }

  const handleEditStaff = (staffMember) => {
    setSelectedStaff(staffMember)
    alert(`Editing staff member: ${staffMember.name}`)
  }

  const handleDeleteStaff = (staffMember) => {
    if (confirm(`Are you sure you want to delete ${staffMember.name}?`)) {
      alert(`Staff member ${staffMember.name} deleted`)
    }
  }

  const handleSaveStaff = () => {
    alert('Staff member saved successfully!')
    setShowAddStaff(false)
  }

  const handleMarkAttendance = (staffMember) => {
    alert(`Marking attendance for ${staffMember.name}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Staff Management</h1>
          <p className="text-muted-foreground">Manage clinic staff and their information</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button onClick={handleAddStaff} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Staff
          </Button>
        </div>
      </div>

      {/* Staff Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staff.length}</div>
            <p className="text-xs text-muted-foreground">Active members</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doctors</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staff.filter(s => s.role === 'Doctor').length}</div>
            <p className="text-xs text-muted-foreground">Medical professionals</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendance.filter(a => a.status === 'Present' || a.status === 'Late').length}</div>
            <p className="text-xs text-muted-foreground">Out of {staff.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Experience</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.2</div>
            <p className="text-xs text-muted-foreground">Years</p>
          </CardContent>
        </Card>
      </div>

      {showAddStaff && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-blue-600" />
              Add New Staff Member
            </CardTitle>
            <CardDescription>Enter details for new staff member</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="staffName">Full Name</Label>
                <Input id="staffName" placeholder="Enter full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffRole">Role</Label>
                <select id="staffRole" className="w-full p-2 border rounded-md">
                  <option value="">Select Role</option>
                  <option value="Doctor">Doctor</option>
                  <option value="Nurse">Nurse</option>
                  <option value="Lab Technician">Lab Technician</option>
                  <option value="Receptionist">Receptionist</option>
                  <option value="Pharmacist">Pharmacist</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialty">Specialty</Label>
                <Input id="specialty" placeholder="Enter specialty" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Experience</Label>
                <Input id="experience" placeholder="Years of experience" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffEmail">Email</Label>
                <Input id="staffEmail" type="email" placeholder="Enter email address" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staffPhone">Phone</Label>
                <Input id="staffPhone" placeholder="Enter phone number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salary">Salary</Label>
                <Input id="salary" type="number" placeholder="Monthly salary" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shift">Shift</Label>
                <select id="shift" className="w-full p-2 border rounded-md">
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                  <option value="Full Day">Full Day</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSaveStaff} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                Save Staff Member
              </Button>
              <Button variant="outline" onClick={() => setShowAddStaff(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="staff" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="staff">Staff Directory</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
        </TabsList>

        <TabsContent value="staff" className="space-y-4">
          <div className="grid gap-4">
            {filteredStaff.map((staffMember) => (
              <Card key={staffMember.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{staffMember.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span>{staffMember.role} - {staffMember.specialty}</span>
                          <Badge variant="outline" className="text-blue-600 border-blue-300">
                            {staffMember.shift}
                          </Badge>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="bg-gradient-to-r from-green-600 to-emerald-600">
                        {staffMember.status}
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => handleEditStaff(staffMember)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeleteStaff(staffMember)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">CONTACT INFORMATION</h4>
                      <div className="space-y-1">
                        <p className="text-sm flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          {staffMember.email}
                        </p>
                        <p className="text-sm flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          {staffMember.phone}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">EMPLOYMENT DETAILS</h4>
                      <div className="space-y-1">
                        <p className="text-sm">Joined: {staffMember.joinDate}</p>
                        <p className="text-sm">Experience: {staffMember.experience}</p>
                        <p className="text-sm">Salary: ₹{staffMember.salary.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleMarkAttendance(staffMember)}>
                      <Clock className="h-4 w-4 mr-2" />
                      Mark Attendance
                    </Button>
                    <Button size="sm" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      View Schedule
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-600" />
                Today's Attendance
              </CardTitle>
              <CardDescription>Staff attendance for {new Date().toLocaleDateString()}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendance.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{record.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Check-in: {record.checkIn} • Check-out: {record.checkOut}
                      </p>
                    </div>
                    <Badge variant={
                      record.status === 'Present' ? 'default' : 
                      record.status === 'Late' ? 'secondary' : 'destructive'
                    } className={
                      record.status === 'Present' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 
                      record.status === 'Late' ? 'bg-gradient-to-r from-yellow-600 to-orange-600' : ''
                    }>
                      {record.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}