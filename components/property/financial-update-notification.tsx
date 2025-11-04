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
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { 
  Send, 
  Users, 
  Bell, 
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Smartphone,
  Building,
  Target,
  BarChart3,
  FileText,
  Zap,
  Settings
} from "lucide-react"

interface FinancialUpdateNotificationProps {
  propertyId: string
  propertyName: string
}

export function FinancialUpdateNotification({ propertyId, propertyName }: FinancialUpdateNotificationProps) {
  const [activeTab, setActiveTab] = useState("update")
  const [showUpdateDialog, setShowUpdateDialog] = useState(false)
  const [autoNotifyEnabled, setAutoNotifyEnabled] = useState(true)
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null)

  // Mock stakeholder data
  const stakeholders = [
    { id: "1", name: "Primary Investors", email: "investors@property.com", type: "investors", count: 12, autoNotify: true },
    { id: "2", name: "Development Team", email: "developers@property.com", type: "developers", count: 5, autoNotify: true },
    { id: "3", name: "Property Management", email: "management@property.com", type: "managers", count: 3, autoNotify: true },
    { id: "4", name: "Board Members", email: "board@property.com", type: "board", count: 7, autoNotify: false }
  ]

  // Mock recent updates
  const recentUpdates = [
    {
      id: "1",
      metric: "Monthly Cash Flow",
      oldValue: 27100,
      newValue: 28000,
      change: 3.3,
      updatedAt: new Date("2024-02-05T10:30:00"),
      updatedBy: "property.manager@email.com",
      notificationsSent: 12,
      reason: "Increased rent collection and reduced maintenance costs"
    },
    {
      id: "2", 
      metric: "Net Operating Income",
      oldValue: 35100,
      newValue: 36000,
      change: 2.6,
      updatedAt: new Date("2024-02-03T14:15:00"),
      updatedBy: "property.manager@email.com", 
      notificationsSent: 17,
      reason: "Lower utility expenses and improved operational efficiency"
    },
    {
      id: "3",
      metric: "Occupancy Rate", 
      oldValue: 93.7,
      newValue: 95.8,
      change: 2.1,
      updatedAt: new Date("2024-02-01T09:20:00"),
      updatedBy: "leasing.manager@email.com",
      notificationsSent: 12,
      reason: "Two new leases signed, zero move-outs this month"
    }
  ]

  // Mock notification templates
  const notificationTemplates = {
    cash_flow: {
      subject: "Cash Flow Update - {propertyName}",
      emailTemplate: "Dear Stakeholder,\n\nWe're pleased to inform you of an update to the financial performance of {propertyName}.\n\nMonthly Cash Flow: {newValue} ({change}% from previous period)\nPrevious: {oldValue}\n\nReason: {reason}\n\nThis update reflects our ongoing commitment to maximizing property performance and returns.\n\nBest regards,\nProperty Management Team",
      smsTemplate: "{propertyName} Cash Flow Update: {newValue} ({change}%) - {reason}"
    },
    occupancy: {
      subject: "Occupancy Rate Update - {{propertyName}}",
      emailTemplate: `
        Dear Stakeholder,
        
        Occupancy Update for {{propertyName}}:
        
        Current Occupancy Rate: {{newValue}}% ({{change > 0 ? '+' : ''}}{{change}}% change)
        Previous Rate: {{oldValue}}%
        
        Details: {{reason}}
        
        We continue to focus on maintaining high occupancy through excellent tenant service and competitive positioning.
        
        Best regards,
        Property Management Team
      `,
      smsTemplate: "{{propertyName}} Occupancy: {{newValue}}% ({{change > 0 ? '+' : ''}}{{change}}%) - {{reason}}"
    }
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600"
    if (change < 0) return "text-red-600"
    return "text-gray-600"
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-500" />
    return <TrendingUp className="h-4 w-4 text-gray-500" />
  }

  const updateMetric = (metric: string) => {
    setSelectedMetric(metric)
    setShowUpdateDialog(true)
  }

  const sendInstantUpdate = (updateId: string) => {
    console.log("Sending instant update:", updateId)
    // Implementation for sending immediate notifications
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Financial Status Updates</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Notification Settings
          </Button>
          <Button onClick={() => setShowUpdateDialog(true)}>
            <Send className="h-4 w-4 mr-2" />
            Send Update
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="update">Quick Update</TabsTrigger>
          <TabsTrigger value="stakeholders">Stakeholders</TabsTrigger>
          <TabsTrigger value="history">Update History</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="update" className="space-y-6">
          {/* Quick Metric Updates */}
          <Card>
            <CardHeader>
              <CardTitle>Update Key Financial Metrics</CardTitle>
              <div className="flex items-center space-x-2">
                <Switch 
                  checked={autoNotifyEnabled}
                  onCheckedChange={setAutoNotifyEnabled}
                />
                <Label className="text-sm">Auto-notify stakeholders on update</Label>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => updateMetric('cash_flow')}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      <Button size="sm" variant="ghost">Update</Button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Monthly Cash Flow</p>
                      <p className="text-2xl font-bold">$28,000</p>
                      <div className="flex items-center gap-1 text-xs text-green-600">
                        <TrendingUp className="h-3 w-3" />
                        +3.3% from last month
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => updateMetric('noi')}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      <Button size="sm" variant="ghost">Update</Button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Net Operating Income</p>
                      <p className="text-2xl font-bold">$36,000</p>
                      <div className="flex items-center gap-1 text-xs text-blue-600">
                        <TrendingUp className="h-3 w-3" />
                        +2.6% from last month
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => updateMetric('occupancy')}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Building className="h-5 w-5 text-purple-500" />
                      <Button size="sm" variant="ghost">Update</Button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Occupancy Rate</p>
                      <p className="text-2xl font-bold">95.8%</p>
                      <div className="flex items-center gap-1 text-xs text-purple-600">
                        <TrendingUp className="h-3 w-3" />
                        +2.1% from last month
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => updateMetric('rental_yield')}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      <Button size="sm" variant="ghost">Update</Button>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Rental Yield</p>
                      <p className="text-2xl font-bold">8.64%</p>
                      <div className="flex items-center gap-1 text-xs text-orange-600">
                        <TrendingUp className="h-3 w-3" />
                        Above market avg
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Performance Summary for Stakeholders */}
          <Card>
            <CardHeader>
              <CardTitle>Current Performance Summary</CardTitle>
              <p className="text-sm text-muted-foreground">Ready to share with stakeholders</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h5 className="font-medium">Key Metrics</h5>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-medium">Monthly Cash Flow</span>
                      <span className="font-bold text-green-600">$28,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium">Net Operating Income</span>
                      <span className="font-bold text-blue-600">$36,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-medium">Occupancy Rate</span>
                      <span className="font-bold text-purple-600">95.8%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-medium">Performance Highlights</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Cash flow increased 3.3% month-over-month</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <CheckCircle className="h-4 w-4 text-blue-500" />
                      <span>Occupancy rate above 95% target</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-purple-50 rounded">
                      <CheckCircle className="h-4 w-4 text-purple-500" />
                      <span>Operating expenses under control</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-orange-50 rounded">
                      <Target className="h-4 w-4 text-orange-500" />
                      <span>Rental yield exceeds market average</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()} by Property Manager
                </p>
                <Button>
                  <Send className="h-4 w-4 mr-2" />
                  Send to All Stakeholders
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Automated Notifications Status */}
          <Card>
            <CardHeader>
              <CardTitle>Automated Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="font-medium">Significant Change Alerts</p>
                      <p className="text-sm text-muted-foreground">Notify when metrics change &gt;5%</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium">Monthly Performance Reports</p>
                      <p className="text-sm text-muted-foreground">Automated monthly summaries</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <div>
                      <p className="font-medium">Performance Decline Warnings</p>
                      <p className="text-sm text-muted-foreground">Alert if metrics decline for 2+ periods</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stakeholders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stakeholder Groups</CardTitle>
              <p className="text-sm text-muted-foreground">Manage who receives financial updates</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stakeholders.map((group) => (
                  <div key={group.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h5 className="font-medium">{group.name}</h5>
                        <p className="text-sm text-muted-foreground">
                          {group.count} members • {group.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center space-x-2">
                        <Switch checked={group.autoNotify} />
                        <Label className="text-sm">Auto-notify</Label>
                      </div>
                      <Button size="sm" variant="outline">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <Separator className="my-4" />
              
              <Button variant="outline" className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Add Stakeholder Group
              </Button>
            </CardContent>
          </Card>

          {/* Notification Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h5 className="font-medium">Delivery Methods</h5>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span className="text-sm">Email Notifications</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4" />
                        <span className="text-sm">SMS for Critical Updates</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4" />
                        <span className="text-sm">In-App Notifications</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h5 className="font-medium">Update Frequency</h5>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <Label htmlFor="update-frequency" className="text-sm">Default Frequency</Label>
                      <Select defaultValue="immediate">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="daily">Daily Digest</SelectItem>
                          <SelectItem value="weekly">Weekly Summary</SelectItem>
                          <SelectItem value="monthly">Monthly Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Financial Updates</CardTitle>
              <p className="text-sm text-muted-foreground">Track all financial status updates and notifications sent</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUpdates.map((update) => (
                  <div key={update.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getChangeIcon(update.change)}
                        <div>
                          <h5 className="font-medium">{update.metric}</h5>
                          <p className="text-sm text-muted-foreground">
                            Updated {update.updatedAt.toLocaleDateString()} at {update.updatedAt.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {update.notificationsSent} notified
                      </Badge>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-3 mb-3">
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <p className="text-sm text-muted-foreground">Previous</p>
                        <p className="font-bold">{update.metric.includes('Rate') ? `${update.oldValue}%` : `$${update.oldValue.toLocaleString()}`}</p>
                      </div>
                      <div className="text-center p-2 bg-blue-50 rounded">
                        <p className="text-sm text-muted-foreground">Current</p>
                        <p className="font-bold text-blue-600">{update.metric.includes('Rate') ? `${update.newValue}%` : `$${update.newValue.toLocaleString()}`}</p>
                      </div>
                      <div className="text-center p-2 bg-green-50 rounded">
                        <p className="text-sm text-muted-foreground">Change</p>
                        <p className={`font-bold ${getChangeColor(update.change)}`}>
                          {update.change > 0 ? '+' : ''}{update.change}%
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-muted/50 rounded p-3 mb-3">
                      <p className="text-sm"><strong>Reason:</strong> {update.reason}</p>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs text-muted-foreground">
                      <span>Updated by {update.updatedBy}</span>
                      <Button size="sm" variant="outline" onClick={() => sendInstantUpdate(update.id)}>
                        <Send className="h-3 w-3 mr-1" />
                        Send Again
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Templates</CardTitle>
              <p className="text-sm text-muted-foreground">Customize how updates are communicated</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium">Cash Flow Update Template</h5>
                    <Button size="sm" variant="outline">Edit</Button>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <strong>Subject:</strong> {notificationTemplates.cash_flow.subject}
                    </div>
                    <div className="text-sm">
                      <strong>Email Template:</strong>
                      <pre className="text-xs bg-muted/50 p-2 rounded mt-1 overflow-x-auto whitespace-pre-wrap">
                        {notificationTemplates.cash_flow.emailTemplate.trim()}
                      </pre>
                    </div>
                  </div>
                </div>
                
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium">Occupancy Update Template</h5>
                    <Button size="sm" variant="outline">Edit</Button>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <strong>Subject:</strong> {notificationTemplates.occupancy.subject}
                    </div>
                    <div className="text-sm">
                      <strong>SMS Template:</strong>
                      <pre className="text-xs bg-muted/50 p-2 rounded mt-1">
                        {notificationTemplates.occupancy.smsTemplate}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Create New Template
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Update Dialog */}
      <Dialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Update Financial Metric</DialogTitle>
            <DialogDescription>
              Update {selectedMetric?.replace('_', ' ')} and notify stakeholders
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="current-value">Current Value</Label>
                <Input 
                  id="current-value" 
                  value={selectedMetric === 'occupancy' ? '95.8%' : '$28,000'}
                  readOnly 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-value">New Value</Label>
                <Input 
                  id="new-value" 
                  placeholder={selectedMetric === 'occupancy' ? 'e.g., 96.5%' : 'e.g., $29,200'} 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="update-reason">Reason for Change</Label>
              <Textarea 
                id="update-reason" 
                placeholder="Explain what caused this change (e.g., new lease signed, reduced maintenance costs, etc.)"
                rows={3}
              />
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <h5 className="font-medium">Notification Settings</h5>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="notify-investors" defaultChecked />
                  <Label htmlFor="notify-investors">Notify Investors (12 recipients)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="notify-developers" defaultChecked />
                  <Label htmlFor="notify-developers">Notify Developers (5 recipients)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="notify-managers" />
                  <Label htmlFor="notify-managers">Notify Management Team (3 recipients)</Label>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="custom-message">Custom Message (Optional)</Label>
              <Textarea 
                id="custom-message" 
                placeholder="Add any additional context or message for stakeholders..."
                rows={2}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowUpdateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowUpdateDialog(false)}>
                <Send className="h-4 w-4 mr-2" />
                Update & Notify
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}