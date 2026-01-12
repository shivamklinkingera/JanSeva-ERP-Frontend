'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Settings, Database, Mail, Bell, Shield, Server, Save, ArrowLeft } from 'lucide-react'

export default function SystemConfig() {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)
  const [maintenanceMode, setMaintenanceMode] = useState(false)
  const [autoBackup, setAutoBackup] = useState(true)
  const router = useRouter()

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold">System Configuration</h1>
            <p className="text-muted-foreground">Manage system-wide settings and configurations</p>
          </div>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="backup">Backup & Recovery</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  System Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">System Name</label>
                  <Input defaultValue="JanSeva Medical ERP" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Version</label>
                  <Input defaultValue="v2.1.0" className="mt-1" disabled />
                </div>
                <div>
                  <label className="text-sm font-medium">Environment</label>
                  <Input defaultValue="Production" className="mt-1" disabled />
                </div>
                <div>
                  <label className="text-sm font-medium">Time Zone</label>
                  <select className="w-full mt-1 px-3 py-2 border rounded-md">
                    <option>Asia/Kolkata (UTC+05:30)</option>
                    <option>UTC (UTC+00:00)</option>
                    <option>America/New_York (UTC-05:00)</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>System Health</span>
                  <span className="text-green-600 font-semibold">Healthy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Uptime</span>
                  <span className="font-semibold">99.9%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Active Users</span>
                  <span className="font-semibold">247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Database Size</span>
                  <span className="font-semibold">2.4 GB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Last Backup</span>
                  <span className="font-semibold">2 hours ago</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Database Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Database Host</label>
                  <Input defaultValue="localhost" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Database Port</label>
                  <Input defaultValue="5432" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Database Name</label>
                  <Input defaultValue="janseva_erp" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Connection Pool Size</label>
                  <Input defaultValue="20" className="mt-1" />
                </div>
              </div>
              <div className="pt-4">
                <Button variant="outline">Test Connection</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Email Notifications</h3>
                    <p className="text-sm text-muted-foreground">Send system alerts via email</p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">SMS Notifications</h3>
                    <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                  </div>
                  <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
                </div>
              </div>
              
              <div className="space-y-4 pt-4 border-t">
                <div>
                  <label className="text-sm font-medium">SMTP Server</label>
                  <Input defaultValue="smtp.gmail.com" className="mt-1" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">SMTP Port</label>
                    <Input defaultValue="587" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">From Email</label>
                    <Input defaultValue="noreply@janseva.com" className="mt-1" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Backup & Recovery
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Automatic Backup</h3>
                  <p className="text-sm text-muted-foreground">Enable scheduled automatic backups</p>
                </div>
                <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Backup Frequency</label>
                  <select className="w-full mt-1 px-3 py-2 border rounded-md">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Retention Period</label>
                  <select className="w-full mt-1 px-3 py-2 border rounded-md">
                    <option>30 days</option>
                    <option>90 days</option>
                    <option>1 year</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button>Create Backup Now</Button>
                <Button variant="outline">Restore from Backup</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="h-5 w-5 mr-2" />
                Maintenance Mode
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Enable Maintenance Mode</h3>
                  <p className="text-sm text-muted-foreground">Temporarily disable system access for maintenance</p>
                </div>
                <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
              </div>
              
              <div>
                <label className="text-sm font-medium">Maintenance Message</label>
                <textarea 
                  className="w-full mt-1 px-3 py-2 border rounded-md h-24"
                  defaultValue="System is currently under maintenance. Please try again later."
                />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Scheduled Start</label>
                  <Input type="datetime-local" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Scheduled End</label>
                  <Input type="datetime-local" className="mt-1" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}