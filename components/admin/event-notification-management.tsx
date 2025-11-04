"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Bell,
  Plus,
  Send,
  Eye,
  Users,
  AlertTriangle,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Settings,
  Search,
  Filter,
  Building,
  Wrench,
  DollarSign,
  Shield,
  Zap,
  Info,
  MessageSquare,
  FileText,
  ExternalLink,
  User
} from "lucide-react"
import { EventNotification, Phase4CommunicationTemplate } from "@/lib/admin-types"
import { format } from "date-fns"

interface EventNotificationManagementProps {
  notifications: EventNotification[]
  templates: Phase4CommunicationTemplate[]
  onCreateNotification: (notification: Partial<EventNotification>) => void
  onUpdateNotification: (id: string, updates: Partial<EventNotification>) => void
  onSendNotification: (id: string) => void
}

export function EventNotificationManagement({
  notifications,
  templates,
  onCreateNotification,
  onUpdateNotification,
  onSendNotification
}: EventNotificationManagementProps) {
  const [createNotificationDialog, setCreateNotificationDialog] = useState(false)
  const [selectedNotification, setSelectedNotification] = useState<EventNotification | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [notificationForm, setNotificationForm] = useState({
    projectId: "",
    projectName: "",
    eventType: "vacancy" as const,
    title: "",
    description: "",
    priority: "medium" as const,
    severity: "info" as const,
    affectedInvestors: [] as string[],
    reportedBy: "",
    immediateNotification: true,
    scheduledSendTime: ""
  })

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = 
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || notification.status === filterStatus
    const matchesType = filterType === "all" || notification.eventType === filterType
    
    return matchesSearch && matchesStatus && matchesType
  })

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "vacancy": return "bg-red-100 text-red-800"
      case "repair": return "bg-blue-100 text-blue-800"
      case "insurance_claim": return "bg-purple-100 text-purple-800"
      case "property_sale": return "bg-green-100 text-green-800"
      case "refinancing": return "bg-yellow-100 text-yellow-800"
      case "milestone_completion": return "bg-cyan-100 text-cyan-800"
      case "financial_report": return "bg-orange-100 text-orange-800"
      case "compliance_issue": return "bg-pink-100 text-pink-800"
      case "emergency": return "bg-red-500 text-white"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "vacancy": return <User className="h-4 w-4" />
      case "repair": return <Wrench className="h-4 w-4" />
      case "insurance_claim": return <Shield className="h-4 w-4" />
      case "property_sale": return <Building className="h-4 w-4" />
      case "refinancing": return <DollarSign className="h-4 w-4" />
      case "milestone_completion": return <CheckCircle className="h-4 w-4" />
      case "financial_report": return <FileText className="h-4 w-4" />
      case "compliance_issue": return <Bell className="h-4 w-4" />
      case "emergency": return <AlertTriangle className="h-4 w-4" />
      default: return <Info className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-500 text-white"
      case "high": return "bg-orange-500 text-white"
      case "medium": return "bg-yellow-500 text-white"
      case "low": return "bg-green-500 text-white"
      default: return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800"
      case "scheduled": return "bg-blue-100 text-blue-800"
      case "sent": return "bg-green-100 text-green-800"
      case "failed": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft": return <FileText className="h-4 w-4" />
      case "scheduled": return <Clock className="h-4 w-4" />
      case "sent": return <CheckCircle className="h-4 w-4" />
      case "failed": return <XCircle className="h-4 w-4" />
      default: return <Info className="h-4 w-4" />
    }
  }

  const handleCreateNotification = () => {
    if (!notificationForm.title || !notificationForm.projectName) return

    const newNotification: Partial<EventNotification> = {
      projectName: notificationForm.projectName,
      eventType: notificationForm.eventType,
      title: notificationForm.title,
      description: notificationForm.description,
      priority: notificationForm.priority,
      severity: notificationForm.severity,
      affectedInvestors: notificationForm.affectedInvestors,
      reportedBy: notificationForm.reportedBy || "Admin",
      eventDate: new Date(),
      reportedDate: new Date(),
      status: "reported",
      attachments: [],
      updates: [],
      notificationsSent: [],
      acknowledgments: [],
      requiresRegulatoryReporting: false,
      regulatoryReports: [],
      insuranceClaims: []
    }

    onCreateNotification(newNotification)
    setCreateNotificationDialog(false)
    setNotificationForm({
      projectId: "",
      projectName: "",
      eventType: "vacancy",
      title: "",
      description: "",
      priority: "medium",
      severity: "info",
      affectedInvestors: [],
      reportedBy: "",
      immediateNotification: true,
      scheduledSendTime: ""
    })
  }

  // Calculate summary statistics
  const totalNotifications = notifications.length
  const pendingNotifications = notifications.filter(n => n.status === "reported" || n.status === "investigating").length
  const resolvedNotifications = notifications.filter(n => n.status === "resolved" || n.status === "closed").length
  const urgentNotifications = notifications.filter(n => n.priority === "urgent").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Event Notification Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage property events and automated investor notifications
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={createNotificationDialog} onOpenChange={setCreateNotificationDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-1" />
                Create Notification
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Create Event Notification</DialogTitle>
                <DialogDescription>
                  Create a new event notification for investors
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="notification-project">Project Name</Label>
                    <Input
                      id="notification-project"
                      value={notificationForm.projectName}
                      onChange={(e) => setNotificationForm(prev => ({ ...prev, projectName: e.target.value }))}
                      placeholder="Project name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notification-type">Event Type</Label>
                    <Select 
                      value={notificationForm.eventType} 
                      onValueChange={(value: any) => setNotificationForm(prev => ({ ...prev, eventType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vacancy">Vacancy</SelectItem>
                        <SelectItem value="repair">Repair</SelectItem>
                        <SelectItem value="insurance_claim">Insurance Claim</SelectItem>
                        <SelectItem value="property_sale">Property Sale</SelectItem>
                        <SelectItem value="refinancing">Refinancing</SelectItem>
                        <SelectItem value="milestone_completion">Milestone Completion</SelectItem>
                        <SelectItem value="financial_report">Financial Report</SelectItem>
                        <SelectItem value="compliance_issue">Compliance Issue</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notification-title">Event Title</Label>
                  <Input
                    id="notification-title"
                    value={notificationForm.title}
                    onChange={(e) => setNotificationForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Event title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notification-description">Description</Label>
                  <Textarea
                    id="notification-description"
                    value={notificationForm.description}
                    onChange={(e) => setNotificationForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed description of the event"
                    className="min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="notification-priority">Priority</Label>
                    <Select 
                      value={notificationForm.priority} 
                      onValueChange={(value: any) => setNotificationForm(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notification-severity">Severity</Label>
                    <Select 
                      value={notificationForm.severity} 
                      onValueChange={(value: any) => setNotificationForm(prev => ({ ...prev, severity: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="info">Info</SelectItem>
                        <SelectItem value="warning">Warning</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {!notificationForm.immediateNotification && (
                  <div className="space-y-2">
                    <Label htmlFor="notification-schedule">Scheduled Send Time</Label>
                    <Input
                      id="notification-schedule"
                      type="datetime-local"
                      value={notificationForm.scheduledSendTime}
                      onChange={(e) => setNotificationForm(prev => ({ ...prev, scheduledSendTime: e.target.value }))}
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <Label className="text-base font-medium">Additional Information</Label>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="notification-reporter">Reported By</Label>
                      <Input
                        id="notification-reporter"
                        value={notificationForm.reportedBy}
                        onChange={(e) => setNotificationForm(prev => ({ ...prev, reportedBy: e.target.value }))}
                        placeholder="Name of person reporting the event"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateNotificationDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateNotification}
                  disabled={!notificationForm.title || !notificationForm.projectName}
                >
                  {notificationForm.immediateNotification ? "Send Notification" : "Schedule Notification"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalNotifications}</div>
            <p className="text-xs text-muted-foreground">All notifications</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingNotifications}</div>
            <p className="text-xs text-muted-foreground">Scheduled to send</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{resolvedNotifications}</div>
            <p className="text-xs text-muted-foreground">Resolved & closed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentNotifications}</div>
            <p className="text-xs text-muted-foreground">Urgent priority</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Event Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="vacancy">Vacancy</SelectItem>
            <SelectItem value="repair">Repair</SelectItem>
            <SelectItem value="insurance_claim">Insurance Claim</SelectItem>
            <SelectItem value="property_sale">Property Sale</SelectItem>
            <SelectItem value="refinancing">Refinancing</SelectItem>
            <SelectItem value="milestone_completion">Milestone Completion</SelectItem>
            <SelectItem value="financial_report">Financial Report</SelectItem>
            <SelectItem value="compliance_issue">Compliance Issue</SelectItem>
            <SelectItem value="emergency">Emergency</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="notifications">Event Notifications</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Notifications</TabsTrigger>
          <TabsTrigger value="templates">Notification Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-4">
          <div className="grid gap-4">
            {filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                                  className={`cursor-pointer transition-colors ${
                    selectedNotification?.id === notification.id ? 'ring-2 ring-blue-500' : ''
                  } ${
                    notification.severity === 'emergency' ? 'border-red-500' : ''
                  }`}
                onClick={() => setSelectedNotification(notification)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getEventTypeIcon(notification.eventType)}
                        <CardTitle className="text-lg">{notification.title}</CardTitle>
                        <Badge className={getEventTypeColor(notification.eventType)}>
                          {notification.eventType.replace("_", " ")}
                        </Badge>
                        <Badge className={getPriorityColor(notification.priority)}>
                          {notification.priority}
                        </Badge>
                        <Badge variant="outline">
                          {notification.severity}
                        </Badge>
                      </div>
                      <CardDescription>
                        {notification.projectName} • Reported {format(notification.reportedDate, "MMM dd, yyyy HH:mm")} by {notification.reportedBy}
                        {notification.resolvedAt && (
                          <> • Resolved {format(notification.resolvedAt, "MMM dd, yyyy HH:mm")}</>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(notification.status)} variant="outline">
                        {getStatusIcon(notification.status)}
                        {notification.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{notification.description}</p>
                  
                  {notification.affectedInvestors.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Affected Investors:</div>
                      <div className="flex flex-wrap gap-2">
                        {notification.affectedInvestors.slice(0, 5).map((investorId, index) => (
                          <Badge key={index} variant="outline">Investor #{investorId}</Badge>
                        ))}
                        {notification.affectedInvestors.length > 5 && (
                          <Badge variant="outline">+{notification.affectedInvestors.length - 5} more</Badge>
                        )}
                      </div>
                    </div>
                  )}

                  {notification.estimatedImpact && (
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Estimated Impact:</div>
                      <p className="text-sm text-muted-foreground">{notification.estimatedImpact.description}</p>
                      {notification.estimatedImpact.financial && (
                        <p className="text-sm text-orange-600">Financial: ${notification.estimatedImpact.financial.toLocaleString()}</p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Notifications Sent</div>
                      <div className="font-medium">{notification.notificationsSent.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Acknowledgments</div>
                      <div className="font-medium">{notification.acknowledgments.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Attachments</div>
                      <div className="font-medium">{notification.attachments.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Updates</div>
                      <div className="font-medium">{notification.updates.length}</div>
                    </div>
                  </div>

                  {notification.attachments.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Attachments:</div>
                      <div className="space-y-1">
                        {notification.attachments.map((attachment, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4" />
                            {attachment.fileName}
                            <ExternalLink className="h-3 w-3" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {notification.affectedInvestors.length} affected investors
                      </span>
                      {notification.requiresRegulatoryReporting && (
                        <span className="flex items-center gap-1 text-orange-600">
                          <FileText className="h-4 w-4" />
                          Regulatory Reporting Required
                        </span>
                      )}
                      {notification.assignedTo && (
                        <span className="flex items-center gap-1 text-blue-600">
                          <User className="h-4 w-4" />
                          Assigned
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {notification.status === "reported" && (
                        <Button 
                          size="sm" 
                          onClick={() => onSendNotification(notification.id)}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Send Notification
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredNotifications.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No event notifications found matching your criteria
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Scheduled notifications and automation rules
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Notification templates for different event types
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}