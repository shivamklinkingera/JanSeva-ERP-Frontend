import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Building2 } from 'lucide-react'

export default function ClinicManagement({ clinics, onViewAll }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5 text-blue-600" />
          Clinic Management
        </CardTitle>
        <CardDescription>Monitor and manage all registered clinics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {clinics.map((clinic, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer gap-2">
              <div className="flex-1">
                <p className="font-medium">{clinic.name}</p>
                <p className="text-sm text-muted-foreground">{clinic.users} users • {clinic.contact}</p>
              </div>
              <Badge className="bg-gradient-to-r from-blue-600 to-indigo-600 w-fit">
                {clinic.status}
              </Badge>
            </div>
          ))}
        </div>
        <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" onClick={onViewAll}>
          View All Clinics
        </Button>
      </CardContent>
    </Card>
  )
}