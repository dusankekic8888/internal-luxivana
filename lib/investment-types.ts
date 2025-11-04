export type InvestmentType = "equity" | "debt" | "mixed"
export type InvestmentStatus = "draft" | "open" | "funding" | "funded" | "active" | "exited" | "cancelled"
export type CapitalStackPosition = "senior_debt" | "mezzanine" | "preferred_equity" | "common_equity"
export type PaymentMethod = "card" | "bank_transfer" | "ach" | "wire"
export type CommitmentStatus = "pending" | "under_review" | "approved" | "rejected" | "funded" | "refunded"
export type CheckoutStatus = "created" | "processing" | "succeeded" | "requires_action" | "requires_payment_method" | "failed"

export interface Investment {
  id: string
  projectId: string
  type: InvestmentType
  title: string
  description: string
  location: {
    address: string
    city: string
    state: string
    country: string
  }

  // Financial Terms
  minimumInvestment: number
  maximumInvestment?: number
  totalTargetAmount: number
  currentlyRaised: number
  stepSize?: number // Increment for investment amounts
  pricePerUnit?: number // For fractional ownership

  // Fees
  platformFee: number // Percentage
  paymentFee: number // Percentage
  managementFee?: number // Annual percentage
  performanceFee?: number // Percentage of profits

  // Equity Investment Terms
  projectedIRR?: number
  projectedCapitalAppreciation?: number
  projectedMOIC?: number // Multiple of Invested Capital
  profitSharingStructure?: {
    developerShare: number
    investorShare: number
    luxivanaFee: number
  }

  // Debt Investment Terms
  interestRate?: number
  repaymentSchedule?: "monthly" | "quarterly" | "annual" | "maturity"
  capitalStackPosition?: CapitalStackPosition
  securityType?: "first_mortgage" | "second_mortgage" | "unsecured" | "guaranteed"
  loanToValue?: number // LTV ratio

  // Risk & Timeline
  riskLevel: "low" | "medium" | "high"
  riskFactors: string[]
  termMonths: number
  lockupMonths: number
  expectedStartDate: Date
  expectedExitDate: Date

  // Legal Documents
  documents: {
    ppm?: string // Private Placement Memorandum
    subscriptionAgreement?: string
    termSheet?: string
    riskDisclosure?: string
    faq?: string
  }

  // Status & Approval
  status: InvestmentStatus
  isAccreditedOnly: boolean
  jurisdictionRestrictions: string[]
  maxInvestorsLimit?: number
  currentInvestorCount: number

  // Developer Information
  developerId: string
  developerEquity: number
  bankFinancing: number
  externalCapitalRequired: number

  // Compliance
  complianceChecks: {
    kycRequired: boolean
    amlRequired: boolean
    sanctionsCheck: boolean
    pepCheck: boolean
    jurisdictionCheck: boolean
  }

  createdAt: Date
  updatedAt: Date
}

export interface InvestmentIntent {
  id: string
  investmentId: string
  investorId: string
  investmentType: InvestmentType
  amount: number
  units?: number
  calculationBreakdown: {
    subtotal: number
    platformFee: number
    paymentFee: number
    taxes: number
    totalDue: number
    estimatedOwnership?: number // For equity
    expectedCouponSchedule?: Array<{ date: Date; amount: number }> // For debt
  }
  status: "created" | "expired" | "converted"
  expiresAt: Date
  idempotencyKey: string
  stripePaymentIntentId?: string
  createdAt: Date
}

export interface PaymentRecord {
  id: string
  investmentIntentId: string
  stripePaymentIntentId: string
  stripeChargeId?: string
  method: PaymentMethod
  status: CheckoutStatus
  amount: number
  currency: string
  receiptUrl?: string
  failureReason?: string
  metadata: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

export interface InvestorCommitment {
  id: string
  investmentId: string
  investorId: string
  investmentIntentId: string
  paymentRecordId: string
  amount: number
  units?: number
  type: InvestmentType
  status: CommitmentStatus
  commitmentDate: Date
  fundingDate?: Date
  exitDate?: Date

  // Approval Process
  approvedBy?: string
  approvalDate?: Date
  rejectionReason?: string
  rejectionReasonCodes?: string[]

  // Returns Tracking
  totalReturns?: number
  currentValue?: number
  distributionsReceived?: number

  // Legal
  subscriptionAgreementSigned?: boolean
  subscriptionAgreementDate?: Date
  certificateIssued?: boolean
  certificateNumber?: string

  createdAt: Date
  updatedAt: Date
}

export interface LedgerEntry {
  id: string
  userId: string
  investmentId?: string
  commitmentId?: string
  type: "commitment" | "fee" | "refund" | "distribution" | "exit"
  amount: number
  currency: string
  description: string
  referenceId: string // Links to stripe payment, commitment, etc.
  metadata: Record<string, any>
  timestamp: Date
  createdBy: string
}

export interface AuditLog {
  id: string
  actorId: string
  actorType: "investor" | "developer" | "admin" | "system"
  action: string
  resource: string
  resourceId: string
  reasonCodes?: string[]
  metadata: Record<string, any>
  ipAddress?: string
  userAgent?: string
  timestamp: Date
}

export interface ComplianceCheck {
  id: string
  userId: string
  investmentId: string
  checkType: "kyc" | "aml" | "sanctions" | "pep" | "jurisdiction" | "suitability"
  status: "pending" | "passed" | "failed" | "requires_review"
  result: Record<string, any>
  performedAt: Date
  performedBy: string
}

export interface InvestmentInvitation {
  id: string
  investmentId: string
  developerId: string
  email: string
  maxAllocation?: number
  personalizedMessage?: string
  invitationCode: string
  status: "sent" | "opened" | "clicked" | "committed" | "expired"
  sentAt: Date
  openedAt?: Date
  clickedAt?: Date
  committedAt?: Date
  expiresAt: Date
}

export interface InvestmentCalculation {
  investmentType: InvestmentType
  amount: number
  units?: number
  pricePerUnit: number
  platformFee: number
  paymentFee: number
  taxes: number
  subtotal: number
  totalDue: number
  estimatedOwnership?: number
  lockupEndDate: Date
  expectedCouponSchedule?: Array<{
    date: Date
    amount: number
    type: "interest" | "principal"
  }>
}

export interface InvestmentPerformance {
  investmentId: string
  currentValue: number
  totalDistributions: number
  unrealizedGains: number
  realizedGains: number
  irr: number
  multiple: number
  lastUpdated: Date
}

export interface WaterfallDistribution {
  id: string
  investmentId: string
  totalAmount: number
  distributions: {
    recipientId: string
    recipientType: "developer" | "investor" | "luxivana"
    amount: number
    percentage: number
  }[]
  distributionDate: Date
  reason: "rental_income" | "refinancing" | "sale" | "partial_exit"
}
