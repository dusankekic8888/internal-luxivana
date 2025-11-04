export type PropertyStatus = "pre_construction" | "under_construction" | "completed" | "operational" | "sold"
export type PropertyType = "residential" | "commercial" | "mixed_use" | "industrial"
export type ExpenseCategory =
  | "maintenance"
  | "utilities"
  | "insurance"
  | "management_fees"
  | "repairs"
  | "marketing"
  | "legal"
  | "property_taxes"
  | "landscaping"
  | "security"
  | "other"

export type FinancialReportType = "monthly" | "quarterly" | "annual"
export type PaymentStatus = "pending" | "processing" | "completed" | "failed" | "cancelled"
export type DocumentType = "financial_statement" | "rental_report" | "expense_report" | "compliance_report" | "insurance_claim" | "maintenance_report"

export interface Property {
  id: string
  projectId: string
  name: string
  address: string
  propertyType: PropertyType
  status: PropertyStatus

  // Property Details
  totalUnits?: number
  totalArea: number // sqm
  completionDate?: Date

  // Financial Information
  purchasePrice: number
  currentValue: number
  totalRentalIncome: number
  totalExpenses: number
  netOperatingIncome: number
  occupancyRate: number

  // Management
  propertyManagerId: string
  managementFeeRate: number // percentage

  // Compliance & Reporting
  lastInspectionDate?: Date
  nextInspectionDate?: Date
  complianceStatus: "compliant" | "needs_attention" | "non_compliant"
  
  createdAt: Date
  updatedAt: Date
}

export interface RentalIncome {
  id: string
  propertyId: string
  tenantName?: string
  unitNumber?: string
  amount: number
  dueDate: Date
  receivedDate?: Date
  status: "pending" | "received" | "overdue" | "partial"
  notes?: string
  recurringIncome: boolean
  leaseStartDate?: Date
  leaseEndDate?: Date
  rentIncreaseHistory?: RentAdjustment[]
  createdAt: Date
}

export interface RentAdjustment {
  id: string
  oldAmount: number
  newAmount: number
  effectiveDate: Date
  reason: string
  approvedBy: string
}

export interface PropertyExpense {
  id: string
  propertyId: string
  category: ExpenseCategory
  description: string
  amount: number
  expenseDate: Date
  vendor?: string
  invoiceNumber?: string
  receiptUrl?: string
  approvedBy?: string
  status: "pending" | "approved" | "paid" | "rejected"
  isCapitalExpense: boolean
  taxDeductible: boolean
  recurringExpense: boolean
  nextDueDate?: Date
  createdAt: Date
}

export interface PropertyEvent {
  id: string
  propertyId: string
  type: "vacancy" | "repair" | "insurance_claim" | "inspection" | "lease_renewal" | "maintenance" | "emergency" | "compliance_issue" | "other"
  title: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  status: "open" | "in_progress" | "resolved" | "closed"
  reportedDate: Date
  resolvedDate?: Date
  estimatedCost?: number
  actualCost?: number
  assignedTo?: string
  impactOnRental: boolean
  requiresInvestorNotification: boolean
  photos?: string[]
  documents?: string[]
  createdAt: Date
}

export interface PropertyFinancialReport {
  id: string
  propertyId: string
  reportType: FinancialReportType
  reportPeriod: {
    startDate: Date
    endDate: Date
  }

  // Income
  totalRentalIncome: number
  occupancyRate: number
  averageRentPerUnit: number
  latePaymentFees: number
  otherIncome: number

  // Expenses
  totalExpenses: number
  expensesByCategory: Record<ExpenseCategory, number>
  capitalExpenditures: number
  operatingExpenses: number

  // Performance Metrics
  netOperatingIncome: number
  cashFlow: number
  yieldPercentage: number
  returnOnInvestment: number
  expenseRatio: number

  // Distributions
  totalDistributions: number
  distributionPerInvestor: number
  managementFees: number
  
  // Variance Analysis
  budgetVariance: {
    incomeVariance: number
    expenseVariance: number
    netVariance: number
  }

  // Supporting Documents
  documentUrls?: string[]
  notes?: string

  generatedAt: Date
  generatedBy: string
  approvedBy?: string
  approvedAt?: Date
}

export interface MaintenanceRequest {
  id: string
  propertyId: string
  unitNumber?: string
  requestType: "emergency" | "routine" | "preventive"
  category: "plumbing" | "electrical" | "hvac" | "structural" | "cosmetic" | "security" | "appliances" | "flooring" | "other"
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "submitted" | "assigned" | "in_progress" | "completed" | "cancelled"
  requestedBy: string
  assignedTo?: string
  estimatedCost?: number
  actualCost?: number
  scheduledDate?: Date
  completedDate?: Date
  photos?: string[]
  notes?: string
  warrantyCovered?: boolean
  vendorInfo?: {
    name: string
    contact: string
    licenseNumber?: string
  }
  createdAt: Date
}

export interface InvestorDistribution {
  id: string
  propertyId: string
  investorId: string
  amount: number
  distributionDate: Date
  distributionType: "rental_income" | "capital_gain" | "tax_benefit"
  taxYear: number
  paymentMethod: "bank_transfer" | "check" | "digital_wallet"
  paymentStatus: PaymentStatus
  transactionId?: string
  taxDocumentUrl?: string
  createdAt: Date
}

// Compliance and Alerts
export type ComplianceStatus = 'compliant' | 'pending' | 'overdue' | 'not_applicable'
export type ComplianceCategory = 'safety' | 'environmental' | 'regulatory' | 'maintenance'
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'

export interface ComplianceItem {
  id: string
  propertyId: string
  category: ComplianceCategory
  title: string
  description: string
  dueDate: Date
  status: ComplianceStatus
  lastUpdated: Date
  documents?: string[]
  responsiblePerson?: string
  priority: 'low' | 'medium' | 'high'
  cost?: number
  vendor?: string
  notes?: string
}

export interface PropertyDocument {
  id: string
  propertyId: string
  documentType: DocumentType
  title: string
  description?: string
  fileUrl: string
  fileName: string
  fileSize: number
  uploadedBy: string
  uploadedAt: Date
  reportPeriod?: {
    startDate: Date
    endDate: Date
  }
  isPublic: boolean // Visible to investors
  tags?: string[]
}

export interface PropertyAlert {
  id: string
  propertyId: string
  type: "maintenance" | "financial" | "compliance" | "vacancy" | "emergency" | "system"
  title: string
  message: string
  severity: AlertSeverity
  actionRequired: boolean
  isRead: boolean
  isResolved: boolean
  dueDate?: Date
  relatedItemId?: string
  createdAt: Date
}

export interface RentalYieldCalculation {
  propertyId: string
  calculationDate: Date
  grossRentalYield: number
  netRentalYield: number
  totalAnnualRent: number
  propertyValue: number
  annualExpenses: number
  occupancyAdjustedYield: number
}

// Dashboard Analytics
export interface PropertyManagerMetrics {
  totalProperties: number
  totalUnits: number
  averageOccupancyRate: number
  totalMonthlyIncome: number
  totalMonthlyExpenses: number
  netCashFlow: number
  maintenanceRequests: {
    open: number
    inProgress: number
    completed: number
  }
  upcomingInspections: number
  overdueCompliance: number
  urgentAlerts: number
}

export interface FinancialPerformanceMetrics {
  propertyId: string
  period: string
  metrics: {
    grossRentalIncome: number
    netOperatingIncome: number
    cashFlow: number
    occupancyRate: number
    averageRent: number
    expenseRatio: number
    capRate: number
    returnOnInvestment: number
  }
  trends: {
    incomeGrowth: number
    expenseGrowth: number
    occupancyTrend: number
  }
}

// Payment Integration
export interface PaymentIntegration {
  id: string
  propertyId: string
  provider: "stripe" | "paypal" | "bank_transfer" | "wise"
  accountId: string
  isActive: boolean
  defaultForDistributions: boolean
  processingFee: number
  setupAt: Date
  lastUsed?: Date
}

// Automated Reminders
export type ReminderFrequency = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'

export interface AutomatedReminder {
  id: string
  propertyId: string
  title: string
  description: string
  frequency: ReminderFrequency
  nextTriggerDate: Date
  isActive: boolean
  recipientEmails: string[]
  reminderDaysBefore: number
  templateId?: string
  customData?: Record<string, any>
  createdAt: Date
}
