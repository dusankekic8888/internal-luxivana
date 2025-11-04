export type DistributionType = "rental_income" | "capital_gains" | "refinancing" | "sale_proceeds" | "dividend"
export type DistributionStatus = "pending" | "calculated" | "approved" | "processing" | "completed" | "failed"
export type ExitType = "sale" | "refinancing" | "ipo" | "merger" | "liquidation"
export type ExitStatus = "planned" | "initiated" | "in_progress" | "completed" | "cancelled"

export interface Distribution {
  id: string
  projectId: string
  type: DistributionType
  totalAmount: number
  currency: "AUD"

  // Distribution Details
  distributionDate: Date
  recordDate: Date
  paymentDate: Date
  status: DistributionStatus

  // Source Information
  sourceDescription: string
  sourceDocuments: string[]

  // Waterfall Calculation
  waterfallStructure: WaterfallTier[]
  individualDistributions: IndividualDistribution[]

  // Approval & Processing
  approvedBy?: string
  approvalDate?: Date
  processedBy?: string
  processingDate?: Date

  // Tax & Reporting
  taxWithholding: number
  taxReportingRequired: boolean
  taxDocuments: string[]

  createdAt: Date
  updatedAt: Date
}

export interface WaterfallTier {
  id: string
  tierNumber: number
  description: string
  priority: number

  // Allocation Rules
  allocationMethod: "percentage" | "fixed_amount" | "pro_rata"
  percentage?: number
  fixedAmount?: number

  // Recipient Information
  recipientType: "investor" | "developer" | "luxivana" | "management"
  recipientIds: string[]

  // Conditions
  minimumReturn?: number
  maximumAmount?: number
  conditions: string[]

  // Calculated Amounts
  allocatedAmount: number
  distributedAmount: number
}

export interface IndividualDistribution {
  id: string
  distributionId: string
  recipientId: string
  recipientName: string
  recipientType: "investor" | "developer" | "luxivana" | "management"

  // Investment Details
  originalInvestment: number
  currentOwnership: number
  ownershipPercentage: number

  // Distribution Calculation
  grossAmount: number
  taxWithholding: number
  fees: number
  netAmount: number

  // Payment Information
  paymentMethod: "bank_transfer" | "check" | "wire_transfer"
  paymentDetails: {
    accountName?: string
    accountNumber?: string
    bsb?: string
    bankName?: string
    swiftCode?: string
  }

  // Status & Processing
  status: DistributionStatus
  paymentReference?: string
  paymentDate?: Date

  // Tax Information
  taxableAmount: number
  taxCategory: string
  taxDocumentGenerated: boolean

  createdAt: Date
  updatedAt: Date
}

export interface ExitEvent {
  id: string
  projectId: string
  type: ExitType
  status: ExitStatus

  // Exit Details
  exitDate?: Date
  plannedExitDate: Date
  exitValue: number
  salePrice?: number
  currency: "AUD"

  // Buyer/Acquirer Information
  buyerName?: string
  buyerType?: "individual" | "corporate" | "institutional" | "government"
  saleConditions?: string[]

  // Financial Summary
  totalProceeds: number
  transactionCosts: number
  netProceeds: number
  totalReturns: number

  // Performance Metrics
  totalROI: number
  annualizedReturn: number
  multipleOfInvestment: number
  irr: number

  // Distribution Planning
  distributionPlan: ExitDistributionPlan
  distributionStatus: "pending" | "calculated" | "approved" | "distributed"

  // Documentation
  saleDocuments: string[]
  valuationReports: string[]
  legalDocuments: string[]

  // Approval & Management
  approvedBy?: string
  approvalDate?: Date
  managedBy: string

  createdAt: Date
  updatedAt: Date
}

export interface ExitDistributionPlan {
  id: string
  exitEventId: string
  totalDistributionAmount: number

  // Waterfall Application
  waterfallTiers: ExitWaterfallTier[]
  investorDistributions: ExitInvestorDistribution[]

  // Summary Metrics
  totalInvestorReturns: number
  totalDeveloperReturns: number
  totalLuxivanaFees: number

  // Tax Implications
  capitalGainsTax: number
  otherTaxes: number
  netDistributableAmount: number

  calculatedAt: Date
  calculatedBy: string
}

export interface ExitWaterfallTier {
  tierNumber: number
  description: string
  amount: number
  recipients: {
    recipientId: string
    recipientType: string
    amount: number
    percentage: number
  }[]
}

export interface ExitInvestorDistribution {
  investorId: string
  investorName: string

  // Investment Summary
  originalInvestment: number
  totalContributions: number
  ownershipPercentage: number

  // Returns Calculation
  capitalReturn: number
  capitalGains: number
  totalReturn: number
  roi: number
  irr: number
  multiple: number

  // Distribution Details
  grossDistribution: number
  taxes: number
  fees: number
  netDistribution: number

  // Performance vs Projections
  projectedReturn: number
  actualReturn: number
  variance: number
  variancePercentage: number
}

export interface RentalIncomeDistribution {
  id: string
  projectId: string
  propertyId: string
  distributionPeriod: {
    startDate: Date
    endDate: Date
  }

  // Income Summary
  totalRentalIncome: number
  operatingExpenses: number
  netOperatingIncome: number
  managementFees: number
  distributableIncome: number

  // Distribution Allocation
  investorDistributions: {
    investorId: string
    ownershipPercentage: number
    distributionAmount: number
  }[]

  // Status & Processing
  status: DistributionStatus
  calculatedAt: Date
  approvedAt?: Date
  distributedAt?: Date

  createdAt: Date
  updatedAt: Date
}
