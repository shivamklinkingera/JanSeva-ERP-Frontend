'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Server, Cpu, HardDrive, Wifi, Activity, RefreshCw } from 'lucide-react'

export default function SystemMonitorPage() {
  const systemStats = [
    { title: 'CPU Usage', value: '45%', status: 'Normal', icon: Cpu, color: 'text-blue-600' },
    { title: 'Memory Usage', value: '68%', status: 'Normal', icon: Server, color: 'text-green-600' },
    { title: 'Disk Usage', value: '72%', status: 'Warning', icon: HardDrive, color: 'text-orange-600' },
    { title: 'Network', value: '99.9%', status: 'Excellent', icon: Wifi, color: 'text-purple-600' }
  ]

  const services = [
    { name: 'Database Service', status: 'Running', uptime: '15 days', cpu: '12%', memory: '2.1GB' },
    { name: 'Web Server', status: 'Running', uptime: '15 days', cpu: '8%', memory: '1.5GB' },
    { name: 'API Service', status: 'Running', uptime: '15 days', cpu: '15%', memory: '1.8GB' },
    { name: 'Backup Service', status: 'Running', uptime: '15 days', cpu: '3%', memory: '512MB' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">System Monitor</h1>
          <p className="text-muted-foreground">Real-time system performance and health monitoring</p>
        </div>
        <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((stat, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <Badge variant={stat.status === 'Warning' ? 'secondary' : 'default'} 
                     className={stat.status === 'Warning' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}>
                {stat.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-green-600" />
            System Services
          </CardTitle>
          <CardDescription>Status and performance of critical system services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {services.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{service.name}</p>
                  <p className="text-sm text-muted-foreground">Uptime: {service.uptime}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm">
                    <span className="text-muted-foreground">CPU:</span> {service.cpu}
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Memory:</span> {service.memory}
                  </div>
                  <Badge variant="default" className="bg-gradient-to-r from-green-600 to-emerald-600">
                    {service.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}