'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  IndianRupee, 
  Search, 
  Plus, 
  Printer, 
  CreditCard,
  Receipt,
  Calendar,
  User,
  FileText,
  CheckCircle
} from 'lucide-react'

export default function BillingPage() {
  const [pendingBills] = useState([
    {
      id: 'BILL001',
      patient: 'Ramesh Kumar',
      date: '2024-12-25',
      services: [
        { name: 'Consultation - Dr. Rajesh Kumar', amount: 500 },
        { name: 'ECG Test', amount: 300 },
        { name: 'Blood Test - CBC', amount: 400 }
      ],
      total: 1200,
      paid: 0,
      status: 'Pending',
      insurance: 'None'
    },
    {
      id: 'BILL002',
      patient: 'Sunita Devi',
      date: '2024-12-25',
      services: [
        { name: 'Consultation - Dr. Priya Sharma', amount: 600 },
        { name: 'Vaccination', amount: 200 }
      ],
      total: 800,
      paid: 400,
      status: 'Partial',
      insurance: 'CGHS'
    },
    {
      id: 'BILL003',
      patient: 'Arjun Singh',
      date: '2024-12-24',
      services: [
        { name: 'Consultation - Dr. Anil Gupta', amount: 500 },
        { name: 'X-Ray Chest', amount: 600 },
        { name: 'Medicines', amount: 350 }
      ],
      total: 1450,
      paid: 0,
      status: 'Pending',
      insurance: 'ESI'
    }
  ])

  const [paidBills] = useState([
    {
      id: 'BILL004',
      patient: 'Meera Sharma',
      date: '2024-12-24',
      services: [
        { name: 'Consultation - Dr. Meera Patel', amount: 700 },
        { name: 'Ultrasound', amount: 800 }
      ],
      total: 1500,
      paid: 1500,
      status: 'Paid',
      paymentMethod: 'Card',
      paidDate: '2024-12-24'
    },
    {
      id: 'BILL005',
      patient: 'Rajesh Gupta',
      date: '2024-12-23',
      services: [
        { name: 'Consultation - Dr. Rajesh Kumar', amount: 500 },
        { name: 'Lab Tests', amount: 600 }
      ],
      total: 1100,
      paid: 1100,
      status: 'Paid',
      paymentMethod: 'Cash',
      paidDate: '2024-12-23'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showNewBill, setShowNewBill] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [selectedBill, setSelectedBill] = useState(null)

  const filteredPendingBills = pendingBills.filter(bill =>
    bill.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredPaidBills = paidBills.filter(bill =>
    bill.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleProcessPayment = (bill) => {
    setSelectedBill(bill)
    setShowPayment(true)
  }

  const handlePrintBill = (bill) => {
    alert(`Printing bill ${bill.id} for ${bill.patient}`)
  }

  const handleSavePayment = () => {
    alert(`Payment processed for bill ${selectedBill?.id}`)
    setShowPayment(false)
    setSelectedBill(null)
  }

  const handleNewBill = () => {
    setShowNewBill(true)
  }

  const handleSaveBill = () => {
    alert('New bill created successfully!')
    setShowNewBill(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Billing & Payments
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Manage patient bills and payment processing
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search bills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64 h-10"
              />
            </div>
            <Button onClick={handleNewBill} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-10">
              <Plus className="h-4 w-4 mr-2" />
              New Bill
            </Button>
          </div>
        </div>

        {/* Billing Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
              <IndianRupee className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹45,200</div>
              <p className="text-xs text-muted-foreground">+18% from yesterday</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Pending Amount</CardTitle>
              <FileText className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹18,500</div>
              <p className="text-xs text-muted-foreground">8 pending bills</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Bills Generated</CardTitle>
              <Receipt className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">Today</p>
            </CardContent>
          </Card>
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Forms */}
        {showNewBill && (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Plus className="h-5 w-5 text-green-600" />
                Create New Bill
              </CardTitle>
              <CardDescription className="text-sm">
                Generate a new bill for patient services
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Patient Name</label>
                  <Input placeholder="Enter patient name" className="h-10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date</label>
                  <Input type="date" className="h-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Services</label>
                <div className="space-y-2">
                  <div className="grid gap-2 md:grid-cols-3">
                    <Input placeholder="Service name" className="h-10" />
                    <Input placeholder="Amount" type="number" className="h-10" />
                    <Button variant="outline" size="sm" className="h-10">Add</Button>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Insurance</label>
                  <select className="w-full p-2 h-10 border rounded-md">
                    <option value="">No Insurance</option>
                    <option value="CGHS">CGHS</option>
                    <option value="ESI">ESI</option>
                    <option value="Private">Private Insurance</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Discount (%)</label>
                  <Input type="number" placeholder="0" className="h-10" />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleSaveBill} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 flex-1">
                  Create Bill
                </Button>
                <Button variant="outline" onClick={() => setShowNewBill(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {showPayment && selectedBill && (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <CreditCard className="h-5 w-5 text-blue-600" />
                Process Payment - {selectedBill.id}
              </CardTitle>
              <CardDescription className="text-sm">
                {selectedBill.patient} • Total: ₹{selectedBill.total} • Due: ₹{selectedBill.total - selectedBill.paid}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Amount</label>
                  <Input 
                    type="number" 
                    placeholder={`₹${selectedBill.total - selectedBill.paid}`}
                    defaultValue={selectedBill.total - selectedBill.paid}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Method</label>
                  <select className="w-full p-2 h-10 border rounded-md">
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Net Banking">Net Banking</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes</label>
                <Input placeholder="Payment notes (optional)" className="h-10" />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleSavePayment} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex-1">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Process Payment
                </Button>
                <Button variant="outline" onClick={() => setShowPayment(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 h-auto">
            <TabsTrigger value="pending" className="text-sm">Pending Bills ({filteredPendingBills.length})</TabsTrigger>
            <TabsTrigger value="paid" className="text-sm">Paid Bills ({filteredPaidBills.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <div className="grid gap-4">
              {filteredPendingBills.map((bill) => (
                <Card key={bill.id} className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-xl">
                          <IndianRupee className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="space-y-1">
                          <CardTitle className="text-lg md:text-xl">{bill.id}</CardTitle>
                          <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <span className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {bill.patient}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {bill.date}
                            </span>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={bill.status === 'Partial' ? 'secondary' : 'destructive'} 
                               className={bill.status === 'Partial' ? 'bg-gradient-to-r from-yellow-600 to-orange-600' : ''}>
                          {bill.status}
                        </Badge>
                        <div className="text-right">
                          <p className="text-lg font-bold">₹{bill.total}</p>
                          {bill.paid > 0 && (
                            <p className="text-sm text-muted-foreground">Paid: ₹{bill.paid}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Services</h4>
                      <div className="space-y-2">
                        {bill.services.map((service, index) => (
                          <div key={index} className="flex justify-between text-sm p-2 bg-slate-50 rounded">
                            <span>{service.name}</span>
                            <span className="font-medium">₹{service.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-4 border-t">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Insurance: {bill.insurance}</p>
                        <p className="text-sm font-medium">Due: ₹{bill.total - bill.paid}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button size="sm" onClick={() => handleProcessPayment(bill)} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex-1">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Pay
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handlePrintBill(bill)} className="flex-1">
                          <Printer className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="paid" className="space-y-4">
            <div className="grid gap-4">
              {filteredPaidBills.map((bill) => (
                <Card key={bill.id} className="bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-xl">
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="space-y-1">
                          <CardTitle className="text-lg md:text-xl">{bill.id}</CardTitle>
                          <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <span className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {bill.patient}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {bill.date}
                            </span>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="default" className="bg-gradient-to-r from-green-600 to-emerald-600">
                          {bill.status}
                        </Badge>
                        <div className="text-right">
                          <p className="text-lg font-bold">₹{bill.total}</p>
                          <p className="text-sm text-muted-foreground">{bill.paymentMethod}</p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Services</h4>
                      <div className="space-y-2">
                        {bill.services.map((service, index) => (
                          <div key={index} className="flex justify-between text-sm p-2 bg-slate-50 rounded">
                            <span>{service.name}</span>
                            <span className="font-medium">₹{service.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-4 border-t">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Paid on: {bill.paidDate}</p>
                        <p className="text-sm font-medium">Method: {bill.paymentMethod}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button size="sm" variant="outline" onClick={() => handlePrintBill(bill)} className="flex-1">
                          <Printer className="h-4 w-4 mr-2" />
                          Print Receipt
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}