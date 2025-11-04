"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Target,
  DollarSign,
  FileCheck,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  Users,
  Building,
  Activity,
  Briefcase,
  Shield
} from "lucide-react"
import { 
  MilestoneCompletionRequest,
  StagedFunding,
  MilestoneReviewWorkflow,
  Phase5CommunicationTemplate,
  MilestonePerformanceMetrics
} from "@/lib/admin-types"
import { MilestoneRequestManagement } from "./milestone-request-management"
import { StagedFundingManagement } from "./staged-funding-management"
import { MilestoneReviewDashboard } from "./milestone-review-dashboard"
import { MilestonePerformanceDashboard } from "./milestone-performance-dashboard"
import { format } from "date-fns"

interface Phase5ManagementProps {
  milestoneRequests: MilestoneCompletionRequest[]
  stagedFunding: StagedFunding[]
  reviewWorkflows: MilestoneReviewWorkflow[]
  communicationTemplates: Phase5CommunicationTemplate[]
  performanceMetrics: MilestonePerformanceMetrics[]
  onCreateMilestoneRequest: (request: Partial<MilestoneCompletionRequest>) => void
  onUpdateMilestoneRequest: (id: string, updates: Partial<MilestoneCompletionRequest>) => void
  onApproveMilestone: (id: string, notes: string) => void
  onRejectMilestone: (id: string, reason: string, nextSteps: string[]) => void
  onReleaseFunding: (requestId: string, trancheId: string) => void
  onCreateReviewWorkflow: (workflow: Partial<MilestoneReviewWorkflow>) => void
  onUpdateFunding: (id: string, updates: Partial<StagedFunding>) => void
  onSendNotification: (template: string, recipients: string[], data: any) => void
}

export function Phase5Management({
  milestoneRequests,
  stagedFunding,
  reviewWorkflows,
  communicationTemplates,
  performanceMetrics,
  onCreateMilestoneRequest,
  onUpdateMilestoneRequest,
  onApproveMilestone,
  onRejectMilestone,
  onReleaseFunding,
  onCreateReviewWorkflow,
  onUpdateFunding,
  onSendNotification
}: Phase5ManagementProps) {
  const [activeTab, setActiveTab] = useState("overview")

  // Calculate summary statistics
  const totalRequests = milestoneRequests.length
  const pendingRequests = milestoneRequests.filter(r => r.status === "submitted" || r.status === "under_review").length
  const approvedRequests = milestoneRequests.filter(r => r.status === "approved").length
  const rejectedRequests = milestoneRequests.filter(r => r.status === "rejected").length
  
  const totalFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalFunding, 0)
  const releasedFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalReleased, 0)
  const pendingFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalPending, 0)
  
  const activeWorkflows = reviewWorkflows.filter(w => w.overallStatus === "in_progress").length
  const completedWorkflows = reviewWorkflows.filter(w => w.overallStatus === "completed").length

  // Recent activity
  const recentRequests = milestoneRequests
    .sort((a, b) => new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime())
    .slice(0, 5)

  const urgentItems = milestoneRequests.filter(r => 
    r.status === "submitted" && 
    new Date().getTime() - new Date(r.submittedDate).getTime() > 7 * 24 * 60 * 60 * 1000 // 7 days old
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "under_review": return "bg-blue-100 text-blue-800"
      case "submitted": return "bg-yellow-100 text-yellow-800"
      case "funding_released": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />
      case "rejected": return <XCircle className="h-4 w-4" />
      case "under_review": return <Clock className="h-4 w-4" />
      case "submitted": return <FileCheck className="h-4 w-4" />
      case "funding_released": return <DollarSign className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getMilestoneTypeColor = (type: string) => {
    switch (type) {
      case "construction": return "bg-blue-100 text-blue-800"
      case "rental": return "bg-green-100 text-green-800"
      case "financial": return "bg-yellow-100 text-yellow-800"
      case "legal": return "bg-purple-100 text-purple-800"
      case "compliance": return "bg-red-100 text-red-800"
      case "sales": return "bg-cyan-100 text-cyan-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6" />
            Phase 5 - Milestone Completion Management
          </h2>
          <p className="text-muted-foreground">
            Manage milestone completion requests, staged funding releases, and approval workflows
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileCheck className="h-4 w-4 mr-1" />
            Generate Report
          </Button>
          <Button>
            <Target className="h-4 w-4 mr-1" />
            Create Milestone
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="requests">Milestone Requests</TabsTrigger>
          <TabsTrigger value="funding">Staged Funding</TabsTrigger>
          <TabsTrigger value="review">Review Workflows</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{totalRequests}</div>
                <p className="text-xs text-muted-foreground">Milestone completion requests</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{pendingRequests}</div>
                <p className="text-xs text-muted-foreground">Awaiting approval</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Funding Released</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ${(releasedFunding / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs text-muted-foreground">
                  {((releasedFunding / totalFunding) * 100).toFixed(1)}% of total
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Active Workflows</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{activeWorkflows}</div>
                <p className="text-xs text-muted-foreground">In progress</p>
              </CardContent>
            </Card>
          </div>

          {/* Funding Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Funding Overview
              </CardTitle>
              <CardDescription>
                Staged funding progress across all projects
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Total Funding: ${(totalFunding / 1000000).toFixed(1)}M</span>
                  <span>Released: {((releasedFunding / totalFunding) * 100).toFixed(1)}%</span>
                </div>
                <Progress value={(releasedFunding / totalFunding) * 100} className="h-2" />
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-semibold text-green-600">
                    ${(releasedFunding / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-muted-foreground">Released</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-orange-600">
                    ${(pendingFunding / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-blue-600">
                    ${((totalFunding - releasedFunding - pendingFunding) / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-muted-foreground">Remaining</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Milestone Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Milestone Requests
                </CardTitle>
                <CardDescription>
                  Latest submitted milestone completion requests
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusIcon(request.status)}
                        <span className="font-medium">{request.milestoneName}</span>
                        <Badge className={getMilestoneTypeColor(request.milestoneType)}>
                          {request.milestoneType}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {request.projectName} • {request.developerName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Submitted {format(request.submittedDate, "MMM dd, yyyy")}
                      </p>
                    </div>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                  </div>
                ))}

                {recentRequests.length === 0 && (
                  <div className="text-center py-4 text-muted-foreground">
                    No recent milestone requests
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Priority Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Priority Items
                </CardTitle>
                <CardDescription>
                  Items requiring immediate attention
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {urgentItems.length > 0 ? (
                  urgentItems.map((item) => (
                    <Alert key={item.id} className="border-orange-200">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle className="text-sm">
                        {item.milestoneName} - Overdue Review
                      </AlertTitle>
                      <AlertDescription className="text-xs">
                        {item.projectName} • Submitted {format(item.submittedDate, "MMM dd, yyyy")} 
                        ({Math.floor((new Date().getTime() - new Date(item.submittedDate).getTime()) / (1000 * 60 * 60 * 24))} days ago)
                      </AlertDescription>
                    </Alert>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    No urgent items requiring attention
                  </div>
                )}

                {/* Performance Alerts */}
                {performanceMetrics.map((metrics) => (
                  <div key={metrics.projectId}>
                    {metrics.onTimeCompletionRate < 80 && (
                      <Alert className="border-red-200">
                        <Shield className="h-4 w-4" />
                        <AlertTitle className="text-sm">
                          Performance Issue - {metrics.projectName}
                        </AlertTitle>
                        <AlertDescription className="text-xs">
                          On-time completion rate: {metrics.onTimeCompletionRate.toFixed(1)}% (below 80% threshold)
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common milestone management tasks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex-col">
                  <FileCheck className="h-6 w-6 mb-2" />
                  <span className="text-sm">Review Requests</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <DollarSign className="h-6 w-6 mb-2" />
                  <span className="text-sm">Release Funding</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <Calendar className="h-6 w-6 mb-2" />
                  <span className="text-sm">Schedule Inspection</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col">
                  <TrendingUp className="h-6 w-6 mb-2" />
                  <span className="text-sm">View Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests">
          <MilestoneRequestManagement
            requests={milestoneRequests}
            onCreateRequest={onCreateMilestoneRequest}
            onUpdateRequest={onUpdateMilestoneRequest}
            onApproveRequest={onApproveMilestone}
            onRejectRequest={onRejectMilestone}
            onSendNotification={onSendNotification}
          />
        </TabsContent>

        <TabsContent value="funding">
          <StagedFundingManagement
            stagedFunding={stagedFunding}
            milestoneRequests={milestoneRequests}
            onReleaseFunding={onReleaseFunding}
            onUpdateFunding={onUpdateFunding}
          />
        </TabsContent>

        <TabsContent value="review">
          <MilestoneReviewDashboard
            reviewWorkflows={reviewWorkflows}
            milestoneRequests={milestoneRequests}
            onCreateWorkflow={onCreateReviewWorkflow}
            onSendNotification={onSendNotification}
          />
        </TabsContent>

        <TabsContent value="performance">
          <MilestonePerformanceDashboard
            performanceMetrics={performanceMetrics}
            milestoneRequests={milestoneRequests}
            stagedFunding={stagedFunding}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}