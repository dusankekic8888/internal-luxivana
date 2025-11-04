// Phase 6 - Wallet Management Types

export type WalletStatus = 'ACTIVE' | 'FROZEN' | 'RESTRICTED' | 'SUSPENDED'
export type TransactionType = 'TOPUP' | 'WITHDRAWAL' | 'TRANSFER_IN' | 'TRANSFER_OUT' | 'DISTRIBUTION_INCOME' | 'FEE' | 'REVERSAL' | 'CHARGEBACK'
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'UNDER_REVIEW'
export type FundingSourceType = 'CARD' | 'BANK' | 'CHAIN'
export type FundingSourceStatus = 'VERIFIED' | 'PENDING' | 'FAILED' | 'EXPIRED'
export type RiskTier = 'LOW' | 'MEDIUM' | 'HIGH' | 'RESTRICTED'

export interface Wallet {
  id: string
  userId: string
  currency: string
  status: WalletStatus
  balances: {
    available: number
    pending: number
    withheld: number
    total: number
  }
  limits: {
    daily_topup: number
    daily_withdrawal: number
    monthly_topup: number
    monthly_withdrawal: number
    per_transaction: number
  }
  risk_tier: RiskTier
  features: {
    allow_onchain: boolean
    allow_instant_payout: boolean
    auto_sweep_enabled: boolean
  }
  virtual_account?: {
    account_number: string
    routing_number: string
    reference: string
    bank_name: string
  }
  created_at: string
  updated_at: string
}

export interface FundingSource {
  id: string
  userId: string
  type: FundingSourceType
  status: FundingSourceStatus
  stripe_payment_method_id?: string
  bank_details?: {
    last4: string
    bank_name: string
    account_type: string
  }
  card_details?: {
    last4: string
    brand: string
    exp_month: number
    exp_year: number
  }
  chain_details?: {
    address: string
    network: string
    asset: string
  }
  country: string
  verified_at?: string
  created_at: string
}

export interface Transaction {
  id: string
  walletId: string
  type: TransactionType
  amount: number
  currency: string
  status: TransactionStatus
  running_balance: number
  description: string
  external_ref?: string // Stripe payment intent, payout, etc.
  memo?: string
  metadata: {
    projectId?: string
    funding_source_id?: string
    batch_id?: string
    fee_amount?: number
    processor_fee?: number
    net_amount?: number
  }
  tags: string[]
  created_at: string
  updated_at: string
}

export interface Transfer {
  id: string
  fromWalletId: string
  toWalletId: string
  amount: number
  currency: string
  status: TransactionStatus
  description: string
  memo?: string
  created_at: string
  completed_at?: string
}

export interface DistributionBatch {
  id: string
  projectId: string
  project_name: string
  period: string // e.g., "Q3 2024"
  total_amount: number
  currency: string
  status: 'DRAFT' | 'VALIDATED' | 'EXECUTED' | 'FAILED'
  items: DistributionItem[]
  executed_by?: string
  executed_at?: string
  validation_errors: string[]
  created_at: string
}

export interface DistributionItem {
  id: string
  investor_id: string
  investor_name: string
  wallet_id: string
  amount: number
  percentage: number
  tax_withheld?: number
  net_amount: number
  memo: string
}

export interface ReconciliationEntry {
  id: string
  source: 'STRIPE' | 'BANK' | 'MANUAL'
  external_ref: string
  amount: number
  currency: string
  transaction_date: string
  matched_transaction_id?: string
  status: 'UNMATCHED' | 'MATCHED' | 'EXCEPTION'
  notes?: string
  created_at: string
}

export interface AuditLog {
  id: string
  actor_id: string
  actor_name: string
  action: string
  resource_type: 'WALLET' | 'TRANSACTION' | 'FUNDING_SOURCE' | 'DISTRIBUTION'
  resource_id: string
  details: Record<string, any>
  reason_codes: string[]
  ip_address: string
  user_agent: string
  timestamp: string
}

export interface WalletLimits {
  daily_topup: number
  daily_withdrawal: number
  monthly_topup: number
  monthly_withdrawal: number
  per_transaction: number
  cooling_off_hours: number
}

export interface ComplianceAlert {
  id: string
  wallet_id: string
  type: 'LARGE_TRANSACTION' | 'VELOCITY' | 'SANCTIONS' | 'SUSPICIOUS_PATTERN'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  description: string
  transaction_ids: string[]
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'FALSE_POSITIVE'
  assigned_to?: string
  created_at: string
  resolved_at?: string
}

export interface WalletStatement {
  id: string
  wallet_id: string
  period: string // "2024-10"
  opening_balance: number
  closing_balance: number
  total_credits: number
  total_debits: number
  transaction_count: number
  transactions: Transaction[]
  generated_at: string
  pdf_url?: string
}

// API Request/Response Types
export interface TopupRequest {
  amount: number
  currency: string
  funding_source_id: string
  return_url?: string
  metadata?: Record<string, string>
}

export interface WithdrawalRequest {
  amount: number
  currency: string
  destination_id: string
  memo?: string
  force_review?: boolean
}

export interface TransferRequest {
  to_wallet_id: string
  amount: number
  currency: string
  memo?: string
}

export interface StripePaymentIntentResponse {
  client_secret: string
  payment_intent_id: string
  amount: number
  currency: string
  status: string
}

export interface WithdrawalPreview {
  gross_amount: number
  fees: {
    platform_fee: number
    processor_fee: number
    total_fees: number
  }
  net_amount: number
  estimated_arrival: string
  requires_review: boolean
}

// Dashboard Analytics Types
export interface WalletAnalytics {
  total_wallets: number
  active_wallets: number
  total_balance: number
  daily_volume: {
    topups: number
    withdrawals: number
    transfers: number
  }
  monthly_volume: {
    topups: number
    withdrawals: number
    transfers: number
  }
  top_activities: {
    type: TransactionType
    count: number
    volume: number
  }[]
  risk_distribution: {
    tier: RiskTier
    count: number
    percentage: number
  }[]
}

export interface UserWalletSummary {
  wallet: Wallet
  recent_transactions: Transaction[]
  monthly_activity: {
    topups: number
    withdrawals: number
    distributions: number
  }
  funding_sources: FundingSource[]
  compliance_status: {
    kyc_verified: boolean
    sanctions_clear: boolean
    risk_tier: RiskTier
    last_reviewed: string
  }
}