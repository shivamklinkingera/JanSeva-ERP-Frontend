'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle, 
  TrendingDown,
  ShoppingCart,
  Truck,
  Calendar,
  BarChart3,
  Edit,
  Trash2
} from 'lucide-react'

export default function InventoryPage() {
  const [inventory] = useState([
    {
      id: 'INV001',
      name: 'Paracetamol 500mg',
      category: 'Medicines',
      currentStock: 150,
      minStock: 50,
      maxStock: 500,
      unit: 'Tablets',
      costPerUnit: 2.5,
      supplier: 'MedSupply Co.',
      expiryDate: '2025-06-15',
      status: 'In Stock'
    },
    {
      id: 'INV002',
      name: 'Disposable Syringes',
      category: 'Medical Supplies',
      currentStock: 25,
      minStock: 100,
      maxStock: 1000,
      unit: 'Pieces',
      costPerUnit: 5.0,
      supplier: 'HealthCare Supplies',
      expiryDate: '2026-12-31',
      status: 'Low Stock'
    },
    {
      id: 'INV003',
      name: 'Blood Pressure Monitor',
      category: 'Equipment',
      currentStock: 3,
      minStock: 2,
      maxStock: 10,
      unit: 'Units',
      costPerUnit: 2500,
      supplier: 'MedTech Solutions',
      expiryDate: 'N/A',
      status: 'In Stock'
    },
    {
      id: 'INV004',
      name: 'Amoxicillin 250mg',
      category: 'Medicines',
      currentStock: 0,
      minStock: 30,
      maxStock: 200,
      unit: 'Capsules',
      costPerUnit: 8.0,
      supplier: 'PharmaCorp',
      expiryDate: '2025-03-20',
      status: 'Out of Stock'
    },
    {
      id: 'INV005',
      name: 'Surgical Gloves',
      category: 'Medical Supplies',
      currentStock: 200,
      minStock: 100,
      maxStock: 1000,
      unit: 'Pairs',
      costPerUnit: 12.0,
      supplier: 'SafetyFirst Medical',
      expiryDate: '2027-01-15',
      status: 'In Stock'
    }
  ])

  const [orders] = useState([
    {
      id: 'ORD001',
      supplier: 'MedSupply Co.',
      items: 3,
      totalAmount: 15000,
      orderDate: '2024-12-20',
      expectedDate: '2024-12-28',
      status: 'Pending'
    },
    {
      id: 'ORD002',
      supplier: 'HealthCare Supplies',
      items: 2,
      totalAmount: 8500,
      orderDate: '2024-12-22',
      expectedDate: '2024-12-30',
      status: 'Shipped'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showAddItem, setShowAddItem] = useState(false)
  const [showNewOrder, setShowNewOrder] = useState(false)

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const lowStockItems = inventory.filter(item => item.currentStock <= item.minStock)
  const outOfStockItems = inventory.filter(item => item.currentStock === 0)
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0)

  const handleAddItem = () => {
    setShowAddItem(true)
  }

  const handleSaveItem = () => {
    alert('New inventory item added successfully!')
    setShowAddItem(false)
  }

  const handleEditItem = (item) => {
    alert(`Editing item: ${item.name}`)
  }

  const handleDeleteItem = (item) => {
    if (confirm(`Are you sure you want to delete ${item.name}?`)) {
      alert(`Item ${item.name} deleted`)
    }
  }

  const handleReorder = (item) => {
    alert(`Creating reorder for ${item.name}`)
  }

  const handleNewOrder = () => {
    setShowNewOrder(true)
  }

  const handleSaveOrder = () => {
    alert('New order created successfully!')
    setShowNewOrder(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Stock': return 'bg-gradient-to-r from-green-600 to-emerald-600'
      case 'Low Stock': return 'bg-gradient-to-r from-yellow-600 to-orange-600'
      case 'Out of Stock': return 'bg-gradient-to-r from-red-600 to-pink-600'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Inventory Management</h1>
          <p className="text-muted-foreground">Manage medical supplies, equipment, and medicines</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button variant="outline" onClick={handleNewOrder}>
            <ShoppingCart className="h-4 w-4 mr-2" />
            New Order
          </Button>
          <Button onClick={handleAddItem} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">In inventory</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground">Items need reorder</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outOfStockItems.length}</div>
            <p className="text-xs text-muted-foreground">Items unavailable</p>
          </CardContent>
        </Card>
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Current inventory value</p>
          </CardContent>
        </Card>
      </div>

      {showAddItem && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-purple-600" />
              Add New Inventory Item
            </CardTitle>
            <CardDescription>Enter details for new inventory item</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="itemName">Item Name</Label>
                <Input id="itemName" placeholder="Enter item name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select id="category" className="w-full p-2 border rounded-md">
                  <option value="">Select Category</option>
                  <option value="Medicines">Medicines</option>
                  <option value="Medical Supplies">Medical Supplies</option>
                  <option value="Equipment">Equipment</option>
                  <option value="Consumables">Consumables</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentStock">Current Stock</Label>
                <Input id="currentStock" type="number" placeholder="Enter current stock" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minStock">Minimum Stock</Label>
                <Input id="minStock" type="number" placeholder="Enter minimum stock level" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxStock">Maximum Stock</Label>
                <Input id="maxStock" type="number" placeholder="Enter maximum stock level" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Unit</Label>
                <Input id="unit" placeholder="e.g., Tablets, Pieces, Units" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="costPerUnit">Cost per Unit</Label>
                <Input id="costPerUnit" type="number" step="0.01" placeholder="Enter cost per unit" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Input id="supplier" placeholder="Enter supplier name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input id="expiryDate" type="date" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSaveItem} className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                Save Item
              </Button>
              <Button variant="outline" onClick={() => setShowAddItem(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {showNewOrder && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-blue-600" />
              Create New Order
            </CardTitle>
            <CardDescription>Create a new purchase order for inventory items</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="orderSupplier">Supplier</Label>
                <select id="orderSupplier" className="w-full p-2 border rounded-md">
                  <option value="">Select Supplier</option>
                  <option value="MedSupply Co.">MedSupply Co.</option>
                  <option value="HealthCare Supplies">HealthCare Supplies</option>
                  <option value="PharmaCorp">PharmaCorp</option>
                  <option value="MedTech Solutions">MedTech Solutions</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedDate">Expected Delivery</Label>
                <Input id="expectedDate" type="date" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Order Items</Label>
              <div className="space-y-2">
                <div className="grid gap-2 md:grid-cols-4">
                  <Input placeholder="Item name" />
                  <Input placeholder="Quantity" type="number" />
                  <Input placeholder="Unit price" type="number" step="0.01" />
                  <Button variant="outline" size="sm">Add Item</Button>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSaveOrder} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                Create Order
              </Button>
              <Button variant="outline" onClick={() => setShowNewOrder(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="inventory">Inventory Items</TabsTrigger>
          <TabsTrigger value="orders">Purchase Orders</TabsTrigger>
          <TabsTrigger value="alerts">Stock Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid gap-4">
            {filteredInventory.map((item) => (
              <Card key={item.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Package className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{item.name}</CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span>{item.category}</span>
                          <span>Supplier: {item.supplier}</span>
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => handleEditItem(item)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleDeleteItem(item)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">CURRENT STOCK</h4>
                      <p className="text-lg font-bold">{item.currentStock} {item.unit}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">MIN/MAX STOCK</h4>
                      <p className="text-sm">{item.minStock} / {item.maxStock} {item.unit}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">COST PER UNIT</h4>
                      <p className="text-sm">₹{item.costPerUnit}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">TOTAL VALUE</h4>
                      <p className="text-sm">₹{(item.currentStock * item.costPerUnit).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Expiry: {item.expiryDate === 'N/A' ? 'N/A' : item.expiryDate}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {item.currentStock <= item.minStock && (
                        <Button size="sm" onClick={() => handleReorder(item)} className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Reorder
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Usage History
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="grid gap-4">
            {orders.map((order) => (
              <Card key={order.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Truck className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{order.id}</CardTitle>
                        <CardDescription>{order.supplier}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={order.status === 'Shipped' ? 'default' : 'secondary'} 
                           className={order.status === 'Shipped' ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : ''}>
                      {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">ITEMS</h4>
                      <p className="text-sm">{order.items} items</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">TOTAL AMOUNT</h4>
                      <p className="text-sm">₹{order.totalAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">ORDER DATE</h4>
                      <p className="text-sm">{order.orderDate}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-1">EXPECTED DATE</h4>
                      <p className="text-sm">{order.expectedDate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Stock Alerts
              </CardTitle>
              <CardDescription>Items requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[...outOfStockItems, ...lowStockItems].map((item, index) => (
                  <div key={index} className="p-3 border rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Current: {item.currentStock} {item.unit} • Min: {item.minStock} {item.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className={item.currentStock === 0 ? 'bg-red-600' : 'bg-orange-600'}>
                        {item.currentStock === 0 ? 'Out of Stock' : 'Low Stock'}
                      </Badge>
                      <Button size="sm" onClick={() => handleReorder(item)}>
                        Reorder
                      </Button>
                    </div>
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