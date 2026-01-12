
'use client'

import { useEffect, useState } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './columns'
import { fetchApi } from '@/lib/api'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

import { CreatePatientDialog } from './create-patient-dialog'

export default function PatientsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadPatients() {
      setLoading(true)
      try {
        const patients = await fetchApi('/patients')
        setData(patients)
      } catch (error) {
        console.error('Failed to load patients', error)
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    loadPatients()
  }, [])

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Patients</h1>
            <CreatePatientDialog onPatientCreated={loadPatients} />
        </div>
        <Card>
            <CardHeader>
                <CardTitle>All Patients</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div>Loading patients...</div>
                ) : (
                    <DataTable columns={columns} data={data} />
                )}
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
