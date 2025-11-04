export type FundingStatus = "pending" | "approved" | "released" | "completed" | "cancelled"
export type EscrowStatus = "pending" | "funded" | "released" | "returned"
export type ComplianceCheckType = "kyc" | "aml" | "regulatory" | "financial" | "technical"

export interface MilestoneFunding {
  id: string
  milestoneId: string
  projectId: string
  developerId: string

  // Funding Details
  requestedAmount: number
  approvedAmount?: number
  releasedAmount?: number
  currency: "AUD"

  // Status & Timeline
  status: FundingStatus
  requestDate: Date
  approvalDate?: Date
  releaseDate?: Date

  // Escrow Management
  escrowAccountId: string
  escrowStatus: EscrowStatus
  escrowBalance: number

  // Compliance & Verification
  complianceChecks: ComplianceCheck[]
  kycVerified: boolean
  amlCleared: boolean
  regulatoryApproved: boolean

  // Approval Chain
  approvedBy: string[]
  requiredApprovers: string[]

  // Documentation
  supportingDocuments: string[]
  releaseConditions: string[]

  createdAt: Date
  updatedAt: Date
}

export interface ComplianceCheck {
  id: string
  type: ComplianceCheckType
  status: "pending" | "passed" | "failed" | "requires_review"
  checkedBy: string
  checkedAt: Date
  notes?: string
  failureReason?: string
  requiredActions?: string[]
}

export interface EscrowAccount {
  id: string
  projectId: string
  accountNumber: string
  balance: number
  currency: "AUD"

  // Account Details
  bankName: string
  accountName: string
  bsb: string

  // Status & Management
  status: "active" | "closed" | "frozen"
  managedBy: string // Luxivana admin ID

  // Transaction History
  transactions: EscrowTransaction[]

  createdAt: Date
  updatedAt: Date
}

export interface EscrowTransaction {
  id: string
  escrowAccountId: string
  type: "deposit" | "release" | "return" | "fee"
  amount: number
  description: string
  reference: string

  // Related Entities
  milestoneId?: string
  investorId?: string
  developerId?: string

  // Status & Verification
  status: "pending" | "completed" | "failed"
  verifiedBy?: string
  verificationDate?: Date

  createdAt: Date
}

export interface FundingRequest {
  id: string
  milestoneId: string
  projectId: string
  developerId: string

  // Request Details
  requestedAmount: number
  justification: string
  evidenceProvided: string[]

  // Milestone Verification
  milestoneProgress: number
  completionEvidence: string[]
  qualityAssessment?: string

  // Compliance Status
  complianceStatus: "pending" | "verified" | "failed"
  complianceNotes?: string

  // Approval Workflow
  workflowId: string
  currentApprovalStage: number

  // Timeline
  requestDate: Date
  targetReleaseDate: Date
  actualReleaseDate?: Date

  createdAt: Date
  updatedAt: Date
}

export interface PaymentRelease {
  id: string
  fundingRequestId: string
  milestoneId: string

  // Payment Details
  amount: number
  currency: "AUD"
  paymentMethod: "bank_transfer" | "escrow_release"

  // Recipient Information
  recipientId: string
  recipientName: string
  recipientAccount: {
    accountName: string
    accountNumber: string
    bsb: string
    bankName: string
  }

  // Authorization
  authorizedBy: string[]
  authorizationDate: Date

  // Processing
  status: "authorized" | "processing" | "completed" | "failed"
  transactionId?: string
  processingDate?: Date
  completionDate?: Date

  // Compliance
  amlCheckPassed: boolean
  regulatoryReporting: boolean

  createdAt: Date
  updatedAt: Date
}
