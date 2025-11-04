"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { CheckCircle, XCircle, Clock, AlertCircle, FileText } from "lucide-react"
import type { ApprovalWorkflow } from "@/lib/milestone-types"

interface ApprovalWorkflowProps {
  workflow: ApprovalWorkflow
  onApprove: (stageId: string, comments: string) => void
  onReject: (stageId: string, reason: string, comments: string) => void
  onRequestChanges: (stageId: string, changes: string[], comments: string) => void
  isReviewer?: boolean
  currentUserRole?: string
}

export function ApprovalWorkflowComponent({
  workflow,
  onApprove,
  onReject,
  onRequestChanges,
  isReviewer = false,
  currentUserRole = "user",
}: ApprovalWorkflowProps) {
  const [activeAction, setActiveAction] = useState<string | null>(null)
  const [comments, setComments] = useState("")
  const [rejectionReason, setRejectionReason] = useState("")
  const [requestedChanges, setRequestedChanges] = useState<string[]>([])
  const [newChange, setNewChange] = useState("")

  const getStageIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-primary" />
      case "rejected":
        return <XCircle className="h-5 w-5 text-destructive" />
      case "changes_requested":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      default:
        return <Clock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStageVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default"
      case "rejected":
        return "destructive"
      case "changes_requested":
        return "outline"
      default:
        return "secondary"
    }
  }

  const handleApprove = (stageId: string) => {
    onApprove(stageId, comments)
    setActiveAction(null)
    setComments("")
  }

  const handleReject = (stageId: string) => {
    onReject(stageId, rejectionReason, comments)
    setActiveAction(null)
    setComments("")
    setRejectionReason("")
  }

  const handleRequestChanges = (stageId: string) => {
    onRequestChanges(stageId, requestedChanges, comments)
    setActiveAction(null)
    setComments("")
    setRequestedChanges([])
  }

  const addChange = () => {
    if (newChange.trim()) {
      setRequestedChanges([...requestedChanges, newChange.trim()])
      setNewChange("")
    }
  }

  const removeChange = (index: number) => {
    setRequestedChanges(requestedChanges.filter((_, i) => i !== index))
  }

  const currentStage = workflow.stages.find((stage) => stage.stageNumber === workflow.currentStage)
  const canReview = isReviewer && currentStage && currentStage.status === "pending"

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Approval Workflow
            </CardTitle>
            <Badge variant={getStageVariant(workflow.status)}>{workflow.status.replace("_", " ")}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">
                Stage {workflow.currentStage} of {workflow.totalStages}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${(workflow.currentStage / workflow.totalStages) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approval Stages */}
      <div className="space-y-4">
        {workflow.stages.map((stage, index) => (
          <Card key={stage.id} className={stage.stageNumber === workflow.currentStage ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStageIcon(stage.status)}
                  <div>
                    <h4 className="font-medium">{stage.title}</h4>
                    <p className="text-sm text-muted-foreground">{stage.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={getStageVariant(stage.status)}>{stage.status.replace("_", " ")}</Badge>
                  {stage.stageNumber === workflow.currentStage && (
                    <Badge variant="outline" className="text-xs">
                      Current
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-sm font-medium mb-2">Required Approvers</h5>
                  <div className="space-y-2">
                    {stage.requiredApprovers.map((approver, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {approver
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{approver}</span>
                        {stage.approvedBy.includes(approver) && <CheckCircle className="h-4 w-4 text-primary" />}
                        {stage.rejectedBy.includes(approver) && <XCircle className="h-4 w-4 text-destructive" />}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-medium mb-2">Timeline</h5>
                  <div className="space-y-1 text-sm">
                    <p className="text-muted-foreground">Due: {new Date(stage.dueDate).toLocaleDateString()}</p>
                    {stage.completedAt && (
                      <p className="text-muted-foreground">
                        Completed: {new Date(stage.completedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Review Actions */}
              {canReview && stage.stageNumber === workflow.currentStage && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <h5 className="font-medium">Review Actions</h5>
                    <div className="flex gap-2">
                      <Button
                        variant={activeAction === "approve" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveAction(activeAction === "approve" ? null : "approve")}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant={activeAction === "reject" ? "destructive" : "outline"}
                        size="sm"
                        onClick={() => setActiveAction(activeAction === "reject" ? null : "reject")}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                      <Button
                        variant={activeAction === "changes" ? "secondary" : "outline"}
                        size="sm"
                        onClick={() => setActiveAction(activeAction === "changes" ? null : "changes")}
                      >
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Request Changes
                      </Button>
                    </div>

                    {/* Action Forms */}
                    {activeAction === "approve" && (
                      <div className="space-y-3 p-4 border rounded-lg bg-primary/5">
                        <Label>Approval Comments (Optional)</Label>
                        <Textarea
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          placeholder="Add any comments about your approval..."
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <Button onClick={() => handleApprove(stage.id)}>Confirm Approval</Button>
                          <Button variant="outline" onClick={() => setActiveAction(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeAction === "reject" && (
                      <div className="space-y-3 p-4 border rounded-lg bg-destructive/5">
                        <Label>Rejection Reason *</Label>
                        <Textarea
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Please provide a reason for rejection..."
                          rows={2}
                        />
                        <Label>Additional Comments</Label>
                        <Textarea
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          placeholder="Add any additional comments..."
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <Button
                            variant="destructive"
                            onClick={() => handleReject(stage.id)}
                            disabled={!rejectionReason.trim()}
                          >
                            Confirm Rejection
                          </Button>
                          <Button variant="outline" onClick={() => setActiveAction(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeAction === "changes" && (
                      <div className="space-y-3 p-4 border rounded-lg bg-yellow-50">
                        <Label>Required Changes *</Label>
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={newChange}
                              onChange={(e) => setNewChange(e.target.value)}
                              placeholder="Describe a required change..."
                              className="flex-1 px-3 py-2 border rounded-md text-sm"
                              onKeyPress={(e) => e.key === "Enter" && addChange()}
                            />
                            <Button size="sm" onClick={addChange}>
                              Add
                            </Button>
                          </div>
                          {requestedChanges.map((change, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-white border rounded">
                              <span className="text-sm">{change}</span>
                              <Button variant="ghost" size="sm" onClick={() => removeChange(idx)}>
                                ×
                              </Button>
                            </div>
                          ))}
                        </div>
                        <Label>Comments</Label>
                        <Textarea
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          placeholder="Add any additional comments..."
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleRequestChanges(stage.id)}
                            disabled={requestedChanges.length === 0}
                          >
                            Request Changes
                          </Button>
                          <Button variant="outline" onClick={() => setActiveAction(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
