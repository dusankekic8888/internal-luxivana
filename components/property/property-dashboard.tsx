"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Building2, DollarSign, TrendingUp, AlertTriangle, Users, Wrench, FileText } from "lucide-react"
import type { Property, RentalIncome, PropertyExpense, PropertyEvent } from "@/lib/property-types"

// Mock data for demonstration
const mockProperty: Property = {
  id: "prop-1",
  projectId: "proj-1",
  name: "Melbourne CBD Mixed-Use Development",
  address: "123 Collins Street, Melbourne VIC 3000",
  propertyType: "mixed_use",
  status: "operational",
  totalUnits: 120,
  totalArea: 15000,
  completionDate: new Date("2023-06-15"),
  purchasePrice: 45000000,
  currentValue: 52000000,
  totalRentalIncome: 4200000,
  totalExpenses: 1800000,
  netOperatingIncome: 2400000,
  occupancyRate: 92,
  propertyManagerId: "pm-1",
  managementFeeRate: 8,
  createdAt: new Date("2023-01-01"),
  updatedAt: new Date("2024-02-15"),
}

const mockRentalIncome: RentalIncome[] = [
  {
    id: "rent-1",
    propertyId: "prop-1",
    tenantName: "ABC Corporation",
    unitNumber: "G01-G03",
    amount: 15000,
    dueDate: new Date("2024-03-01"),
    receivedDate: new Date("2024-02-28"),
    status: "received",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "rent-2",
    propertyId: "prop-1",
    tenantName: "Smith Family",
    unitNumber: "1205",
    amount: 2800,
    dueDate: new Date("2024-03-01"),
    status: "pending",
    createdAt: new Date("2024-02-01"),
  },
]

const mockExpenses: PropertyExpense[] = [
  {
    id: "exp-1",
    propertyId: "prop-1",
    category: "maintenance",
    description: "Elevator maintenance - quarterly service",
    amount: 3500,
    expenseDate: new Date("2024-02-15"),
    vendor: "Otis Elevator Company",
    invoiceNumber: "INV-2024-0215",
    status: "paid",
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "exp-2",
    propertyId: "prop-1",
    category: "utilities",
    description: "Electricity - common areas",
    amount: 8200,
    expenseDate: new Date("2024-02-28"),
    vendor: "AGL Energy",
    invoiceNumber: "AGL-2024-02",
    status: "approved",
    createdAt: new Date("2024-02-25"),
  },
]

const mockEvents: PropertyEvent[] = [
  {
    id: "event-1",
    propertyId: "prop-1",
    type: "repair",
    title: "Roof leak in Unit 1508",
    description: "Water damage reported in bedroom ceiling, requires immediate attention",
    severity: "high",
    status: "in_progress",
    reportedDate: new Date("2024-02-20"),
    estimatedCost: 2500,
    assignedTo: "maintenance-team-1",
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "event-2",
    propertyId: "prop-1",
    type: "vacancy",
    title: "Unit 0805 - Tenant moved out",
    description: "3-bedroom apartment available for lease, requires cleaning and minor repairs",
    severity: "medium",
    status: "open",
    reportedDate: new Date("2024-02-18"),
    estimatedCost: 1200,
    createdAt: new Date("2024-02-18"),
  },
]

export function PropertyDashboard() {
  const [property] = useState<Property>(mockProperty)
  const [rentalIncome] = useState<RentalIncome[]>(mockRentalIncome)
  const [expenses] = useState<PropertyExpense[]>(mockExpenses)
  const [events] = useState<PropertyEvent[]>(mockEvents)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "bg-green-100 text-green-800"
      case "under_construction":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const currentMonthIncome = rentalIncome
    .filter((income) => income.status === "received")
    .reduce((sum, income) => sum + income.amount, 0)

  const currentMonthExpenses = expenses
    .filter((expense) => expense.status === "paid")
    .reduce((sum, expense) => sum + expense.amount, 0)

  const netCashFlow = currentMonthIncome - currentMonthExpenses

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-balance">{property.name}</h1>
            <p className="text-muted-foreground">{property.address}</p>
            <div className="flex gap-2">
              <Badge className={getStatusColor(property.status)}>
                {property.status.replace("_", " ").charAt(0).toUpperCase() + property.status.slice(1)}
              </Badge>
              <Badge variant="outline">{property.propertyType.replace("_", " ")}</Badge>
              <Badge variant="outline">{property.totalUnits} units</Badge>
            </div>
          </div>
          <Building2 className="h-12 w-12 text-muted-foreground" />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{property.occupancyRate}%</div>
            <Progress value={property.occupancyRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Cash Flow</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(netCashFlow)}</div>
            <p className="text-xs text-muted-foreground">Income - Expenses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Property Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(property.currentValue)}</div>
            <p className="text-xs text-muted-foreground">
              +{Math.round(((property.currentValue - property.purchasePrice) / property.purchasePrice) * 100)}% from
              purchase
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{events.filter((e) => e.status !== "resolved").length}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Information */}
      <Tabs defaultValue="income" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="income">Rental Income</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="events">Property Events</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="income" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Rental Income Tracking</CardTitle>
                  <CardDescription>Monitor rent collection and tenant payments</CardDescription>
                </div>
                <Button>Add Income Entry</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rentalIncome.map((income) => (
                  <div key={income.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{income.tenantName}</h4>
                        <Badge variant="outline">{income.unitNumber}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Due: {income.dueDate.toLocaleDateString()}
                        {income.receivedDate && ` • Received: ${income.receivedDate.toLocaleDateString()}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(income.amount)}</p>
                      <Badge
                        className={
                          income.status === "received"
                            ? "bg-green-100 text-green-800"
                            : income.status === "overdue"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {income.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Property Expenses</CardTitle>
                  <CardDescription>Track and manage property operating costs</CardDescription>
                </div>
                <Button>Add Expense</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenses.map((expense) => (
                  <div key={expense.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{expense.description}</h4>
                        <Badge variant="outline">{expense.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {expense.vendor} • {expense.expenseDate.toLocaleDateString()}
                        {expense.invoiceNumber && ` • ${expense.invoiceNumber}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(expense.amount)}</p>
                      <Badge
                        className={
                          expense.status === "paid"
                            ? "bg-green-100 text-green-800"
                            : expense.status === "approved"
                              ? "bg-blue-100 text-blue-800"
                              : expense.status === "rejected"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {expense.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Property Events</CardTitle>
                  <CardDescription>Track maintenance, vacancies, and property issues</CardDescription>
                </div>
                <Button>Report Event</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events.map((event) => (
                  <div key={event.id} className="flex items-start justify-between p-4 border rounded-lg">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{event.title}</h4>
                        <Badge className={getSeverityColor(event.severity)}>{event.severity}</Badge>
                        <Badge variant="outline">{event.type.replace("_", " ")}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground text-pretty">{event.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Reported: {event.reportedDate.toLocaleDateString()}</span>
                        {event.estimatedCost && <span>Est. Cost: {formatCurrency(event.estimatedCost)}</span>}
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge
                        className={
                          event.status === "resolved"
                            ? "bg-green-100 text-green-800"
                            : event.status === "in_progress"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {event.status.replace("_", " ")}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          Update
                        </Button>
                        <Button variant="outline" size="sm">
                          <Wrench className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Financial Reports</CardTitle>
                  <CardDescription>Generate and download property performance reports</CardDescription>
                </div>
                <Button>Generate Report</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Monthly Financial Statement", date: "February 2024", type: "Monthly" },
                  { name: "Quarterly Performance Report", date: "Q4 2023", type: "Quarterly" },
                  { name: "Annual Tax Report", date: "2023", type: "Annual" },
                  { name: "Investor Distribution Report", date: "February 2024", type: "Distribution" },
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <h4 className="font-semibold">{report.name}</h4>
                        <p className="text-sm text-muted-foreground">{report.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{report.type}</Badge>
                      <Button variant="outline" size="sm">
                        Download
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
