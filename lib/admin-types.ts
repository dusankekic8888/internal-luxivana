// Phase 1 - Onboarding & KYC with Stripe Identity Integration

export type UserRole = "developer" | "investor" | "property_manager" | "admin"

export type KYCStatus = "pending" | "email_verification_required" | "stripe_verification_pending" | "stripe_verification_submitted" | "verified" | "rejected" | "manual_review" | "expired"

export type EmailTemplate = "welcome" | "verify_email" | "kyc_submitted" | "kyc_approved" | "kyc_rejected" | "pm_invite" | "pm_invite_accepted" | "password_reset"

export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  role: UserRole
  status: "active" | "inactive" | "suspended" | "pending"
  
  // Email verification
  emailVerified: boolean
  emailVerificationToken?: string
  emailVerificationSentAt?: Date
  emailVerifiedAt?: Date
  
  // KYC/Stripe Identity
  kycStatus: KYCStatus
  stripeVerificationSessionId?: string
  stripeVerificationStatus?: "created" | "requires_input" | "processing" | "verified" | "canceled" | "failed"
  stripeVerificationUrl?: string
  stripeVerificationMetadata?: Record<string, any>
  kycSubmittedAt?: Date
  kycCompletedAt?: Date
  kycRejectionReason?: string
  manualReviewNotes?: string
  
  // Additional profile data based on role
  companyName?: string // For developers
  businessRegistrationNumber?: string // For developers
  investorType?: "individual" | "institutional" | "accredited" // For investors
  managementLicense?: string // For property managers
  
  // Timestamps
  createdAt: Date
  updatedAt: Date
  lastLoginAt?: Date
  
  metadata: Record<string, any>
}

// Document types for KYC verification
export type KYCDocumentType = 
  | "passport"
  | "drivers_license" 
  | "national_id"
  | "selfie"
  | "business_registration"
  | "tax_document"
  | "bank_statement"
  | "utility_bill"

// Verification document interface
export interface VerificationDocument {
  id: string
  type: KYCDocumentType
  status: 'pending' | 'processing' | 'verified' | 'rejected'
  stripeFileId?: string
  submittedAt: Date
  verifiedAt?: Date
  rejectionReason?: string
}

// Personal verification data
export interface PersonalVerificationData {
  firstName: string
  lastName: string
  dateOfBirth: string
  address: {
    line1: string
    line2?: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  idNumber: string
  phoneNumber: string
}

// Business verification data
export interface BusinessVerificationData {
  legalName: string
  businessType: 'corporation' | 'llc' | 'partnership' | 'sole_proprietorship'
  registrationNumber: string
  taxId: string
  address: {
    line1: string
    line2?: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  industry: string
  website?: string
  directors: BusinessDirector[]
  ultimateBeneficialOwners: UltimateBeneficialOwner[]
}

// Business director interface
export interface BusinessDirector {
  firstName: string
  lastName: string
  dateOfBirth: string
  ownershipPercentage: number
  address: {
    line1: string
    line2?: string
    city: string
    state: string
    postalCode: string
    country: string
  }
}

export interface Developer extends UserProfile {
  role: "developer"
  companyName: string
  businessRegistrationNumber: string
  businessAddress: Address
  abn?: string
  acn?: string
  kybStatus: KYCStatus
  stripeAccountId?: string
  ultimateBeneficialOwners: UltimateBeneficialOwner[]
  projects: string[] // Project IDs
  propertyManagers: string[] // PM user IDs
}

export interface Investor extends UserProfile {
  role: "investor"
  investorType: "individual" | "institutional" | "accredited"
  investmentCapacity: number
  riskTolerance: "conservative" | "moderate" | "aggressive"
  investmentHistory: InvestmentRecord[]
  portfolioValue: number
  availableFunds: number
  investmentPreferences: InvestmentPreferences
}

export interface PropertyManager extends UserProfile {
  role: "property_manager"
  managementLicense?: string
  assignedDeveloper?: string
  managedProperties: string[] // Property IDs
  invitedBy: string // Developer or Admin ID
  invitationToken?: string
  invitationAcceptedAt?: Date
  scope: string[] // Permissions/scope of access
}

export interface Admin extends UserProfile {
  role: "admin"
  permissions: AdminPermission[]
  adminLevel: "super" | "standard" | "limited"
  canOverrideKYC: boolean
  canManualReview: boolean
}

export interface UltimateBeneficialOwner {
  id: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  dateOfBirth: Date
  ownershipPercentage: number
  stripeVerificationSessionId?: string
  stripeVerificationStatus?: string
  kycStatus: KYCStatus
  verifiedAt?: Date
}

export interface InvestmentRecord {
  id: string
  projectId: string
  amount: number
  date: Date
  status: "active" | "completed" | "cancelled"
  returns: number
  roi: number
}

export interface InvestmentPreferences {
  minimumInvestment: number
  maximumInvestment: number
  preferredPropertyTypes: string[]
  preferredLocations: string[]
  investmentHorizon: "short" | "medium" | "long"
  autoInvestEnabled: boolean
}

export interface AdminPermission {
  resource: string
  actions: string[]
}

// Stripe Webhook Management
export interface StripeWebhookEvent {
  id: string
  eventId: string
  eventType: string
  userId?: string
  verificationSessionId?: string
  status: "received" | "processed" | "failed"
  payload: Record<string, any>
  signature: string
  processedAt?: Date
  errorMessage?: string
  retryCount: number
  createdAt: Date
}

// Email Management
export interface EmailLog {
  id: string
  recipient: string
  template: EmailTemplate
  subject: string
  status: "queued" | "sent" | "failed" | "bounced"
  sentAt?: Date
  failureReason?: string
  metadata: Record<string, any>
  createdAt: Date
}

// Invitation Management
export interface Invitation {
  id: string
  email: string
  role: UserRole
  invitedBy: string
  invitedByName: string
  token: string
  expiresAt: Date
  acceptedAt?: Date
  acceptedBy?: string
  status: "pending" | "accepted" | "expired" | "cancelled"
  scope?: string[] // For property managers
  projectId?: string // If invitation is project-specific
  metadata: Record<string, any>
  createdAt: Date
}

// KYC Verification Session
export interface KYCVerificationSession {
  id: string
  userId: string
  stripeSessionId: string
  sessionType: "document" | "document_and_selfie" | "company_verification"
  status: "created" | "requires_input" | "processing" | "verified" | "canceled" | "failed"
  verificationUrl: string
  returnUrl: string
  documentTypes: string[]
  requiredDocuments: string[]
  submittedDocuments: SubmittedDocument[]
  verificationResults?: VerificationResults
  failureReasons?: string[]
  expiresAt: Date
  createdAt: Date
  updatedAt: Date
}

export interface SubmittedDocument {
  id: string
  type: KYCDocumentType
  status: "pending" | "verified" | "failed"
  stripeFileId?: string
  verificationDetails?: any
  submittedAt: Date
  verifiedAt?: Date
}

export interface VerificationResults {
  identity: {
    firstName?: string
    lastName?: string
    dateOfBirth?: string
    address?: Address
    idNumber?: string
  }
  business?: {
    name?: string
    registrationNumber?: string
    address?: Address
    entityType?: string
  }
  checks: {
    documentAuthenticity: "pass" | "fail" | "pending"
    selfieMatch: "pass" | "fail" | "pending"
    addressVerification: "pass" | "fail" | "pending"
    nameMatch: "pass" | "fail" | "pending"
  }
  riskScore: number
  confidence: number
}

// Onboarding Flow Management
export interface OnboardingFlow {
  id: string
  userId: string
  role: UserRole
  currentStep: number
  totalSteps: number
  steps: OnboardingStep[]
  status: "in_progress" | "completed" | "abandoned"
  startedAt: Date
  completedAt?: Date
  abandonedAt?: Date
}

export interface OnboardingStep {
  stepNumber: number
  stepName: string
  stepType: "email_verification" | "basic_info" | "kyc_verification" | "stripe_verification" | "company_info" | "investment_preferences" | "property_manager_setup" | "admin_permissions" | "role_setup"
  status: "pending" | "in_progress" | "completed" | "skipped" | "failed"
  data?: Record<string, any>
  completedAt?: Date
  errorMessage?: string
}

export interface SystemAnalytics {
  totalUsers: number
  activeUsers: number
  newUsersThisMonth: number
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalInvestments: number
  platformRevenue: number
  kycApprovalRate: number
  averageProjectDuration: number
  userGrowthRate: number
  projectSuccessRate: number
  complianceScore: number
  amlAlerts: number
  pendingVettings: number
  fundsInEscrow: number
  distributionsPending: number
}

export interface UserActivity {
  id: string
  userId: string
  userName: string
  userRole: string
  action: string
  entityType: string
  entityId: string
  description: string
  ipAddress: string
  userAgent: string
  timestamp: string
  metadata?: Record<string, any>
}

// Project Vetting & Compliance
export interface ProjectVetting {
  id: string
  projectId: string
  projectName: string
  developerId: string
  developerName: string
  submittedAt: Date
  status: "submitted" | "under_review" | "approved" | "rejected" | "changes_requested"
  reviewedBy?: string
  reviewedAt?: Date
  vettingScore: number
  complianceChecks: ComplianceCheck[]
  riskAssessment: RiskAssessment
  rejectionReason?: string
  requiredChanges?: string[]
  dueDate: Date
}

export interface ComplianceCheck {
  id: string
  type: "financial_regulation" | "kyc_aml" | "documentation" | "legal_structure" | "insurance" | "permits"
  name: string
  status: "pending" | "passed" | "failed" | "not_applicable"
  details: string
  checkedBy?: string
  checkedAt?: Date
  notes?: string
}

export interface RiskAssessment {
  id: string
  overallRisk: "low" | "medium" | "high" | "critical"
  financialRisk: number
  legalRisk: number
  operationalRisk: number
  reputationalRisk: number
  factors: RiskFactor[]
  mitigationStrategies: string[]
  reviewDate: Date
}

export interface RiskFactor {
  category: "market" | "credit" | "liquidity" | "operational" | "regulatory" | "environmental"
  description: string
  impact: "low" | "medium" | "high"
  likelihood: "low" | "medium" | "high"
  severity: number
}

// Enhanced KYC & AML
export interface EnhancedKYC {
  id: string
  userId: string
  userType: "individual" | "corporate"
  verificationLevel: "basic" | "enhanced" | "institutional"
  status: "pending" | "in_progress" | "completed" | "failed" | "expired"
  documents: KYCDocumentExtended[]
  screeningResults: ScreeningResult[]
  riskRating: "low" | "medium" | "high"
  lastReviewDate: Date
  nextReviewDate: Date
  reviewedBy?: string
  notes: string[]
}

export interface KYCDocumentExtended {
  id: string
  type: "identity" | "address" | "financial" | "business" | "source_of_funds" | "beneficial_ownership"
  subType?: string
  fileName: string
  fileUrl: string
  status: "pending" | "verified" | "rejected" | "expired"
  expiryDate?: Date
  verificationMethod: "manual" | "automated" | "third_party"
  verifiedBy?: string
  verifiedAt?: Date
  rejectionReason?: string
}

export interface ScreeningResult {
  id: string
  type: "pep" | "sanctions" | "adverse_media" | "fraud" | "credit"
  provider: string
  result: "clear" | "match" | "false_positive"
  details: any
  screenedAt: Date
}

// Milestone & Fund Management
export interface MilestoneAudit {
  id: string
  projectId: string
  milestoneId: string
  milestoneName: string
  expectedCompletionDate: Date
  actualCompletionDate?: Date
  status: "pending" | "in_progress" | "submitted" | "approved" | "rejected" | "paid"
  deliverables: Deliverable[]
  auditedBy?: string
  auditedAt?: Date
  paymentAmount: number
  paymentStatus: "pending" | "processed" | "failed"
  complianceChecks: ComplianceCheck[]
  notes: string[]
}

export interface Deliverable {
  id: string
  name: string
  description: string
  type: "document" | "milestone_completion" | "inspection" | "certificate"
  status: "pending" | "submitted" | "approved" | "rejected"
  fileUrl?: string
  verifiedBy?: string
  verifiedAt?: Date
  notes?: string
}

// Financial Management & Transactions
export interface FundFlow {
  id: string
  projectId: string
  type: "capital_in" | "platform_fee" | "distribution" | "escrow_release" | "refund"
  amount: number
  currency: "AUD"
  fromAccount: string
  toAccount: string
  status: "pending" | "processing" | "completed" | "failed" | "reversed"
  transactionId?: string
  processedAt?: Date
  metadata: {
    investorId?: string
    developerId?: string
    milestoneId?: string
    feeType?: string
    distributionType?: string
  }
  complianceChecks: string[]
  auditTrail: AuditEntry[]
}

export interface AuditEntry {
  timestamp: Date
  action: string
  performedBy: string
  details: string
  ipAddress: string
}

// Contract & Document Management
export interface ContractTemplate {
  id: string
  name: string
  type: "investment_agreement" | "development_agreement" | "disclosure_statement" | "compliance_certificate"
  version: string
  status: "draft" | "active" | "deprecated"
  content: string
  variables: ContractVariable[]
  approvedBy: string
  approvedAt: Date
  regulatoryCompliance: string[]
}

export interface ContractVariable {
  name: string
  type: "text" | "number" | "date" | "boolean" | "currency"
  required: boolean
  description: string
  defaultValue?: any
}

export interface GeneratedContract {
  id: string
  templateId: string
  projectId: string
  parties: ContractParty[]
  status: "draft" | "pending_signature" | "signed" | "executed" | "terminated"
  generatedAt: Date
  signedAt?: Date
  content: string
  signatures: ContractSignature[]
}

export interface ContractParty {
  type: "investor" | "developer" | "luxivana"
  userId?: string
  entityName: string
  role: string
}

export interface ContractSignature {
  partyId: string
  signedAt: Date
  ipAddress: string
  signatureHash: string
  documentHash: string
}

// Wallet & Transaction Management
export interface UserWallet {
  id: string
  userId: string
  balance: number
  availableBalance: number
  lockedBalance: number
  currency: "AUD"
  lastUpdated: Date
  transactions: WalletTransaction[]
}

export interface WalletTransaction {
  id: string
  walletId: string
  type: "deposit" | "withdrawal" | "investment" | "distribution" | "fee" | "transfer" | "cashout" | "refund"
  amount: number
  currency: "AUD"
  status: "pending" | "processing" | "completed" | "failed" | "cancelled"
  description: string
  projectId?: string
  milestoneId?: string
  relatedTransactionId?: string
  metadata: {
    bankAccount?: string
    investmentDetails?: any
    feeType?: string
    exchangeRate?: number
  }
  createdAt: Date
  processedAt?: Date
  failureReason?: string
}

// Cash Out & Withdrawal System
export interface CashOutRequest {
  id: string
  userId: string
  amount: number
  currency: "AUD"
  type: "bank_transfer" | "reinvestment" | "partial_cashout"
  bankDetails?: BankDetails
  reinvestmentProjectId?: string
  status: "pending" | "approved" | "processing" | "completed" | "rejected" | "cancelled"
  requestedAt: Date
  processedAt?: Date
  adminNotes?: string
  rejectionReason?: string
  estimatedCompletionDate?: Date
  fees: {
    platformFee: number
    bankingFee: number
    totalFees: number
  }
}

export interface BankDetails {
  accountName: string
  accountNumber: string
  bsb: string
  bankName: string
  verified: boolean
  verifiedAt?: Date
}

// Enhanced Milestone System
export interface EnhancedMilestone {
  id: string
  projectId: string
  name: string
  description: string
  originalDate: Date
  currentDate: Date
  status: "pending" | "in_progress" | "submitted" | "approved" | "completed" | "overdue" | "extended"
  paymentAmount: number
  completionPercentage: number
  deliverables: MilestoneDeliverable[]
  extensionRequests: MilestoneExtension[]
  isOriginal: boolean
  parentMilestoneId?: string
  complianceChecks: ComplianceCheck[]
  paymentReleased: boolean
  releasedAt?: Date
}

export interface MilestoneExtension {
  id: string
  requestedBy: string
  requestedAt: Date
  reason: string
  additionalTime: number // days
  additionalFunding?: number
  newInterestRate?: number
  status: "pending" | "approved" | "rejected"
  approvedBy?: string
  approvedAt?: Date
  rejectionReason?: string
  impactAnalysis: {
    affectedInvestors: number
    totalImpact: number
    riskAssessment: string
  }
}

export interface MilestoneDeliverable {
  id: string
  name: string
  type: "document" | "inspection" | "completion_certificate" | "financial_report" | "progress_photo"
  status: "pending" | "submitted" | "approved" | "rejected"
  fileUrl?: string
  submittedAt?: Date
  approvedAt?: Date
  notes?: string
}

// Token Trading & Secondary Market
export interface TokenHolding {
  id: string
  userId: string
  projectId: string
  projectName: string
  tokenAmount: number
  originalPurchasePrice: number
  currentValue: number
  purchaseDate: Date
  status: "active" | "locked" | "for_sale" | "sold"
  lockReason?: string
  lockUntil?: Date
}

export interface SellOrder {
  id: string
  userId: string
  tokenHoldingId: string
  projectId: string
  projectName: string
  tokenAmount: number
  originalPrice: number
  askingPrice: number
  orderType: "market" | "limit" | "urgent"
  status: "active" | "partial" | "completed" | "cancelled" | "frozen"
  createdAt: Date
  expiresAt?: Date
  completedAt?: Date
  frozenReason?: string
  frozenUntil?: Date
  urgencyReason?: string
}

export interface BuyOrder {
  id: string
  userId: string
  projectId: string
  projectName: string
  tokenAmount: number
  bidPrice: number
  orderType: "market" | "limit"
  status: "active" | "partial" | "completed" | "cancelled"
  createdAt: Date
  expiresAt?: Date
  completedAt?: Date
}

export interface OrderMatch {
  id: string
  sellOrderId: string
  buyOrderId: string
  sellerId: string
  buyerId: string
  projectId: string
  tokenAmount: number
  price: number
  totalAmount: number
  status: "pending" | "completed" | "failed"
  matchedAt: Date
  settledAt?: Date
  fees: {
    sellerFee: number
    buyerFee: number
    platformFee: number
  }
}

// Project Timeline & Status Management
export interface ProjectTimeline {
  id: string
  projectId: string
  originalCompletion: Date
  currentEstimatedCompletion: Date
  status: "on_track" | "delayed" | "extended" | "completed" | "cancelled"
  delayReason?: string
  extensionsGranted: number
  totalExtensionTime: number // days
  milestones: EnhancedMilestone[]
  investorImpact: {
    affectedInvestors: number
    totalInvestment: number
    proposedSolution: string
  }
}

// Order Freeze & Admin Controls
export interface ExtensionHistory {
  id: string
  originalEndDate: Date
  newEndDate: Date
  reason: string
  extendedBy: string
  extendedAt: Date
}

export interface OrderFreeze {
  id: string
  projectId: string
  projectName: string
  freezeType: "all_orders" | "sell_orders" | "buy_orders" | "new_investments"
  reason: string
  startDate: Date
  endDate: Date
  status: "active" | "expired" | "cancelled"
  createdBy: string
  createdAt: Date
  cancelledBy?: string
  cancelledAt?: Date
  affectedOrders: string[]
  isExtended?: boolean
  extensionHistory?: ExtensionHistory[]
  notificationSent: boolean
}

// Project definition for admin management
export interface Project {
  id: string
  name: string
  developerId: string
  status: "active" | "completed" | "suspended" | "cancelled"
  totalInvestment: number
  investorCount: number
}

// Phase 3 - Investing System Types

// Investment Opportunities
export interface InvestmentOpportunity {
  id: string
  projectId: string
  projectName: string
  type: "equity" | "debt"
  status: "draft" | "active" | "paused" | "closed" | "fully_funded"
  targetAmount: number
  currentAmount: number
  minimumInvestment: number
  maximumInvestment?: number
  interestRate?: number // For debt investments
  equityPercentage?: number // For equity investments
  maturityPeriod?: number // months
  riskRating: "low" | "medium" | "high"
  projectDetails: {
    description: string
    location: string
    expectedReturns: number
    timeline: string
    documents: InvestmentDocument[]
  }
  terms: InvestmentTerms
  createdAt: Date
  updatedAt: Date
  closingDate?: Date
}

export interface InvestmentTerms {
  id: string
  minimumHoldingPeriod: number // months
  earlyWithdrawalPenalty?: number // percentage
  dividendFrequency?: "monthly" | "quarterly" | "annually" // For equity
  interestPaymentSchedule?: "monthly" | "quarterly" | "maturity" // For debt
  votingRights?: boolean // For equity
  liquidityOptions: string[]
  riskDisclosures: string[]
  regulatoryCompliance: string[]
}

export interface InvestmentDocument {
  id: string
  name: string
  type: "prospectus" | "financial_statement" | "legal_opinion" | "valuation_report" | "offering_memorandum"
  url: string
  uploadedAt: Date
  version: string
  required: boolean
}

// Investment Requests and Processing
export interface InvestmentRequest {
  id: string
  investorId: string
  investorEmail: string
  investorName: string
  opportunityId: string
  projectName: string
  investmentType: "equity" | "debt"
  requestedAmount: number
  status: "pending" | "under_review" | "approved" | "rejected" | "payment_pending" | "completed" | "cancelled"
  submittedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
  approvalNotes?: string
  rejectionReason?: string
  investorProfile: InvestorProfile
  complianceChecks: InvestmentComplianceCheck[]
  paymentDetails?: PaymentDetails
  ledgerEntries: LedgerEntry[]
  communicationHistory: InvestmentCommunication[]
}

export interface InvestorProfile {
  id: string
  userId: string
  investorType: "retail" | "sophisticated" | "wholesale" | "institutional"
  riskTolerance: "conservative" | "moderate" | "aggressive"
  investmentExperience: "novice" | "intermediate" | "experienced" | "professional"
  annualIncome?: number
  netWorth?: number
  investmentCapacity: number
  regulatoryClassification: "retail_client" | "professional_client" | "eligible_counterparty"
  sophisticatedInvestorCertificate?: boolean
  wholesaleClientCertificate?: boolean
  kycStatus: "pending" | "verified" | "enhanced" | "failed"
  amlStatus: "pending" | "cleared" | "flagged" | "requires_review"
  lastUpdated: Date
}

export interface InvestmentComplianceCheck {
  id: string
  type: "investor_suitability" | "minimum_investment" | "maximum_exposure" | "regulatory_limits" | "kyc_verification" | "aml_screening"
  status: "pending" | "passed" | "failed" | "requires_manual_review"
  details: string
  checkedAt: Date
  checkedBy?: string
  automatedCheck: boolean
}

// Investor Management
export interface InvestorInvitation {
  id: string
  opportunityId: string
  projectName: string
  invitedBy: string
  inviteeEmail: string
  inviteeName?: string
  invitationType: "public" | "private" | "exclusive"
  investmentType: "equity" | "debt"
  specialTerms?: string
  minimumAmount?: number
  maximumAmount?: number
  expiryDate: Date
  status: "sent" | "viewed" | "accepted" | "declined" | "expired"
  sentAt: Date
  viewedAt?: Date
  respondedAt?: Date
  responseNotes?: string
  referralCode: string
}

export interface InvestorList {
  id: string
  opportunityId: string
  projectName: string
  investors: InvestorListEntry[]
  totalInvestors: number
  totalCommitted: number
  averageInvestment: number
  lastUpdated: Date
}

export interface InvestorListEntry {
  id: string
  investorId: string
  investorName: string
  investorEmail: string
  investorType: "retail" | "sophisticated" | "wholesale" | "institutional"
  investmentAmount: number
  investmentDate: Date
  investmentType: "equity" | "debt"
  status: "committed" | "paid" | "defaulted" | "withdrawn"
  equityPercentage?: number
  expectedReturns: number
  contactPreferences: ContactPreferences
}

export interface ContactPreferences {
  email: boolean
  phone: boolean
  post: boolean
  communicationFrequency: "daily" | "weekly" | "monthly" | "quarterly"
  reportingPreferences: string[]
}

// Ledger and Transaction Management
export interface LedgerEntry {
  id: string
  investmentRequestId: string
  transactionId?: string
  type: "investment" | "payment" | "fee" | "refund" | "dividend" | "interest" | "withdrawal" | "transfer"
  amount: number
  currency: "AUD" | "USD" | "EUR"
  debitAccount: string
  creditAccount: string
  description: string
  reference: string
  status: "pending" | "processing" | "completed" | "failed" | "reversed"
  createdAt: Date
  processedAt?: Date
  processedBy?: string
  reconciled: boolean
  reconciledAt?: Date
  auditTrail: AuditTrailEntry[]
  complianceNotes?: string
  taxImplications?: TaxInformation
}

export interface AuditTrailEntry {
  id: string
  action: "created" | "modified" | "approved" | "processed" | "reconciled" | "reversed"
  performedBy: string
  performedAt: Date
  changes?: Record<string, { from: any; to: any }>
  notes?: string
  ipAddress: string
  userAgent: string
}

export interface TaxInformation {
  taxableAmount: number
  taxRate: number
  taxCategory: "investment_income" | "capital_gains" | "dividend" | "interest"
  tfnProvided: boolean
  withholdingRequired: boolean
  withholdingAmount?: number
  reportingPeriod: string
}

// Payment Processing
export interface PaymentDetails {
  id: string
  investmentRequestId: string
  amount: number
  currency: "AUD" | "USD" | "EUR"
  paymentMethod: "bank_transfer" | "credit_card" | "debit_card" | "bpay" | "direct_debit"
  gatewayProvider: "stripe" | "paypal" | "securepay" | "eway" | "adyen"
  transactionId?: string
  gatewayReference?: string
  status: "pending" | "processing" | "completed" | "failed" | "refunded" | "disputed"
  initiatedAt: Date
  completedAt?: Date
  failureReason?: string
  fees: PaymentFees
  securityChecks: PaymentSecurityCheck[]
  settlementDetails?: SettlementDetails
}

export interface PaymentFees {
  platformFee: number
  gatewayFee: number
  processingFee: number
  totalFees: number
  gstAmount: number
  netAmount: number
}

export interface PaymentSecurityCheck {
  type: "fraud_detection" | "aml_screening" | "3ds_verification" | "address_verification"
  status: "passed" | "failed" | "pending" | "requires_manual_review"
  score?: number
  details: string
  checkedAt: Date
}

export interface SettlementDetails {
  settlementDate: Date
  settlementAmount: number
  settlementCurrency: string
  settlementAccount: string
  settlementReference: string
  reconciliationStatus: "pending" | "matched" | "discrepancy" | "manual_adjustment"
}

// Checkout and Investment Calculation
export interface InvestmentCalculation {
  id: string
  opportunityId: string
  investorId: string
  requestedAmount: number
  calculatedTerms: CalculatedTerms
  fees: InvestmentFees
  projectedReturns: ProjectedReturns
  riskAssessment: InvestmentRiskAssessment
  complianceCheck: boolean
  calculatedAt: Date
  validUntil: Date
  assumptions: CalculationAssumptions
}

export interface CalculatedTerms {
  finalInvestmentAmount: number
  equityPercentage?: number
  interestRate?: number
  maturityDate?: Date
  minimumHoldingPeriod: number
  expectedFirstReturn: Date
  votingRights?: boolean
  liquidityOptions: string[]
}

export interface InvestmentFees {
  entryFee: number
  managementFee: number
  performanceFee: number
  exitFee: number
  ongoingFees: number
  totalFeesFirstYear: number
  totalFeesLifetime: number
  feeSchedule: FeeScheduleEntry[]
}

export interface FeeScheduleEntry {
  type: string
  amount: number
  frequency: "one_time" | "monthly" | "quarterly" | "annually"
  startDate: Date
  endDate?: Date
}

export interface ProjectedReturns {
  conservativeScenario: ReturnScenario
  baseScenario: ReturnScenario
  optimisticScenario: ReturnScenario
  breakEvenPoint: Date
  totalReturnPotential: number
  annualizedReturn: number
  riskAdjustedReturn: number
}

export interface ReturnScenario {
  totalReturn: number
  annualizedReturn: number
  totalValue: number
  timeToReturn: number // months
  probabilityOfAchievement: number // percentage
  keyAssumptions: string[]
}

export interface InvestmentRiskAssessment {
  overallRisk: "low" | "medium" | "high" | "very_high"
  riskFactors: RiskFactor[]
  mitigationStrategies: string[]
  suitabilityScore: number // 0-100
  regulatoryWarnings: string[]
  recommendedAllocation: number // percentage of portfolio
}

export interface RiskFactor {
  category: "market" | "credit" | "liquidity" | "operational" | "regulatory" | "environmental"
  description: string
  impact: "low" | "medium" | "high"
  likelihood: "low" | "medium" | "high"
  severity: number // 1-10
  mitigations: string[]
}

export interface CalculationAssumptions {
  marketConditions: string
  projectTimeline: string
  regulatoryEnvironment: string
  economicFactors: string[]
  projectSpecificFactors: string[]
  disclaimers: string[]
}

// Communications
export interface InvestmentCommunication {
  id: string
  investmentRequestId?: string
  investorId: string
  opportunityId?: string
  type: "investment_request_summary" | "investment_request_confirmation" | "investment_acceptance" | "investment_rejection" | "payment_reminder" | "status_update" | "document_request"
  channel: "email" | "sms" | "platform_notification" | "postal"
  status: "draft" | "queued" | "sent" | "delivered" | "opened" | "clicked" | "failed"
  subject: string
  content: string
  templateId?: string
  variables: Record<string, any>
  sentAt?: Date
  deliveredAt?: Date
  openedAt?: Date
  clickedAt?: Date
  failureReason?: string
  trackingId: string
  unsubscribeLink?: string
  attachments: CommunicationAttachment[]
}

export interface CommunicationAttachment {
  id: string
  name: string
  type: "pdf" | "doc" | "image" | "spreadsheet"
  url: string
  size: number
  checksum: string
}

export interface CommunicationTemplate {
  id: string
  name: string
  type: "investment_request_summary" | "investment_request_confirmation" | "investment_acceptance" | "investment_rejection" | "payment_reminder"
  subject: string
  htmlContent: string
  textContent: string
  variables: TemplateVariable[]
  isActive: boolean
  version: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  approvedBy?: string
  approvedAt?: Date
}

export interface TemplateVariable {
  name: string
  type: "string" | "number" | "date" | "currency" | "boolean"
  description: string
  required: boolean
  defaultValue?: any
  validation?: string
}

// Fund Distribution System
export interface DistributionEvent {
  id: string
  projectId: string
  type: "milestone_payment" | "final_distribution" | "partial_cashout" | "project_completion"
  totalAmount: number
  distributionDate: Date
  status: "pending" | "processing" | "completed" | "failed"
  recipients: DistributionRecipient[]
  metadata: {
    milestoneId?: string
    propertyValue?: number
    salesPrice?: number
    platformFee: number
  }
}

export interface DistributionRecipient {
  userId: string
  tokenAmount: number
  distributionAmount: number
  fees: number
  netAmount: number
  bankDetails?: BankDetails
  status: "pending" | "processing" | "completed" | "failed"
  processedAt?: Date
  failureReason?: string
}

export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: "create" | "update" | "delete" | "approve" | "reject" | "login" | "logout"
  entityType: "user" | "project" | "milestone" | "document" | "system"
  entityId: string
  changes?: Record<string, { from: any; to: any }>
  timestamp: string
  ipAddress: string
  severity: "low" | "medium" | "high" | "critical"
}

export interface SystemSettings {
  id: string
  category: string
  key: string
  value: string
  description: string
  type: "string" | "number" | "boolean" | "json"
  isPublic: boolean
  updatedBy: string
  updatedAt: string
}

export interface AdminNotification {
  id: string
  type: "system" | "security" | "user" | "project" | "financial"
  severity: "info" | "warning" | "error" | "critical"
  title: string
  message: string
  actionRequired: boolean
  actionUrl?: string
  createdAt: string
  readAt?: string
  resolvedAt?: string
}

export interface UserManagementFilters {
  role?: string
  status?: string
  kycStatus?: string
  registrationDate?: string
  searchTerm?: string
}

// Phase 4 - During Investment: Regular Updates
export interface ProjectProgressUpdate {
  id: string
  projectId: string
  projectName: string
  developerId: string
  developerName: string
  updateType: "construction_milestone" | "rental_income" | "refinancing" | "sale_progress" | "maintenance" | "vacancy" | "insurance_claim" | "general"
  title: string
  description: string
  status: "in_progress" | "completed" | "delayed" | "cancelled"
  milestone?: string
  completionPercentage?: number
  financialImpact?: {
    amount: number
    type: "income" | "expense" | "asset_value_change"
    description: string
  }
  attachments: ProjectUpdateAttachment[]
  visibility: "all_investors" | "specific_investors" | "admin_only"
  targetInvestors?: string[]
  createdAt: Date
  updatedAt: Date
  createdBy: string
  approvalStatus: "pending" | "approved" | "rejected"
  approvedBy?: string
  approvedAt?: Date
  investorComments: InvestorComment[]
  tags: string[]
  priority: "low" | "medium" | "high" | "urgent"
}

export interface ProjectUpdateAttachment {
  id: string
  fileName: string
  fileType: string
  fileSize: number
  url: string
  uploadedAt: Date
  uploadedBy: string
  description?: string
}

export interface InvestorComment {
  id: string
  investorId: string
  investorName: string
  comment: string
  createdAt: Date
  isPrivate: boolean
  replies: InvestorCommentReply[]
}

export interface InvestorCommentReply {
  id: string
  userId: string
  userName: string
  userRole: "developer" | "admin" | "investor"
  reply: string
  createdAt: Date
}

export interface FinancialStatement {
  id: string
  projectId: string
  projectName: string
  reportingPeriod: {
    startDate: Date
    endDate: Date
    type: "monthly" | "quarterly" | "annual"
  }
  statementType: "income_statement" | "balance_sheet" | "cash_flow" | "rental_report" | "expense_report"
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected"
  uploadedBy: string
  uploadedAt: Date
  reviewedBy?: string
  reviewedAt?: Date
  fileUrl: string
  fileName: string
  fileSize: number
  
  // Financial Data
  revenue: FinancialLineItem[]
  expenses: FinancialLineItem[]
  netIncome: number
  assets?: FinancialLineItem[]
  liabilities?: FinancialLineItem[]
  cashFlow?: FinancialLineItem[]
  
  // Performance Metrics
  actualVsProjected: PerformanceComparison
  keyMetrics: KeyFinancialMetric[]
  
  // Compliance
  complianceChecks: FinancialComplianceCheck[]
  auditTrail: FinancialAuditEntry[]
  
  // Investor Access
  investorAccess: string[] // investor IDs who have access
  distributionDate?: Date
  isDistributed: boolean
}

export interface FinancialLineItem {
  category: string
  subcategory?: string
  description: string
  amount: number
  currency: "AUD" | "USD" | "EUR"
  date?: Date
  reference?: string
  notes?: string
}

export interface PerformanceComparison {
  projectedRevenue: number
  actualRevenue: number
  revenueVariance: number
  revenueVariancePercent: number
  projectedExpenses: number
  actualExpenses: number
  expenseVariance: number
  expenseVariancePercent: number
  projectedNetIncome: number
  actualNetIncome: number
  netIncomeVariance: number
  netIncomeVariancePercent: number
  summary: string
  riskFactors?: string[]
  opportunities?: string[]
}

export interface KeyFinancialMetric {
  name: string
  value: number
  unit: string
  trend: "up" | "down" | "stable"
  benchmark?: number
  description: string
  category: "profitability" | "liquidity" | "efficiency" | "growth"
}

export interface FinancialComplianceCheck {
  id: string
  checkType: "loan_covenant" | "regulatory_requirement" | "investor_agreement" | "tax_obligation"
  requirement: string
  status: "compliant" | "non_compliant" | "under_review" | "not_applicable"
  details: string
  dueDate?: Date
  checkedAt: Date
  checkedBy: string
  remedialAction?: string
}

export interface FinancialAuditEntry {
  id: string
  action: "uploaded" | "reviewed" | "approved" | "rejected" | "modified" | "distributed"
  performedBy: string
  performedAt: Date
  details: string
  previousValue?: any
  newValue?: any
}

export interface ComplianceMonitoring {
  id: string
  projectId: string
  projectName: string
  complianceType: "regulatory" | "contractual" | "financial" | "environmental" | "safety" | "insurance"
  requirement: string
  description: string
  status: "compliant" | "non_compliant" | "pending_review" | "remediation_required" | "exemption_granted"
  priority: "low" | "medium" | "high" | "critical"
  dueDate?: Date
  lastChecked: Date
  checkedBy: string
  nextReviewDate: Date
  
  // Evidence and Documentation
  evidenceDocuments: ComplianceDocument[]
  findings: ComplianceFinding[]
  remedialActions: RemedialAction[]
  
  // Stakeholder Notifications
  notificationsSent: ComplianceNotification[]
  responsibleParties: string[]
  
  // Risk Assessment
  riskLevel: "low" | "medium" | "high" | "critical"
  potentialImpact: string
  mitigationStrategy: string
  
  auditTrail: ComplianceAuditEntry[]
}

export interface ComplianceDocument {
  id: string
  fileName: string
  fileType: string
  fileUrl: string
  uploadedAt: Date
  uploadedBy: string
  description: string
  expiryDate?: Date
  isActive: boolean
}

export interface ComplianceFinding {
  id: string
  finding: string
  severity: "minor" | "moderate" | "major" | "critical"
  identifiedAt: Date
  identifiedBy: string
  status: "open" | "in_progress" | "resolved" | "deferred"
  resolution?: string
  resolvedAt?: Date
  resolvedBy?: string
}

export interface RemedialAction {
  id: string
  action: string
  description: string
  assignedTo: string
  dueDate: Date
  priority: "low" | "medium" | "high" | "urgent"
  status: "not_started" | "in_progress" | "completed" | "overdue"
  completedAt?: Date
  completedBy?: string
  evidence?: string[]
  cost?: number
}

export interface ComplianceNotification {
  id: string
  type: "reminder" | "warning" | "violation" | "resolution"
  recipients: string[]
  sentAt: Date
  message: string
  acknowledged: boolean
  acknowledgedBy?: string[]
  acknowledgedAt?: Date
}

export interface ComplianceAuditEntry {
  id: string
  action: "created" | "updated" | "reviewed" | "resolved" | "escalated"
  performedBy: string
  performedAt: Date
  details: string
  changesMode?: any
}

export interface InvestorCommunicationChannel {
  id: string
  projectId: string
  projectName: string
  channelType: "project_updates" | "q_and_a" | "announcements" | "financial_reports" | "compliance_updates"
  title: string
  description: string
  participants: CommunicationParticipant[]
  messages: CommunicationMessage[]
  isActive: boolean
  createdAt: Date
  createdBy: string
  lastActivity: Date
  
  // Access Control
  visibility: "all_investors" | "specific_investors" | "verified_investors_only"
  allowedParticipants?: string[]
  moderators: string[]
  
  // Settings
  allowInvestorMessages: boolean
  requireModeration: boolean
  autoNotifications: boolean
  
  metadata: Record<string, any>
}

export interface CommunicationParticipant {
  userId: string
  userName: string
  userRole: "developer" | "admin" | "investor" | "property_manager"
  joinedAt: Date
  isActive: boolean
  permissions: {
    canPost: boolean
    canReply: boolean
    canModerate: boolean
    canViewPrivate: boolean
  }
}

export interface CommunicationMessage {
  id: string
  channelId: string
  senderId: string
  senderName: string
  senderRole: "developer" | "admin" | "investor" | "property_manager"
  messageType: "text" | "announcement" | "update" | "question" | "file_share"
  content: string
  attachments: MessageAttachment[]
  createdAt: Date
  updatedAt?: Date
  isEdited: boolean
  
  // Threading
  parentMessageId?: string
  replies: CommunicationMessage[]
  
  // Status
  isPrivate: boolean
  isPinned: boolean
  priority: "normal" | "high" | "urgent"
  
  // Engagement
  reactions: MessageReaction[]
  readBy: MessageReadStatus[]
  
  // Moderation
  isModerated: boolean
  moderationStatus: "approved" | "pending" | "rejected"
  moderatedBy?: string
  moderatedAt?: Date
  moderationReason?: string
}

export interface MessageAttachment {
  id: string
  fileName: string
  fileType: string
  fileSize: number
  fileUrl: string
  description?: string
  uploadedAt: Date
}

export interface MessageReaction {
  userId: string
  userName: string
  emoji: string
  createdAt: Date
}

export interface MessageReadStatus {
  userId: string
  readAt: Date
}

export interface EventNotification {
  id: string
  projectId: string
  projectName: string
  eventType: "vacancy" | "repair" | "insurance_claim" | "property_sale" | "refinancing" | "milestone_completion" | "financial_report" | "compliance_issue" | "emergency"
  title: string
  description: string
  severity: "info" | "warning" | "critical" | "emergency"
  priority: "low" | "medium" | "high" | "urgent"
  
  // Event Details
  eventDate: Date
  reportedDate: Date
  reportedBy: string
  affectedInvestors: string[]
  estimatedImpact?: {
    financial?: number
    timeline?: string
    description: string
  }
  
  // Status and Resolution
  status: "reported" | "investigating" | "in_progress" | "resolved" | "closed"
  assignedTo?: string
  resolution?: string
  resolvedAt?: Date
  resolvedBy?: string
  
  // Documentation
  attachments: EventAttachment[]
  updates: EventUpdate[]
  
  // Notifications
  notificationsSent: EventNotificationRecord[]
  acknowledgments: EventAcknowledgment[]
  
  // Compliance and Reporting
  requiresRegulatoryReporting: boolean
  regulatoryReports: RegulatoryReport[]
  insuranceClaims: InsuranceClaim[]
  
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface EventAttachment {
  id: string
  fileName: string
  fileType: string
  fileSize: number
  fileUrl: string
  uploadedAt: Date
  uploadedBy: string
  description?: string
  category: "photo" | "document" | "report" | "receipt" | "correspondence"
}

export interface EventUpdate {
  id: string
  updateText: string
  updatedBy: string
  updatedAt: Date
  updateType: "progress" | "resolution" | "escalation" | "information"
  attachments: EventAttachment[]
}

export interface EventNotificationRecord {
  id: string
  recipientId: string
  recipientEmail: string
  recipientRole: "investor" | "developer" | "admin" | "property_manager"
  notificationType: "email" | "sms" | "push" | "in_app"
  sentAt: Date
  deliveryStatus: "sent" | "delivered" | "read" | "failed"
  template: string
  content: string
}

export interface EventAcknowledgment {
  userId: string
  userName: string
  userRole: string
  acknowledgedAt: Date
  response?: string
  requiresAction: boolean
  actionTaken?: string
}

export interface RegulatoryReport {
  id: string
  reportType: string
  regulatoryBody: string
  submissionDeadline: Date
  submittedAt?: Date
  submittedBy?: string
  status: "pending" | "submitted" | "accepted" | "rejected"
  reportContent: string
  referenceNumber?: string
}

export interface InsuranceClaim {
  id: string
  claimNumber: string
  insuranceProvider: string
  claimType: string
  claimAmount: number
  status: "submitted" | "under_review" | "approved" | "rejected" | "settled"
  submittedAt: Date
  settledAt?: Date
  settlementAmount?: number
  adjusterNotes?: string
}

// Communication Templates for Phase 4
export interface Phase4CommunicationTemplate {
  id: string
  name: string
  type: "progress_update" | "financial_report" | "compliance_reminder" | "event_notification" | "developer_communication"
  category: "automated" | "manual" | "triggered"
  subject: string
  content: string
  variables: TemplateVariable[]
  triggers?: NotificationTrigger[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  version: string
  
  // Scheduling
  schedulingRules?: SchedulingRule[]
  frequency?: "immediate" | "daily" | "weekly" | "monthly" | "quarterly"
  
  // Targeting
  defaultRecipients: "all_investors" | "project_investors" | "admin_only" | "custom"
  recipientFilters?: RecipientFilter[]
}

export interface NotificationTrigger {
  event: "progress_update_posted" | "financial_report_uploaded" | "compliance_due" | "event_reported" | "message_posted"
  conditions: TriggerCondition[]
  delay?: number // minutes
}

export interface TriggerCondition {
  field: string
  operator: "equals" | "not_equals" | "greater_than" | "less_than" | "contains"
  value: any
}

export interface SchedulingRule {
  type: "recurring" | "one_time" | "conditional"
  schedule: string // cron expression
  timezone: string
  isActive: boolean
}

export interface RecipientFilter {
  criteria: "role" | "project" | "investment_amount" | "kyc_status" | "custom"
  values: string[]
  operator: "include" | "exclude"
}

// Phase 5 - During Investment: Milestone Completion
export interface MilestoneCompletionRequest {
  id: string
  projectId: string
  projectName: string
  developerId: string
  developerName: string
  milestoneId: string
  milestoneName: string
  milestoneType: "construction" | "rental" | "financial" | "legal" | "compliance" | "sales"
  
  // Request Details
  requestTitle: string
  description: string
  completionDate: Date
  submittedDate: Date
  submittedBy: string
  
  // Evidence and Documentation
  completionEvidence: MilestoneEvidence[]
  attachments: MilestoneAttachment[]
  complianceDocuments: ComplianceDocument[]
  
  // Financial Information
  associatedFunding?: {
    amount: number
    currency: string
    fundingTranche: number
    totalTranches: number
    releaseConditions: string[]
  }
  
  // Status and Approval
  status: "draft" | "submitted" | "under_review" | "pending_documents" | "approved" | "rejected" | "funding_released"
  reviewedBy?: string
  reviewedAt?: Date
  approvalNotes?: string
  rejectionReason?: string
  nextSteps?: string[]
  
  // Compliance and Verification
  requiresInspection: boolean
  inspectionStatus?: "not_required" | "scheduled" | "completed" | "failed"
  inspectionDate?: Date
  inspectorNotes?: string
  
  // Communication
  stakeholderNotifications: StakeholderNotification[]
  investorVisibility: "all" | "specific" | "none"
  targetInvestors?: string[]
  
  // Audit Trail
  activityLog: MilestoneActivity[]
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface MilestoneEvidence {
  id: string
  type: "photo" | "video" | "document" | "certificate" | "inspection_report" | "survey" | "financial_statement"
  title: string
  description: string
  fileUrl: string
  fileName: string
  fileSize: number
  uploadedAt: Date
  uploadedBy: string
  verificationStatus: "pending" | "verified" | "rejected"
  verifiedBy?: string
  verifiedAt?: Date
  tags: string[]
}

export interface MilestoneAttachment {
  id: string
  fileName: string
  fileType: string
  fileSize: number
  fileUrl: string
  category: "evidence" | "compliance" | "financial" | "legal" | "technical" | "other"
  uploadedAt: Date
  uploadedBy: string
  description?: string
  isRequired: boolean
  verificationStatus: "not_required" | "pending" | "verified" | "rejected"
}

export interface ComplianceDocument {
  id: string
  documentType: "building_permit" | "inspection_certificate" | "compliance_certificate" | "safety_clearance" | "environmental_clearance" | "council_approval"
  title: string
  issuingAuthority: string
  issueDate: Date
  expiryDate?: Date
  documentNumber: string
  fileUrl: string
  status: "valid" | "expired" | "pending_renewal" | "rejected"
  verifiedAt?: Date
  verifiedBy?: string
}

export interface StakeholderNotification {
  id: string
  recipientType: "investor" | "admin" | "developer" | "property_manager" | "inspector" | "regulator"
  recipientId: string
  notificationType: "milestone_submitted" | "milestone_approved" | "milestone_rejected" | "funding_released" | "inspection_required"
  sentAt: Date
  deliveryStatus: "sent" | "delivered" | "read" | "failed"
  template: string
  content: string
}

export interface MilestoneActivity {
  id: string
  action: "created" | "submitted" | "reviewed" | "approved" | "rejected" | "documents_requested" | "funding_released" | "inspection_scheduled"
  performedBy: string
  performedAt: Date
  description: string
  oldValues?: Record<string, any>
  newValues?: Record<string, any>
  notes?: string
}

export interface StagedFunding {
  id: string
  projectId: string
  projectName: string
  totalFunding: number
  currency: string
  
  // Funding Structure
  tranches: FundingTranche[]
  releaseSchedule: "milestone_based" | "time_based" | "hybrid"
  
  // Current Status
  totalReleased: number
  totalPending: number
  totalRemaining: number
  currentTranche: number
  
  // Risk Management
  contingencyAmount: number
  escrowAccount?: string
  trusteeDetails?: TrusteeInfo
  
  // Compliance
  fundingConditions: FundingCondition[]
  complianceStatus: "compliant" | "pending" | "non_compliant"
  
  createdAt: Date
  updatedAt: Date
}

export interface FundingTranche {
  id: string
  trancheNumber: number
  amount: number
  description: string
  
  // Release Conditions
  milestoneRequirements: string[]
  documentRequirements: string[]
  complianceRequirements: string[]
  
  // Status
  status: "pending" | "ready_for_release" | "released" | "withheld"
  releaseDate?: Date
  releasedAmount?: number
  
  // Approval
  approvedBy?: string
  approvedAt?: Date
  approvalNotes?: string
  
  // Associated Milestones
  linkedMilestones: string[]
  completedMilestones: string[]
}

export interface TrusteeInfo {
  name: string
  licenseNumber: string
  contactDetails: ContactInfo
  accountDetails: BankAccountInfo
}

export interface ContactInfo {
  email: string
  phone: string
  address: Address
}

export interface BankAccountInfo {
  accountName: string
  accountNumber: string
  bsb: string
  bankName: string
}

export interface Address {
  street: string
  suburb: string
  state: string
  postcode: string
  country: string
}

export interface FundingCondition {
  id: string
  condition: string
  type: "milestone" | "compliance" | "financial" | "legal" | "inspection"
  status: "pending" | "satisfied" | "waived" | "failed"
  dueDate?: Date
  satisfiedAt?: Date
  satisfiedBy?: string
  notes?: string
}

export interface MilestoneReviewWorkflow {
  id: string
  requestId: string
  workflowType: "standard" | "expedited" | "complex"
  
  // Review Stages
  stages: ReviewStage[]
  currentStage: number
  overallStatus: "pending" | "in_progress" | "completed" | "rejected" | "escalated"
  
  // Assignments
  primaryReviewer: string
  secondaryReviewers: string[]
  finalApprover: string
  
  // Timing
  submittedAt: Date
  targetCompletionDate: Date
  actualCompletionDate?: Date
  
  // Escalation
  escalationRequired: boolean
  escalationReason?: string
  escalatedTo?: string
  escalatedAt?: Date
}

export interface ReviewStage {
  id: string
  stageNumber: number
  stageName: string
  description: string
  assignedTo: string
  status: "pending" | "in_progress" | "completed" | "skipped" | "failed"
  
  // Requirements
  requiredActions: string[]
  completedActions: string[]
  
  // Timing
  startedAt?: Date
  completedAt?: Date
  targetDuration: number // hours
  
  // Output
  outcome?: "approved" | "rejected" | "requires_changes" | "escalated"
  notes?: string
  attachments: string[]
}

// Phase 5 Communication Templates
export interface Phase5CommunicationTemplate {
  id: string
  name: string
  type: "milestone_completion_notification" | "milestone_completion_request" | "milestone_approval" | "milestone_rejection" | "compliance_reminder"
  category: "automated" | "manual"
  
  // Template Content
  subject: string
  content: string
  variables: TemplateVariable[]
  
  // Trigger Conditions
  triggers: Phase5NotificationTrigger[]
  
  // Recipients
  defaultRecipients: "investors" | "developers" | "admins" | "all_stakeholders"
  recipientFilters: RecipientFilter[]
  
  // Settings
  isActive: boolean
  priority: "low" | "medium" | "high" | "urgent"
  requiresAcknowledgment: boolean
  
  // Audit
  createdAt: Date
  updatedAt: Date
  version: string
}

export interface Phase5NotificationTrigger {
  event: "milestone_submitted" | "milestone_approved" | "milestone_rejected" | "funding_released" | "compliance_due" | "inspection_required"
  conditions: TriggerCondition[]
  delay?: number // minutes
  isActive: boolean
}

export interface MilestonePerformanceMetrics {
  projectId: string
  projectName: string
  
  // Milestone Statistics
  totalMilestones: number
  completedMilestones: number
  pendingMilestones: number
  overdueMilestones: number
  
  // Performance Metrics
  averageCompletionTime: number // days
  onTimeCompletionRate: number // percentage
  firstTimeApprovalRate: number // percentage
  
  // Financial Metrics
  totalFundingAllocated: number
  fundingReleased: number
  fundingPending: number
  averageFundingDelay: number // days
  
  // Compliance Metrics
  complianceScore: number // percentage
  documentsSubmittedOnTime: number
  inspectionPassRate: number // percentage
  
  // Timeline
  periodStart: Date
  periodEnd: Date
  lastUpdated: Date
}

// Phase 6 - During Investment: Ongoing Return
export interface InvestmentReturn {
  id: string
  projectId: string
  projectName: string
  developerId: string
  developerName: string
  
  // Return Details
  returnType: "rental_income" | "capital_appreciation" | "refinancing_proceeds" | "sale_proceeds" | "interest_payment" | "dividend"
  returnPeriod: "monthly" | "quarterly" | "semi_annual" | "annual" | "one_time"
  periodStart: Date
  periodEnd: Date
  
  // Financial Information
  totalAmount: number
  currency: string
  grossIncome: number
  expenses: ExpenseBreakdown[]
  netIncome: number
  
  // Distribution Details
  investorDistributions: InvestorDistribution[]
  totalDistributed: number
  feesDeducted: FeeBreakdown[]
  retainedAmount: number
  
  // Status and Processing
  status: "pending" | "processing" | "distributed" | "failed" | "cancelled"
  processedAt?: Date
  distributionMethod: "bank_transfer" | "digital_wallet" | "check" | "reinvestment"
  
  // Documentation
  sourceDocuments: SourceDocument[]
  distributionRecords: DistributionRecord[]
  taxDocuments: TaxDocument[]
  
  // Audit and Compliance
  verifiedBy: string
  verifiedAt: Date
  complianceChecks: ComplianceCheck[]
  auditTrail: ReturnAuditEntry[]
  
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface ExpenseBreakdown {
  id: string
  category: "property_management" | "maintenance" | "insurance" | "taxes" | "utilities" | "legal" | "accounting" | "marketing" | "other"
  description: string
  amount: number
  isRecurring: boolean
  vendor?: string
  invoiceNumber?: string
  documentUrl?: string
}

export interface InvestorDistribution {
  id: string
  investorId: string
  investorName: string
  investorEmail: string
  
  // Investment Details
  investmentAmount: number
  investmentPercentage: number
  investorType: "equity" | "debt" | "hybrid"
  
  // Distribution Calculation
  grossDistribution: number
  appliedFees: FeeApplication[]
  netDistribution: number
  taxWithholdings?: number
  finalAmount: number
  
  // Payment Information
  paymentMethod: "bank_transfer" | "digital_wallet" | "check" | "reinvestment"
  bankAccountId?: string
  paymentReference: string
  paymentStatus: "pending" | "processing" | "completed" | "failed" | "refunded"
  paymentDate?: Date
  transactionId?: string
  
  // Tax Information
  taxableAmount: number
  taxCategory: "rental_income" | "capital_gains" | "interest" | "dividend"
  witholdingTaxRate?: number
  taxDocumentGenerated: boolean
  
  // Communication
  notificationSent: boolean
  notificationDate?: Date
  acknowledgmentReceived: boolean
  
  metadata: Record<string, any>
}

export interface FeeBreakdown {
  id: string
  feeType: "management_fee" | "platform_fee" | "transaction_fee" | "performance_fee" | "exit_fee" | "other"
  description: string
  calculationMethod: "percentage" | "fixed" | "tiered"
  rate?: number // percentage or fixed amount
  amount: number
  appliedTo: "gross_income" | "net_income" | "distribution_amount"
  recipient: "platform" | "property_manager" | "developer" | "third_party"
}

export interface FeeApplication {
  feeId: string
  feeType: string
  description: string
  rate: number
  baseAmount: number
  calculatedAmount: number
  isApplied: boolean
}

export interface SourceDocument {
  id: string
  documentType: "rental_statement" | "property_statement" | "bank_statement" | "invoice" | "receipt" | "tax_document" | "valuation_report"
  fileName: string
  fileUrl: string
  uploadedAt: Date
  uploadedBy: string
  verified: boolean
  verifiedBy?: string
  verifiedAt?: Date
}

export interface DistributionRecord {
  id: string
  distributionDate: Date
  batchId: string
  totalAmount: number
  totalInvestors: number
  successfulPayments: number
  failedPayments: number
  
  // Payment Gateway Information
  paymentGateway: "stripe" | "paypal" | "bank_transfer" | "other"
  gatewayTransactionId: string
  gatewayFees: number
  
  // Processing Details
  processedBy: string
  processingNotes?: string
  reconciliationStatus: "pending" | "completed" | "discrepancy"
  reconciliationDate?: Date
}

export interface TaxDocument {
  id: string
  documentType: "1099" | "k1" | "annual_summary" | "quarterly_summary" | "withholding_certificate"
  taxYear: number
  investorId: string
  documentUrl: string
  generatedAt: Date
  sentToInvestor: boolean
  sentDate?: Date
}

export interface ComplianceCheck {
  id: string
  checkType: "aml" | "kyc" | "tax_compliance" | "investor_accreditation" | "regulatory_reporting"
  status: "passed" | "failed" | "pending" | "not_applicable"
  checkedAt?: Date
  checkedBy?: string
  notes?: string
  remedialActions?: string[]
}

export interface ReturnAuditEntry {
  id: string
  action: "created" | "modified" | "approved" | "distributed" | "failed" | "cancelled" | "reconciled"
  performedBy: string
  performedAt: Date
  description: string
  oldValues?: Record<string, any>
  newValues?: Record<string, any>
  ipAddress: string
}

export interface DistributionRequest {
  id: string
  projectId: string
  projectName: string
  requestedBy: string
  requestedByName: string
  
  // Request Details
  requestType: "rental_income" | "capital_return" | "refinancing_distribution" | "special_distribution"
  distributionPeriod: {
    start: Date
    end: Date
    description: string
  }
  
  // Financial Information
  requestedAmount: number
  currency: string
  sourceOfFunds: string
  justification: string
  
  // Supporting Documentation
  supportingDocuments: RequestDocument[]
  financialStatements: FinancialStatementSummary[]
  
  // Approval Workflow
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected" | "processing" | "completed"
  submittedAt?: Date
  reviewedBy?: string
  reviewedAt?: Date
  approvalNotes?: string
  rejectionReason?: string
  
  // Distribution Details (populated after approval)
  approvedAmount?: number
  distributionDate?: Date
  affectedInvestors: string[]
  estimatedDistributionPerInvestor?: Record<string, number>
  
  // Processing Information
  paymentProcessor?: string
  batchId?: string
  processedAt?: Date
  
  // Communication
  stakeholderNotifications: RequestNotification[]
  investorCommunications: InvestorCommunication[]
  
  // Audit
  activityLog: RequestActivity[]
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface RequestDocument {
  id: string
  documentType: "financial_statement" | "rental_report" | "bank_statement" | "expense_report" | "valuation" | "legal_document" | "other"
  fileName: string
  fileUrl: string
  fileSize: number
  uploadedAt: Date
  uploadedBy: string
  description?: string
  isRequired: boolean
  verificationStatus: "pending" | "verified" | "rejected"
  verifiedBy?: string
  verifiedAt?: Date
  verificationNotes?: string
}

export interface FinancialStatementSummary {
  id: string
  statementPeriod: {
    start: Date
    end: Date
  }
  grossIncome: number
  totalExpenses: number
  netIncome: number
  occupancyRate: number
  keyMetrics: Record<string, number>
  statementUrl: string
}

export interface RequestNotification {
  id: string
  recipientType: "admin" | "investor" | "developer" | "property_manager"
  recipientId: string
  notificationType: "request_submitted" | "request_approved" | "request_rejected" | "distribution_processed"
  sentAt: Date
  deliveryStatus: "sent" | "delivered" | "read" | "failed"
  template: string
  content: string
}

export interface InvestorCommunication {
  id: string
  investorId: string
  communicationType: "distribution_notice" | "delay_notification" | "update" | "query_response"
  subject: string
  content: string
  sentAt: Date
  readAt?: Date
  responseRequired: boolean
  responseReceived?: boolean
  responseDate?: Date
  responseContent?: string
}

export interface RequestActivity {
  id: string
  action: "created" | "submitted" | "reviewed" | "approved" | "rejected" | "processed" | "completed" | "cancelled"
  performedBy: string
  performedAt: Date
  description: string
  notes?: string
  attachments?: string[]
}

export interface PaymentSystemIntegration {
  id: string
  provider: "stripe" | "paypal" | "adyen" | "square" | "bank_transfer" | "custom"
  
  // Configuration
  isActive: boolean
  isDefault: boolean
  supportedCurrencies: string[]
  supportedCountries: string[]
  
  // API Configuration
  apiCredentials: {
    publicKey?: string
    webhookEndpoint?: string
    environment: "sandbox" | "production"
  }
  
  // Fee Structure
  transactionFees: PaymentFee[]
  
  // Capabilities
  capabilities: {
    instantTransfer: boolean
    scheduledPayments: boolean
    internationalTransfers: boolean
    multiCurrency: boolean
    recurringPayments: boolean
    bulkPayments: boolean
  }
  
  // Limits and Restrictions
  dailyLimit?: number
  monthlyLimit?: number
  perTransactionLimit?: number
  minimumAmount?: number
  maximumAmount?: number
  
  // Status and Health
  status: "active" | "inactive" | "maintenance" | "error"
  lastHealthCheck: Date
  uptime: number // percentage
  
  // Audit
  createdAt: Date
  updatedAt: Date
  configuredBy: string
}

export interface PaymentFee {
  feeType: "percentage" | "fixed" | "hybrid"
  domesticRate?: number
  internationalRate?: number
  fixedAmount?: number
  currency?: string
  description: string
}

export interface InvestorPaymentProfile {
  id: string
  investorId: string
  
  // Payment Preferences
  preferredPaymentMethod: "bank_transfer" | "digital_wallet" | "check" | "reinvestment"
  currency: string
  
  // Bank Account Details
  bankAccounts: BankAccount[]
  defaultBankAccountId?: string
  
  // Digital Wallet Information
  digitalWallets: DigitalWallet[]
  
  // Payment Settings
  minimumDistributionAmount: number
  autoReinvestment: boolean
  reinvestmentPercentage?: number
  
  // Tax Information
  taxResidency: string
  taxIdentificationNumber?: string
  witholdingTaxExempt: boolean
  taxTreaty?: string
  
  // Communication Preferences
  distributionNotifications: boolean
  emailNotifications: boolean
  smsNotifications: boolean
  
  // Verification Status
  verificationStatus: "pending" | "verified" | "rejected" | "expired"
  verifiedAt?: Date
  verificationDocuments: string[]
  
  // Audit
  createdAt: Date
  updatedAt: Date
}

export interface BankAccount {
  id: string
  accountName: string
  accountNumber: string
  routingNumber: string
  bankName: string
  bankAddress: Address
  accountType: "checking" | "savings" | "business"
  currency: string
  isVerified: boolean
  verificationMethod?: "micro_deposits" | "instant_verification" | "manual"
  verifiedAt?: Date
  isDefault: boolean
  
  // International Details
  swiftCode?: string
  iban?: string
  intermediaryBank?: BankDetails
}

export interface DigitalWallet {
  id: string
  provider: "paypal" | "stripe" | "square" | "venmo" | "other"
  walletId: string
  email?: string
  phoneNumber?: string
  isVerified: boolean
  verifiedAt?: Date
  isDefault: boolean
}

export interface BankDetails {
  bankName: string
  swiftCode: string
  address: Address
}

export interface DistributionHistory {
  id: string
  investorId: string
  projectId: string
  
  // Historical Data
  distributionRecords: HistoricalDistribution[]
  totalDistributed: number
  totalPeriods: number
  averageDistribution: number
  
  // Performance Metrics
  annualizedReturn: number
  totalReturn: number
  irr: number // Internal Rate of Return
  returnOnInvestment: number
  
  // Frequency Analysis
  distributionFrequency: "monthly" | "quarterly" | "semi_annual" | "annual" | "irregular"
  consistencyScore: number // percentage
  
  // Tax Summary
  taxableDividends: number
  capitalGains: number
  taxWithheld: number
  taxDocumentsGenerated: number
  
  // Timeline
  firstDistribution: Date
  lastDistribution: Date
  nextExpectedDistribution?: Date
  
  createdAt: Date
  updatedAt: Date
}

export interface HistoricalDistribution {
  id: string
  distributionDate: Date
  period: {
    start: Date
    end: Date
  }
  grossAmount: number
  netAmount: number
  fees: FeeApplication[]
  taxWithholding: number
  returnType: string
  paymentMethod: string
  transactionId: string
  taxDocumentUrl?: string
}

export interface FinancialReporting {
  id: string
  projectId: string
  reportType: "monthly" | "quarterly" | "annual" | "custom"
  reportPeriod: {
    start: Date
    end: Date
  }
  
  // Financial Summary
  totalIncome: number
  totalExpenses: number
  netIncome: number
  cashFlow: number
  
  // Distribution Summary
  totalDistributed: number
  numberOfInvestors: number
  averageDistribution: number
  distributionYield: number
  
  // Property Performance
  occupancyRate: number
  rentRoll: number
  propertyValue: number
  propertyAppreciation: number
  
  // Expense Breakdown
  expenseCategories: ExpenseCategory[]
  majorExpenses: ExpenseItem[]
  
  // Investor Returns
  investorReturns: InvestorReturn[]
  portfolioPerformance: PortfolioMetrics
  
  // Compliance and Tax
  taxLiabilities: TaxLiability[]
  complianceStatus: ComplianceStatus[]
  
  // Documentation
  reportDocument: string
  supportingDocuments: string[]
  
  // Audit
  generatedBy: string
  generatedAt: Date
  approvedBy?: string
  approvedAt?: Date
  
  metadata: Record<string, any>
}

export interface ExpenseCategory {
  category: string
  amount: number
  percentage: number
  budgetVariance: number
}

export interface ExpenseItem {
  description: string
  amount: number
  category: string
  vendor: string
  isRecurring: boolean
}

export interface InvestorReturn {
  investorId: string
  investorName: string
  distributionAmount: number
  returnPercentage: number
  cumulativeReturn: number
  annualizedReturn: number
}

export interface PortfolioMetrics {
  totalPortfolioValue: number
  totalInvested: number
  unrealizedGains: number
  realizedGains: number
  totalReturn: number
  irr: number
  distributionYield: number
}

export interface TaxLiability {
  taxType: string
  amount: number
  dueDate: Date
  status: "pending" | "paid" | "overdue"
}

export interface ComplianceStatus {
  requirement: string
  status: "compliant" | "non_compliant" | "pending"
  dueDate?: Date
  notes?: string
}

// Phase 6 Communication Templates
export interface Phase6CommunicationTemplate {
  id: string
  name: string
  type: "rental_income_distribution" | "request_submission" | "request_incoming" | "request_approval" | "distribution_delay" | "tax_document_available"
  category: "automated" | "manual"
  
  // Template Content
  subject: string
  content: string
  variables: TemplateVariable[]
  
  // Trigger Conditions
  triggers: Phase6NotificationTrigger[]
  
  // Recipients
  defaultRecipients: "investors" | "admins" | "developers" | "all_stakeholders"
  recipientFilters: RecipientFilter[]
  
  // Settings
  isActive: boolean
  priority: "low" | "medium" | "high" | "urgent"
  requiresAcknowledgment: boolean
  
  // Personalization
  includeDistributionDetails: boolean
  includeHistoricalData: boolean
  includeTaxInformation: boolean
  includePerformanceMetrics: boolean
  
  // Audit
  createdAt: Date
  updatedAt: Date
  version: string
}

export interface Phase6NotificationTrigger {
  event: "distribution_processed" | "request_submitted" | "request_approved" | "request_rejected" | "payment_failed" | "tax_document_ready"
  conditions: TriggerCondition[]
  delay?: number // minutes
  isActive: boolean
}

// Phase 7 - End of Investment: Developer Exit
export interface PropertyExitRequest {
  id: string
  projectId: string
  projectName: string
  developerId: string
  developerName: string
  
  // Request Details
  exitType: "sale" | "refinance" | "hold_completion" | "liquidation" | "transfer"
  exitDate: Date
  expectedCompletionDate: Date
  exitReason: string
  
  // Financial Information
  totalProjectValue: number
  totalInvestedCapital: number
  totalReturns: number
  finalDistributionAmount: number
  developerRepaymentAmount: number
  currency: string
  
  // Exit Proceeds Breakdown
  grossSaleProceeds?: number
  salesCosts?: ExitCost[]
  netProceeds: number
  capitalGains: number
  taxLiabilities: ExitTaxLiability[]
  
  // Investor Information
  totalInvestors: number
  affectedInvestors: string[]
  investorExitSummary: InvestorExitSummary[]
  
  // Supporting Documentation
  exitDocuments: ExitDocument[]
  valuationReports: ValuationReport[]
  legalDocuments: LegalDocument[]
  financialStatements: FinalFinancialStatement[]
  
  // Approval Workflow
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected" | "settlement_pending" | "completed" | "cancelled"
  submittedAt?: Date
  reviewedBy?: string
  reviewedAt?: Date
  approvedBy?: string
  approvedAt?: Date
  approvalNotes?: string
  rejectionReason?: string
  
  // Settlement Information
  settlementDate?: Date
  settlementMethod: "bank_transfer" | "escrow" | "trust_account" | "other"
  settlementReference?: string
  finalRepaymentCompleted: boolean
  finalDistributionCompleted: boolean
  
  // Compliance and Legal
  complianceChecks: ExitComplianceCheck[]
  legalClearances: LegalClearance[]
  regulatoryApprovals: RegulatoryApproval[]
  
  // Communication
  stakeholderNotifications: ExitNotification[]
  investorCommunications: ExitCommunication[]
  
  // Audit and History
  activityLog: ExitActivity[]
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface ExitCost {
  id: string
  costType: "legal_fees" | "brokerage_commission" | "marketing_costs" | "closing_costs" | "professional_fees" | "other"
  description: string
  amount: number
  vendor: string
  isEstimated: boolean
  receiptUrl?: string
}

export interface ExitTaxLiability {
  id: string
  taxType: "capital_gains" | "withholding_tax" | "stamp_duty" | "gst" | "other"
  description: string
  amount: number
  dueDate: Date
  status: "estimated" | "confirmed" | "paid" | "pending"
  taxRate: number
  baseAmount: number
}

export interface InvestorExitSummary {
  investorId: string
  investorName: string
  investorEmail: string
  
  // Investment Summary
  originalInvestment: number
  totalDistributionsReceived: number
  finalDistribution: number
  totalReturn: number
  returnPercentage: number
  annualizedReturn: number
  holdingPeriod: number // in days
  
  // Tax Information
  capitalGains: number
  taxableIncome: number
  taxWithheld: number
  taxDocuments: string[]
  
  // Payment Information
  paymentMethod: "bank_transfer" | "digital_wallet" | "check" | "reinvestment"
  bankAccountId?: string
  paymentStatus: "pending" | "processing" | "completed" | "failed"
  paymentDate?: Date
  transactionId?: string
  
  // Communication
  exitStatementSent: boolean
  exitStatementDate?: Date
  acknowledgmentReceived: boolean
  
  metadata: Record<string, any>
}

export interface ExitDocument {
  id: string
  documentType: "sale_contract" | "purchase_agreement" | "settlement_statement" | "title_deed" | "discharge_documents" | "other"
  fileName: string
  fileUrl: string
  fileSize: number
  uploadedAt: Date
  uploadedBy: string
  description?: string
  isRequired: boolean
  verificationStatus: "pending" | "verified" | "rejected"
  verifiedBy?: string
  verifiedAt?: Date
  verificationNotes?: string
}

export interface ValuationReport {
  id: string
  valuationType: "market_valuation" | "forced_sale" | "insurance_valuation" | "mortgage_valuation"
  valuationDate: Date
  valuationAmount: number
  valuationFirm: string
  valuationMethod: string
  reportUrl: string
  expiryDate?: Date
  isAcceptedByLender: boolean
}

export interface LegalDocument {
  id: string
  documentType: "contract_of_sale" | "section_32" | "mortgage_discharge" | "caveat_removal" | "title_transfer" | "other"
  fileName: string
  fileUrl: string
  issuedBy: string
  issuedDate: Date
  expiryDate?: Date
  legalReviewStatus: "pending" | "approved" | "rejected"
  legalReviewBy?: string
  legalReviewDate?: Date
  legalReviewNotes?: string
}

export interface FinalFinancialStatement {
  id: string
  statementType: "profit_loss" | "cash_flow" | "balance_sheet" | "tax_statement" | "distribution_summary"
  periodStart: Date
  periodEnd: Date
  
  // Financial Summary
  totalIncome: number
  totalExpenses: number
  netIncome: number
  capitalGains: number
  totalReturns: number
  
  // Cash Flow Summary
  operatingCashFlow: number
  investmentCashFlow: number
  financingCashFlow: number
  netCashFlow: number
  
  // Statement Details
  statementUrl: string
  preparedBy: string
  preparedDate: Date
  auditedBy?: string
  auditDate?: Date
  
  // Approval
  approvedBy?: string
  approvedDate?: Date
  approvalNotes?: string
}

export interface ExitComplianceCheck {
  id: string
  checkType: "aml" | "kyc" | "tax_compliance" | "regulatory_reporting" | "anti_money_laundering" | "foreign_investment" | "other"
  status: "passed" | "failed" | "pending" | "not_applicable"
  checkedAt?: Date
  checkedBy?: string
  notes?: string
  remedialActions?: string[]
  complianceEvidence?: string[]
}

export interface LegalClearance {
  id: string
  clearanceType: "title_search" | "mortgage_discharge" | "caveat_clearance" | "planning_compliance" | "environmental_clearance" | "other"
  status: "cleared" | "pending" | "conditional" | "failed"
  issuedBy: string
  issuedDate?: Date
  expiryDate?: Date
  conditions?: string[]
  evidenceUrl?: string
}

export interface RegulatoryApproval {
  id: string
  approvalType: "foreign_investment" | "planning_permit" | "building_approval" | "environmental_approval" | "other"
  approvalBody: string
  status: "approved" | "pending" | "conditional" | "rejected"
  applicationDate: Date
  approvalDate?: Date
  approvalNumber?: string
  conditions?: string[]
  approvalDocumentUrl?: string
}

export interface ExitNotification {
  id: string
  recipientType: "admin" | "investor" | "developer" | "legal_team" | "financial_team"
  recipientId: string
  notificationType: "exit_request_submitted" | "exit_request_approved" | "exit_request_rejected" | "settlement_scheduled" | "exit_completed"
  sentAt: Date
  deliveryStatus: "sent" | "delivered" | "read" | "failed"
  template: string
  content: string
  priority: "low" | "medium" | "high" | "urgent"
}

export interface ExitCommunication {
  id: string
  investorId: string
  communicationType: "exit_notice" | "distribution_statement" | "tax_summary" | "final_report" | "query_response"
  subject: string
  content: string
  sentAt: Date
  readAt?: Date
  responseRequired: boolean
  responseReceived?: boolean
  responseDate?: Date
  responseContent?: string
  attachments?: string[]
}

export interface ExitActivity {
  id: string
  action: "created" | "submitted" | "reviewed" | "approved" | "rejected" | "settlement_initiated" | "distribution_processed" | "completed" | "cancelled"
  performedBy: string
  performedAt: Date
  description: string
  notes?: string
  attachments?: string[]
  previousValues?: Record<string, any>
  newValues?: Record<string, any>
}

export interface ExitReportingStatement {
  id: string
  exitRequestId: string
  projectId: string
  projectName: string
  
  // Report Details
  reportType: "final_distribution" | "exit_summary" | "tax_summary" | "performance_summary" | "investor_statement"
  reportPeriod: {
    start: Date
    end: Date
  }
  generatedAt: Date
  generatedBy: string
  
  // Financial Summary
  totalProjectValue: number
  totalInvested: number
  totalReturned: number
  totalReturn: number
  irr: number
  holdingPeriod: number
  
  // Distribution Summary
  finalDistributionAmount: number
  totalInvestors: number
  averageDistribution: number
  distributionMethod: string
  distributionDate: Date
  
  // Performance Metrics
  annualizedReturn: number
  totalReturnPercentage: number
  distributionYield: number
  capitalAppreciation: number
  
  // Tax Information
  totalCapitalGains: number
  totalTaxWithheld: number
  taxEfficiencyRatio: number
  
  // Project Lifecycle Summary
  projectStartDate: Date
  projectCompletionDate: Date
  totalProjectDuration: number
  majorMilestones: ProjectMilestone[]
  
  // Investor Breakdown
  investorSummaries: InvestorExitSummary[]
  
  // Documentation
  reportDocument: string
  supportingDocuments: string[]
  
  // Approval and Distribution
  approvedBy?: string
  approvedAt?: Date
  distributedTo: string[]
  distributedAt?: Date
  
  metadata: Record<string, any>
}

export interface ProjectMilestone {
  id: string
  milestoneName: string
  completedDate: Date
  description: string
  impactOnValue?: number
}

export interface ExitSettlement {
  id: string
  exitRequestId: string
  
  // Settlement Details
  settlementDate: Date
  settlementType: "partial" | "full" | "staged"
  settlementMethod: "bank_transfer" | "escrow_release" | "trust_account" | "direct_payment"
  
  // Financial Details
  grossSettlementAmount: number
  settlementCosts: SettlementCost[]
  netSettlementAmount: number
  currency: string
  
  // Parties Involved
  payerDetails: PartyDetails
  payeeDetails: PartyDetails
  escrowAgent?: PartyDetails
  legalRepresentative?: PartyDetails
  
  // Payment Information
  paymentReference: string
  bankTransactionId?: string
  escrowReleaseId?: string
  
  // Developer Repayment
  developerRepaymentRequired: boolean
  developerRepaymentAmount?: number
  developerRepaymentStatus?: "pending" | "partial" | "completed" | "overdue"
  developerRepaymentDate?: Date
  
  // Investor Distribution
  investorDistributionAmount: number
  investorDistributionStatus: "pending" | "processing" | "completed" | "failed"
  investorDistributionDate?: Date
  investorDistributionBatchId?: string
  
  // Status and Tracking
  status: "pending" | "in_progress" | "completed" | "failed" | "cancelled"
  completedAt?: Date
  
  // Documentation
  settlementDocuments: SettlementDocument[]
  receiptDocuments: ReceiptDocument[]
  
  // Audit Trail
  activityLog: SettlementActivity[]
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

export interface SettlementCost {
  id: string
  costType: "bank_fees" | "legal_fees" | "escrow_fees" | "transfer_taxes" | "other"
  description: string
  amount: number
  payerType: "developer" | "investors" | "platform"
  receiptUrl?: string
}

export interface PartyDetails {
  name: string
  entityType: "individual" | "company" | "trust" | "other"
  contactPerson?: string
  email: string
  phone?: string
  address: Address
  bankAccount?: BankAccount
  legalRepresentative?: string
}

export interface SettlementDocument {
  id: string
  documentType: "settlement_sheet" | "bank_confirmation" | "receipt" | "discharge_form" | "transfer_document"
  fileName: string
  fileUrl: string
  issuedBy: string
  issuedDate: Date
  verificationStatus: "verified" | "pending" | "rejected"
}

export interface ReceiptDocument {
  id: string
  receiptType: "payment_receipt" | "bank_statement" | "escrow_receipt" | "tax_receipt"
  fileName: string
  fileUrl: string
  amount: number
  receiptDate: Date
  issuedBy: string
}

export interface SettlementActivity {
  id: string
  action: "created" | "payment_initiated" | "payment_received" | "funds_distributed" | "settlement_completed" | "issue_reported"
  performedBy: string
  performedAt: Date
  description: string
  amount?: number
  reference?: string
  notes?: string
}

export interface FinancialHistoryRecord {
  id: string
  projectId: string
  recordType: "investment" | "distribution" | "expense" | "milestone_payment" | "exit_settlement" | "other"
  
  // Transaction Details
  transactionDate: Date
  description: string
  amount: number
  currency: string
  transactionType: "inflow" | "outflow"
  
  // Categorization
  category: string
  subcategory?: string
  
  // Related Records
  relatedRequestId?: string
  relatedMilestoneId?: string
  relatedInvestorId?: string
  relatedDistributionId?: string
  
  // Documentation
  supportingDocuments: string[]
  receiptUrl?: string
  
  // Approval and Verification
  verifiedBy?: string
  verifiedAt?: Date
  approvedBy?: string
  approvedAt?: Date
  
  // Financial Impact
  runningBalance: number
  impactOnNAV?: number
  impactOnIRR?: number
  
  // Audit Information
  createdBy: string
  createdAt: Date
  updatedAt: Date
  
  metadata: Record<string, any>
}

// Phase 7 Communication Templates
export interface Phase7CommunicationTemplate {
  id: string
  name: string
  type: "distribution_email" | "request_submission_email" | "request_incoming_email" | "approval_email" | "rejection_email" | "exit_completion_notification"
  category: "automated" | "manual"
  
  // Template Content
  subject: string
  content: string
  variables: TemplateVariable[]
  
  // Trigger Conditions
  triggers: Phase7NotificationTrigger[]
  
  // Recipients
  defaultRecipients: "investors" | "admins" | "developers" | "legal_team" | "all_stakeholders"
  recipientFilters: RecipientFilter[]
  
  // Settings
  isActive: boolean
  priority: "low" | "medium" | "high" | "urgent"
  requiresAcknowledgment: boolean
  
  // Content Personalization
  includeFinalDistributionDetails: boolean
  includePerformanceMetrics: boolean
  includeTaxSummary: boolean
  includeProjectSummary: boolean
  includeNextSteps: boolean
  
  // Legal and Compliance
  requiresLegalReview: boolean
  complianceChecked: boolean
  
  // Audit
  createdAt: Date
  updatedAt: Date
  version: string
}

export interface Phase7NotificationTrigger {
  event: "exit_request_submitted" | "exit_request_approved" | "exit_request_rejected" | "settlement_completed" | "final_distribution_processed" | "exit_completed"
  conditions: TriggerCondition[]
  delay?: number // minutes
  isActive: boolean
}
