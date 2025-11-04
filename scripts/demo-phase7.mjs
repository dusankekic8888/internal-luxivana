#!/usr/bin/env node

/**
 * Phase 7: Ongoing Return Distribution System Demonstration
 * 
 * This script demonstrates the comprehensive distribution management system
 * with waterfall calculations, debt service, and automated investor payouts.
 */

// Sample data for demonstration (inline since TypeScript modules can't be imported directly)
const phase7SampleData = {
  distributionRequests: [
    {
      id: 'dist-req-001',
      projectId: 'melbourne-cbd-dev',
      project_name: 'Melbourne CBD Development',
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
      
      total_noi: 1850000,
      debt_service: 425000,
      capex_reserves: 185000,
      management_fees: 55500,
      platform_fees: 37000,
      taxes_withholding: 92500,
      distributable_cash: 1055000,
      
      documents: [
        {
          id: 'doc-001',
          type: 'RENT_ROLL',
          name: 'Q3_2024_Rent_Roll.pdf',
          uploaded_at: '2024-09-28T10:15:00Z',
          verified: true
        }
      ],
      
      notes: 'Q3 performance exceeded projections by 8%. Strong leasing activity with two new premium tenants.',
      review_notes: 'All documentation verified. Cash flow reconciliation complete. Approved for full distribution.'
    },
    {
      id: 'dist-req-002',
      projectId: 'sydney-debt-fund',
      project_name: 'Sydney Debt Fund',
      period: '2024-Q3',
      basis: 'ACCRUAL',
      type: 'DEBT',
      status: 'UNDER_REVIEW',
      submitted_by: 'portfolio-manager-1',
      submitted_at: '2024-10-05T09:00:00Z',
      reviewed_by: 'admin-finance-2',
      reviewed_at: '2024-10-06T11:00:00Z',
      
      total_noi: 0,
      debt_service: 0,
      capex_reserves: 0,
      management_fees: 62500,
      platform_fees: 31250,
      taxes_withholding: 43750,
      distributable_cash: 1362500,
      
      documents: [
        {
          id: 'doc-004',
          type: 'LOAN_STATEMENTS',
          name: 'Q3_2024_Loan_Portfolio_Statement.pdf',
          uploaded_at: '2024-10-05T09:15:00Z',
          verified: true
        }
      ],
      
      notes: 'All loans performing. One borrower requested extension but current on payments.',
      rfi_items: [
        'Please provide updated borrower payment confirmations for September',
        'Clarify reserve allocation for potential loan loss provisions'
      ]
    }
  ],
  
  analytics: {
    total_distributions: 245,
    total_amount_distributed: 24567890,
    average_distribution_size: 100278,
    
    monthly_volume: [
      { period: '2024-09', amount: 2456700, recipient_count: 42 },
      { period: '2024-08', amount: 2234500, recipient_count: 38 },
      { period: '2024-07', amount: 2789400, recipient_count: 45 },
      { period: '2024-06', amount: 2123600, recipient_count: 41 },
      { period: '2024-05', amount: 2567800, recipient_count: 44 },
      { period: '2024-04', amount: 2345900, recipient_count: 39 }
    ],
    
    by_project: [
      {
        projectId: 'melbourne-cbd-dev',
        project_name: 'Melbourne CBD Development',
        total_distributed: 8945600,
        distribution_count: 89,
        average_yield: 0.112
      },
      {
        projectId: 'sydney-debt-fund',
        project_name: 'Sydney Debt Fund',
        total_distributed: 6234500,
        distribution_count: 67,
        average_yield: 0.068
      }
    ],
    
    by_investment_type: [
      {
        type: 'EQUITY',
        total_distributed: 15234600,
        investor_count: 67,
        average_yield: 0.095
      },
      {
        type: 'DEBT',
        total_distributed: 9333290,
        investor_count: 34,
        average_yield: 0.067
      }
    ],
    
    performance_metrics: {
      projected_vs_actual_variance: 0.045,
      on_time_distribution_rate: 0.96,
      auto_sweep_adoption_rate: 0.73,
      average_processing_time_hours: 18.5
    }
  },
  
  distributionBatches: [
    {
      id: 'batch-001',
      projectId: 'melbourne-cbd-dev',
      project_name: 'Melbourne CBD Development',
      period: '2024-Q3',
      type: 'EQUITY',
      basis: 'CASH',
      status: 'EXECUTED',
      
      total_gross: 1055000,
      total_fees: 18990,
      total_tax_withheld: 92500,
      total_net: 943510,
      
      executed_by: 'admin-finance-1',
      executed_at: '2024-10-01T16:00:00Z',
      validation_errors: [],
      
      stripe_batch_id: 'stripe_batch_7xK9mVqF2Bg8sN3L',
      reconciled: true,
      
      items: [
        {
          id: 'item-001',
          investor_name: 'Sarah Chen',
          gross_amount: 163250,
          net_amount: 145935,
          payout_status: 'PAID'
        },
        {
          id: 'item-002',
          investor_name: 'Michael Rodriguez',
          gross_amount: 227880,
          net_amount: 203715,
          payout_status: 'PAID'
        }
      ]
    }
  ],
  
  waterfallProfiles: [
    {
      id: 'waterfall-001',
      projectId: 'melbourne-cbd-dev',
      project_name: 'Melbourne CBD Development',
      
      pref_rate_annual: 0.08,
      pref_compounding: true,
      pref_cumulative: true,
      
      catchup_rate: 1.0,
      catchup_to_sponsor: true,
      
      carry_split_investor: 0.80,
      carry_split_sponsor: 0.20,
      
      total_pref_accrued: 485000,
      total_pref_paid: 390750,
      total_catchup_paid: 0,
      last_calculation_date: '2024-10-01T16:00:00Z'
    }
  ],
  
  debtNotes: [
    {
      id: 'debt-001',
      investor_name: 'Emily Watson',
      original_principal: 2500000,
      current_principal: 2500000,
      annual_coupon_rate: 0.07,
      payment_frequency: 'QUARTERLY',
      is_amortizing: false,
      accrued_interest: 0,
      status: 'CURRENT',
      maturity_date: '2027-01-01T00:00:00Z'
    },
    {
      id: 'debt-002',
      investor_name: 'David Park',
      original_principal: 5000000,
      current_principal: 4750000,
      annual_coupon_rate: 0.065,
      payment_frequency: 'QUARTERLY',
      is_amortizing: true,
      accrued_interest: 12864.58,
      status: 'CURRENT',
      maturity_date: '2029-01-01T00:00:00Z'
    }
  ],
  
  investorReturns: [
    {
      id: 'return-001',
      investor_id: 'investor-001',
      project_name: 'Melbourne CBD Development',
      investment_type: 'EQUITY',
      
      total_invested: 2500000,
      current_value: 2850000,
      
      total_distributions: 390750,
      ytd_distributions: 312600,
      last_distribution_date: '2024-10-01T00:00:00Z',
      
      irr: 0.142,
      multiple: 1.156,
      yield_ltm: 0.125,
      
      projected_annual_yield: 0.11,
      actual_annual_yield: 0.125,
      variance_percentage: 0.136
    },
    {
      id: 'return-002',
      investor_id: 'investor-003',
      project_name: 'Sydney Debt Fund',
      investment_type: 'DEBT',
      
      total_invested: 2500000,
      current_value: 2500000,
      
      total_distributions: 488125,
      ytd_distributions: 326750,
      last_distribution_date: '2024-07-15T00:00:00Z',
      
      irr: 0.065,
      multiple: 1.195,
      yield_ltm: 0.065,
      
      projected_annual_yield: 0.07,
      actual_annual_yield: 0.065,
      variance_percentage: -0.071
    }
  ],
  
  distributionPreview: {
    total_distributable: 1111000,
    
    equity_investors: [
      {
        investor_id: 'investor-001',
        investor_name: 'Sarah Chen',
        investment_amount: 2500000,
        percentage: 15.5,
        estimated_distribution: 172205,
        waterfall_tier: 'PREF'
      },
      {
        investor_id: 'investor-002',
        investor_name: 'Michael Rodriguez',
        investment_amount: 3500000,
        percentage: 21.6,
        estimated_distribution: 239976,
        waterfall_tier: 'PREF'
      }
    ],
    
    fees_breakdown: {
      management_fees: 57600,
      platform_fees: 38400,
      processor_fees: 19998,
      total_fees: 115998
    },
    
    tax_withholding: {
      total_withheld: 96000,
      by_jurisdiction: {
        'AU': 84000,
        'US': 8400,
        'UK': 3600
      }
    }
  }
}

console.log('🎯 PHASE 7: ONGOING RETURN DISTRIBUTION SYSTEM DEMO')
console.log('=' .repeat(60))

const { 
  distributionRequests, 
  distributionBatches, 
  waterfallProfiles,
  debtNotes,
  investorReturns,
  analytics,
  distributionPreview 
} = phase7SampleData

// Format currency for display
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

// Format percentage
const formatPercentage = (rate) => {
  return `${(rate * 100).toFixed(2)}%`
}

console.log('\n📊 DISTRIBUTION ANALYTICS OVERVIEW')
console.log('-'.repeat(40))
console.log(`Total Distributions Processed: ${analytics.total_distributions}`)
console.log(`Total Amount Distributed: ${formatCurrency(analytics.total_amount_distributed)}`)
console.log(`Average Distribution Size: ${formatCurrency(analytics.average_distribution_size)}`)
console.log(`Projected vs Actual Variance: +${formatPercentage(analytics.performance_metrics.projected_vs_actual_variance)}`)
console.log(`On-time Distribution Rate: ${formatPercentage(analytics.performance_metrics.on_time_distribution_rate)}`)
console.log(`Auto-sweep Adoption: ${formatPercentage(analytics.performance_metrics.auto_sweep_adoption_rate)}`)

console.log('\n🏗️ DISTRIBUTION REQUESTS STATUS')
console.log('-'.repeat(40))
distributionRequests.forEach(request => {
  console.log(`\n${request.project_name} - ${request.period}`)
  console.log(`  Status: ${request.status}`)
  console.log(`  Type: ${request.type}`)
  console.log(`  Distributable Cash: ${formatCurrency(request.distributable_cash)}`)
  console.log(`  Submitted: ${new Date(request.submitted_at).toLocaleDateString()}`)
  if (request.review_notes) {
    console.log(`  Review: ${request.review_notes}`)
  }
})

console.log('\n🎯 WATERFALL DISTRIBUTION PROFILE')
console.log('-'.repeat(40))
const waterfall = waterfallProfiles[0]
console.log(`Project: ${waterfall.project_name}`)
console.log(`Preference Rate: ${formatPercentage(waterfall.pref_rate_annual)} annual`)
console.log(`Catch-up Rate: ${formatPercentage(waterfall.catchup_rate)} to sponsor`)
console.log(`Carry Split: ${formatPercentage(waterfall.carry_split_investor)} investors, ${formatPercentage(waterfall.carry_split_sponsor)} sponsor`)
console.log(`Total Preference Accrued: ${formatCurrency(waterfall.total_pref_accrued)}`)
console.log(`Total Preference Paid: ${formatCurrency(waterfall.total_pref_paid)}`)

console.log('\n💰 DEBT NOTES PORTFOLIO')
console.log('-'.repeat(40))
debtNotes.forEach(debt => {
  console.log(`\n${debt.investor_name}`)
  console.log(`  Original Principal: ${formatCurrency(debt.original_principal)}`)
  console.log(`  Current Principal: ${formatCurrency(debt.current_principal)}`)
  console.log(`  Annual Coupon: ${formatPercentage(debt.annual_coupon_rate)}`)
  console.log(`  Payment Frequency: ${debt.payment_frequency}`)
  console.log(`  Status: ${debt.status}`)
  console.log(`  Maturity: ${new Date(debt.maturity_date).toLocaleDateString()}`)
  if (debt.accrued_interest > 0) {
    console.log(`  Accrued Interest: ${formatCurrency(debt.accrued_interest)}`)
  }
})

console.log('\n📈 INVESTOR RETURN PERFORMANCE')
console.log('-'.repeat(40))
investorReturns.forEach(investor => {
  console.log(`\n${investor.investor_id} - ${investor.project_name}`)
  console.log(`  Investment Type: ${investor.investment_type}`)
  console.log(`  Total Invested: ${formatCurrency(investor.total_invested)}`)
  console.log(`  Current Value: ${formatCurrency(investor.current_value)}`)
  console.log(`  Total Distributions: ${formatCurrency(investor.total_distributions)}`)
  console.log(`  IRR: ${formatPercentage(investor.irr)}`)
  console.log(`  Multiple: ${investor.multiple.toFixed(2)}x`)
  console.log(`  LTM Yield: ${formatPercentage(investor.yield_ltm)}`)
  console.log(`  vs Projected: ${investor.variance_percentage > 0 ? '+' : ''}${formatPercentage(investor.variance_percentage)}`)
})

console.log('\n🔮 DISTRIBUTION PREVIEW CALCULATOR')
console.log('-'.repeat(40))
console.log(`Total Distributable: ${formatCurrency(distributionPreview.total_distributable)}`)
console.log('\nEquity Investors:')
distributionPreview.equity_investors.forEach(investor => {
  console.log(`  ${investor.investor_name}: ${formatCurrency(investor.estimated_distribution)} (${investor.percentage}%)`)
})

console.log('\nFees Breakdown:')
console.log(`  Management Fees: ${formatCurrency(distributionPreview.fees_breakdown.management_fees)}`)
console.log(`  Platform Fees: ${formatCurrency(distributionPreview.fees_breakdown.platform_fees)}`)
console.log(`  Processor Fees: ${formatCurrency(distributionPreview.fees_breakdown.processor_fees)}`)
console.log(`  Total Fees: ${formatCurrency(distributionPreview.fees_breakdown.total_fees)}`)

console.log(`\nTax Withholding: ${formatCurrency(distributionPreview.tax_withholding.total_withheld)}`)

console.log('\n🚀 EXECUTED DISTRIBUTION BATCHES')
console.log('-'.repeat(40))
distributionBatches.forEach(batch => {
  console.log(`\n${batch.project_name} - ${batch.period}`)
  console.log(`  Type: ${batch.type}`)
  console.log(`  Status: ${batch.status}`)
  console.log(`  Gross Amount: ${formatCurrency(batch.total_gross)}`)
  console.log(`  Net Amount: ${formatCurrency(batch.total_net)}`)
  console.log(`  Recipients: ${batch.items.length}`)
  if (batch.executed_at) {
    console.log(`  Executed: ${new Date(batch.executed_at).toLocaleDateString()}`)
  }
  console.log(`  Reconciled: ${batch.reconciled ? 'Yes' : 'No'}`)
})

console.log('\n📊 MONTHLY DISTRIBUTION VOLUME TRENDS')
console.log('-'.repeat(40))
analytics.monthly_volume.forEach(month => {
  console.log(`${month.period}: ${formatCurrency(month.amount)} (${month.recipient_count} recipients)`)
})

console.log('\n🎯 PERFORMANCE BY PROJECT')
console.log('-'.repeat(40))
analytics.by_project.forEach(project => {
  console.log(`\n${project.project_name}`)
  console.log(`  Total Distributed: ${formatCurrency(project.total_distributed)}`)
  console.log(`  Distribution Count: ${project.distribution_count}`)
  console.log(`  Average Yield: ${formatPercentage(project.average_yield)}`)
})

console.log('\n💼 PERFORMANCE BY INVESTMENT TYPE')
console.log('-'.repeat(40))
analytics.by_investment_type.forEach(type => {
  console.log(`\n${type.type}`)
  console.log(`  Total Distributed: ${formatCurrency(type.total_distributed)}`)
  console.log(`  Investor Count: ${type.investor_count}`)
  console.log(`  Average Yield: ${formatPercentage(type.average_yield)}`)
})

console.log('\n💡 DISTRIBUTION ITEM EXAMPLES')
console.log('-'.repeat(40))
const sampleItems = [
  {
    id: 'item-001',
    investor_name: 'Sarah Chen',
    investment_type: 'EQUITY',
    gross_amount: 163250,
    platform_fee: 2935,
    tax_withheld: 14295,
    net_amount: 145935,
    payout_status: 'PAID',
    auto_sweep_enabled: true,
    paid_at: '2024-10-01T18:45:00Z'
  },
  {
    id: 'item-002',
    investor_name: 'Michael Rodriguez',
    investment_type: 'EQUITY',
    gross_amount: 227880,
    platform_fee: 4102,
    tax_withheld: 19948,
    net_amount: 203715,
    payout_status: 'PAID',
    auto_sweep_enabled: false,
    paid_at: '2024-10-01T16:05:00Z'
  }
]

sampleItems.forEach(item => {
  console.log(`\n${item.investor_name} - ${item.investment_type}`)
  console.log(`  Gross Amount: ${formatCurrency(item.gross_amount)}`)
  console.log(`  Platform Fee: ${formatCurrency(item.platform_fee)}`)
  console.log(`  Tax Withheld: ${formatCurrency(item.tax_withheld)}`)
  console.log(`  Net Amount: ${formatCurrency(item.net_amount)}`)
  console.log(`  Payout Status: ${item.payout_status}`)
  console.log(`  Auto-sweep: ${item.auto_sweep_enabled ? 'Enabled' : 'Disabled'}`)
  if (item.paid_at) {
    console.log(`  Paid: ${new Date(item.paid_at).toLocaleDateString()}`)
  }
})

console.log('\n✅ PHASE 7 SYSTEM CAPABILITIES SUMMARY')
console.log('='.repeat(60))
console.log('✓ Distribution Request Management with Document Verification')
console.log('✓ Sophisticated Waterfall Calculations (Pref, Catch-up, Carry)')
console.log('✓ Debt Note Management with Amortization Schedules')
console.log('✓ Automated Batch Processing with Stripe Integration')
console.log('✓ Real-time Investor Return Tracking and Analytics')
console.log('✓ Tax Withholding and Compliance Management')
console.log('✓ Distribution Preview Calculator with Fee Breakdown')
console.log('✓ Performance Analytics and Variance Reporting')
console.log('✓ Integration with Phase 6 Wallet System for Payouts')
console.log('✓ Comprehensive Audit Trail and Reconciliation')

console.log('\n🎉 Phase 7 Distribution System Demo Complete!')
console.log('\nThe system provides comprehensive ongoing return distribution')
console.log('management with automated calculations, compliance tracking,')
console.log('and seamless investor payouts through integrated wallet system.')
console.log('')
console.log('Next: Access the distribution dashboard at /distributions')
console.log('to explore the full interface and management capabilities.')