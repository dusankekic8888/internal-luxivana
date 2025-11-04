// Developer Payback Types - Extension to Phase 7 Distribution System

export type PaybackStatus = 'PENDING' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'WAIVED'
export type PaybackType = 'PLATFORM_FEE' | 'ADVANCE_REPAYMENT' | 'MANAGEMENT_FEE' | 'DEVELOPMENT_FEE' | 'INTEREST' | 'OTHER'
export type PaybackPriority = 'HIGH' | 'MEDIUM' | 'LOW'

export interface DeveloperPaybackObligation {
  id: string
  projectId: string
  developerId: string
  project_name: string
  
  // Obligation Details
  type: PaybackType
  description: string
  
  // Financial Details
  original_amount: number
  outstanding_amount: number
  paid_amount: number
  
  // Terms
  due_date: string
  interest_rate?: number // Annual rate if applicable
  penalty_rate?: number // Late payment penalty rate
  grace_period_days?: number
  
  // Status & Priority
  status: PaybackStatus
  priority: PaybackPriority
  is_blocking_distributions: boolean
  
  // Tracking
  created_at: string
  last_payment_date?: string
  last_reminder_sent?: string
  
  // Distribution Prerequisites
  blocks_until_paid: boolean
  minimum_payment_percentage?: number // e.g., 0.5 for 50% minimum
  
  // Notes & Documentation
  notes?: string
  agreement_url?: string
  payment_terms?: string
}

export interface DeveloperPayment {
  id: string
  payback_obligation_id: string
  projectId: string
  developerId: string
  
  // Payment Details
  amount: number
  payment_method: 'BANK_TRANSFER' | 'WIRE' | 'CHECK' | 'WALLET_DEBIT' | 'OFFSET'
  reference_number?: string
  
  // Status & Verification
  status: 'PENDING' | 'PROCESSING' | 'CONFIRMED' | 'FAILED' | 'CANCELLED'
  verified_by?: string
  verified_at?: string
  
  // Timestamps
  initiated_at: string
  processed_at?: string
  
  // Supporting Documents
  receipt_url?: string
  bank_confirmation?: string
  
  notes?: string
}

export interface PaybackSummary {
  projectId: string
  project_name: string
  developerId: string
  
  // Totals
  total_obligations: number
  total_outstanding: number
  total_paid: number
  total_overdue: number
  
  // Status Summary
  high_priority_count: number
  blocking_distributions_count: number
  next_due_date?: string
  days_until_next_due: number
  
  // Recent Activity
  recent_payments: DeveloperPayment[]
  
  // Distribution Impact
  can_proceed_with_distributions: boolean
  blocking_obligations: DeveloperPaybackObligation[]
  
  last_updated: string
}

export interface PaybackConfiguration {
  projectId: string
  
  // Platform Settings
  require_payback_before_distributions: boolean
  minimum_clearance_percentage: number // e.g., 0.8 for 80% must be cleared
  grace_period_days: number
  
  // Notification Settings
  reminder_schedule: number[] // Days before due date to send reminders
  escalation_days: number[] // Days overdue to escalate
  
  // Automation Settings
  auto_block_distributions: boolean
  auto_apply_penalties: boolean
  allow_partial_payments: boolean
  
  created_at: string
  updated_at: string
}

export interface DistributionBlockage {
  id: string
  projectId: string
  distribution_request_id?: string
  
  // Blockage Details
  reason: 'OUTSTANDING_PAYBACKS' | 'OVERDUE_OBLIGATIONS' | 'INSUFFICIENT_CLEARANCE' | 'MANUAL_HOLD'
  blocking_amount: number
  
  // Requirements to Clear
  required_payments: {
    obligation_id: string
    amount_required: number
    description: string
  }[]
  
  // Status
  is_active: boolean
  cleared_by?: string
  cleared_at?: string
  
  // Notifications
  developer_notified: boolean
  admin_notified: boolean
  
  created_at: string
  notes?: string
}

// API Request/Response Types
export interface CreatePaybackObligation {
  projectId: string
  developerId: string
  type: PaybackType
  description: string
  amount: number
  due_date: string
  priority: PaybackPriority
  blocks_distributions: boolean
  interest_rate?: number
  notes?: string
}

export interface ProcessDeveloperPayment {
  payback_obligation_id: string
  amount: number
  payment_method: string
  reference_number?: string
  notes?: string
}

export interface PaybackDashboardData {
  projects_with_paybacks: PaybackSummary[]
  total_outstanding_across_projects: number
  overdue_count: number
  distributions_blocked_count: number
  recent_payments: DeveloperPayment[]
  payment_trends: {
    period: string
    total_paid: number
    obligations_cleared: number
  }[]
}