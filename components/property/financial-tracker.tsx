"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  DollarSign, 
  Plus, 
  Upload, 
  Calendar, 
  Receipt, 
  TrendingUp,
  TrendingDown,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react"
import type { RentalIncome, PropertyExpense, ExpenseCategory } from "@/lib/property-types"

interface FinancialTrackerProps {
  propertyId: string
  propertyName: string
}

export function FinancialTracker({ propertyId, propertyName }: FinancialTrackerProps) {
  const [activeTab, setActiveTab] = useState("income")
  const [showIncomeDialog, setShowIncomeDialog] = useState(false)
  const [showExpenseDialog, setShowExpenseDialog] = useState(false)

  // Mock data - replace with actual API calls
  const rentalIncome: RentalIncome[] = [
    {
      id: "1",
      propertyId,
      tenantName: "John Smith",
      unitNumber: "102",
      amount: 2400,
      dueDate: new Date("2024-02-01"),
      receivedDate: new Date("2024-02-01"),
      status: "received",
      recurringIncome: true,
      createdAt: new Date(),
    },
    {
      id: "2", 
      propertyId,
      tenantName: "Sarah Johnson",
      unitNumber: "205",
      amount: 2600,
      dueDate: new Date("2024-02-01"),
      status: "overdue",
      recurringIncome: true,
      createdAt: new Date(),
    },
    {
      id: "3",
      propertyId,
      tenantName: "Mike Wilson",
      unitNumber: "304",
      amount: 2200,
      dueDate: new Date("2024-02-01"),
      receivedDate: new Date("2024-01-30"),
      status: "received",
      recurringIncome: true,
      createdAt: new Date(),
    }
  ]

  const propertyExpenses: PropertyExpense[] = [
    {
      id: "1",
      propertyId,
      category: "maintenance",
      description: "HVAC system repair",
      amount: 850,
      expenseDate: new Date("2024-01-28"),
      vendor: "AC Pro Services",
      invoiceNumber: "INV-2024-001",
      status: "paid",
      isCapitalExpense: false,
      taxDeductible: true,
      recurringExpense: false,
      createdAt: new Date(),
    },
    {
      id: "2",
      propertyId, 
      category: "utilities",
      description: "Monthly electricity bill",
      amount: 450,
      expenseDate: new Date("2024-02-01"),
      vendor: "Electric Company",
      status: "pending",
      isCapitalExpense: false,
      taxDeductible: true,
      recurringExpense: true,
      nextDueDate: new Date("2024-03-01"),
      createdAt: new Date(),
    },
    {
      id: "3",
      propertyId,
      category: "insurance",
      description: "Property insurance premium",
      amount: 1200,
      expenseDate: new Date("2024-02-01"),
      vendor: "InsureCorp",
      status: "approved",
      isCapitalExpense: false,
      taxDeductible: true,
      recurringExpense: true,
      createdAt: new Date(),
    }
  ]

  const calculateTotalIncome = () => {
    return rentalIncome
      .filter(income => income.status === "received")
      .reduce((total, income) => total + income.amount, 0)
  }

  const calculateTotalExpenses = () => {
    return propertyExpenses
      .filter(expense => expense.status === "paid")
      .reduce((total, expense) => total + expense.amount, 0)
  }

  const calculateNetCashFlow = () => {
    return calculateTotalIncome() - calculateTotalExpenses()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "received":
      case "paid":
      case "approved":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "overdue":
      case "rejected":
        return "bg-red-100 text-red-800"
      case "partial":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "received":
      case "paid":
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "overdue":
      case "rejected":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Financial Tracking</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showIncomeDialog} onOpenChange={setShowIncomeDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Record Income
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Rental Income</DialogTitle>
                <DialogDescription>Add a new rental income entry</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tenant-name">Tenant Name</Label>
                    <Input id="tenant-name" placeholder="Enter tenant name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit-number">Unit Number</Label>
                    <Input id="unit-number" placeholder="e.g., 102" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input id="amount" type="number" placeholder="2400" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="due-date">Due Date</Label>
                    <Input id="due-date" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="received">Received</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                      <SelectItem value="partial">Partial Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea id="notes" placeholder="Additional notes..." />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowIncomeDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowIncomeDialog(false)}>
                    Save Income
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={showExpenseDialog} onOpenChange={setShowExpenseDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Record Expense
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Property Expense</DialogTitle>
                <DialogDescription>Add a new expense entry</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="utilities">Utilities</SelectItem>
                        <SelectItem value="insurance">Insurance</SelectItem>
                        <SelectItem value="management_fees">Management Fees</SelectItem>
                        <SelectItem value="repairs">Repairs</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="property_taxes">Property Taxes</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-amount">Amount ($)</Label>
                    <Input id="expense-amount" type="number" placeholder="850" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" placeholder="e.g., HVAC system repair" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor/Supplier</Label>
                    <Input id="vendor" placeholder="e.g., AC Pro Services" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-date">Expense Date</Label>
                    <Input id="expense-date" type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invoice-number">Invoice Number</Label>
                    <Input id="invoice-number" placeholder="INV-2024-001" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-status">Status</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receipt">Receipt/Invoice</Label>
                  <div className="flex items-center gap-2">
                    <Input id="receipt" type="file" accept=".pdf,.jpg,.png" />
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowExpenseDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowExpenseDialog(false)}>
                    Save Expense
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${calculateTotalIncome().toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              ${calculateTotalExpenses().toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Cash Flow</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${calculateNetCashFlow() >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${calculateNetCashFlow().toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="income">Rental Income</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="income" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rental Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rentalIncome.map((income) => (
                  <div key={income.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(income.status)}
                      <div>
                        <h5 className="font-medium">
                          {income.tenantName} - Unit {income.unitNumber}
                        </h5>
                        <p className="text-sm text-muted-foreground">
                          Due: {income.dueDate.toLocaleDateString()}
                          {income.receivedDate && ` • Received: ${income.receivedDate.toLocaleDateString()}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium">${income.amount.toLocaleString()}</span>
                      <Badge className={getStatusColor(income.status)}>
                        {income.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Property Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {propertyExpenses.map((expense) => (
                  <div key={expense.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(expense.status)}
                      <div>
                        <h5 className="font-medium">{expense.description}</h5>
                        <p className="text-sm text-muted-foreground">
                          {expense.category.replace('_', ' ')} • {expense.vendor}
                          {expense.invoiceNumber && ` • ${expense.invoiceNumber}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Date: {expense.expenseDate.toLocaleDateString()}
                          {expense.taxDeductible && " • Tax Deductible"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium">${expense.amount.toLocaleString()}</span>
                      <Badge className={getStatusColor(expense.status)}>
                        {expense.status}
                      </Badge>
                      {expense.receiptUrl && (
                        <Button size="sm" variant="outline">
                          <Receipt className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Generate Reports</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Create financial statements for investors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Monthly Income Statement
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Expense Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Cash Flow Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Tax Deduction Summary
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardTitle className="text-sm font-normal text-muted-foreground">
                  Current month categories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maintenance</span>
                    <span className="font-medium">$850</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Utilities</span>
                    <span className="font-medium">$450</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Insurance</span>
                    <span className="font-medium">$1,200</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between items-center font-medium">
                    <span>Total</span>
                    <span>${calculateTotalExpenses().toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}