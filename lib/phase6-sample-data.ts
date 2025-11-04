import { 
  Wallet, 
  Transaction, 
  FundingSource, 
  DistributionBatch, 
  AuditLog, 
  ComplianceAlert, 
  WalletAnalytics,
  ReconciliationEntry,
  UserWalletSummary
} from './phase6-types'

// Sample Wallets
const sampleWallets: Wallet[] = [
  {
    id: 'wallet-1',
    userId: 'user-investor-1',
    currency: 'AUD',
    status: 'ACTIVE',
    balances: {
      available: 125750.00,
      pending: 15000.00,
      withheld: 2500.00,
      total: 143250.00
    },
    limits: {
      daily_topup: 50000,
      daily_withdrawal: 25000,
      monthly_topup: 500000,
      monthly_withdrawal: 250000,
      per_transaction: 100000
    },
    risk_tier: 'LOW',
    features: {
      allow_onchain: false,
      allow_instant_payout: true,
      auto_sweep_enabled: false
    },
    virtual_account: {
      account_number: '2024108001',
      routing_number: '062000080',
      reference: 'LUX-INV-001',
      bank_name: 'Commonwealth Bank'
    },
    created_at: '2024-08-15T09:00:00Z',
    updated_at: '2024-10-07T14:30:00Z'
  },
  {
    id: 'wallet-2',
    userId: 'user-investor-2',
    currency: 'AUD',
    status: 'ACTIVE',
    balances: {
      available: 89320.50,
      pending: 0,
      withheld: 1200.00,
      total: 90520.50
    },
    limits: {
      daily_topup: 25000,
      daily_withdrawal: 15000,
      monthly_topup: 250000,
      monthly_withdrawal: 150000,
      per_transaction: 50000
    },
    risk_tier: 'MEDIUM',
    features: {
      allow_onchain: true,
      allow_instant_payout: true,
      auto_sweep_enabled: true
    },
    created_at: '2024-09-01T10:15:00Z',
    updated_at: '2024-10-07T11:45:00Z'
  },
  {
    id: 'wallet-3',
    userId: 'user-investor-3',
    currency: 'AUD',
    status: 'FROZEN',
    balances: {
      available: 0,
      pending: 45000.00,
      withheld: 45000.00,
      total: 45000.00
    },
    limits: {
      daily_topup: 10000,
      daily_withdrawal: 5000,
      monthly_topup: 100000,
      monthly_withdrawal: 50000,
      per_transaction: 25000
    },
    risk_tier: 'HIGH',
    features: {
      allow_onchain: false,
      allow_instant_payout: false,
      auto_sweep_enabled: false
    },
    created_at: '2024-09-20T16:30:00Z',
    updated_at: '2024-10-06T09:15:00Z'
  }
]

// Sample Funding Sources
const sampleFundingSources: FundingSource[] = [
  {
    id: 'funding-1',
    userId: 'user-investor-1',
    type: 'BANK',
    status: 'VERIFIED',
    stripe_payment_method_id: 'pm_1P8xQ2H4N8mBjKaO1P8xQ2H4',
    bank_details: {
      last4: '4532',
      bank_name: 'Commonwealth Bank',
      account_type: 'checking'
    },
    country: 'AU',
    verified_at: '2024-08-15T10:30:00Z',
    created_at: '2024-08-15T09:15:00Z'
  },
  {
    id: 'funding-2',
    userId: 'user-investor-1',
    type: 'CARD',
    status: 'VERIFIED',
    stripe_payment_method_id: 'pm_1P8xQ2H4N8mBjKaO1P8xQ2H5',
    card_details: {
      last4: '8765',
      brand: 'visa',
      exp_month: 12,
      exp_year: 2027
    },
    country: 'AU',
    verified_at: '2024-08-20T14:20:00Z',
    created_at: '2024-08-20T14:15:00Z'
  },
  {
    id: 'funding-3',
    userId: 'user-investor-2',
    type: 'BANK',
    status: 'VERIFIED',
    stripe_payment_method_id: 'pm_1P8xQ2H4N8mBjKaO1P8xQ2H6',
    bank_details: {
      last4: '9876',
      bank_name: 'ANZ Bank',
      account_type: 'savings'
    },
    country: 'AU',
    verified_at: '2024-09-01T11:00:00Z',
    created_at: '2024-09-01T10:45:00Z'
  },
  {
    id: 'funding-4',
    userId: 'user-investor-2',
    type: 'CHAIN',
    status: 'VERIFIED',
    chain_details: {
      address: '0x742d35Cc6634C0532925a3b8D8A9b4E07c245eEB',
      network: 'ethereum',
      asset: 'USDC'
    },
    country: 'AU',
    verified_at: '2024-09-15T16:30:00Z',
    created_at: '2024-09-15T16:25:00Z'
  }
]

// Sample Transactions (Bank statement style)
const sampleTransactions: Transaction[] = [
  {
    id: 'txn-001',
    walletId: 'wallet-1',
    type: 'TOPUP',
    amount: 25000.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 125750.00,
    description: 'Bank Transfer Top-up',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H4',
    memo: 'Investment funding for Melbourne CBD project',
    metadata: {
      funding_source_id: 'funding-1',
      fee_amount: 0,
      processor_fee: 75.00,
      net_amount: 25000.00
    },
    tags: ['top-up', 'bank-transfer'],
    created_at: '2024-10-07T09:30:00Z',
    updated_at: '2024-10-07T09:35:00Z'
  },
  {
    id: 'txn-002',
    walletId: 'wallet-1',
    type: 'FEE',
    amount: -75.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 100750.00,
    description: 'Payment Processing Fee',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H4',
    metadata: {
      processor_fee: 75.00
    },
    tags: ['fee', 'processing'],
    created_at: '2024-10-07T09:35:00Z',
    updated_at: '2024-10-07T09:35:00Z'
  },
  {
    id: 'txn-003',
    walletId: 'wallet-1',
    type: 'DISTRIBUTION_INCOME',
    amount: 8950.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 109700.00,
    description: 'Q3 2024 Distribution - Melbourne CBD',
    memo: 'Quarterly rental income distribution',
    metadata: {
      projectId: 'melbourne-cbd-dev',
      batch_id: 'dist-batch-001'
    },
    tags: ['distribution', 'income', 'melbourne-cbd'],
    created_at: '2024-10-05T16:00:00Z',
    updated_at: '2024-10-05T16:00:00Z'
  },
  {
    id: 'txn-004',
    walletId: 'wallet-1',
    type: 'WITHDRAWAL',
    amount: -15000.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 94700.00,
    description: 'Bank Transfer Withdrawal',
    external_ref: 'po_3P8xQ2H4N8mBjKaO1P8xQ2H7',
    metadata: {
      funding_source_id: 'funding-1',
      fee_amount: 25.00,
      net_amount: -15000.00
    },
    tags: ['withdrawal', 'bank-transfer'],
    created_at: '2024-10-03T14:20:00Z',
    updated_at: '2024-10-03T16:45:00Z'
  },
  {
    id: 'txn-005',
    walletId: 'wallet-1',
    type: 'FEE',
    amount: -25.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 94675.00,
    description: 'Withdrawal Processing Fee',
    external_ref: 'po_3P8xQ2H4N8mBjKaO1P8xQ2H7',
    metadata: {
      fee_amount: 25.00
    },
    tags: ['fee', 'withdrawal'],
    created_at: '2024-10-03T14:20:00Z',
    updated_at: '2024-10-03T16:45:00Z'
  },
  {
    id: 'txn-006',
    walletId: 'wallet-1',
    type: 'TOPUP',
    amount: 50000.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 144675.00,
    description: 'Card Top-up',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H8',
    metadata: {
      funding_source_id: 'funding-2',
      fee_amount: 1250.00,
      processor_fee: 1250.00,
      net_amount: 50000.00
    },
    tags: ['top-up', 'card'],
    created_at: '2024-10-01T11:15:00Z',
    updated_at: '2024-10-01T11:18:00Z'
  },
  {
    id: 'txn-007',
    walletId: 'wallet-1',
    type: 'FEE',
    amount: -1250.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 143425.00,
    description: 'Card Processing Fee (2.5%)',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H8',
    metadata: {
      processor_fee: 1250.00
    },
    tags: ['fee', 'card'],
    created_at: '2024-10-01T11:18:00Z',
    updated_at: '2024-10-01T11:18:00Z'
  },
  {
    id: 'txn-008',
    walletId: 'wallet-1',
    type: 'TRANSFER_OUT',
    amount: -18000.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 125425.00,
    description: 'Internal Transfer to Sydney Fund Wallet',
    memo: 'Rebalancing portfolio allocation',
    metadata: {},
    tags: ['transfer', 'internal'],
    created_at: '2024-09-28T13:45:00Z',
    updated_at: '2024-09-28T13:45:00Z'
  },
  {
    id: 'txn-009',
    walletId: 'wallet-2',
    type: 'TRANSFER_IN',
    amount: 18000.00,
    currency: 'AUD',
    status: 'COMPLETED',
    running_balance: 89320.50,
    description: 'Internal Transfer from Melbourne Wallet',
    memo: 'Rebalancing portfolio allocation',
    metadata: {},
    tags: ['transfer', 'internal'],
    created_at: '2024-09-28T13:45:00Z',
    updated_at: '2024-09-28T13:45:00Z'
  },
  {
    id: 'txn-010',
    walletId: 'wallet-3',
    type: 'TOPUP',
    amount: 45000.00,
    currency: 'AUD',
    status: 'UNDER_REVIEW',
    running_balance: 45000.00,
    description: 'Large Bank Transfer (Under Review)',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H9',
    memo: 'Large investment - compliance review required',
    metadata: {
      funding_source_id: 'funding-3'
    },
    tags: ['top-up', 'under-review', 'large-amount'],
    created_at: '2024-10-06T09:00:00Z',
    updated_at: '2024-10-06T09:15:00Z'
  }
]

// Sample Distribution Batches
const sampleDistributionBatches: DistributionBatch[] = [
  {
    id: 'dist-batch-001',
    projectId: 'melbourne-cbd-dev',
    project_name: 'Melbourne CBD Development',
    period: 'Q3 2024',
    total_amount: 125600.00,
    currency: 'AUD',
    status: 'EXECUTED',
    items: [
      {
        id: 'dist-item-001',
        investor_id: 'user-investor-1',
        investor_name: 'Sarah Chen',
        wallet_id: 'wallet-1',
        amount: 8950.00,
        percentage: 15.5,
        net_amount: 8950.00,
        memo: 'Q3 rental income - 15.5% allocation'
      },
      {
        id: 'dist-item-002',
        investor_id: 'user-investor-2',
        investor_name: 'Michael Rodriguez',
        wallet_id: 'wallet-2',
        amount: 12450.00,
        percentage: 21.6,
        net_amount: 12450.00,
        memo: 'Q3 rental income - 21.6% allocation'
      },
      {
        id: 'dist-item-003',
        investor_id: 'user-investor-4',
        investor_name: 'Emily Watson',
        wallet_id: 'wallet-4',
        amount: 6780.00,
        percentage: 11.8,
        net_amount: 6780.00,
        memo: 'Q3 rental income - 11.8% allocation'
      }
    ],
    executed_by: 'admin-finance-1',
    executed_at: '2024-10-05T16:00:00Z',
    validation_errors: [],
    created_at: '2024-10-05T14:30:00Z'
  },
  {
    id: 'dist-batch-002',
    projectId: 'sydney-debt-fund',
    project_name: 'Sydney Debt Fund',
    period: 'Q3 2024',
    total_amount: 89400.00,
    currency: 'AUD',
    status: 'VALIDATED',
    items: [
      {
        id: 'dist-item-004',
        investor_id: 'user-investor-1',
        investor_name: 'Sarah Chen',
        wallet_id: 'wallet-1',
        amount: 15680.00,
        percentage: 17.5,
        net_amount: 15680.00,
        memo: 'Q3 interest income - 17.5% allocation'
      },
      {
        id: 'dist-item-005',
        investor_id: 'user-investor-2',
        investor_name: 'Michael Rodriguez',
        wallet_id: 'wallet-2',
        amount: 22360.00,
        percentage: 25.0,
        net_amount: 22360.00,
        memo: 'Q3 interest income - 25.0% allocation'
      }
    ],
    validation_errors: [],
    created_at: '2024-10-07T10:00:00Z'
  }
]

// Sample Compliance Alerts
const sampleComplianceAlerts: ComplianceAlert[] = [
  {
    id: 'alert-001',
    wallet_id: 'wallet-3',
    type: 'LARGE_TRANSACTION',
    severity: 'HIGH',
    description: 'Single transaction exceeds $40,000 threshold',
    transaction_ids: ['txn-010'],
    status: 'INVESTIGATING',
    assigned_to: 'compliance-officer-1',
    created_at: '2024-10-06T09:05:00Z'
  },
  {
    id: 'alert-002',
    wallet_id: 'wallet-1',
    type: 'VELOCITY',
    severity: 'MEDIUM',
    description: 'Multiple large transactions within 48 hours',
    transaction_ids: ['txn-001', 'txn-006'],
    status: 'RESOLVED',
    assigned_to: 'compliance-officer-2',
    created_at: '2024-10-01T12:00:00Z',
    resolved_at: '2024-10-02T15:30:00Z'
  }
]

// Sample Audit Logs
const sampleAuditLogs: AuditLog[] = [
  {
    id: 'audit-001',
    actor_id: 'admin-1',
    actor_name: 'Admin User',
    action: 'WALLET_FROZEN',
    resource_type: 'WALLET',
    resource_id: 'wallet-3',
    details: {
      reason: 'Compliance review required',
      alert_id: 'alert-001'
    },
    reason_codes: ['LARGE_TRANSACTION', 'COMPLIANCE_REVIEW'],
    ip_address: '203.24.45.67',
    user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    timestamp: '2024-10-06T09:15:00Z'
  },
  {
    id: 'audit-002',
    actor_id: 'finance-ops-1',
    actor_name: 'Finance Operations',
    action: 'DISTRIBUTION_EXECUTED',
    resource_type: 'DISTRIBUTION',
    resource_id: 'dist-batch-001',
    details: {
      total_amount: 125600.00,
      recipient_count: 3,
      project: 'Melbourne CBD Development'
    },
    reason_codes: ['SCHEDULED_DISTRIBUTION'],
    ip_address: '203.24.45.68',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    timestamp: '2024-10-05T16:00:00Z'
  }
]

// Sample Reconciliation Entries
const sampleReconciliationEntries: ReconciliationEntry[] = [
  {
    id: 'recon-001',
    source: 'STRIPE',
    external_ref: 'pi_3P8xQ2H4N8mBjKaO1P8xQ2H4',
    amount: 25000.00,
    currency: 'AUD',
    transaction_date: '2024-10-07T09:30:00Z',
    matched_transaction_id: 'txn-001',
    status: 'MATCHED',
    created_at: '2024-10-07T10:00:00Z'
  },
  {
    id: 'recon-002',
    source: 'BANK',
    external_ref: 'WIRE_20241007_001',
    amount: 45000.00,
    currency: 'AUD',
    transaction_date: '2024-10-06T09:00:00Z',
    status: 'UNMATCHED',
    notes: 'Large wire transfer pending compliance review',
    created_at: '2024-10-06T15:30:00Z'
  }
]

// Sample Wallet Analytics
const sampleWalletAnalytics: WalletAnalytics = {
  total_wallets: 156,
  active_wallets: 142,
  total_balance: 4567892.45,
  daily_volume: {
    topups: 125600.00,
    withdrawals: 89400.00,
    transfers: 45200.00
  },
  monthly_volume: {
    topups: 2456700.00,
    withdrawals: 1789300.00,
    transfers: 567800.00
  },
  top_activities: [
    { type: 'TOPUP', count: 45, volume: 1234567.00 },
    { type: 'WITHDRAWAL', count: 32, volume: 890123.00 },
    { type: 'DISTRIBUTION_INCOME', count: 28, volume: 567890.00 },
    { type: 'TRANSFER_IN', count: 15, volume: 234567.00 }
  ],
  risk_distribution: [
    { tier: 'LOW', count: 89, percentage: 62.7 },
    { tier: 'MEDIUM', count: 41, percentage: 28.9 },
    { tier: 'HIGH', count: 10, percentage: 7.0 },
    { tier: 'RESTRICTED', count: 2, percentage: 1.4 }
  ]
}

// User Wallet Summary
const sampleUserWalletSummary: UserWalletSummary = {
  wallet: sampleWallets[0],
  recent_transactions: sampleTransactions.slice(0, 5),
  monthly_activity: {
    topups: 75000.00,
    withdrawals: 15000.00,
    distributions: 8950.00
  },
  funding_sources: sampleFundingSources.filter(fs => fs.userId === 'user-investor-1'),
  compliance_status: {
    kyc_verified: true,
    sanctions_clear: true,
    risk_tier: 'LOW',
    last_reviewed: '2024-10-01T00:00:00Z'
  }
}

export const phase6SampleData = {
  wallets: sampleWallets,
  transactions: sampleTransactions,
  fundingSources: sampleFundingSources,
  distributionBatches: sampleDistributionBatches,
  complianceAlerts: sampleComplianceAlerts,
  auditLogs: sampleAuditLogs,
  reconciliationEntries: sampleReconciliationEntries,
  analytics: sampleWalletAnalytics,
  userWalletSummary: sampleUserWalletSummary
}