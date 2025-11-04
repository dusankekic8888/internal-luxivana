"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  TrendingUp,
  FileText,
  Shield,
  MessageCircle,
  Bell,
  Calendar,
  DollarSign,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Building,
  Briefcase
} from "lucide-react"
import { 
  ProjectProgressUpdate,
  FinancialStatement,
  ComplianceMonitoring,
  InvestorCommunicationChannel,
  EventNotification,
  Phase4CommunicationTemplate
} from "@/lib/admin-types"
import { ProjectProgressManagement } from "./project-progress-management"
import { FinancialReportingManagement } from "./financial-reporting-management"
import { ComplianceManagementDashboard } from "./compliance-management-dashboard"
import { InvestorCommunicationManagement } from "./investor-communication-management"
import { EventNotificationManagement } from "./event-notification-management"
import { format } from "date-fns"

interface Phase4ManagementProps {
  progressUpdates: ProjectProgressUpdate[]
  financialStatements: FinancialStatement[]
  complianceItems: ComplianceMonitoring[]
  communicationChannels: InvestorCommunicationChannel[]
  eventNotifications: EventNotification[]
  communicationTemplates: Phase4CommunicationTemplate[]
  onCreateProgressUpdate: (update: Partial<ProjectProgressUpdate>) => void
  onUpdateProgressUpdate: (id: string, updates: Partial<ProjectProgressUpdate>) => void
  onApproveProgressUpdate: (id: string) => void
  onUploadFinancialStatement: (statement: Partial<FinancialStatement>) => void
  onReviewFinancialStatement: (id: string, status: string, notes?: string) => void
  onCreateComplianceItem: (item: Partial<ComplianceMonitoring>) => void
  onUpdateComplianceStatus: (id: string, status: string, notes?: string) => void
  onCreateCommunicationChannel: (channel: Partial<InvestorCommunicationChannel>) => void
  onSendMessage: (channelId: string, message: any) => void
  onCreateEventNotification: (event: Partial<EventNotification>) => void
  onUpdateEventStatus: (id: string, status: string, resolution?: string) => void
  onSendNotification: (template: string, recipients: string[], data: any) => void
}

export function Phase4Management({
  progressUpdates,
  financialStatements,
  complianceItems,
  communicationChannels,
  eventNotifications,
  communicationTemplates,
  onCreateProgressUpdate,
  onUpdateProgressUpdate,
  onApproveProgressUpdate,
  onUploadFinancialStatement,
  onReviewFinancialStatement,
  onCreateComplianceItem,
  onUpdateComplianceStatus,
  onCreateCommunicationChannel,
  onSendMessage,
  onCreateEventNotification,
  onUpdateEventStatus,
  onSendNotification
}: Phase4ManagementProps) {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  // Calculate summary statistics
  const totalProjects = [...new Set([
    ...progressUpdates.map(u => u.projectId),
    ...financialStatements.map(s => s.projectId),
    ...complianceItems.map(c => c.projectId)
  ])].length

  const activeUpdates = progressUpdates.filter(u => u.status === "in_progress").length
  const pendingReports = financialStatements.filter(s => s.status === "submitted").length
  const complianceIssues = complianceItems.filter(c => c.status === "non_compliant" || c.status === "remediation_required").length
  const unreadMessages = communicationChannels.reduce((sum, channel) => {
    return sum + channel.messages.filter(m => m.readBy.length === 0).length
  }, 0)
  const activeEvents = eventNotifications.filter(e => e.status === "reported" || e.status === "investigating").length

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": case "approved": case "compliant": case "resolved": return "bg-green-100 text-green-800"
      case "in_progress": case "submitted": case "pending_review": case "investigating": return "bg-blue-100 text-blue-800"
      case "delayed": case "under_review": case "pending": return "bg-yellow-100 text-yellow-800"
      case "cancelled": case "rejected": case "non_compliant": case "critical": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": case "critical": return "bg-red-100 text-red-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-600" />
            Phase 4 - During Investment Management
          </h2>
          <p className="text-muted-foreground">
            Ongoing project updates, financial reporting, compliance monitoring, and investor communications
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-1" />
            Export Reports
          </Button>
          <Button>
            <Bell className="h-4 w-4 mr-1" />
            Send Notifications
          </Button>
        </div>
      </div>

      {/* Overview Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Building className="h-4 w-4" />
              Active Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalProjects}</div>
            <p className="text-xs text-muted-foreground">Being managed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              Progress Updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeUpdates}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <FileText className="h-4 w-4" />
              Financial Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingReports}</div>
            <p className="text-xs text-muted-foreground">Pending review</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Shield className="h-4 w-4" />
              Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{complianceIssues}</div>
            <p className="text-xs text-muted-foreground">Issues requiring attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              Communications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{unreadMessages}</div>
            <p className="text-xs text-muted-foreground">Unread messages</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Bell className="h-4 w-4" />
              Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{activeEvents}</div>
            <p className="text-xs text-muted-foreground">Active notifications</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Progress Updates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {progressUpdates.slice(0, 5).map((update) => (
              <div key={update.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{update.title}</div>
                  <div className="text-sm text-muted-foreground">{update.projectName}</div>
                  <div className="text-xs text-muted-foreground">
                    {format(update.createdAt, "MMM dd, yyyy")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {update.completionPercentage && (
                    <div className="text-sm font-medium">{update.completionPercentage}%</div>
                  )}
                  <Badge className={getStatusColor(update.status)}>
                    {update.status.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            ))}
            {progressUpdates.length === 0 && (
              <div className="text-center py-4 text-muted-foreground">
                No progress updates yet
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Priority Items
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* High priority compliance items */}
            {complianceItems
              .filter(item => item.priority === "high" || item.priority === "critical")
              .slice(0, 3)
              .map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{item.requirement}</div>
                    <div className="text-sm text-muted-foreground">{item.projectName}</div>
                    {item.dueDate && (
                      <div className="text-xs text-muted-foreground">
                        Due: {format(item.dueDate, "MMM dd, yyyy")}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge className={getPriorityColor(item.priority)}>
                      {item.priority}
                    </Badge>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status.replace("_", " ")}
                    </Badge>
                  </div>
                </div>
              ))}
            
            {/* Urgent events */}
            {eventNotifications
              .filter(event => event.priority === "urgent" || event.severity === "critical")
              .slice(0, 2)
              .map((event) => (
                <div key={event.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{event.title}</div>
                    <div className="text-sm text-muted-foreground">{event.projectName}</div>
                    <div className="text-xs text-muted-foreground">
                      {format(event.eventDate, "MMM dd, yyyy")}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge className={getPriorityColor(event.priority)}>
                      {event.priority}
                    </Badge>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status.replace("_", " ")}
                    </Badge>
                  </div>
                </div>
              ))}

            {complianceItems.filter(item => item.priority === "high" || item.priority === "critical").length === 0 && 
             eventNotifications.filter(event => event.priority === "urgent" || event.severity === "critical").length === 0 && (
              <div className="text-center py-4 text-muted-foreground">
                No priority items requiring immediate attention
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main Management Tabs */}
      <Tabs defaultValue="progress" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="progress" className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4" />
            Progress Updates
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            Financial Reports
          </TabsTrigger>
          <TabsTrigger value="compliance" className="flex items-center gap-1">
            <Shield className="h-4 w-4" />
            Compliance
          </TabsTrigger>
          <TabsTrigger value="communications" className="flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            Communications
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center gap-1">
            <Bell className="h-4 w-4" />
            Event Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="progress" className="space-y-4">
          <ProjectProgressManagement
            progressUpdates={progressUpdates}
            onCreateUpdate={onCreateProgressUpdate}
            onUpdateProgress={onUpdateProgressUpdate}
            onApproveUpdate={onApproveProgressUpdate}
          />
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <FinancialReportingManagement
            financialStatements={financialStatements}
            onUploadStatement={onUploadFinancialStatement}
            onReviewStatement={onReviewFinancialStatement}
          />
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <ComplianceManagementDashboard
            complianceItems={complianceItems}
            onCreateItem={onCreateComplianceItem}
            onUpdateStatus={onUpdateComplianceStatus}
          />
        </TabsContent>

        <TabsContent value="communications" className="space-y-4">
          <InvestorCommunicationManagement
            channels={communicationChannels}
            templates={communicationTemplates}
            onCreateChannel={onCreateCommunicationChannel}
            onSendMessage={onSendMessage}
            onSendNotification={onSendNotification}
          />
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <EventNotificationManagement
            events={eventNotifications}
            templates={communicationTemplates}
            onCreateEvent={onCreateEventNotification}
            onUpdateStatus={onUpdateEventStatus}
            onSendNotification={onSendNotification}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}