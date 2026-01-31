'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Users, Building2, Settings, Plus, Edit, Trash2, AlertCircle } from 'lucide-react'
import { apiClient } from '@/lib/api/client'

export default function AdminPage() {
 const [users, setUsers] = useState([])
 const [clinics, setClinics] = useState([])
 const [activeTab, setActiveTab] = useState('users')
 const [showUserForm, setShowUserForm] = useState(false)
 const [showClinicForm, setShowClinicForm] = useState(false)
 const [loading, setLoading] = useState(false)
 const [error, setError] = useState('')
 const [success, setSuccess] = useState('')

 const [userForm, setUserForm] = useState({
 email: '', fullName: '', role: 'doctor', clinicId: '', password: ''
 })
 const [clinicForm, setClinicForm] = useState({
 name: '', address: '', contactNumber: '', email: ''
 })

 useEffect(() => {
 fetchUsers()
 fetchClinics()
 }, [])

 const fetchUsers = async () => {
 try {
 setLoading(true)
 const data = await apiClient.request('/admin/users')
 setUsers(data)
 } catch (error) {
 setError('Failed to fetch users: ' + error.message)
 } finally {
 setLoading(false)
 }
 }

 const fetchClinics = async () => {
 try {
 const data = await apiClient.request('/admin/clinics')
 setClinics(data)
 } catch (error) {
 setError('Failed to fetch clinics: ' + error.message)
 }
 }

 const handleCreateUser = async (e) => {
 e.preventDefault()
 setLoading(true)
 setError('')
 setSuccess('')

 try {
 await apiClient.request('/admin/users', {
 method: 'POST',
 body: userForm
 })
 setShowUserForm(false)
 setUserForm({ email: '', fullName: '', role: 'doctor', clinicId: '', password: '' })
 setSuccess('User created successfully')
 fetchUsers()
 } catch (error) {
 setError('Failed to create user: ' + error.message)
 } finally {
 setLoading(false)
 }
 }

 const handleCreateClinic = async (e) => {
 e.preventDefault()
 setLoading(true)
 setError('')
 setSuccess('')

 try {
 await apiClient.request('/admin/clinics', {
 method: 'POST',
 body: clinicForm
 })
 setShowClinicForm(false)
 setClinicForm({ name: '', address: '', contactNumber: '', email: '' })
 setSuccess('Clinic created successfully')
 fetchClinics()
 } catch (error) {
 setError('Failed to create clinic: ' + error.message)
 } finally {
 setLoading(false)
 }
 }

 const handleDeleteUser = async (userId) => {
 if (confirm('Are you sure you want to delete this user?')) {
 try {
 setLoading(true)
 await apiClient.request(`/admin/users/${userId}`, { method: 'DELETE' })
 setSuccess('User deleted successfully')
 fetchUsers()
 } catch (error) {
 setError('Failed to delete user: ' + error.message)
 } finally {
 setLoading(false)
 }
 }
 }

 const handleDeleteClinic = async (clinicId) => {
 if (confirm('Are you sure you want to delete this clinic?')) {
 try {
 setLoading(true)
 await apiClient.request(`/admin/clinics/${clinicId}`, { method: 'DELETE' })
 setSuccess('Clinic deleted successfully')
 fetchClinics()
 } catch (error) {
 setError('Failed to delete clinic: ' + error.message)
 } finally {
 setLoading(false)
 }
 }
 }

 return (
 <div className="space-y-8">
 <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>

 {error && (
 <div className="flex items-center gap-4 p-4 border rounded-xl text-red-700 bg-red-50 border-red-200">
 <AlertCircle className="h-6 w-6 flex-shrink-0" />
 <span className="text-sm">{error}</span>
 <Button variant="ghost" size="sm" onClick={() => setError('')} className="ml-auto">×</Button>
 </div>
 )}

 {success && (
 <div className="flex items-center gap-4 p-4 border rounded-xl text-green-700 bg-green-50 border-green-200">
 <span className="text-sm">{success}</span>
 <Button variant="ghost" size="sm" onClick={() => setSuccess('')} className="ml-auto">×</Button>
 </div>
 )}

 <div className="flex space-x-1 border-b border-gray-200">
 <button
 onClick={() => setActiveTab('users')}
 className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-colors ${
 activeTab === 'users'
 ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
 : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
 }`}
 >
 <Users className="inline mr-2 h-5 w-5" />
 User Management
 </button>
 <button
 onClick={() => setActiveTab('clinics')}
 className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-colors ${
 activeTab === 'clinics'
 ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
 : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
 }`}
 >
 <Building2 className="inline mr-2 h-5 w-5" />
 Clinic Management
 </button>
 <button
 onClick={() => setActiveTab('settings')}
 className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-colors ${
 activeTab === 'settings'
 ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
 : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
 }`}
 >
 <Settings className="inline mr-2 h-5 w-5" />
 System Settings
 </button>
 </div>

 {activeTab === 'users' && (
 <div className="space-y-4">
 <div className="flex justify-between items-center">
 <h2 className="text-2xl font-semibold">Users</h2>
 <Button onClick={() => setShowUserForm(true)}>
 <Plus className="h-4 w-4 mr-2" />
 Add User
 </Button>
 </div>

 {showUserForm && (
 <Card>
 <CardHeader>
 <CardTitle>Create New User</CardTitle>
 </CardHeader>
 <CardContent>
 <form onSubmit={handleCreateUser} className="space-y-4">
 <Input
 placeholder="Full Name"
 value={userForm.fullName}
 onChange={(e) => setUserForm({...userForm, fullName: e.target.value})}
 required
 />
 <Input
 type="email"
 placeholder="Email"
 value={userForm.email}
 onChange={(e) => setUserForm({...userForm, email: e.target.value})}
 required
 />
 <Input
 type="password"
 placeholder="Password"
 value={userForm.password}
 onChange={(e) => setUserForm({...userForm, password: e.target.value})}
 required
 />
 <Select value={userForm.role} onValueChange={(value) => setUserForm({...userForm, role: value})}>
 <SelectTrigger>
 <SelectValue placeholder="Select role" />
 </SelectTrigger>
 <SelectContent>

 <SelectItem value="doctor">Doctor</SelectItem>
 <SelectItem value="receptionist">Receptionist</SelectItem>
 <SelectItem value="lab_staff">Lab Staff</SelectItem>
 <SelectItem value="clinic_admin">Clinic Admin</SelectItem>
 <SelectItem value="super_admin">Super Admin</SelectItem>
 </SelectContent>
 </Select>
 {userForm.role !== 'super_admin' && (
 <Select value={userForm.clinicId} onValueChange={(value) => setUserForm({...userForm, clinicId: value})}>
 <SelectTrigger>
 <SelectValue placeholder="Select clinic" />
 </SelectTrigger>
 <SelectContent>
 {clinics.map((clinic) => (
 <SelectItem key={clinic._id} value={clinic._id}>
 {clinic.name}
 </SelectItem>
 ))}
 </SelectContent>
 </Select>
 )}
 <div className="flex space-x-2">
 <Button type="submit" disabled={loading}>
 {loading ? 'Creating...' : 'Create User'}
 </Button>
 <Button type="button" variant="outline" onClick={() => setShowUserForm(false)} disabled={loading}>
 Cancel
 </Button>
 </div>
 </form>
 </CardContent>
 </Card>
 )}

 <div className="grid gap-4">
 {loading ? (
 <div className="text-center py-8">Loading users...</div>
 ) : users.length === 0 ? (
 <div className="text-center py-8 text-gray-500">No users found</div>
 ) : (
 users.map((user) => (
 <Card key={user._id}>
 <CardContent className="flex justify-between items-center p-4">
 <div>
 <h3 className="font-semibold">{user.fullName}</h3>
 <p className="text-sm text-gray-600">{user.email}</p>
 <p className="text-sm text-gray-500 capitalize">{user.role.replace('_', ' ')}</p>
 {user.clinicId && (
 <p className="text-xs text-blue-600">{user.clinicId.name}</p>
 )}
 </div>
 <div className="flex space-x-2">
 <Button size="sm" variant="destructive" onClick={() => handleDeleteUser(user._id)} disabled={loading}>
 <Trash2 className="h-4 w-4" />
 </Button>
 </div>
 </CardContent>
 </Card>
 ))
 )}
 </div>
 </div>
 )}

 {activeTab === 'clinics' && (
 <div className="space-y-4">
 <div className="flex justify-between items-center">
 <h2 className="text-2xl font-semibold">Clinics</h2>
 <Button onClick={() => setShowClinicForm(true)}>
 <Plus className="h-4 w-4 mr-2" />
 Add Clinic
 </Button>
 </div>

 {showClinicForm && (
 <Card>
 <CardHeader>
 <CardTitle>Create New Clinic</CardTitle>
 </CardHeader>
 <CardContent>
 <form onSubmit={handleCreateClinic} className="space-y-4">
 <Input
 placeholder="Clinic Name"
 value={clinicForm.name}
 onChange={(e) => setClinicForm({...clinicForm, name: e.target.value})}
 required
 />
 <Input
 placeholder="Address"
 value={clinicForm.address}
 onChange={(e) => setClinicForm({...clinicForm, address: e.target.value})}
 required
 />
 <Input
 placeholder="Contact Number"
 value={clinicForm.contactNumber}
 onChange={(e) => setClinicForm({...clinicForm, contactNumber: e.target.value})}
 required
 />
 <Input
 type="email"
 placeholder="Email"
 value={clinicForm.email}
 onChange={(e) => setClinicForm({...clinicForm, email: e.target.value})}
 required
 />
 <div className="flex space-x-2">
 <Button type="submit" disabled={loading}>
 {loading ? 'Creating...' : 'Create Clinic'}
 </Button>
 <Button type="button" variant="outline" onClick={() => setShowClinicForm(false)} disabled={loading}>
 Cancel
 </Button>
 </div>
 </form>
 </CardContent>
 </Card>
 )}

 <div className="grid gap-4">
 {loading ? (
 <div className="text-center py-8">Loading clinics...</div>
 ) : clinics.length === 0 ? (
 <div className="text-center py-8 text-gray-500">No clinics found</div>
 ) : (
 clinics.map((clinic) => (
 <Card key={clinic._id}>
 <CardContent className="flex justify-between items-center p-4">
 <div>
 <h3 className="font-semibold">{clinic.name}</h3>
 <p className="text-sm text-gray-600">{clinic.address}</p>
 <p className="text-sm text-gray-500">{clinic.contactNumber}</p>
 <p className="text-sm text-blue-600">{clinic.email}</p>
 </div>
 <div className="flex space-x-2">
 <Button size="sm" variant="destructive" onClick={() => handleDeleteClinic(clinic._id)} disabled={loading}>
 <Trash2 className="h-4 w-4" />
 </Button>
 </div>
 </CardContent>
 </Card>
 ))
 )}
 </div>
 </div>
 )}

 {activeTab === 'settings' && (
 <div className="space-y-4">
 <h2 className="text-2xl font-semibold">System Settings</h2>

 <div className="grid gap-6">
 <Card>
 <CardHeader>
 <CardTitle>System Information</CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 <div className="grid grid-cols-2 gap-4">
 <div>
 <label className="text-sm font-medium text-gray-600">Total Users</label>
 <p className="text-2xl font-bold text-blue-600">{users.length}</p>
 </div>
 <div>
 <label className="text-sm font-medium text-gray-600">Total Clinics</label>
 <p className="text-2xl font-bold text-green-600">{clinics.length}</p>
 </div>
 </div>
 </CardContent>
 </Card>

 <Card>
 <CardHeader>
 <CardTitle>User Roles Distribution</CardTitle>
 </CardHeader>
 <CardContent>
 <div className="space-y-2">
 {['super_admin', 'clinic_admin', 'doctor', 'lab_staff', 'receptionist'].map(role => {
 const count = users.filter(user => user.role === role).length
 return (
 <div key={role} className="flex justify-between items-center">
 <span className="capitalize">{role.replace('_', ' ')}</span>
 <span className="font-semibold">{count}</span>
 </div>
 )
 })}
 </div>
 </CardContent>
 </Card>

 <Card>
 <CardHeader>
 <CardTitle>System Actions</CardTitle>
 </CardHeader>
 <CardContent className="space-y-4">
 <Button onClick={() => {fetchUsers(); fetchClinics(); setSuccess('Data refreshed successfully')}} disabled={loading}>
 {loading ? 'Refreshing...' : 'Refresh All Data'}
 </Button>
 </CardContent>
 </Card>
 </div>
 </div>
 )}
 </div>
 )
}