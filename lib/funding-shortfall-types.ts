export type FundingShortfallAction = "return_funds" | "cover_gap" | "extend_marketing" | "scale_project"
export type FundingStatus = "active" | "approaching_deadline" | "deadline_reached" | "shortfall_detected" | "decision_pending" | "funds_returned" | "gap_covered" | "extended" | "cancelled"
export type FundingDecisionStatus = "pending" | "approved" | "rejected" | "executed" | "completed"

// Enhanced project integration
export interface ProjectIntegration {
  projectId: string
  projectName: string
  projectType: "residential" | "commercial" | "mixed_use" | "development"
  totalInvestors: number
  leadDeveloper: string
  complianceStatus: "compliant" | "pending_review" | "non_compliant"
}

export interface FundingShortfall {
  id: string
  projectId: string
  project: ProjectIntegration
  
  // Funding Details
  targetAmount: number
  currentAmount: number
  shortfallAmount: number
  shortfallPercentage: number
  minimumViableAmount: number
  
  // Timeline
  originalDeadline: Date
  currentDeadline: Date
  detectedAt: Date
  
  // Decision Making
  recommendedAction: FundingShortfallAction
  selectedAction?: FundingShortfallAction
  decisionMadeAt?: Date
  decisionMadeBy?: string
  decisionStatus: FundingDecisionStatus
  
  // Action Details
  actionDetails?: {
    // Return Funds
    refundAmount?: number
    refundDeadline?: Date
    refundProcessingFee?: number
    refundReason?: string
    
    // Gap Coverage
    coverageSource?: "company_reserves" | "developer_contribution" | "bridge_loan" | "investor_additional"
    coverageAmount?: number
    isLoan?: boolean
    loanTerms?: {
      interestRate: number
      repaymentPeriod: number
      collateral?: string
    }
    
    // Marketing Extension
    extensionDays?: number
    newDeadline?: Date
    marketingBudget?: number
    marketingChannels?: string[]
    
    // Project Scaling
    scalingFactor?: number
    newProjectScope?: string
    adjustedReturns?: number
    scopeAdjustments?: string[]
  }
  
  // Impact Assessment
  impact: {
    investorCount: number
    developmentTimeline: number // days delay/advance
    returnAdjustment: number // percentage change
    riskLevelChange: "decreased" | "unchanged" | "increased"
    complianceImpact: "none" | "minor" | "significant"
  }
  
  // Communications
  notifications: {
    id: string
    recipient: "investors" | "developer" | "compliance" | "management"
    type: "alert" | "update" | "decision_required" | "completion"
    sentAt: Date
    content: string
  }[]
  
  // Status and Tracking
  status: FundingStatus
  priority: "low" | "medium" | "high" | "critical"
  assignedTo?: string
  createdAt: Date
  updatedAt: Date
}

// Configuration for minimum funding requirements
export interface MinimumFundingThreshold {
  projectId: string
  minimumPercentage: number // e.g., 80% of target
  minimumAmount: number
  gracePeriodDays: number
  autoReturnThreshold: number // percentage below which auto-return triggers
  actionOptions: FundingShortfallAction[]
  decisionTimeframe: number // hours to make decision
}

// Extension management
export interface FundingExtension {
  id: string
  projectId: string
  originalDeadline: Date
  newDeadline: Date
  extensionDays: number
  extensionFee: number
  marketingBudgetIncrease: number
  approvedBy: string
  approvedAt: Date
  reason: string
  conditions: string[]
}

// Gap coverage tracking
export interface GapCoverage {
  id: string
  projectId: string
  shortfallAmount: number
  coverageAmount: number
  coverageSource: "company_reserves" | "developer_contribution" | "bridge_loan"
  isLoan: boolean
  loanTerms?: {
    interestRate: number
    repaymentPeriod: number
    repaymentSchedule: string
    collateral?: string
  }
  approvedBy: string
  approvedAt: Date
  fundedAt?: Date
  status: "approved" | "funded" | "repaid" | "defaulted"
}

// Refund processing
export interface InvestorRefund {
  id: string
  projectId: string
  investorId: string
  originalInvestment: number
  refundAmount: number
  processingFee: number
  reason: string
  initiatedBy: string
  initiatedAt: Date
  processedAt?: Date
  status: "initiated" | "processing" | "completed" | "failed"
  paymentMethod: string
  transactionId?: string
}

// Action execution tracking
export interface FundingActionExecution {
  id: string
  shortfallId: string
  action: FundingShortfallAction
  executedBy: string
  executedAt: Date
  parameters: Record<string, any>
  result: {
    success: boolean
    affectedInvestors: number
    totalAmount: number
    completedAt?: Date
    errors?: string[]
  }
  auditTrail: {
    timestamp: Date
    action: string
    details: string
    actor: string
  }[]
}

export interface FundingShortfallNotification {
  id: string
  type: "warning" | "decision_required" | "action_taken" | "refund_processed"
  recipientType: "investors" | "developer" | "admin" | "all"
  subject: string
  message: string
  sentAt: Date
  responseRequired?: boolean
  responseDeadline?: Date
}

export interface MinimumFundingThreshold {
  projectId: string
  minimumPercentage: number // e.g., 80% of target
  minimumAmount: number
  gracePeriodDays: number
  autoReturnThreshold: number // percentage below which auto-return triggers
  actionOptions: FundingShortfallAction[]
  decisionTimeframe: number // hours to make decision
}

export interface FundingExtension {
  id: string
  projectId: string
  originalDeadline: Date
  newDeadline: Date
  extensionDays: number
  reason: string
  approvedBy: string
  marketingBoost?: {
    additionalBudget: number
    channels: string[]
    targetMetrics: {
      expectedAdditionalInvestors: number
      expectedAdditionalAmount: number
    }
  }
  createdAt: Date
}

export interface GapCoverage {
  id: string
  projectId: string
  shortfallAmount: number
  coveredAmount: number
  coverageSource: "platform" | "developer" | "combined"
  
  // Terms
  isLoan: boolean
  interestRate?: number
  repaymentTerms?: string
  priorityRights?: string
  
  // Developer Contribution
  developerContribution?: number
  developerEquityDilution?: number
  
  // Platform Contribution  
  platformContribution?: number
  platformFeeReduction?: number
  
  // Combined Terms
  combinedTerms?: {
    developerShare: number
    platformShare: number
    sharedRisk: boolean
  }
  
  approvedBy: string[]
  executedAt: Date
  createdAt: Date
}

export interface InvestorRefund {
  id: string
  projectId: string
  investorId: string
  originalInvestment: number
  refundAmount: number
  processingFee: number
  refundReason: string
  
  // Processing
  refundMethod: "bank_transfer" | "wallet_credit" | "check"
  bankDetails?: {
    accountName: string
    accountNumber: string
    bsb: string
    bankName: string
  }
  
  // Status & Timeline
  status: "pending" | "processing" | "completed" | "failed"
  initiatedAt: Date
  processedAt?: Date
  completedAt?: Date
  
  // Tracking
  transactionId?: string
  confirmationNumber?: string
  
  createdAt: Date
  updatedAt: Date
}

export interface FundingDecisionWorkflow {
  id: string
  projectId: string
  shortfallId: string
  
  // Decision Participants
  requiredApprovers: {
    investors: boolean
    developer: boolean
    admin: boolean
  }
  
  // Voting/Approval
  investorVotes?: {
    total: number
    inFavor: number
    against: number
    abstain: number
    votingDeadline: Date
  }
  
  developerApproval?: {
    approved: boolean
    approvedAt?: Date
    conditions?: string[]
  }
  
  adminApproval?: {
    approved: boolean
    approvedBy?: string
    approvedAt?: Date
    riskAssessment?: string
  }
  
  // Decision Timeline
  decisionDeadline: Date
  escalationDate: Date
  finalDecisionDate?: Date
  
  status: "pending" | "voting" | "approved" | "rejected" | "escalated" | "completed"
  createdAt: Date
  updatedAt: Date
}

export interface ProjectScaling {
  id: string
  projectId: string
  originalScope: {
    amount: number
    description: string
    specifications: any
  }
  scaledScope: {
    amount: number
    description: string
    specifications: any
    adjustments: string[]
  }
  
  // Financial Impact
  costSavings: number
  timelineSavings: number // days
  returnAdjustment: number // percentage
  
  // Approvals
  investorConsent: boolean
  developerConsent: boolean
  adminApproval: boolean
  
  implementedAt?: Date
  createdAt: Date
}