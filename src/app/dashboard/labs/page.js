
'use client'

import { useEffect, useState } from 'react'
import { DataTable } from '@/components/ui/data-table'
import { columns } from './columns'
import { fetchApi } from '@/lib/api'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload } from 'lucide-react'

export default function LabsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  // Need current user ID to fetch reports, or rely on backend to filter by 'me'
  // Backend route /labs/patient/:id takes ID. Ideally we have /labs/me or /labs which auto-filters.
  // For now, let's assume we fetch for a specific patient ID or all if doctor.
  // We'll use a placeholder 'all' or similar if the backend supports it, 
  // or fetch 'me' from auth context first. 
  // The backend route: router.get('/patient/:patient_id', ...)
  
  useEffect(() => {
    async function loadReports() {
      try {
        // Fetch logic needs improvement to get 'my' ID dynamically.
        // For demo, we might fail or list empty.
        // Let's assum user is patient with ID '...'
        // const reports = await fetchApi('/labs/patient/my-id') 
        // setData(reports)
      } catch (error) {
        console.error('Failed to load reports', error)
      } finally {
        setLoading(false)
      }
    }
    loadReports()
  }, [])

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Lab Reports</h1>
            <Button size="sm">
                <Upload className="mr-2 h-4 w-4" /> Upload Report
            </Button>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>My Reports</CardTitle>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div>Loading reports...</div>
                ) : (
                    <DataTable columns={columns} data={data} />
                )}
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
