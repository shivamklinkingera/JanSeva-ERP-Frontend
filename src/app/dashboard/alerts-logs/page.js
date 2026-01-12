'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertTriangle, Eye, Download, Search, Filter } from 'lucide-react'
import { useState } from 'react'

export default function AlertsLogsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const alerts = [
    { id: 'ALT001', type: 'Security', message: 'Multiple failed login attempts detected', severity: 'High', time: '2 min ago' },
    { id: 'ALT002', type: 'System', message: 'Disk usage above 80%', severity: 'Medium', time: '15 min ago' },
    { id: 'ALT003', type: 'Database', message: 'Slow query detected', severity: 'Low', time: '1 hour ago' },
    { id: 'ALT004', type: 'Network', message: 'High network latency', severity: 'Medium', time: '2 hours ago' }
  ]

  const logs = [
    { timestamp: '2024-12-25 10:30:15', level: 'INFO', service: 'Auth Service', message: 'User login successful: dr.sharma@clinic.com' },
    { timestamp: '2024-12-25 10:29:45', level: 'ERROR', service: 'Database', message: 'Connection timeout after 30 seconds' },
    { timestamp: '2024-12-25 10:28:30', level: 'WARN', service: 'API Gateway', message: 'Rate limit exceeded for IP 192.168.1.100' },
    { timestamp: '2024-12-25 10:27:12', level: 'INFO', service: 'Backup Service', message: 'Daily backup completed successfully' }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Alerts & Logs</h1>
          <p className="text-muted-foreground">System alerts, audit logs, and monitoring data</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alerts.length}</div>
            <p className="text-xs text-muted-foreground">Requiring attention</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{alerts.filter(a => a.severity === 'High').length}</div>
            <p className="text-xs text-muted-foreground">Critical alerts</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Log Entries</CardTitle>
            <Eye className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">Today</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="alerts">System Alerts</TabsTrigger>
          <TabsTrigger value="logs">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Active System Alerts</CardTitle>
              <CardDescription>Current system alerts and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={`h-4 w-4 ${
                          alert.severity === 'High' ? 'text-red-500' : 
                          alert.severity === 'Medium' ? 'text-yellow-500' : 'text-blue-500'
                        }`} />
                        <span className="font-medium">{alert.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          alert.severity === 'High' ? 'destructive' : 
                          alert.severity === 'Medium' ? 'secondary' : 'outline'
                        }>
                          {alert.severity}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{alert.time}</span>
                      </div>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline">Acknowledge</Button>
                      <Button size="sm" variant="outline">Investigate</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle>System Audit Logs</CardTitle>
              <CardDescription>Detailed system activity and audit trail</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div key={index} className="p-3 border rounded-lg font-mono text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">{log.timestamp}</span>
                      <Badge variant={
                        log.level === 'ERROR' ? 'destructive' : 
                        log.level === 'WARN' ? 'secondary' : 'outline'
                      } className="text-xs">
                        {log.level}
                      </Badge>
                      <span className="text-blue-600">{log.service}</span>
                    </div>
                    <p className="mt-1">{log.message}</p>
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