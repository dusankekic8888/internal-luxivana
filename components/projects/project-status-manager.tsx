"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { canAccess } from "@/lib/permissions"
import type { ProjectStatus, ProjectWorkflow, ProjectStatusHistory, STATUS_COLORS, STATUS_ICONS } from "@/lib/project-types"
import { 
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  FileText,
  Users,
  Calendar,
  ArrowRight,
  History,
  Eye,
  Edit,
  Play,
  Pause,
  Ban
} from "lucide-react"

interface ProjectStatusManagerProps {
  projectId: string
  currentWorkflow: ProjectWorkflow
  onStatusChange?: (newStatus: ProjectStatus, reason: string, comments: string) => void
}

export function ProjectStatusManager({ 
  projectId, 
  currentWorkflow, 
  onStatusChange 
}: ProjectStatusManagerProps) {
  const { user } = useAuth()
  const [showStatusDialog, setShowStatusDialog] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "">("")
  const [reason, setReason] = useState("")
  const [comments, setComments] = useState("")

  const getStatusColor = (status: ProjectStatus | string) => {
    switch (status) {
      case "Draft":
        return "bg-gray-100 text-gray-800"
      case "Submitted":
        return "bg-blue-100 text-blue-800" 
      case "Approved":
        return "bg-green-100 text-green-800"
      case "Active":
        return "bg-emerald-100 text-emerald-800"
      case "Completed":
        return "bg-purple-100 text-purple-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      // Handle legacy statuses
      case "Compliance Review":
      case "Legal Review":
      case "Financial Review":
      case "Admin Approval":
        return "bg-yellow-100 text-yellow-800"
      case "Pre-Launch":
        return "bg-green-100 text-green-800"
      case "Live":
      case "Funded":
      case "In Progress":
      case "Operational":
        return "bg-emerald-100 text-emerald-800"
      case "Paused":
        return "bg-orange-100 text-orange-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      case "Changes Requested":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: ProjectStatus | string) => {
    switch (status) {
      case "Draft":
        return <FileText className="h-4 w-4" />
      case "Submitted":
        return <ArrowRight className="h-4 w-4" />
      case "Approved":
        return <CheckCircle className="h-4 w-4" />
      case "Active":
      case "In Progress":
      case "Live":
      case "Funded":
      case "Operational":
        return <Play className="h-4 w-4" />
      case "Completed":
        return <CheckCircle className="h-4 w-4" />
      case "Rejected":
      case "Cancelled":
        return <XCircle className="h-4 w-4" />
      case "Paused":
        return <Pause className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusDescription = (status: ProjectStatus | string) => {
    switch (status) {
      case "Draft": return "Project is being created by developer"
      case "Submitted": return "Project submitted for review process"
      case "Approved": return "Project approved and ready for launch"
      case "Active": return "Project is active and in progress"
      case "Completed": return "Project completed successfully"
      case "Rejected": return "Project was rejected during review"
      // Legacy status descriptions
      case "In Progress": return "Project is actively in construction phase"
      case "Live": return "Project is live and accepting investments"
      case "Funded": return "Project is fully funded"
      case "Operational": return "Project is in operational phase"
      default: return "Status unknown"
    }
  }

  const canChangeStatus = () => {
    if (!user) return false
    
    // Admins can change any status
    if (user.role === "luxivana_admin") {
      return true
    }
    
    // Property managers can approve/reject submitted projects and manage active projects
    if (user.role === "property_manager") {
      return ["Submitted", "Active"].includes(currentWorkflow.currentStatus)
    }
    
    // Developers can only submit draft projects
    if (user.role === "developer") {
      return currentWorkflow.currentStatus === "Draft"
    }
    
    return false
  }

  const getAvailableStatuses = () => {
    if (!user) return []
    
    const current = currentWorkflow.currentStatus as string // Handle legacy statuses
    
    if (user.role === "luxivana_admin") {
      // Admins can change to any status in simplified workflow
      switch (current) {
        case "Draft": return ["Submitted", "Rejected"]
        case "Submitted": return ["Approved", "Rejected"]  
        case "Approved": return ["Active", "Rejected"]
        case "Active": return ["Completed"]
        case "Rejected": return ["Draft"]
        case "Completed": return []
        // Handle legacy statuses
        case "In Progress":
        case "Live":
        case "Funded":
          return ["Active", "Completed"]
        default: 
          // For unknown statuses, allow change to simplified statuses
          return ["Draft", "Submitted", "Approved", "Rejected", "Active", "Completed"]
      }
    }
    
    if (user.role === "property_manager") {
      // Property managers can approve/reject and manage active projects
      switch (current) {
        case "Submitted": return ["Approved", "Rejected"]
        case "Active": return ["Completed"]
        // Handle legacy statuses
        case "In Progress":
        case "Live":
        case "Funded":
          return ["Active", "Completed"]
        default: return []
      }
    }
    
    if (user.role === "developer") {
      // Developers can only submit drafts
      switch (current) {
        case "Draft": return ["Submitted"]
        default: return []
      }
    }
    
    return []
  }

  const handleStatusChange = () => {
    if (selectedStatus && onStatusChange) {
      onStatusChange(selectedStatus as ProjectStatus, reason, comments)
      setShowStatusDialog(false)
      setSelectedStatus("")
      setReason("")
      setComments("")
    }
  }

  return (
    <div className="space-y-6">
      {/* Current Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(currentWorkflow.currentStatus)}
                Current Status
              </CardTitle>
              <CardDescription>Project workflow status and progress</CardDescription>
            </div>
            {canChangeStatus() && (
              <Dialog open={showStatusDialog} onOpenChange={setShowStatusDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Edit className="h-4 w-4 mr-2" />
                    Update Status
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Update Project Status</DialogTitle>
                    <DialogDescription>
                      Change the project status and provide reasoning for the change.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>New Status</Label>
                      <Select value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as ProjectStatus)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select new status" />
                        </SelectTrigger>
                        <SelectContent>
                          {getAvailableStatuses().map((status) => (
                            <SelectItem key={status} value={status}>
                              <div className="flex items-center gap-2">
                                {getStatusIcon(status as ProjectStatus)}
                                {status}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Reason</Label>
                      <Select value={reason} onValueChange={setReason}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="review_complete">Review Complete</SelectItem>
                          <SelectItem value="approval_granted">Approval Granted</SelectItem>
                          <SelectItem value="requirements_met">Requirements Met</SelectItem>
                          <SelectItem value="issues_resolved">Issues Resolved</SelectItem>
                          <SelectItem value="phase_complete">Phase Complete</SelectItem>
                          <SelectItem value="administrative">Administrative</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Comments</Label>
                      <Textarea
                        placeholder="Add any additional comments about this status change..."
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setShowStatusDialog(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleStatusChange} disabled={!selectedStatus || !reason}>
                        Update Status
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Badge className={getStatusColor(currentWorkflow.currentStatus)}>
              {getStatusIcon(currentWorkflow.currentStatus)}
              <span className="ml-2">{currentWorkflow.currentStatus}</span>
            </Badge>
            <span className="text-muted-foreground">
              {getStatusDescription(currentWorkflow.currentStatus)}
            </span>
          </div>

          {/* Progress Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                currentWorkflow.requiredApprovals.compliance ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <CheckCircle className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium">Compliance</div>
              <div className="text-xs text-muted-foreground">
                {currentWorkflow.requiredApprovals.compliance ? 'Approved' : 'Pending'}
              </div>
            </div>
            <div className="text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                currentWorkflow.requiredApprovals.legal ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <CheckCircle className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium">Legal</div>
              <div className="text-xs text-muted-foreground">
                {currentWorkflow.requiredApprovals.legal ? 'Approved' : 'Pending'}
              </div>
            </div>
            <div className="text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                currentWorkflow.requiredApprovals.financial ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <CheckCircle className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium">Financial</div>
              <div className="text-xs text-muted-foreground">
                {currentWorkflow.requiredApprovals.financial ? 'Approved' : 'Pending'}
              </div>
            </div>
            <div className="text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                currentWorkflow.requiredApprovals.admin ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <CheckCircle className="h-4 w-4" />
              </div>
              <div className="text-sm font-medium">Admin</div>
              <div className="text-xs text-muted-foreground">
                {currentWorkflow.requiredApprovals.admin ? 'Approved' : 'Pending'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Status History
          </CardTitle>
          <CardDescription>Complete history of status changes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentWorkflow.statusHistory
              .sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime())
              .map((history, index) => (
              <div key={history.id} className="flex gap-4 pb-4 border-b last:border-b-0">
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(history.status)}`}>
                    {getStatusIcon(history.status)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{history.status}</span>
                    {history.previousStatus && (
                      <>
                        <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">from {history.previousStatus}</span>
                      </>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    Changed by {history.changedBy} • {new Date(history.changedAt).toLocaleDateString('en-AU', {
                      day: 'numeric',
                      month: 'short', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                  {history.comments && (
                    <div className="text-sm bg-gray-50 p-2 rounded">
                      {history.comments}
                    </div>
                  )}
                  {history.reviewNotes && (
                    <div className="text-sm bg-blue-50 p-2 rounded mt-2">
                      <strong>Review Notes:</strong> {history.reviewNotes}
                    </div>
                  )}
                  {history.requiredActions && history.requiredActions.length > 0 && (
                    <div className="text-sm bg-amber-50 p-2 rounded mt-2">
                      <strong>Required Actions:</strong>
                      <ul className="list-disc list-inside mt-1">
                        {history.requiredActions.map((action, idx) => (
                          <li key={idx}>{action}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Assigned Reviewers */}
      {currentWorkflow.assignedReviewers && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Assigned Reviewers
            </CardTitle>
            <CardDescription>Team members responsible for review processes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentWorkflow.assignedReviewers.compliance && (
                <div>
                  <div className="font-medium mb-2">Compliance Team</div>
                  <div className="space-y-1">
                    {currentWorkflow.assignedReviewers.compliance.map((reviewer) => (
                      <Badge key={reviewer} variant="outline">{reviewer}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {currentWorkflow.assignedReviewers.legal && (
                <div>
                  <div className="font-medium mb-2">Legal Team</div>
                  <div className="space-y-1">
                    {currentWorkflow.assignedReviewers.legal.map((reviewer) => (
                      <Badge key={reviewer} variant="outline">{reviewer}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {currentWorkflow.assignedReviewers.financial && (
                <div>
                  <div className="font-medium mb-2">Financial Team</div>
                  <div className="space-y-1">
                    {currentWorkflow.assignedReviewers.financial.map((reviewer) => (
                      <Badge key={reviewer} variant="outline">{reviewer}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {currentWorkflow.assignedReviewers.admin && (
                <div>
                  <div className="font-medium mb-2">Admin Team</div>
                  <div className="space-y-1">
                    {currentWorkflow.assignedReviewers.admin.map((reviewer) => (
                      <Badge key={reviewer} variant="outline">{reviewer}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Deadlines */}
      {currentWorkflow.deadlines && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Important Deadlines
            </CardTitle>
            <CardDescription>Key dates and deadlines for project milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentWorkflow.deadlines.complianceDeadline && (
                <div className="flex justify-between items-center">
                  <span>Compliance Review Deadline</span>
                  <Badge variant="outline">
                    {new Date(currentWorkflow.deadlines.complianceDeadline).toLocaleDateString('en-AU')}
                  </Badge>
                </div>
              )}
              {currentWorkflow.deadlines.legalDeadline && (
                <div className="flex justify-between items-center">
                  <span>Legal Review Deadline</span>
                  <Badge variant="outline">
                    {new Date(currentWorkflow.deadlines.legalDeadline).toLocaleDateString('en-AU')}
                  </Badge>
                </div>
              )}
              {currentWorkflow.deadlines.financialDeadline && (
                <div className="flex justify-between items-center">
                  <span>Financial Review Deadline</span>
                  <Badge variant="outline">
                    {new Date(currentWorkflow.deadlines.financialDeadline).toLocaleDateString('en-AU')}
                  </Badge>
                </div>
              )}
              {currentWorkflow.deadlines.launchDeadline && (
                <div className="flex justify-between items-center">
                  <span>Target Launch Date</span>
                  <Badge variant="outline">
                    {new Date(currentWorkflow.deadlines.launchDeadline).toLocaleDateString('en-AU')}
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}