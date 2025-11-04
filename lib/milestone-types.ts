export type MilestoneStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "approved"
  | "rejected"
  | "changes_requested"
  | "completed"

export type ApprovalAction = "approve" | "reject" | "request_changes"

export interface MilestoneEvidence {
  id: string
  type: "image" | "document" | "link"
  url: string
  title: string
  description: string
  uploadedAt: string
  uploadedBy: string
}

export interface MilestoneDependency {
  id: string
  dependsOnMilestoneId: string
  dependencyType: "finish_to_start" | "start_to_start" | "finish_to_finish" | "start_to_finish"
  lagDays: number
}

export interface Milestone {
  id: string
  projectId: string
  title: string
  description: string
  plannedDate: string
  dueDate: string
  actualCompletionDate?: string
  status: MilestoneStatus
  progress: number // 0-100
  priority: "low" | "medium" | "high" | "critical"
  assignedTo: string[]
  dependencies: MilestoneDependency[]
  evidence: MilestoneEvidence[]
  budget: {
    allocated: number
    spent: number
    remaining: number
  }
  approvals: MilestoneApproval[]
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface MilestoneApproval {
  id: string
  milestoneId: string
  reviewerId: string
  reviewerName: string
  reviewerRole: string
  action: ApprovalAction
  reason: string
  comments: string
  reviewedAt: string
  requiredChanges?: string[]
}

export interface ApprovalWorkflow {
  id: string
  entityType: "project" | "milestone"
  entityId: string
  currentStage: number
  totalStages: number
  stages: ApprovalStage[]
  status: "pending" | "approved" | "rejected" | "changes_requested"
  createdAt: string
  updatedAt: string
}

export interface ApprovalStage {
  id: string
  stageNumber: number
  title: string
  description: string
  requiredApprovers: string[]
  approvedBy: string[]
  rejectedBy: string[]
  status: "pending" | "approved" | "rejected" | "changes_requested"
  dueDate: string
  completedAt?: string
}

export interface MilestoneTemplate {
  id: string
  name: string
  description: string
  projectType: string
  milestones: Omit<Milestone, "id" | "projectId" | "createdAt" | "updatedAt" | "createdBy">[]
}
