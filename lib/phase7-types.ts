// Phase 7 - Ongoing Return Distribution Types

export type DistributionRequestStatus = 'DRAFT' | 'REQUESTED' | 'UNDER_REVIEW' | 'APPROVED' | 'PARTIAL' | 'REJECTED' | 'EXECUTED'
export type DistributionBasis = 'CASH' | 'ACCRUAL'
export type DistributionType = 'EQUITY' | 'DEBT' | 'MIX'
export type InvestmentType = 'EQUITY' | 'DEBT'
export type PayoutStatus = 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED'

export interface DistributionRequest {
  id: string
  projectId: string
  project_name: string
  period: string // e.g., "2024-Q3"
  basis: DistributionBasis
  type: DistributionType
  status: DistributionRequestStatus
  submitted_by: string
  submitted_at: string
  reviewed_by?: string
  reviewed_at?: string
  executed_by?: string
  executed_at?: string
  
  // Financial Data
  total_noi: number
  debt_service: number
  capex_reserves: number
  management_fees: number
  platform_fees: number
  taxes_withholding: number
  distributable_cash: number
  
  // Supporting Documents
  documents: DistributionDocument[]
  notes: string
  review_notes?: string
  rfi_items?: string[]
  
  // Calculations
  preview_calculations?: DistributionCalculation
}

export interface DistributionDocument {
  id: string
  type: 'RENT_ROLL' | 'BANK_RECEIPTS' | 'OPEX_INVOICES' | 'LOAN_STATEMENTS' | 'TAX_DOCS' | 'INSURANCE_DOCS' | 'OTHER'
  name: string
  url?: string
  uploaded_at: string
  verified: boolean
}

export interface DistributionCalculation {
  gross_income: number
  operating_expenses: number
  noi: number
  debt_service: number
  required_reserves: number
  fees_total: number
  distributable_cash: number
  equity_distribution: number
  debt_distribution: number
  variance_vs_projection: number
  variance_percentage: number
}

export interface DistributionBatch {
  id: string
  projectId: string
  project_name: string
  period: string
  type: DistributionType
  basis: DistributionBasis
  status: 'DRAFT' | 'VALIDATED' | 'EXECUTED' | 'FAILED'
  
  // Totals
  total_gross: number
  total_fees: number
  total_tax_withheld: number
  total_net: number
  
  // Distribution Items
  items: DistributionItem[]
  
  // Execution Details
  executed_by?: string
  executed_at?: string
  validation_errors: string[]
  
  // Reconciliation
  stripe_batch_id?: string
  bank_batch_id?: string
  reconciled: boolean
  
  created_at: string
}

export interface DistributionItem {
  id: string
  batch_id: string
  investor_id: string
  investor_name: string
  investment_id: string
  investment_type: InvestmentType
  
  // Amounts
  gross_amount: number
  management_fee: number
  platform_fee: number
  tax_withheld: number
  processor_fee: number
  net_amount: number
  
  // Allocation Details
  equity_percentage?: number
  debt_principal?: number
  debt_coupon_rate?: number
  waterfall_tier?: 'PREF' | 'CATCHUP' | 'CARRY'
  
  // Payment Details
  wallet_credit_tx_id?: string
  payout_id?: string
  payout_status: PayoutStatus
  auto_sweep_enabled: boolean
  
  // Memo and Notes
  memo: string
  calculation_notes?: string
  
  created_at: string
  paid_at?: string
}

export interface WaterfallProfile {
  id: string
  projectId: string
  project_name: string
  
  // Preference Return
  pref_rate_annual: number // e.g., 0.08 for 8%
  pref_compounding: boolean
  pref_cumulative: boolean
  
  // Catch-up
  catchup_rate: number // e.g., 1.0 for 100% catch-up
  catchup_to_sponsor: boolean
  
  // Carry/Split
  carry_split_investor: number // e.g., 0.80 for 80%
  carry_split_sponsor: number // e.g., 0.20 for 20%
  
  // Tracking
  total_pref_accrued: number
  total_pref_paid: number
  total_catchup_paid: number
  last_calculation_date: string
  
  created_at: string
  updated_at: string
}

export interface DebtNote {
  id: string
  investor_id: string
  investor_name: string
  projectId: string
  investment_id: string
  
  // Principal
  original_principal: number
  current_principal: number
  
  // Interest
  annual_coupon_rate: number
  day_count_basis: '30/360' | 'ACT/365' | 'ACT/360'
  payment_frequency: 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY'
  
  // Amortization
  is_amortizing: boolean
  amortization_schedule?: AmortizationPayment[]
  
  // Accruals
  accrued_interest: number
  unpaid_interest: number
  last_payment_date?: string
  
  // Status
  status: 'CURRENT' | 'DELINQUENT' | 'DEFAULT' | 'PAID_OFF'
  default_date?: string
  
  // PIK (Payment In Kind)
  pik_allowed: boolean
  pik_rate?: number
  
  created_at: string
  maturity_date: string
}

export interface AmortizationPayment {
  payment_date: string
  principal_payment: number
  interest_payment: number
  remaining_balance: number
}

export interface InvestorReturn {
  id: string
  investor_id: string
  projectId: string
  project_name: string
  investment_type: InvestmentType
  
  // Investment Details
  total_invested: number
  current_value: number
  
  // Distributions
  total_distributions: number
  ytd_distributions: number
  last_distribution_date?: string
  
  // Performance Metrics
  irr: number // Internal Rate of Return
  multiple: number // Cash-on-Cash multiple
  yield_ltm: number // Last 12 months yield
  
  // Projections vs Actual
  projected_annual_yield: number
  actual_annual_yield: number
  variance_percentage: number
  
  distributions_history: DistributionSummary[]
}

export interface DistributionSummary {
  period: string
  distribution_date: string
  gross_amount: number
  fees: number
  tax_withheld: number
  net_amount: number
  yield_for_period: number
  cumulative_yield: number
}

export interface DistributionAnalytics {
  total_distributions: number
  total_amount_distributed: number
  average_distribution_size: number
  
  monthly_volume: {
    period: string
    amount: number
    recipient_count: number
  }[]
  
  by_project: {
    projectId: string
    project_name: string
    total_distributed: number
    distribution_count: number
    average_yield: number
  }[]
  
  by_investment_type: {
    type: InvestmentType
    total_distributed: number
    investor_count: number
    average_yield: number
  }[]
  
  performance_metrics: {
    projected_vs_actual_variance: number
    on_time_distribution_rate: number
    auto_sweep_adoption_rate: number
    average_processing_time_hours: number
  }
}

// API Request/Response Types
export interface CreateDistributionRequest {
  projectId: string
  period: string
  basis: DistributionBasis
  total_noi: number
  debt_service: number
  capex_reserves: number
  management_fees: number
  platform_fees: number
  taxes_withholding: number
  notes: string
  documents: File[]
}

export interface ReviewDistributionRequest {
  decision: 'APPROVED' | 'PARTIAL' | 'REJECTED' | 'RFI'
  review_notes: string
  adjustments?: {
    distributable_cash?: number
    equity_percentage?: number
    hold_amount?: number
  }
  rfi_items?: string[]
}

export interface ExecuteDistributionRequest {
  batch_id: string
  auto_trigger_payouts: boolean
  override_calculations?: boolean
}

export interface DistributionPreview {
  total_distributable: number
  equity_investors: {
    investor_id: string
    investor_name: string
    investment_amount: number
    percentage: number
    estimated_distribution: number
    waterfall_tier?: string
  }[]
  debt_investors: {
    investor_id: string
    investor_name: string
    principal_balance: number
    coupon_rate: number
    estimated_interest: number
    days_in_period: number
  }[]
  fees_breakdown: {
    management_fees: number
    platform_fees: number
    processor_fees: number
    total_fees: number
  }
  tax_withholding: {
    total_withheld: number
    by_jurisdiction: Record<string, number>
  }
}

export interface DistributionStatement {
  id: string
  investor_id: string
  period: string
  statement_date: string
  
  // Summary
  opening_investment: number
  distributions_received: number
  fees_paid: number
  taxes_withheld: number
  closing_investment: number
  
  // Performance
  period_return: number
  ytd_return: number
  ltm_return: number
  inception_irr: number
  
  // Detailed Items
  distribution_items: DistributionItem[]
  
  // Documents
  pdf_url?: string
  tax_form_url?: string
  
  generated_at: string
}

export interface WaterfallCalculationResult {
  total_available: number
  pref_distribution: number
  catchup_distribution: number
  carry_distribution_investor: number
  carry_distribution_sponsor: number
  remaining_pref_accrual: number
  calculation_steps: {
    step: string
    description: string
    amount: number
    running_total: number
  }[]
}