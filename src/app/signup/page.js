'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { apiClient } from '@/lib/api/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertCircle, Hospital, ArrowLeft } from 'lucide-react'

export default function SignupPage() {
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const [confirmPassword, setConfirmPassword] = useState('')
 const [fullName, setFullName] = useState('')
 const [role, setRole] = useState('doctor')
 const [clinicId, setClinicId] = useState('')
 const [clinics, setClinics] = useState([])
 const [error, setError] = useState(null)
 const [loading, setLoading] = useState(false)
 const router = useRouter()

 useEffect(() => {
 fetchClinics()
 }, [])

 const fetchClinics = async () => {
 try {
 const response = await fetch('http://localhost:4000/api/v1/clinics/public')
 if (response.ok) {
 const data = await response.json()
 setClinics(data)
 if (data.length > 0) {
 setClinicId(data[0]._id)
 }
 }
 } catch (error) {
 console.error('Failed to fetch clinics:', error)
 }
 }

 const handleSignup = async (e) => {
 e.preventDefault()
 setLoading(true)
 setError(null)

 if (password !== confirmPassword) {
 setError('Passwords do not match')
 setLoading(false)
 return
 }

 try {
 const userData = {
 email,
 password,
 fullName,
 role,
 }

 if (role !== 'super_admin') {
 userData.clinicId = clinicId
 }

 const data = await apiClient.register(userData)

 if (data.token) {
 router.push('/dashboard')
 } else {
 setError('Registration successful! Please log in.')
 router.push('/login')
 }
 } catch (error) {
 setError(error.message)
 } finally {
 setLoading(false)
 }
 }

 return (
 <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
 <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
 <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)]" />

 <div className="relative w-full max-w-md">
 <Link href="/" className="inline-flex items-center text-gray-600 hover:text-blue-600 mb-8 transition-colors">
 <ArrowLeft className="h-4 w-4 mr-2" />
 Back to Home
 </Link>

 <Card className="w-full bg-white/80 backdrop-blur-sm border-0 shadow-2xl relative z-10">
 <CardHeader className="text-center pb-8">
 <div className="flex items-center justify-center space-x-3 mb-6">
 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">
 <Hospital className="h-7 w-7 text-white" />
 </div>
 <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
 JanSeva ERM
 </span>
 </div>
 <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
 Create Your Account
 </CardTitle>
 <p className="text-gray-600">Join our healthcare management platform</p>
 </CardHeader>

 <CardContent className="space-y-6">
 <form onSubmit={handleSignup} className="space-y-6">
 {error && (
 <div className={`flex items-center gap-3 p-4 border rounded-lg ${
 error.includes('verify')
 ? 'text-blue-700 bg-blue-50 border-blue-200'
 : 'text-red-700 bg-red-50 border-red-200'
 }`}>
 <AlertCircle className="h-5 w-5" />
 <span>{error}</span>
 </div>
 )}

 <div>
 <Input
 id="fullName"
 placeholder="Full Name"
 required
 value={fullName}
 onChange={(e) => setFullName(e.target.value)}
 className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
 />
 </div>

 <div>
 <Input
 id="email"
 type="email"
 placeholder="Email Address"
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
 />
 </div>

 <div>
 <Select value={role} onValueChange={setRole}>
 <SelectTrigger className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
 <SelectValue placeholder="Select your role" />
 </SelectTrigger>
 <SelectContent>

 <SelectItem value="doctor">Doctor</SelectItem>
 <SelectItem value="receptionist">Receptionist</SelectItem>
 <SelectItem value="lab_staff">Lab Staff</SelectItem>
 </SelectContent>
 </Select>
 </div>

 {role !== 'super_admin' && (
 <div>
 <Select value={clinicId} onValueChange={setClinicId} required>
 <SelectTrigger className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500">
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
 </div>
 )}

 <div>
 <Input
 id="password"
 type="password"
 placeholder="Password"
 required
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
 />
 </div>

 <div>
 <Input
 id="confirmPassword"
 type="password"
 placeholder="Confirm Password"
 required
 value={confirmPassword}
 onChange={(e) => setConfirmPassword(e.target.value)}
 className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
 />
 </div>

 <Button
 className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
 type="submit"
 disabled={loading}
 >
 {loading ? 'Creating Account...' : 'Create Account'}
 </Button>
 </form>

 <div className="text-center">
 <span className="text-gray-600">Already have an account? </span>
 <Link href="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
 Sign in
 </Link>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 )
}