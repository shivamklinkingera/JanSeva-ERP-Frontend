
'use client'

import { useEffect, useState } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './columns'
import { fetchApi } from '@/lib/api'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function DoctorsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDoctors() {
      try {
        const doctors = await fetchApi('/clinics/doctors')
        setData(doctors)
      } catch (error) {
        console.error('Failed to load doctors', error)
      } finally {
        setLoading(false)
      }
    }
    loadDoctors()
  }, [])

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Doctors</h1>
            {/* Contextually show Add Doctor only for Admins - Backend handles auth, but UI should check role */}
            {/* For now, visible but backend will block if unauthorized */}
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Clinic Doctors</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div>Loading doctors...</div>
                ) : (
                    <DataTable columns={columns} data={data} />
                )}
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
