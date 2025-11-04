"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Building, 
  CheckSquare, 
  Users, 
  Calendar, 
  AlertTriangle, 
  Eye, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  FileText,
  Upload,
  Bell,
  Settings,
  CreditCard,
  BarChart3,
  PieChart,
  Activity
} from "lucide-react"
import { FinancialTracker } from "../property/financial-tracker"
import { FinancialPerformance } from "../property/financial-performance"
import { DocumentManager } from "../property/document-manager" 
import { ComplianceManager } from "../property/compliance-manager"
import { PropertySettings } from "../property/property-settings"
import type { User } from "@/lib/types"
import type { 
  PropertyManagerMetrics, 
  PropertyFinancialReport, 
  PropertyEvent, 
  PropertyExpense, 
  RentalIncome,
  ComplianceItem,
  PropertyAlert,
  MaintenanceRequest
} from "@/lib/property-types"

interface PropertyManagerDashboardProps {
  user: User
}

export function PropertyManagerDashboard({ user }: PropertyManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null)

  // Mock data - replace with actual API calls
  const metrics: PropertyManagerMetrics = {
    totalProperties: 6,
    totalUnits: 84,
    averageOccupancyRate: 88.5,
    totalMonthlyIncome: 125400,
    totalMonthlyExpenses: 34200,
    netCashFlow: 91200,
    maintenanceRequests: {
      open: 8,
      inProgress: 4,
      completed: 23
    },
    upcomingInspections: 3,
    overdueCompliance: 2,
    urgentAlerts: 3
  }

  const properties = [
    {
      id: "1",
      name: "Sunset Towers",
      address: "123 Harbor Blvd",
      units: 24,
      occupancy: 92,
      monthlyIncome: 48000,
      monthlyExpenses: 12000,
      status: "operational",
      nextInspection: "2024-02-15",
      complianceStatus: "compliant"
    },
    {
      id: "2",
      name: "Green Valley Residences",
      address: "456 Oak Street",
      units: 18,
      occupancy: 78,
      monthlyIncome: 32400,
      monthlyExpenses: 8900,
      status: "operational",
      nextInspection: "2024-02-20",
      complianceStatus: "needs_attention"
    },
    {
      id: "3",
      name: "Riverside Complex",
      address: "789 River Road",
      units: 42,
      occupancy: 95,
      monthlyIncome: 45000,
      monthlyExpenses: 13300,
      status: "operational",
      nextInspection: "2024-03-01",
      complianceStatus: "compliant"
    }
  ]

  const recentAlerts: PropertyAlert[] = [
    {
      id: "1",
      propertyId: "1",
      type: "maintenance",
      title: "Urgent Plumbing Issue - Unit 204",
      message: "Water leak reported, immediate attention required",
      severity: "critical",
      actionRequired: true,
      isRead: false,
      isResolved: false,
      createdAt: new Date(),
      dueDate: new Date("2024-02-10")
    },
    {
      id: "2",
      propertyId: "2", 
      type: "compliance",
      title: "Fire Safety Inspection Due",
      message: "Annual fire safety inspection due within 7 days",
      severity: "medium",
      actionRequired: true,
      isRead: false,
      isResolved: false,
      createdAt: new Date(),
      dueDate: new Date("2024-02-15")
    },
    {
      id: "3",
      propertyId: "1",
      type: "financial",
      title: "Late Rent Payment",
      message: "Unit 305 rent payment is 15 days overdue",
      severity: "high",
      actionRequired: true,
      isRead: true,
      isResolved: false,
      createdAt: new Date(),
      dueDate: new Date("2024-02-08")
    }
  ]

  const upcomingCompliance: ComplianceItem[] = [
    {
      id: "1",
      propertyId: "1",
      category: "safety",
      title: "Monthly Safety Inspection",
      description: "Routine safety inspection for common areas",
      dueDate: new Date("2024-02-15"),
      status: "pending",
      lastUpdated: new Date(),
      responsiblePerson: "property.manager@email.com",
      priority: "medium"
    },
    {
      id: "2", 
      propertyId: "2",
      category: "safety",
      title: "Fire Safety System Check", 
      description: "Quarterly fire safety system inspection",
      dueDate: new Date("2024-02-18"),
      status: "overdue",
      lastUpdated: new Date(),
      responsiblePerson: "inspector@safety.com",
      priority: "high"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "compliant":
        return "bg-green-100 text-green-800"
      case "in-progress":
      case "operational":
        return "bg-blue-100 text-blue-800"
      case "pending":
      case "needs_attention":
        return "bg-amber-100 text-amber-800"
      case "overdue":
      case "non_compliant":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500 text-white"
      case "warning":
        return "bg-amber-500 text-white"
      case "info":
        return "bg-blue-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Property Management Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.email}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Alerts ({metrics.urgentAlerts})
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Properties Managed</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalProperties}</div>
            <p className="text-xs text-muted-foreground">{metrics.totalUnits} total units</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Occupancy</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.averageOccupancyRate}%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.5% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Net Cash Flow</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.netCashFlow.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8.2% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Maintenance</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.maintenanceRequests.open}</div>
            <p className="text-xs text-muted-foreground">{metrics.maintenanceRequests.inProgress} in progress</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-9">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Properties Overview */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Properties Under Management</CardTitle>
                <CardDescription>Current portfolio performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {properties.map((property) => (
                  <div key={property.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{property.name}</h4>
                        <p className="text-sm text-muted-foreground">{property.address}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(property.status)}>
                          {property.status}
                        </Badge>
                        <Badge className={getStatusColor(property.complianceStatus)}>
                          {property.complianceStatus.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Occupancy: </span>
                        <span className="font-medium">{property.occupancy}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Units: </span>
                        <span className="font-medium">{property.units}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Monthly Income: </span>
                        <span className="font-medium">${property.monthlyIncome.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Monthly Expenses: </span>
                        <span className="font-medium">${property.monthlyExpenses.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Occupancy Rate</span>
                        <span>{property.occupancy}%</span>
                      </div>
                      <Progress value={property.occupancy} />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Next inspection: {new Date(property.nextInspection).toLocaleDateString()}
                      </span>
                      <Button size="sm" variant="outline" onClick={() => setSelectedProperty(property.id)}>
                        <Eye className="h-4 w-4 mr-2" />
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Urgent Alerts */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  Urgent Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="p-3 bg-white border border-red-200 rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h5 className="font-medium text-red-800">{alert.title}</h5>
                        <p className="text-sm text-red-700">{alert.message}</p>
                      </div>
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity}
                      </Badge>
                    </div>
                    {alert.actionRequired && (
                      <Button size="sm" variant="outline" className="w-full">
                        Take Action
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Compliance */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Compliance Items</CardTitle>
              <CardDescription>Items requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingCompliance.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h5 className="font-medium">{item.title}</h5>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {item.dueDate.toLocaleDateString()} • {item.responsiblePerson}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        {item.status === "overdue" ? "Complete Now" : "View Details"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Financial Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Financial Performance Summary</CardTitle>
                <CardDescription>Current month overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Monthly Income</span>
                    <span className="font-medium text-green-600">
                      ${metrics.totalMonthlyIncome.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Monthly Expenses</span>
                    <span className="font-medium text-red-600">
                      ${metrics.totalMonthlyExpenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t pt-2 flex justify-between items-center">
                    <span className="font-medium">Net Cash Flow</span>
                    <span className="font-bold text-green-600">
                      ${metrics.netCashFlow.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button className="w-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Detailed Analytics
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Financial Actions</CardTitle>
                <CardDescription>Common financial tasks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Expense Receipt
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Record Rental Payment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Financial Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Process Investor Distributions
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Financial Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Financial Activity</CardTitle>
              <CardDescription>Latest income and expenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Rent Collection - Sunset Towers</h5>
                    <p className="text-sm text-muted-foreground">Unit 102 • Received today</p>
                  </div>
                  <span className="font-medium text-green-600">+$2,400</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Maintenance Expense</h5>
                    <p className="text-sm text-muted-foreground">HVAC repair • Green Valley</p>
                  </div>
                  <span className="font-medium text-red-600">-$850</span>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Insurance Payment</h5>
                    <p className="text-sm text-muted-foreground">Monthly premium • All properties</p>
                  </div>
                  <span className="font-medium text-red-600">-$3,200</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          {/* Report Generation */}
          <Card>
            <CardHeader>
              <CardTitle>Generate Financial Reports</CardTitle>
              <CardDescription>Create reports for investors and stakeholders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="report-type">Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly Financial Statement</SelectItem>
                      <SelectItem value="quarterly">Quarterly Performance Report</SelectItem>
                      <SelectItem value="annual">Annual Report</SelectItem>
                      <SelectItem value="expense">Expense Analysis</SelectItem>
                      <SelectItem value="rental">Rental Income Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="property-select">Property</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Properties</SelectItem>
                      {properties.map((property) => (
                        <SelectItem key={property.id} value={property.id}>
                          {property.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">January 2024 Financial Statement</h5>
                    <p className="text-sm text-muted-foreground">All Properties • Generated 2 days ago</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">View</Button>
                    <Button size="sm" variant="outline">Download</Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Q4 2023 Performance Report</h5>
                    <p className="text-sm text-muted-foreground">Sunset Towers • Generated 1 week ago</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">View</Button>
                    <Button size="sm" variant="outline">Download</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {/* Payment Integration Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Integration</CardTitle>
              <CardDescription>Configure payment systems for rental distributions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium">Stripe Integration</h5>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Process payments and distributions via Stripe
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    Configure
                  </Button>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium">Bank Transfer</h5>
                    <Badge variant="outline">Inactive</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Direct bank transfers for distributions
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    Setup
                  </Button>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Automated Reminders */}
          <Card>
            <CardHeader>
              <CardTitle>Automated Reminders</CardTitle>
              <CardDescription>Configure compliance and reporting reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Monthly Financial Reports</h5>
                    <p className="text-sm text-muted-foreground">Remind to generate monthly statements</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Every 1st of month</span>
                    <Badge className="bg-green-100 text-green-800">On</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Inspection Reminders</h5>
                    <p className="text-sm text-muted-foreground">7 days before scheduled inspections</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">7 days before</span>
                    <Badge className="bg-green-100 text-green-800">On</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Rent Collection</h5>
                    <p className="text-sm text-muted-foreground">Overdue rent payment alerts</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">3 days after due</span>
                    <Badge variant="outline">Off</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <FinancialPerformance 
            propertyId="property-123" 
            propertyName="Downtown Residential Complex"
            propertyValue={6670000}
            totalUnits={20}
          />
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-6">
          {/* Maintenance Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Open Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{metrics.maintenanceRequests.open}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">In Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-amber-600">{metrics.maintenanceRequests.inProgress}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Completed This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{metrics.maintenanceRequests.completed}</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Maintenance Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Maintenance Requests</CardTitle>
              <CardDescription>Latest maintenance activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">HVAC System Repair</h5>
                    <p className="text-sm text-muted-foreground">Green Valley • Unit 304 • High Priority</p>
                    <p className="text-sm text-muted-foreground">Reported 2 hours ago</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-red-100 text-red-800">Urgent</Badge>
                    <Button size="sm">Assign</Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h5 className="font-medium">Leak in Common Area</h5>
                    <p className="text-sm text-muted-foreground">Sunset Towers • Lobby • Medium Priority</p>
                    <p className="text-sm text-muted-foreground">In progress • Est. completion: Tomorrow</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                    <Button size="sm" variant="outline">Update</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          {/* Compliance Overview */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Compliant</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">4</div>
                <p className="text-sm text-muted-foreground">Properties</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Need Attention</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-amber-600">2</div>
                <p className="text-sm text-muted-foreground">Properties</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Overdue Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">{metrics.overdueCompliance}</div>
                <p className="text-sm text-muted-foreground">Require immediate action</p>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Calendar</CardTitle>
              <CardDescription>Upcoming inspections and requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingCompliance.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h5 className="font-medium">{item.title}</h5>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {item.dueDate.toLocaleDateString()} • Responsible: {item.responsiblePerson}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                      <Button size="sm" variant={item.status === "overdue" ? "default" : "outline"}>
                        {item.status === "overdue" ? "Complete Now" : "View"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <DocumentManager propertyId="property-123" propertyName="Downtown Residential Complex" />
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <ComplianceManager propertyId="property-123" propertyName="Downtown Residential Complex" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
