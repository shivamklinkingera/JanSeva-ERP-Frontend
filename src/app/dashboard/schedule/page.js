'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, Settings, Plus, Edit } from 'lucide-react'

const StatCard = ({ title, value, icon: Icon, color = 'blue' }) => (
 <Card className="hover:shadow-md transition-shadow duration-200">
 <CardContent className="p-6">
 <div className="flex items-center justify-between">
 <div className="space-y-2">
 <p className="text-sm font-medium text-gray-600">{title}</p>
 <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
 </div>
 <div className={`p-4 bg-${color}-100 rounded-xl`}>
 <Icon className={`h-8 w-8 text-${color}-600`} />
 </div>
 </div>
 </CardContent>
 </Card>
)

const TimeSlot = ({ time, isAvailable, hasAppointment, patientName, onEdit }) => (
 <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${
 hasAppointment
 ? 'border-blue-200 bg-blue-50'
 : isAvailable
 ? 'border-green-200 bg-green-50 hover:bg-green-100'
 : 'border-gray-200 bg-gray-50'
 }`}>
 <div className="flex items-center justify-between">
 <div className="flex items-center space-x-3">
 <Clock className={`h-5 w-5 ${
 hasAppointment ? 'text-blue-600' : isAvailable ? 'text-green-600' : 'text-gray-400'
 }`} />
 <span className="font-medium text-gray-900">{time}</span>
 </div>

 <div className="flex items-center space-x-2">
 {hasAppointment ? (
 <>
 <Badge className="bg-blue-100 text-blue-800">
 <User className="h-3 w-3 mr-1" />
 {patientName}
 </Badge>
 <Button size="sm" variant="outline" onClick={() => onEdit(time)}>
 <Edit className="h-3 w-3" />
 </Button>
 </>
 ) : isAvailable ? (
 <Badge className="bg-green-100 text-green-800">Available</Badge>
 ) : (
 <Badge className="bg-gray-100 text-gray-800">Unavailable</Badge>
 )}
 </div>
 </div>
 </div>
)

const DaySchedule = ({ day, date, slots, onEditSlot }) => (
 <Card>
 <CardHeader className="pb-4">
 <div className="flex items-center justify-between">
 <div>
 <CardTitle className="text-lg font-semibold">{day}</CardTitle>
 <p className="text-sm text-gray-600">{date}</p>
 </div>
 <Button size="sm" variant="outline">
 <Settings className="h-4 w-4 mr-2" />
 Edit Hours
 </Button>
 </div>
 </CardHeader>
 <CardContent className="space-y-3">
 {slots.map((slot, index) => (
 <TimeSlot
 key={index}
 time={slot.time}
 isAvailable={slot.isAvailable}
 hasAppointment={slot.hasAppointment}
 patientName={slot.patientName}
 onEdit={onEditSlot}
 />
 ))}
 </CardContent>
 </Card>
)

export default function SchedulePage() {
 const [schedule, setSchedule] = useState({})
 const [loading, setLoading] = useState(true)
 const [stats, setStats] = useState({
 totalSlots: 0,
 bookedSlots: 0,
 availableSlots: 0,
 workingDays: 0
 })

 useEffect(() => {
 fetchSchedule()
 }, [])

 const fetchSchedule = async () => {
 try {
 const mockSchedule = {
 Monday: {
 date: 'Jan 15, 2024',
 slots: [
 { time: '09:00 AM', isAvailable: false, hasAppointment: true, patientName: 'John Smith' },
 { time: '09:30 AM', isAvailable: true, hasAppointment: false },
 { time: '10:00 AM', isAvailable: true, hasAppointment: false },
 { time: '10:30 AM', isAvailable: false, hasAppointment: true, patientName: 'Sarah Johnson' },
 { time: '11:00 AM', isAvailable: true, hasAppointment: false },
 { time: '02:00 PM', isAvailable: false, hasAppointment: true, patientName: 'Michael Brown' },
 { time: '02:30 PM', isAvailable: true, hasAppointment: false },
 { time: '03:00 PM', isAvailable: true, hasAppointment: false }
 ]
 },
 Tuesday: {
 date: 'Jan 16, 2024',
 slots: [
 { time: '09:00 AM', isAvailable: true, hasAppointment: false },
 { time: '09:30 AM', isAvailable: true, hasAppointment: false },
 { time: '10:00 AM', isAvailable: false, hasAppointment: true, patientName: 'Emily Davis' },
 { time: '10:30 AM', isAvailable: true, hasAppointment: false },
 { time: '11:00 AM', isAvailable: true, hasAppointment: false },
 { time: '02:00 PM', isAvailable: true, hasAppointment: false },
 { time: '02:30 PM', isAvailable: true, hasAppointment: false },
 { time: '03:00 PM', isAvailable: true, hasAppointment: false }
 ]
 },
 Wednesday: {
 date: 'Jan 17, 2024',
 slots: [
 { time: '09:00 AM', isAvailable: true, hasAppointment: false },
 { time: '09:30 AM', isAvailable: false, hasAppointment: true, patientName: 'Robert Wilson' },
 { time: '10:00 AM', isAvailable: true, hasAppointment: false },
 { time: '10:30 AM', isAvailable: true, hasAppointment: false },
 { time: '11:00 AM', isAvailable: false, hasAppointment: true, patientName: 'Lisa Anderson' },
 { time: '02:00 PM', isAvailable: true, hasAppointment: false },
 { time: '02:30 PM', isAvailable: true, hasAppointment: false },
 { time: '03:00 PM', isAvailable: true, hasAppointment: false }
 ]
 }
 }

 setSchedule(mockSchedule)

 // Calculate stats
 let totalSlots = 0
 let bookedSlots = 0
 let availableSlots = 0
 const workingDays = Object.keys(mockSchedule).length

 Object.values(mockSchedule).forEach(day => {
 totalSlots += day.slots.length
 bookedSlots += day.slots.filter(slot => slot.hasAppointment).length
 availableSlots += day.slots.filter(slot => slot.isAvailable && !slot.hasAppointment).length
 })

 setStats({ totalSlots, bookedSlots, availableSlots, workingDays })
 } catch (error) {
 console.error('Failed to fetch schedule:', error)
 } finally {
 setLoading(false)
 }
 }

 const handleEditSlot = (time) => {
 console.log('Edit slot:', time)
 }

 return (
 <div className="space-y-8">
 {/* Header */}
 <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
 <h1 className="text-3xl font-bold mb-3">Schedule Management</h1>
 <p className="text-indigo-100 text-lg">Manage your availability and appointments</p>
 </div>

 {/* Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
 <StatCard
 title="Working Days"
 value={stats.workingDays}
 icon={Calendar}
 color="blue"
 />
 <StatCard
 title="Total Slots"
 value={stats.totalSlots}
 icon={Clock}
 color="green"
 />
 <StatCard
 title="Booked Slots"
 value={stats.bookedSlots}
 icon={User}
 color="purple"
 />
 <StatCard
 title="Available Slots"
 value={stats.availableSlots}
 icon={Plus}
 color="orange"
 />
 </div>

 {/* Quick Actions */}
 <div className="flex flex-col sm:flex-row gap-4">
 <Button className="bg-indigo-600 hover:bg-indigo-700">
 <Plus className="h-4 w-4 mr-2" />
 Add Time Slot
 </Button>
 <Button variant="outline">
 <Settings className="h-4 w-4 mr-2" />
 Manage Availability
 </Button>
 <Button variant="outline">
 <Calendar className="h-4 w-4 mr-2" />
 View Calendar
 </Button>
 </div>

 {/* Weekly Schedule */}
 <div className="space-y-6">
 <h2 className="text-2xl font-semibold text-gray-900">This Week's Schedule</h2>

 {loading ? (
 <div className="text-center py-12">
 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
 <p className="mt-4 text-gray-600">Loading schedule...</p>
 </div>
 ) : (
 <div className="grid gap-6">
 {Object.entries(schedule).map(([day, dayData]) => (
 <DaySchedule
 key={day}
 day={day}
 date={dayData.date}
 slots={dayData.slots}
 onEditSlot={handleEditSlot}
 />
 ))}
 </div>
 )}
 </div>

 {/* Schedule Summary */}
 <Card>
 <CardHeader>
 <CardTitle className="text-xl font-semibold">Schedule Summary</CardTitle>
 </CardHeader>
 <CardContent>
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 <div className="text-center">
 <div className="p-4 bg-blue-50 rounded-lg mb-3">
 <Calendar className="h-8 w-8 text-blue-600 mx-auto" />
 </div>
 <h3 className="font-semibold text-gray-900">Working Hours</h3>
 <p className="text-2xl font-bold text-blue-600">9 AM - 3 PM</p>
 <p className="text-sm text-gray-600">Monday to Wednesday</p>
 </div>
 <div className="text-center">
 <div className="p-4 bg-green-50 rounded-lg mb-3">
 <User className="h-8 w-8 text-green-600 mx-auto" />
 </div>
 <h3 className="font-semibold text-gray-900">Patients/Day</h3>
 <p className="text-2xl font-bold text-green-600">8-12</p>
 <p className="text-sm text-gray-600">Average capacity</p>
 </div>
 <div className="text-center">
 <div className="p-4 bg-purple-50 rounded-lg mb-3">
 <Clock className="h-8 w-8 text-purple-600 mx-auto" />
 </div>
 <h3 className="font-semibold text-gray-900">Slot Duration</h3>
 <p className="text-2xl font-bold text-purple-600">30 min</p>
 <p className="text-sm text-gray-600">Per appointment</p>
 </div>
 </div>
 </CardContent>
 </Card>
 </div>
 )
}