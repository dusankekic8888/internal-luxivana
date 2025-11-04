"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  FileCheck,
  Clock,
  User,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Calendar,
  MessageSquare,
  ArrowRight,
  Eye,
  Settings,
  Search,
  Filter
} from "lucide-react"
import { MilestoneReviewWorkflow, ReviewStage, MilestoneCompletionRequest } from "@/lib/admin-types"
import { format } from "date-fns"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface MilestoneReviewDashboardProps {
  reviewWorkflows: MilestoneReviewWorkflow[]
  milestoneRequests: MilestoneCompletionRequest[]
  onCreateWorkflow: (workflow: Partial<MilestoneReviewWorkflow>) => void
  onSendNotification: (template: string, recipients: string[], data: any) => void
}

export function MilestoneReviewDashboard({
  reviewWorkflows,
  milestoneRequests,
  onCreateWorkflow,
  onSendNotification
}: MilestoneReviewDashboardProps) {
  const [selectedWorkflow, setSelectedWorkflow] = useState<MilestoneReviewWorkflow | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  // Filter workflows
  const filteredWorkflows = reviewWorkflows.filter(workflow => {
    const relatedRequest = milestoneRequests.find(r => r.id === workflow.requestId)
    const matchesSearch = relatedRequest ? 
      relatedRequest.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      relatedRequest.milestoneName.toLowerCase().includes(searchTerm.toLowerCase())
      : false
    
    const matchesStatus = filterStatus === "all" || workflow.overallStatus === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-gray-100 text-gray-800"
      case "in_progress": return "bg-blue-100 text-blue-800"
      case "completed": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "escalated": return "bg-orange-100 text-orange-800"
      case "skipped": return "bg-purple-100 text-purple-800"
      case "failed": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />
      case "in_progress": return <FileCheck className="h-4 w-4" />
      case "completed": return <CheckCircle className="h-4 w-4" />
      case "rejected": return <XCircle className="h-4 w-4" />
      case "escalated": return <AlertTriangle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getWorkflowTypeColor = (type: string) => {
    switch (type) {
      case "standard": return "bg-blue-100 text-blue-800"
      case "expedited": return "bg-orange-100 text-orange-800"
      case "complex": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  // Calculate summary statistics
  const totalWorkflows = reviewWorkflows.length
  const activeWorkflows = reviewWorkflows.filter(w => w.overallStatus === "in_progress").length
  const completedWorkflows = reviewWorkflows.filter(w => w.overallStatus === "completed").length
  const overdueWorkflows = reviewWorkflows.filter(w => 
    w.overallStatus === "in_progress" && 
    new Date() > new Date(w.targetCompletionDate)
  ).length

  const averageCompletionTime = reviewWorkflows
    .filter(w => w.actualCompletionDate)
    .reduce((sum, w) => {
      const duration = new Date(w.actualCompletionDate!).getTime() - new Date(w.submittedAt).getTime()
      return sum + (duration / (1000 * 60 * 60 * 24)) // Convert to days
    }, 0) / reviewWorkflows.filter(w => w.actualCompletionDate).length || 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileCheck className="h-5 w-5" />
            Milestone Review Dashboard
          </h3>
          <p className="text-sm text-muted-foreground">
            Track review workflows and approval processes for milestone completion requests
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <TrendingUp className="h-4 w-4 mr-1" />
            Analytics
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-1" />
            Workflow Settings
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Workflows</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalWorkflows}</div>
            <p className="text-xs text-muted-foreground">Review workflows</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{activeWorkflows}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedWorkflows}</div>
            <p className="text-xs text-muted-foreground">Successfully completed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {averageCompletionTime.toFixed(1)}d
            </div>
            <p className="text-xs text-muted-foreground">Days to complete</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search workflows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="escalated">Escalated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Workflows List */}
      <div className="grid gap-4">
        {filteredWorkflows.map((workflow) => {
          const relatedRequest = milestoneRequests.find(r => r.id === workflow.requestId)
          const currentStage = workflow.stages[workflow.currentStage - 1]
          const completionPercentage = (workflow.currentStage / workflow.stages.length) * 100
          const isOverdue = new Date() > new Date(workflow.targetCompletionDate) && workflow.overallStatus === "in_progress"

          return (
            <Card 
              key={workflow.id} 
              className={`cursor-pointer transition-colors ${
                selectedWorkflow?.id === workflow.id ? 'ring-2 ring-blue-500' : ''
              } ${
                isOverdue ? 'border-red-200 bg-red-50/50' : ''
              }`}
              onClick={() => setSelectedWorkflow(workflow)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getStatusIcon(workflow.overallStatus)}
                      <CardTitle className="text-lg">
                        {relatedRequest?.milestoneName || "Unknown Milestone"}
                      </CardTitle>
                      <Badge className={getWorkflowTypeColor(workflow.workflowType)}>
                        {workflow.workflowType}
                      </Badge>
                      {isOverdue && (
                        <Badge variant="destructive">Overdue</Badge>
                      )}
                    </div>
                    <CardDescription>
                      {relatedRequest?.projectName} • Stage {workflow.currentStage} of {workflow.stages.length} •
                      Target: {format(workflow.targetCompletionDate, "MMM dd, yyyy")}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(workflow.overallStatus)}>
                      {workflow.overallStatus.replace("_", " ")}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Review Progress</span>
                    <span>{completionPercentage.toFixed(0)}% Complete</span>
                  </div>
                  <Progress value={completionPercentage} className="h-2" />
                </div>

                {/* Current Stage */}
                {currentStage && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-800 mb-1">
                      {getStatusIcon(currentStage.status)}
                      <span className="font-medium">
                        Current Stage: {currentStage.stageName}
                      </span>
                    </div>
                    <p className="text-sm text-blue-700 mb-2">{currentStage.description}</p>
                    <div className="flex items-center gap-4 text-xs text-blue-600">
                      <span>Assigned to: {currentStage.assignedTo}</span>
                      {currentStage.startedAt && (
                        <span>Started: {format(currentStage.startedAt, "MMM dd")}</span>
                      )}
                      <span>Target: {currentStage.targetDuration}h</span>
                    </div>
                  </div>
                )}

                {/* Team Members */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Review Team</div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {workflow.primaryReviewer.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{workflow.primaryReviewer}</span>
                      <Badge variant="outline" className="text-xs">Primary</Badge>
                    </div>
                    
                    {workflow.secondaryReviewers.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          +{workflow.secondaryReviewers.length} reviewers
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {workflow.finalApprover.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{workflow.finalApprover}</span>
                      <Badge variant="outline" className="text-xs">Approver</Badge>
                    </div>
                  </div>
                </div>

                {/* Review Stages Timeline */}
                <div className="space-y-3">
                  <div className="text-sm font-medium">Review Stages</div>
                  <div className="space-y-2">
                    {workflow.stages.map((stage, index) => (
                      <div 
                        key={stage.id} 
                        className={`flex items-center gap-3 p-2 rounded ${
                          index === workflow.currentStage - 1 ? 'bg-blue-50 border border-blue-200' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          {getStatusIcon(stage.status)}
                          <span className="text-sm font-medium">{stage.stageName}</span>
                          <Badge className={getStatusColor(stage.status)} variant="outline">
                            {stage.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>{stage.assignedTo}</span>
                        </div>
                        
                        {stage.completedAt && (
                          <div className="text-xs text-muted-foreground">
                            {format(stage.completedAt, "MMM dd")}
                          </div>
                        )}
                        
                        {index < workflow.stages.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stage Actions */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Required Actions</div>
                  <div className="space-y-1">
                    {currentStage?.requiredActions.map((action, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        {currentStage.completedActions.includes(action) ? (
                          <CheckCircle className="h-3 w-3 text-green-600" />
                        ) : (
                          <Clock className="h-3 w-3 text-orange-600" />
                        )}
                        <span className={currentStage.completedActions.includes(action) ? 'line-through text-muted-foreground' : ''}>
                          {action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Escalation Notice */}
                {workflow.escalationRequired && (
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-orange-800 mb-1">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="font-medium">Escalation Required</span>
                    </div>
                    <p className="text-sm text-orange-700">{workflow.escalationReason}</p>
                    {workflow.escalatedTo && (
                      <p className="text-xs text-orange-600 mt-1">
                        Escalated to: {workflow.escalatedTo} on {workflow.escalatedAt && format(workflow.escalatedAt, "MMM dd, yyyy")}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Submitted {format(workflow.submittedAt, "MMM dd, yyyy")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {Math.ceil((new Date(workflow.targetCompletionDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Comment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {filteredWorkflows.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No review workflows found matching your criteria
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}