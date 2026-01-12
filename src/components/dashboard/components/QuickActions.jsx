import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Shield, Database, BarChart3, Server, AlertTriangle } from 'lucide-react'

const quickActions = [
  { name: 'User Management', icon: Users, color: 'text-blue-600', hoverColor: 'hover:bg-blue-50 hover:border-blue-300' },
  { name: 'Security Center', icon: Shield, color: 'text-green-600', hoverColor: 'hover:bg-green-50 hover:border-green-300' },
  { name: 'Backup & Restore', icon: Database, color: 'text-purple-600', hoverColor: 'hover:bg-purple-50 hover:border-purple-300' },
  { name: 'Analytics', icon: BarChart3, color: 'text-indigo-600', hoverColor: 'hover:bg-indigo-50 hover:border-indigo-300' },
  { name: 'System Monitor', icon: Server, color: 'text-cyan-600', hoverColor: 'hover:bg-cyan-50 hover:border-cyan-300' },
  { name: 'Alerts & Logs', icon: AlertTriangle, color: 'text-orange-600', hoverColor: 'hover:bg-orange-50 hover:border-orange-300' }
]

export default function QuickActions({ onActionClick }) {
  return (
    <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-0 shadow-lg">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used administrative functions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, index) => (
            <Button 
              key={index}
              variant="outline" 
              className={`h-20 flex-col ${action.hoverColor} transition-all`} 
              onClick={() => onActionClick(action.name)}
            >
              <action.icon className={`h-6 w-6 mb-2 ${action.color}`} />
              <span className="text-xs text-center">{action.name}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}