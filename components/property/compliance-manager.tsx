"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  AlertTriangle,
  CheckCircle,
  Clock,
  Shield,
  FileText,
  Calendar,
  Bell,
  Settings,
  TrendingUp,
  Zap,
  Eye,
  Plus,
  X,
  AlertCircle
} from "lucide-react"
import type { 
  ComplianceItem, 
  ComplianceStatus, 
  ComplianceCategory, 
  PropertyAlert,
  AlertSeverity,
  AutomatedReminder,
  ReminderFrequency 
} from "@/lib/property-types"

interface ComplianceManagerProps {
  propertyId: string
  propertyName: string
}

export function ComplianceManager({ propertyId, propertyName }: ComplianceManagerProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [showReminderDialog, setShowReminderDialog] = useState(false)
  const [showAlertDialog, setShowAlertDialog] = useState(false)

  // Mock data - replace with actual API calls
  const complianceItems: ComplianceItem[] = [
    {
      id: "1",
      propertyId,
      category: "safety",
      title: "Fire Safety Inspection",
      description: "Annual fire safety inspection and certificate renewal",
      dueDate: new Date("2024-06-15"),
      status: "compliant",
      lastUpdated: new Date("2024-01-20"),
      responsiblePerson: "property.manager@email.com",
      priority: "high",
      documents: ["fire-safety-cert-2024.pdf"],
      cost: 450,
      vendor: "City Fire Department",
      notes: "Inspection completed successfully. Next due June 2025."
    },
    {
      id: "2",
      propertyId,
      category: "regulatory",
      title: "Business License Renewal",
      description: "Annual business license renewal for property operations",
      dueDate: new Date("2024-03-30"),
      status: "pending",
      lastUpdated: new Date("2024-02-01"),
      responsiblePerson: "property.manager@email.com",
      priority: "high",
      documents: [],
      cost: 200,
      vendor: "City Hall",
      notes: "Application submitted, waiting for approval."
    },
    {
      id: "3",
      propertyId,
      category: "environmental",
      title: "Water Quality Testing",
      description: "Quarterly water quality testing for residential units",
      dueDate: new Date("2024-04-01"),
      status: "overdue",
      lastUpdated: new Date("2023-12-15"),
      responsiblePerson: "maintenance@property.com",
      priority: "medium",
      documents: ["q4-2023-water-test.pdf"],
      cost: 150,
      vendor: "AquaTest Labs",
      notes: "Testing overdue - need to schedule immediately."
    },
    {
      id: "4",
      propertyId,
      category: "maintenance",
      title: "Elevator Annual Inspection",
      description: "State-required annual elevator safety inspection",
      dueDate: new Date("2024-08-15"),
      status: "compliant",
      lastUpdated: new Date("2023-08-10"),
      responsiblePerson: "maintenance@property.com",
      priority: "high",
      documents: ["elevator-inspection-2023.pdf"],
      cost: 800,
      vendor: "Metro Elevator Service",
      notes: "All safety systems functioning properly."
    }
  ]

  const alerts: PropertyAlert[] = [
    {
      id: "1",
      propertyId,
      type: "compliance",
      severity: "high",
      title: "Water Quality Testing Overdue",
      message: "Q1 2024 water quality testing is 5 days overdue. Immediate attention required.",
      createdAt: new Date("2024-04-06"),
      isRead: false,
      isResolved: false,
      relatedItemId: "3",
      actionRequired: true,
      dueDate: new Date("2024-04-10")
    },
    {
      id: "2", 
      propertyId,
      type: "maintenance",
      severity: "medium",
      title: "HVAC Filter Replacement Due",
      message: "Monthly HVAC filter replacement scheduled for April 15th",
      createdAt: new Date("2024-04-05"),
      isRead: true,
      isResolved: false,
      actionRequired: true,
      dueDate: new Date("2024-04-15")
    },
    {
      id: "3",
      propertyId,
      type: "financial",
      severity: "low",
      title: "Insurance Premium Payment Reminder",
      message: "Property insurance premium payment due in 30 days",
      createdAt: new Date("2024-04-01"),
      isRead: true,
      isResolved: false,
      actionRequired: false,
      dueDate: new Date("2024-05-01")
    }
  ]

  const automatedReminders: AutomatedReminder[] = [
    {
      id: "1",
      propertyId,
      title: "Monthly Financial Reports",
      description: "Generate and send monthly financial statements to investors",
      frequency: "monthly",
      isActive: true,
      nextTriggerDate: new Date("2024-05-01"),
      createdAt: new Date("2024-01-01"),
      recipientEmails: ["investors@property.com"],
      reminderDaysBefore: 3,
      templateId: "financial-report-template"
    },
    {
      id: "2", 
      propertyId,
      title: "Fire Safety Inspection Renewal",
      description: "Reminder to schedule annual fire safety inspection",
      frequency: "yearly",
      isActive: true,
      nextTriggerDate: new Date("2025-05-15"),
      createdAt: new Date("2024-01-01"),
      recipientEmails: ["property.manager@email.com"],
      reminderDaysBefore: 30,
      customData: { complianceItemId: "1" }
    },
    {
      id: "3",
      propertyId,
      title: "Quarterly Maintenance Review",
      description: "Review and update quarterly maintenance schedule",
      frequency: "quarterly", 
      isActive: true,
      nextTriggerDate: new Date("2024-07-01"),
      createdAt: new Date("2024-01-01"),
      recipientEmails: ["maintenance@property.com", "property.manager@email.com"],
      reminderDaysBefore: 7
    }
  ]

  const getStatusColor = (status: ComplianceStatus) => {
    switch (status) {
      case "compliant":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      case "not_applicable":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: AlertSeverity) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getComplianceScore = () => {
    const total = complianceItems.length
    const compliant = complianceItems.filter(item => item.status === "compliant").length
    return Math.round((compliant / total) * 100)
  }

  const resolveAlert = (alertId: string) => {
    console.log("Resolving alert:", alertId)
  }

  const markAlertAsRead = (alertId: string) => {
    console.log("Marking alert as read:", alertId) 
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Compliance & Alerts</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showReminderDialog} onOpenChange={setShowReminderDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Bell className="h-4 w-4 mr-2" />
                Add Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl">
              <DialogHeader>
                <DialogTitle>Create Automated Reminder</DialogTitle>
                <DialogDescription>
                  Set up automated reminders for compliance and maintenance tasks
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reminder-title">Reminder Title</Label>
                  <Input id="reminder-title" placeholder="e.g., Monthly Report Generation" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reminder-desc">Description</Label>
                  <Textarea id="reminder-desc" placeholder="Detailed description of the reminder..." rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="days-before">Remind Days Before</Label>
                    <Input id="days-before" type="number" placeholder="7" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipients">Recipients</Label>
                  <Input id="recipients" placeholder="email1@example.com, email2@example.com" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowReminderDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setShowReminderDialog(false)}>
                    Create Reminder
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Compliance Item
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Items</TabsTrigger>
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="reminders">Automated Reminders</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Compliance Score Dashboard */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-green-600">{getComplianceScore()}%</div>
                  <Progress value={getComplianceScore()} className="h-2" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {alerts.filter(alert => !alert.isResolved).length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Overdue Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {complianceItems.filter(item => item.status === "overdue").length}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Due This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">
                  {complianceItems.filter(item => {
                    const dueDate = new Date(item.dueDate)
                    const now = new Date()
                    return dueDate.getMonth() === now.getMonth() && dueDate.getFullYear() === now.getFullYear()
                  }).length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.filter(alert => !alert.isResolved).slice(0, 5).map((alert) => (
                  <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {alert.severity === "high" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {alert.severity === "medium" && <AlertCircle className="h-5 w-5 text-yellow-500" />}
                      {alert.severity === "low" && <Clock className="h-5 w-5 text-blue-500" />}
                      <div>
                        <h5 className="font-medium">{alert.title}</h5>
                        <p className="text-sm text-muted-foreground">{alert.message}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity}
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => resolveAlert(alert.id)}>
                        Resolve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Due Dates */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Due Dates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {complianceItems
                  .filter(item => item.status !== "overdue")
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .slice(0, 5)
                  .map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-blue-500" />
                        <div>
                          <h5 className="font-medium">{item.title}</h5>
                          <p className="text-sm text-muted-foreground">
                            Due: {new Date(item.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                        <Badge variant="outline" className={`${item.priority === 'high' ? 'border-red-200 text-red-800' : item.priority === 'medium' ? 'border-yellow-200 text-yellow-800' : 'border-blue-200 text-blue-800'}`}>
                          {item.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          {/* Filter and Sort Controls */}
          <div className="flex gap-4 items-center">
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="safety">Safety</SelectItem>
                <SelectItem value="regulatory">Regulatory</SelectItem>
                <SelectItem value="environmental">Environmental</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="compliant">Compliant</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Compliance Items List */}
          <div className="space-y-4">
            {complianceItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{item.title}</h4>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                        <Badge variant="outline" className={`${item.priority === 'high' ? 'border-red-200 text-red-800' : item.priority === 'medium' ? 'border-yellow-200 text-yellow-800' : 'border-blue-200 text-blue-800'}`}>
                          {item.priority} priority
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-4">{item.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Due Date:</span>
                          <p className="font-medium">{new Date(item.dueDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Category:</span>
                          <p className="font-medium capitalize">{item.category}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Cost:</span>
                          <p className="font-medium">${item.cost?.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Vendor:</span>
                          <p className="font-medium">{item.vendor}</p>
                        </div>
                      </div>

                      {item.notes && (
                        <div className="mt-4">
                          <span className="text-sm text-muted-foreground">Notes:</span>
                          <p className="text-sm mt-1 p-2 bg-muted rounded">{item.notes}</p>
                        </div>
                      )}

                      {item.documents && item.documents.length > 0 && (
                        <div className="mt-4">
                          <span className="text-sm text-muted-foreground">Documents:</span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {item.documents.map((doc, index) => (
                              <Badge key={index} variant="secondary" className="cursor-pointer">
                                <FileText className="h-3 w-3 mr-1" />
                                {doc}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm">
                        Update
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className={!alert.isRead ? "border-l-4 border-l-blue-500" : ""}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-full bg-muted">
                        {alert.severity === "high" && <AlertTriangle className="h-5 w-5 text-red-500" />}
                        {alert.severity === "medium" && <AlertCircle className="h-5 w-5 text-yellow-500" />}
                        {alert.severity === "low" && <Clock className="h-5 w-5 text-blue-500" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{alert.title}</h4>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                          {!alert.isRead && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700">
                              New
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-4">{alert.message}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Created: {alert.createdAt.toLocaleDateString()}</span>
                          {alert.dueDate && (
                            <span>Due: {alert.dueDate.toLocaleDateString()}</span>
                          )}
                          <span className="capitalize">{alert.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!alert.isRead && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => markAlertAsRead(alert.id)}
                        >
                          Mark Read
                        </Button>
                      )}
                      {!alert.isResolved && (
                        <Button 
                          size="sm"
                          onClick={() => resolveAlert(alert.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Resolve
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reminders" className="space-y-4">
          <div className="space-y-4">
            {automatedReminders.map((reminder) => (
              <Card key={reminder.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{reminder.title}</h4>
                        <Badge className={reminder.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                          {reminder.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {reminder.frequency}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-4">{reminder.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Next Trigger:</span>
                          <p className="font-medium">{reminder.nextTriggerDate.toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Remind Days Before:</span>
                          <p className="font-medium">{reminder.reminderDaysBefore} days</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Recipients:</span>
                          <p className="font-medium">{reminder.recipientEmails.length} recipient(s)</p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <span className="text-sm text-muted-foreground">Recipients:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {reminder.recipientEmails.map((email, index) => (
                            <Badge key={index} variant="secondary">
                              {email}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className={reminder.isActive ? "text-red-600 hover:text-red-700" : "text-green-600 hover:text-green-700"}
                      >
                        {reminder.isActive ? "Disable" : "Enable"}
                      </Button>
                      <Button size="sm" variant="outline">
                        Edit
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
  )
}