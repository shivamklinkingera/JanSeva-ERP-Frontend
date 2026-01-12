'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TestTube, 
  Search, 
  Upload, 
  CheckCircle, 
  Clock,
  AlertCircle,
  User,
  Calendar,
  FileText,
  Microscope
} from 'lucide-react'

export default function LabTestsPage() {
  const [pendingTests] = useState([
    {
      id: 'LAB001',
      patient: 'Ramesh Kumar',
      age: 45,
      test: 'Complete Blood Count',
      doctor: 'Dr. Rajesh Kumar',
      ordered: '2024-12-25 09:00',
      priority: 'Normal',
      status: 'Sample Received',
      sampleType: 'Blood'
    },
    {
      id: 'LAB002',
      patient: 'Sunita Devi',
      age: 32,
      test: 'Lipid Profile',
      doctor: 'Dr. Priya Sharma',
      ordered: '2024-12-25 08:30',
      priority: 'Urgent',
      status: 'Processing',
      sampleType: 'Blood'
    },
    {
      id: 'LAB003',
      patient: 'Arjun Singh',
      age: 28,
      test: 'Liver Function Test',
      doctor: 'Dr. Anil Gupta',
      ordered: '2024-12-25 08:00',
      priority: 'Normal',
      status: 'Pending',
      sampleType: 'Blood'
    }
  ])

  const [completedTests] = useState([
    {
      id: 'LAB004',
      patient: 'Meera Sharma',
      age: 55,
      test: 'Blood Sugar',
      doctor: 'Dr. Rajesh Kumar',
      completed: '2024-12-24 16:30',
      result: 'Normal',
      status: 'Verified',
      values: { glucose: '95 mg/dL', range: '70-100 mg/dL' }
    },
    {
      id: 'LAB005',
      patient: 'Rajesh Gupta',
      age: 38,
      test: 'Urine Analysis',
      doctor: 'Dr. Meera Patel',
      completed: '2024-12-24 15:45',
      result: 'Abnormal',
      status: 'Sent to Doctor',
      values: { protein: 'Trace', glucose: 'Negative' }
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showUploadResult, setShowUploadResult] = useState(false)
  const [selectedTest, setSelectedTest] = useState(null)

  const filteredPendingTests = pendingTests.filter(test =>
    test.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.test.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredCompletedTests = completedTests.filter(test =>
    test.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.test.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleProcessTest = (test) => {
    alert(`Processing test ${test.id} - ${test.test}`)
  }

  const handleUploadResult = (test) => {
    setSelectedTest(test)
    setShowUploadResult(true)
  }

  const handleSaveResult = () => {
    alert(`Result uploaded for test ${selectedTest?.id}`)
    setShowUploadResult(false)
    setSelectedTest(null)
  }

  const handleVerifyResult = (test) => {
    alert(`Verifying result for test ${test.id}`)
  }

  const handleSendToDoctor = (test) => {
    alert(`Sending result to doctor for test ${test.id}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Lab Tests</h1>
          <p className="text-muted-foreground">Manage laboratory test orders and results</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search tests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-64"
          />
        </div>
      </div>

      {showUploadResult && selectedTest && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-blue-600" />
              Upload Test Result - {selectedTest.id}
            </CardTitle>
            <CardDescription>
              {selectedTest.test} for {selectedTest.patient}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="result">Test Result</Label>
                <Input id="result" placeholder="Enter test result" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="values">Values</Label>
                <Input id="values" placeholder="Enter specific values" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" placeholder="Additional notes or observations" rows={3} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="file">Upload Report File</Label>
              <Input id="file" type="file" accept=".pdf,.jpg,.png" />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSaveResult} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Upload className="h-4 w-4 mr-2" />
                Upload Result
              </Button>
              <Button variant="outline" onClick={() => setShowUploadResult(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending">Pending Tests ({filteredPendingTests.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed Tests ({filteredCompletedTests.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {filteredPendingTests.map((test) => (
              <Card key={test.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-100 rounded-lg">
                        <TestTube className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {test.id}
                          {test.priority === 'Urgent' && (
                            <AlertCircle className="h-4 w-4 text-red-500" />
                          )}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {test.patient} ({test.age}y)
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {test.ordered}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={test.priority === 'Urgent' ? 'destructive' : 'outline'}>
                        {test.priority}
                      </Badge>
                      <Badge variant={
                        test.status === 'Processing' ? 'default' : 
                        test.status === 'Sample Received' ? 'secondary' : 'outline'
                      } className={test.status === 'Processing' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : ''}>
                        {test.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">TEST</h4>
                      <p className="text-sm">{test.test}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">ORDERED BY</h4>
                      <p className="text-sm">{test.doctor}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">SAMPLE TYPE</h4>
                      <p className="text-sm">{test.sampleType}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">STATUS</h4>
                      <p className="text-sm">{test.status}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleProcessTest(test)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                      <Microscope className="h-4 w-4 mr-2" />
                      Process Test
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleUploadResult(test)}>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Result
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4">
            {filteredCompletedTests.map((test) => (
              <Card key={test.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{test.id}</CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {test.patient} ({test.age}y)
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {test.completed}
                          </span>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={test.result === 'Normal' ? 'default' : 'destructive'} 
                             className={test.result === 'Normal' ? 'bg-gradient-to-r from-green-600 to-emerald-600' : ''}>
                        {test.result}
                      </Badge>
                      <Badge variant={
                        test.status === 'Verified' ? 'default' : 
                        test.status === 'Sent to Doctor' ? 'secondary' : 'outline'
                      } className={test.status === 'Verified' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : ''}>
                        {test.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">TEST</h4>
                      <p className="text-sm">{test.test}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">ORDERED BY</h4>
                      <p className="text-sm">{test.doctor}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">TEST VALUES</h4>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      {Object.entries(test.values).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="capitalize">{key}:</span>
                          <span>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {test.status === 'Verified' && (
                      <Button size="sm" variant="outline" onClick={() => handleSendToDoctor(test)}>
                        <FileText className="h-4 w-4 mr-2" />
                        Send to Doctor
                      </Button>
                    )}
                    {test.status !== 'Verified' && (
                      <Button size="sm" onClick={() => handleVerifyResult(test)} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Verify Result
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      View Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}