// Phase 8: End of Investment - Developer Exit Types
// Complete system for property exit, closing calculations, and final distributions

export type ExitType = 'SALE' | 'REFI' | 'BUYBACK' | 'PARTIAL';
export type ExitStatus = 'REQUESTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'EXECUTED' | 'CLOSED';
export type PaybackMethod = 'NET_OFF' | 'PAY_IN';
export type TokenActionType = 'BURN' | 'LOCK' | 'CLOSE';
export type SettlementType = 'EXIT' | 'ADJUSTMENT';

// Core Exit Request
export interface ExitRequest {
  id: string;
  projectId: string;
  developerId: string;
  type: ExitType;
  status: ExitStatus;
  submittedAt: Date;
  timeline: ExitTimeline;
  counterparties: Counterparty[];
  documents: ExitDocument[];
  rfis: RequestForInformation[];
  closingStatement?: ClosingStatement;
  reviewedBy?: string;
  reviewedAt?: Date;
  notes?: string;
}

export interface ExitTimeline {
  proposedClosingDate: Date;
  dueDiligenceDeadline?: Date;
  contractExecutionDate?: Date;
  estimatedFundingDate?: Date;
  actualClosingDate?: Date;
}

export interface Counterparty {
  id: string;
  name: string;
  type: 'BUYER' | 'LENDER' | 'BROKER' | 'ATTORNEY' | 'ESCROW';
  contact: ContactInfo;
  kycStatus: 'PENDING' | 'VERIFIED' | 'FAILED';
  documents: string[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  address?: Address;
  taxId?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Document Management
export interface ExitDocument {
  id: string;
  type: ExitDocumentType;
  name: string;
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
  version: number;
  required: boolean;
  approved?: boolean;
  approvedBy?: string;
  approvedAt?: Date;
}

export type ExitDocumentType = 
  // Sale Documents
  | 'PSA' | 'BUYER_KYC' | 'ESCROW_INSTRUCTIONS' | 'CLOSING_STATEMENT_DRAFT'
  | 'LIEN_PAYOFF' | 'BROKER_INVOICE' | 'TAX_CERTIFICATE'
  // Refi Documents  
  | 'LOAN_TERM_SHEET' | 'COMMITMENT_LETTER' | 'PAYOFF_STATEMENT'
  | 'APPRAISAL' | 'DSCR_CALC' | 'LOAN_COVENANTS'
  // Buyback Documents
  | 'PRICING_FORMULA' | 'NAV_REPORT' | 'BOARD_RESOLUTION' | 'FUNDING_PROOF'
  // General
  | 'TITLE_REPORT' | 'SURVEY' | 'ENVIRONMENTAL' | 'LEGAL_OPINION';

export interface RequestForInformation {
  id: string;
  exitRequestId: string;
  issuedBy: string;
  issuedAt: Date;
  dueDate: Date;
  category: 'DOCUMENTATION' | 'FINANCIAL' | 'LEGAL' | 'TECHNICAL';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title: string;
  description: string;
  checklist: RFIItem[];
  status: 'OPEN' | 'RESPONDED' | 'RESOLVED';
  responses: RFIResponse[];
}

export interface RFIItem {
  id: string;
  description: string;
  required: boolean;
  completed: boolean;
  notes?: string;
}

export interface RFIResponse {
  id: string;
  respondedBy: string;
  respondedAt: Date;
  itemId: string;
  response: string;
  documents?: string[];
}

// Closing Statement & Calculations
export interface ClosingStatement {
  id: string;
  projectId: string;
  version: number;
  createdAt: Date;
  createdBy: string;
  approved: boolean;
  approvedBy?: string;
  approvedAt?: Date;
  components: ClosingComponents;
  netDistributableProceeds: number;
  allocations: ExitAllocation[];
  currency: string;
  exchangeRate?: number;
  notes?: string;
}

export interface ClosingComponents {
  grossProceeds: number;
  closingCosts: ClosingCost[];
  debtPayoffs: DebtPayoff[];
  reserveAdjustments: ReserveAdjustment[];
  luxivanaPayback: LuxivanaPayback;
  totalCosts: number;
  netProceeds: number;
}

export interface ClosingCost {
  id: string;
  category: 'BROKERAGE' | 'LEGAL' | 'TAXES' | 'TITLE' | 'ESCROW' | 'OTHER';
  description: string;
  amount: number;
  vendor?: string;
  invoiceNumber?: string;
  approved: boolean;
}

export interface DebtPayoff {
  id: string;
  lenderName: string;
  principalBalance: number;
  accruedInterest: number;
  prepaymentPenalty: number;
  fees: number;
  totalPayoff: number;
  payoffDate: Date;
  confirmationNumber?: string;
}

export interface ReserveAdjustment {
  id: string;
  type: 'RELEASE' | 'HOLDBACK' | 'ESCROW';
  category: string;
  amount: number;
  description: string;
  releaseConditions?: string[];
}

export interface LuxivanaPayback {
  platformFees: number;
  managementFees: number;
  marketingAdvances: number;
  penalties: number;
  otherCharges: number;
  total: number;
  method: PaybackMethod;
  stripePaymentId?: string;
  settledAt?: Date;
}

// Exit Allocations & Waterfall
export interface ExitAllocation {
  investorId: string;
  investorName: string;
  investorType: 'EQUITY' | 'DEBT';
  originalInvestment: number;
  accruedReturns: number;
  waterfallAllocation: WaterfallAllocation;
  grossDistribution: number;
  fees: number;
  taxWithholding: number;
  netDistribution: number;
  finalIRR: number;
  finalMultiple: number;
}

export interface WaterfallAllocation {
  preferenceReturn: number;
  catchUp: number;
  carry: number;
  promote: number;
  total: number;
}

// Settlement & Payments
export interface SettlementBatch {
  id: string;
  projectId: string;
  exitRequestId?: string;
  type: SettlementType;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  createdAt: Date;
  executedAt?: Date;
  executedBy: string;
  totalGross: number;
  totalFees: number;
  totalTax: number;
  totalNet: number;
  currency: string;
  items: SettlementItem[];
  payouts: StripePayoutRef[];
  ledgerEntries: string[];
  notes?: string;
}

export interface SettlementItem {
  id: string;
  batchId: string;
  recipientId: string;
  recipientName: string;
  recipientType: 'INVESTOR' | 'DEVELOPER' | 'LUXIVANA';
  amountGross: number;
  fees: number;
  taxWithheld: number;
  amountNet: number;
  walletTransactionId?: string;
  payoutId?: string;
  status: 'PENDING' | 'CREDITED' | 'PAID' | 'FAILED';
  memo?: string;
  metadata?: Record<string, any>;
}

export interface StripePayoutRef {
  id: string;
  settledItemId: string;
  stripePayoutId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed' | 'canceled';
  arrivalDate?: Date;
  failureCode?: string;
  failureMessage?: string;
}

// Payback Records
export interface PaybackRecord {
  id: string;
  projectId: string;
  exitRequestId: string;
  amount: number;
  method: PaybackMethod;
  stripeRef?: string;
  settledAt: Date;
  settledBy: string;
  description: string;
  metadata?: Record<string, any>;
}

// Token/Position Management
export interface TokenAction {
  id: string;
  projectId: string;
  action: TokenActionType;
  executedAt: Date;
  executedBy: string;
  affectedTokens: number;
  transactionRef?: string;
  blockchainTxHash?: string;
  notes?: string;
}

// Analytics & Reporting
export interface ExitAnalytics {
  totalExits: number;
  totalVolume: number;
  averageIRR: number;
  averageMultiple: number;
  exitsByType: Record<ExitType, number>;
  exitsByStatus: Record<ExitStatus, number>;
  averageTimeToClose: number; // days
  performanceMetrics: ExitPerformanceMetrics;
}

export interface ExitPerformanceMetrics {
  projectedVsActualReturns: number; // percentage variance
  onTimeClosingRate: number; // percentage
  averageClosingCosts: number; // percentage of gross proceeds
  investorSatisfactionScore?: number;
  repeatInvestorRate: number; // percentage
}

// Final Statements
export interface FinalStatement {
  id: string;
  projectId: string;
  investorId: string;
  generatedAt: Date;
  periodStart: Date;
  periodEnd: Date;
  investmentSummary: InvestmentSummary;
  returnSummary: ReturnSummary;
  distributionHistory: DistributionHistoryItem[];
  taxInformation: TaxInformation;
  performanceMetrics: InvestorPerformanceMetrics;
  documents: StatementDocument[];
}

export interface InvestmentSummary {
  originalCommitment: number;
  totalFunded: number;
  averageOwnership: number; // percentage
  investmentPeriod: number; // days
  projectType: string;
  projectLocation: string;
}

export interface ReturnSummary {
  totalDistributions: number;
  capitalReturned: number;
  incomeDistributions: number;
  finalDistribution: number;
  grossIRR: number;
  netIRR: number;
  totalMultiple: number;
  annualizedReturn: number;
}

export interface DistributionHistoryItem {
  date: Date;
  type: 'RENTAL' | 'MILESTONE' | 'EXIT';
  amount: number;
  description: string;
  cumulativeTotal: number;
}

export interface TaxInformation {
  taxYear: number;
  k1Generated: boolean;
  k1DocumentId?: string;
  taxableIncome: number;
  capitalGains: number;
  depreciation: number;
  withholdingTax: number;
  foreignTaxCredit?: number;
}

export interface InvestorPerformanceMetrics {
  riskAdjustedReturn: number;
  volatility: number;
  sharpeRatio: number;
  maxDrawdown: number;
  timeToBreakeven: number; // days
}

export interface StatementDocument {
  id: string;
  type: 'K1' | 'DISTRIBUTION_NOTICE' | 'FINAL_STATEMENT' | 'TAX_FORM';
  name: string;
  url: string;
  generatedAt: Date;
}

// Dashboard & UI Types
export interface ExitDashboardData {
  activeExits: ExitRequest[];
  recentClosings: ExitRequest[];
  pendingApprovals: ExitRequest[];
  analytics: ExitAnalytics;
  timeline: ExitTimelineItem[];
  alerts: ExitAlert[];
}

export interface ExitTimelineItem {
  id: string;
  projectId: string;
  projectName: string;
  milestone: string;
  dueDate: Date;
  status: 'ON_TRACK' | 'AT_RISK' | 'DELAYED' | 'COMPLETED';
  owner: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface ExitAlert {
  id: string;
  type: 'DOCUMENT_MISSING' | 'APPROVAL_OVERDUE' | 'CLOSING_DELAYED' | 'PAYOUT_FAILED';
  severity: 'INFO' | 'WARNING' | 'ERROR';
  projectId: string;
  projectName: string;
  message: string;
  actionRequired?: string;
  assignedTo?: string;
  createdAt: Date;
  resolvedAt?: Date;
}

// API Request/Response Types
export interface SubmitExitRequest {
  projectId: string;
  type: ExitType;
  timeline: ExitTimeline;
  counterparties: Omit<Counterparty, 'id'>[];
  documents: File[];
  notes?: string;
}

export interface ReviewExitRequest {
  decision: 'APPROVE' | 'REJECT' | 'REQUEST_INFO';
  notes?: string;
  rfiItems?: Omit<RequestForInformation, 'id' | 'exitRequestId' | 'issuedAt'>[];
  closingStatement?: Omit<ClosingStatement, 'id' | 'createdAt' | 'approved'>;
}

export interface ExecuteSettlement {
  exitRequestId: string;
  approvedClosingStatement: string; // ClosingStatement ID
  executePayouts: boolean;
  notes?: string;
}

// Error Types
export interface ExitError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export const EXIT_ERROR_CODES = {
  INVALID_EXIT_TYPE: 'INVALID_EXIT_TYPE',
  MISSING_DOCUMENTS: 'MISSING_DOCUMENTS',
  CALCULATION_ERROR: 'CALCULATION_ERROR',
  INSUFFICIENT_PROCEEDS: 'INSUFFICIENT_PROCEEDS',
  PAYOUT_FAILED: 'PAYOUT_FAILED',
  UNAUTHORIZED_ACCESS: 'UNAUTHORIZED_ACCESS',
  INVALID_TIMELINE: 'INVALID_TIMELINE',
  COUNTERPARTY_KYC_FAILED: 'COUNTERPARTY_KYC_FAILED',
} as const;