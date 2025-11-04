import {
  DistributionRequest,
  DistributionBatch,
  DistributionItem,
  WaterfallProfile,
  DebtNote,
  InvestorReturn,
  DistributionAnalytics,
  DistributionStatement,
  DistributionPreview
} from './phase7-types'

// Sample Distribution Requests
const sampleDistributionRequests: DistributionRequest[] = [
  {
    id: 'dist-req-001',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2024-Q3',
    basis: 'CASH',
    type: 'EQUITY',
    status: 'EXECUTED',
    submitted_by: 'property-manager-1',
    submitted_at: '2024-09-28T10:00:00Z',
    reviewed_by: 'admin-finance-1',
    reviewed_at: '2024-09-30T14:30:00Z',
    executed_by: 'admin-finance-1',
    executed_at: '2024-10-01T16:00:00Z',
    
    // Financial Data - Based on 25 Hardy St Duplex rental income and construction financing
    total_noi: 135000, // $135K NOI for Q3 (construction phase, partial rental)
    debt_service: 0, // No bank financing - self-funded structure
    capex_reserves: 13500, // 10% of NOI for construction contingency
    management_fees: 4050, // 3% of NOI - South Yarra premium management
    platform_fees: 2430, // 1.8% management fee as per project terms
    taxes_withholding: 6750, // 5% withholding
    distributable_cash: 108270, // Available for distribution during construction
    
    documents: [
      {
        id: 'doc-001',
        type: 'RENT_ROLL',
        name: 'Q3_2024_Hardy_St_Duplex_Progress_Report.pdf',
        uploaded_at: '2024-09-28T10:15:00Z',
        verified: true
      },
      {
        id: 'doc-002',
        type: 'BANK_RECEIPTS',
        name: 'Q3_2024_Construction_Receipts.pdf',
        uploaded_at: '2024-09-28T10:20:00Z',
        verified: true
      },
      {
        id: 'doc-003',
        type: 'OPEX_INVOICES',
        name: 'Q3_2024_Construction_Expenses.pdf',
        uploaded_at: '2024-09-28T10:25:00Z',
        verified: true
      }
    ],
    
    notes: 'Q3 construction progress on track despite $100K cost overrun. Foundation complete, framing 75% done. Duplex units showing strong pre-leasing interest.',
    review_notes: 'Construction documentation verified. Cost variance within acceptable range. Approved for quarterly distribution to investors.',
    
    preview_calculations: {
      gross_income: 180000, // Annual expected rental income
      operating_expenses: 34200, // Annual operating expenses
      noi: 135000, // Construction phase NOI (reduced)
      debt_service: 0,
      required_reserves: 13500,
      fees_total: 6480,
      distributable_cash: 108270,
      equity_distribution: 108270,
      debt_distribution: 0,
      variance_vs_projection: 0.035, // 3.5% cost overrun impact
      variance_percentage: 3.5
    }
  },
  {
    id: 'dist-req-002',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2024-Q2',
    basis: 'CASH',
    type: 'EQUITY',
    status: 'EXECUTED',
    submitted_by: 'property-manager-1',
    submitted_at: '2024-06-28T09:00:00Z',
    reviewed_by: 'admin-finance-1',
    reviewed_at: '2024-06-30T11:00:00Z',
    executed_by: 'admin-finance-1',
    executed_at: '2024-07-01T14:00:00Z',
    
    // Financial Data - Earlier construction phase
    total_noi: 90000, // Lower NOI during early construction
    debt_service: 0,
    capex_reserves: 9000,
    management_fees: 2700,
    platform_fees: 1620,
    taxes_withholding: 4500,
    distributable_cash: 72180,
    
    documents: [
      {
        id: 'doc-004',
        type: 'OTHER',
        name: 'Q2_2024_Hardy_St_Construction_Progress.pdf',
        uploaded_at: '2024-06-28T09:15:00Z',
        verified: true
      },
      {
        id: 'doc-005',
        type: 'BANK_RECEIPTS',
        name: 'Q2_2024_Development_Costs.pdf',
        uploaded_at: '2024-06-28T09:20:00Z',
        verified: true
      }
    ],
    
    notes: 'Q2 construction commenced. Land settlement completed. Early works progressing well with quality materials sourced.',
    review_notes: 'Early phase documentation complete. Construction on schedule for premium duplex delivery.'
  },
  {
    id: 'dist-req-003',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2024-Q4',
    basis: 'CASH',
    type: 'EQUITY',
    status: 'APPROVED',
    submitted_by: 'property-manager-1',
    submitted_at: '2024-10-07T08:30:00Z',
    reviewed_by: 'admin-finance-1',
    reviewed_at: '2024-10-08T10:15:00Z',
    
    // Financial Data - Projected Q4 with increased construction activity
    total_noi: 150000, // Higher NOI as construction advances
    debt_service: 0,
    capex_reserves: 15000,
    management_fees: 4500,
    platform_fees: 2700,
    taxes_withholding: 7500,
    distributable_cash: 120300,
    
    documents: [
      {
        id: 'doc-006',
        type: 'OTHER',
        name: 'Q4_2024_Hardy_St_Progress_Preliminary.pdf',
        uploaded_at: '2024-10-07T08:45:00Z',
        verified: false
      }
    ],
    
    notes: 'Q4 preliminary submission. Construction 60% complete. Premium finishes installation beginning. Strong market interest in South Yarra location.',
    review_notes: 'All documentation verified. Construction progress on track. Approved for Q4 distribution.',
    
    preview_calculations: {
      gross_income: 180000,
      operating_expenses: 34200,
      noi: 150000,
      debt_service: 0,
      required_reserves: 15000,
      fees_total: 7200,
      distributable_cash: 120300,
      equity_distribution: 120300,
      debt_distribution: 0,
      variance_vs_projection: 0.035,
      variance_percentage: 3.5
    }
  },
  {
    id: 'dist-req-004',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2025-Q1',
    basis: 'CASH',
    type: 'EQUITY',
    status: 'REQUESTED',
    submitted_by: 'property-manager-1',
    submitted_at: '2024-10-09T09:00:00Z',
    
    // Financial Data - Q1 2025 projected
    total_noi: 165000, // Increasing as construction nears completion
    debt_service: 0,
    capex_reserves: 16500,
    management_fees: 4950,
    platform_fees: 2970,
    taxes_withholding: 8250,
    distributable_cash: 132330,
    
    documents: [
      {
        id: 'doc-007',
        type: 'OTHER',
        name: 'Q1_2025_Hardy_St_Progress_Update.pdf',
        uploaded_at: '2024-10-09T09:15:00Z',
        verified: true
      }
    ],
    
    notes: 'Q1 2025 projection submission. Construction 75% complete. Both duplex units taking shape. Premium fixtures installation scheduled. Pre-leasing inquiries strong.',
    
    preview_calculations: {
      gross_income: 180000,
      operating_expenses: 34200,
      noi: 165000,
      debt_service: 0,
      required_reserves: 16500,
      fees_total: 7920,
      distributable_cash: 132330,
      equity_distribution: 132330,
      debt_distribution: 0,
      variance_vs_projection: 0.025,
      variance_percentage: 2.5
    }
  }
]

// Sample Distribution Batches
const sampleDistributionBatches: DistributionBatch[] = [
  {
    id: 'batch-001',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2024-Q3',
    type: 'EQUITY',
    basis: 'CASH',
    status: 'EXECUTED',
    
    total_gross: 108270,
    total_fees: 1947, // Platform + processor fees
    total_tax_withheld: 6750,
    total_net: 99573,
    
    executed_by: 'admin-finance-1',
    executed_at: '2024-10-01T16:00:00Z',
    validation_errors: [],
    
    stripe_batch_id: 'stripe_batch_hardy_q3_2024',
    reconciled: true,
    
    items: [], // Will be populated below
    created_at: '2024-10-01T15:45:00Z'
  },
  {
    id: 'batch-002',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    period: '2024-Q2',
    type: 'EQUITY',
    basis: 'CASH',
    status: 'EXECUTED',
    
    total_gross: 72180,
    total_fees: 1299, // Platform + processor fees
    total_tax_withheld: 4500,
    total_net: 66381,
    
    executed_by: 'admin-finance-1',
    executed_at: '2024-07-01T14:00:00Z',
    validation_errors: [],
    
    reconciled: true,
    
    items: [], // Will be populated below
    created_at: '2024-07-01T13:30:00Z'
  }
]

// Sample Distribution Items
const sampleDistributionItems: DistributionItem[] = [
  {
    id: 'item-001',
    batch_id: 'batch-001',
    investor_id: 'investor-001',
    investor_name: 'Sarah Chen',
    investment_id: 'inv-hardy-001',
    investment_type: 'EQUITY',
    
    gross_amount: 32481, // 30% equity stake in 25 Hardy St Duplex
    management_fee: 0, // Management fees deducted at project level
    platform_fee: 584, // 1.8% platform fee
    tax_withheld: 2025, // Tax withholding
    processor_fee: 18, // Stripe fee for payout
    net_amount: 29854,
    
    equity_percentage: 30.0,
    waterfall_tier: 'PREF',
    
    wallet_credit_tx_id: 'txn-hardy-001',
    payout_id: 'po_hardy_q3_001',
    payout_status: 'PAID',
    auto_sweep_enabled: true,
    
    memo: 'Q3 2024 distribution - 25 Hardy St Duplex (30% allocation)',
    calculation_notes: 'Construction phase distribution - 22.5% target IRR prorated',
    
    created_at: '2024-10-01T16:00:00Z',
    paid_at: '2024-10-01T18:45:00Z'
  },
  {
    id: 'item-002',
    batch_id: 'batch-001',
    investor_id: 'investor-002',
    investor_name: 'Michael Rodriguez',
    investment_id: 'inv-hardy-002',
    investment_type: 'EQUITY',
    
    gross_amount: 21654, // 20% equity stake
    management_fee: 0,
    platform_fee: 390,
    tax_withheld: 1350,
    processor_fee: 12,
    net_amount: 19902,
    
    equity_percentage: 20.0,
    waterfall_tier: 'PREF',
    
    wallet_credit_tx_id: 'txn-hardy-002',
    payout_id: 'po_hardy_q3_002',
    payout_status: 'PAID',
    auto_sweep_enabled: false, // Keeps in wallet
    
    memo: 'Q3 2024 distribution - 25 Hardy St Duplex (20% allocation)',
    calculation_notes: 'Construction phase distribution - South Yarra premium location',
    
    created_at: '2024-10-01T16:00:00Z',
    paid_at: '2024-10-01T16:05:00Z'
  },
  {
    id: 'item-003',
    batch_id: 'batch-001',
    investor_id: 'investor-003',
    investor_name: 'Emily Watson',
    investment_id: 'inv-hardy-003',
    investment_type: 'EQUITY',
    
    gross_amount: 54135, // 50% equity stake
    management_fee: 0,
    platform_fee: 973,
    tax_withheld: 3375,
    processor_fee: 30,
    net_amount: 49757,
    
    equity_percentage: 50.0,
    waterfall_tier: 'CARRY',
    
    wallet_credit_tx_id: 'txn-hardy-003',
    payout_id: 'po_hardy_q3_003',
    payout_status: 'PAID',
    auto_sweep_enabled: true,
    
    memo: 'Q3 2024 distribution - 25 Hardy St Duplex (50% allocation)',
    calculation_notes: 'Major investor - duplex construction progressing well',
    
    created_at: '2024-10-01T16:00:00Z',
    paid_at: '2024-10-01T16:20:00Z'
  },
  {
    id: 'item-004',
    batch_id: 'batch-002',
    investor_id: 'investor-001',
    investor_name: 'Sarah Chen',
    investment_id: 'inv-hardy-001',
    investment_type: 'EQUITY',
    
    gross_amount: 21654, // 30% of Q2 distribution
    management_fee: 0,
    platform_fee: 390,
    tax_withheld: 1350,
    processor_fee: 12,
    net_amount: 19902,
    
    equity_percentage: 30.0,
    waterfall_tier: 'PREF',
    
    wallet_credit_tx_id: 'txn-hardy-q2-001',
    payout_id: 'po_hardy_q2_001',
    payout_status: 'PAID',
    auto_sweep_enabled: true,
    
    memo: 'Q2 2024 distribution - 25 Hardy St Duplex (30% allocation)',
    calculation_notes: 'Early construction phase - foundation works completed',
    
    created_at: '2024-07-01T14:00:00Z',
    paid_at: '2024-07-01T16:30:00Z'
  }
]

// Add items to batches
sampleDistributionBatches[0].items = sampleDistributionItems.filter(item => item.batch_id === 'batch-001')
sampleDistributionBatches[1].items = sampleDistributionItems.filter(item => item.batch_id === 'batch-002')

// Sample Waterfall Profiles
const sampleWaterfallProfiles: WaterfallProfile[] = [
  {
    id: 'waterfall-001',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    
    pref_rate_annual: 0.225, // 22.5% target IRR as per project terms
    pref_compounding: true,
    pref_cumulative: true,
    
    catchup_rate: 1.0, // 100% catch-up to sponsor
    catchup_to_sponsor: true,
    
    carry_split_investor: 0.82, // 82% to investors (18% performance fee to developer)
    carry_split_sponsor: 0.18, // 18% performance fee as per project terms
    
    total_pref_accrued: 180570, // Total preference accrued since construction start
    total_pref_paid: 149756, // Total preference paid to date
    total_catchup_paid: 0, // No catch-up paid yet (construction phase)
    last_calculation_date: '2024-10-01T16:00:00Z',
    
    created_at: '2024-04-01T10:00:00Z', // Construction start
    updated_at: '2024-10-01T16:00:00Z'
  }
]

// Sample Debt Notes - None for 25 Hardy St (self-funded structure)
const sampleDebtNotes: DebtNote[] = []

// Sample Investor Returns
const sampleInvestorReturns: InvestorReturn[] = [
  {
    id: 'return-001',
    investor_id: 'investor-001',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    investment_type: 'EQUITY',
    
    total_invested: 855000, // 30% of $2.85M total project cost
    current_value: 968775, // Appreciated value during construction
    
    total_distributions: 49756, // Distributions received to date
    ytd_distributions: 49756, // YTD distributions (started 2024)
    last_distribution_date: '2024-10-01T00:00:00Z',
    
    irr: 0.185, // 18.5% IRR (construction phase performance)
    multiple: 1.095, // 1.095x multiple (including unrealized gains)
    yield_ltm: 0.175, // 17.5% LTM yield
    
    projected_annual_yield: 0.225, // 22.5% projected (target IRR)
    actual_annual_yield: 0.185, // 18.5% actual
    variance_percentage: -0.178, // 17.8% underperformance vs projection (construction phase)
    
    distributions_history: [
      {
        period: '2024-Q3',
        distribution_date: '2024-10-01T00:00:00Z',
        gross_amount: 32481,
        fees: 584,
        tax_withheld: 2025,
        net_amount: 29854,
        yield_for_period: 0.0337, // 3.37% quarterly
        cumulative_yield: 0.0562 // 5.62% cumulative
      },
      {
        period: '2024-Q2',
        distribution_date: '2024-07-01T00:00:00Z',
        gross_amount: 21654,
        fees: 390,
        tax_withheld: 1350,
        net_amount: 19902,
        yield_for_period: 0.0225, // 2.25% quarterly
        cumulative_yield: 0.0225
      }
    ]
  },
  {
    id: 'return-002',
    investor_id: 'investor-003',
    projectId: 'proj-004',
    project_name: '25 Hardy St Duplex',
    investment_type: 'EQUITY',
    
    total_invested: 1425000, // 50% of $2.85M total project cost
    current_value: 1614625, // Appreciated value during construction
    
    total_distributions: 49757, // Distributions received to date
    ytd_distributions: 49757, // YTD distributions
    last_distribution_date: '2024-10-01T00:00:00Z',
    
    irr: 0.192, // 19.2% IRR (major investor performance)
    multiple: 1.095, // 1.095x multiple
    yield_ltm: 0.188, // 18.8% LTM yield
    
    projected_annual_yield: 0.225, // 22.5% projected
    actual_annual_yield: 0.192, // 19.2% actual
    variance_percentage: -0.147, // 14.7% underperformance (construction delays)
    
    distributions_history: [
      {
        period: '2024-Q3',
        distribution_date: '2024-10-01T00:00:00Z',
        gross_amount: 54135,
        fees: 973,
        tax_withheld: 3375,
        net_amount: 49757,
        yield_for_period: 0.0337, // 3.37% quarterly
        cumulative_yield: 0.0337
      }
    ]
  }
]

// Sample Distribution Analytics
const sampleDistributionAnalytics: DistributionAnalytics = {
  total_distributions: 8,
  total_amount_distributed: 180651,
  average_distribution_size: 22581,
  
  monthly_volume: [
    { period: '2024-10', amount: 108270, recipient_count: 3 },
    { period: '2024-07', amount: 72180, recipient_count: 3 },
    { period: '2024-04', amount: 0, recipient_count: 0 }, // Construction start - no distributions
    { period: '2024-03', amount: 0, recipient_count: 0 },
    { period: '2024-02', amount: 0, recipient_count: 0 },
    { period: '2024-01', amount: 0, recipient_count: 0 }
  ],
  
  by_project: [
    {
      projectId: 'proj-004',
      project_name: '25 Hardy St Duplex',
      total_distributed: 180651,
      distribution_count: 8,
      average_yield: 0.185
    }
  ],
  
  by_investment_type: [
    {
      type: 'EQUITY',
      total_distributed: 180651,
      investor_count: 3,
      average_yield: 0.185
    }
  ],
  
  performance_metrics: {
    projected_vs_actual_variance: -0.162, // 16.2% underperformance vs 22.5% target (construction phase)
    on_time_distribution_rate: 1.0, // 100% on-time distribution rate
    auto_sweep_adoption_rate: 0.67, // 67% of investors use auto-sweep (2 out of 3)
    average_processing_time_hours: 12.5 // 12.5 hours average processing time (smaller project)
  }
}

// Sample Distribution Preview
const sampleDistributionPreview: DistributionPreview = {
  total_distributable: 120300, // Q4 projected
  
  equity_investors: [
    {
      investor_id: 'investor-001',
      investor_name: 'Sarah Chen',
      investment_amount: 885000,
      percentage: 30.0,
      estimated_distribution: 36090,
      waterfall_tier: 'PREF'
    },
    {
      investor_id: 'investor-002',
      investor_name: 'Michael Rodriguez',
      investment_amount: 590000,
      percentage: 20.0,
      estimated_distribution: 24060,
      waterfall_tier: 'PREF'
    },
    {
      investor_id: 'investor-003',
      investor_name: 'Emily Watson',
      investment_amount: 1475000,
      percentage: 50.0,
      estimated_distribution: 60150,
      waterfall_tier: 'CARRY'
    }
  ],
  
  debt_investors: [], // No debt component in 25 Hardy St structure
  
  fees_breakdown: {
    management_fees: 4500, // 3% of NOI
    platform_fees: 2700, // 1.8% platform fee
    processor_fees: 2166, // Estimated processor fees
    total_fees: 9366
  },
  
  tax_withholding: {
    total_withheld: 7500,
    by_jurisdiction: {
      'AU': 7500, // All Australian investors
      'US': 0,
      'UK': 0
    }
  }
}

export const phase7SampleData = {
  distributionRequests: sampleDistributionRequests,
  distributionBatches: sampleDistributionBatches,
  distributionItems: sampleDistributionItems,
  waterfallProfiles: sampleWaterfallProfiles,
  debtNotes: sampleDebtNotes,
  investorReturns: sampleInvestorReturns,
  analytics: sampleDistributionAnalytics,
  distributionPreview: sampleDistributionPreview
}