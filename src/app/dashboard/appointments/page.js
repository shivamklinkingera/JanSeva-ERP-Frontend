
'use client'

import { useEffect, useState } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './columns'
import { fetchApi } from '@/lib/api'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreateAppointmentDialog } from './create-appointment-dialog'

export default function AppointmentsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadAppointments() {
      setLoading(true)
      try {
        const appointments = await fetchApi('/appointments')
        setData(appointments)
      } catch (error) {
        console.error('Failed to load appointments', error)
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    loadAppointments()
  }, [])

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
            <CreateAppointmentDialog onAppointmentCreated={loadAppointments} />
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div>Loading appointments...</div>
                ) : (
                    <DataTable columns={columns} data={data} />
                )}
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
