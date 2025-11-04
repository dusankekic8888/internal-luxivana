#!/usr/bin/env node

// Phase 8: End of Investment - Developer Exit Demo
// Comprehensive demonstration of property exit, closing calculations, and final distributions

console.log('\n🏁 PHASE 8: END OF INVESTMENT - DEVELOPER EXIT DEMONSTRATION');
console.log('=' * 80);

// Sample Data (embedded for standalone execution)
const sampleExitData = {
  totalExits: 28,
  totalVolume: 247500000,
  averageIRR: 0.125,
  averageMultiple: 1.18,
  onTimeClosingRate: 0.78,
  averageTimeToClose: 127,
  projectedVsActualReturns: 0.08,
  averageClosingCosts: 0.045,
  investorSatisfactionScore: 4.3,
  repeatInvestorRate: 0.82
};

const sampleExitRequests = [
  {
    id: 'EXIT-001',
    projectId: 'PROJ-CBD-001',
    type: 'SALE',
    status: 'EXECUTED',
    submittedAt: '2024-08-15',
    actualClosingDate: '2024-10-28',
    grossProceeds: 28500000,
    netProceeds: 11530000,
    developerId: 'DEV-001',
    investorCount: 3,
    totalInvestment: 7500000,
    finalIRR: 0.142,
    finalMultiple: 1.175
  },
  {
    id: 'EXIT-002',
    projectId: 'PROJ-DEBT-002',
    type: 'REFI',
    status: 'UNDER_REVIEW',
    submittedAt: '2024-09-01',
    proposedClosingDate: '2024-11-15',
    estimatedProceeds: 22000000,
    developerId: 'DEV-002'
  },
  {
    id: 'EXIT-003',
    projectId: 'PROJ-RESI-003',
    type: 'BUYBACK',
    status: 'APPROVED',
    submittedAt: '2024-09-20',
    proposedClosingDate: '2024-10-31',
    buybackPrice: 5500000,
    developerId: 'DEV-003'
  }
];

const sampleClosingStatement = {
  id: 'CLOSING-001',
  projectId: 'PROJ-CBD-001',
  grossProceeds: 28500000,
  closingCosts: {
    brokerage: 570000,
    legal: 85000,
    taxes: 285000,
    title: 45000,
    total: 985000
  },
  debtPayoff: {
    principal: 15200000,
    interest: 127000,
    prepayment: 76000,
    fees: 15000,
    total: 15418000
  },
  luxivanaPayback: {
    platformFees: 285000,
    managementFees: 142000,
    marketingAdvances: 67000,
    penalties: 0,
    otherCharges: 28000,
    total: 522000
  },
  reserveAdjustments: 300000,
  netDistributableProceeds: 11530000
};

const sampleInvestorAllocations = [
  {
    investorId: 'INV-001',
    name: 'Australian Super Fund',
    type: 'EQUITY',
    originalInvestment: 2500000,
    grossDistribution: 2937500,
    fees: 29375,
    netDistribution: 2908125,
    finalIRR: 0.142,
    finalMultiple: 1.175
  },
  {
    investorId: 'INV-002',
    name: 'Melbourne Property Trust',
    type: 'EQUITY',
    originalInvestment: 3500000,
    grossDistribution: 4418750,
    fees: 44188,
    netDistribution: 4374562,
    finalIRR: 0.158,
    finalMultiple: 1.262
  },
  {
    investorId: 'DEV-001',
    name: 'Pinnacle Development Group',
    type: 'EQUITY',
    originalInvestment: 1500000,
    grossDistribution: 2529688,
    fees: 0,
    netDistribution: 2529688,
    finalIRR: 0.247,
    finalMultiple: 1.686
  }
];

const sampleSettlementBatch = {
  id: 'SETTLE-001',
  projectId: 'PROJ-CBD-001',
  type: 'EXIT',
  status: 'COMPLETED',
  executedAt: '2024-10-28',
  totalGross: 11530000,
  totalFees: 73563,
  totalNet: 11456437,
  itemCount: 4,
  payoutSuccessRate: 1.0
};

const sampleAlerts = [
  {
    type: 'DOCUMENT_MISSING',
    severity: 'WARNING',
    project: 'PROJ-DEBT-002',
    message: 'Updated property appraisal required for refinancing approval'
  },
  {
    type: 'APPROVAL_OVERDUE',
    severity: 'ERROR',
    project: 'PROJ-INDUSTRIAL-005',
    message: 'Exit request approval overdue by 5 business days'
  },
  {
    type: 'CLOSING_DELAYED',
    severity: 'WARNING',
    project: 'PROJ-RETAIL-006',
    message: 'Buyer financing contingency expires in 3 days'
  }
];

// Utility Functions
function formatCurrency(amount, currency = 'AUD') {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

function formatPercent(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-AU');
}

function calculateWaterfall(netProceeds, totalInvestment, prefRate = 0.08) {
  const preferenceAmount = totalInvestment * prefRate;
  const catchUpAmount = preferenceAmount * 0.20;
  
  let remaining = netProceeds;
  let preference = Math.min(remaining, preferenceAmount);
  remaining -= preference;
  
  let catchUp = Math.min(remaining, catchUpAmount);
  remaining -= catchUp;
  
  let investorCarry = remaining * 0.80;
  let sponsorCarry = remaining * 0.20;
  
  return {
    preference,
    catchUp,
    investorCarry,
    sponsorCarry,
    totalInvestor: preference + catchUp + investorCarry,
    totalSponsor: sponsorCarry
  };
}

// Demo Sections
console.log('\n📊 PHASE 8 ANALYTICS OVERVIEW');
console.log('-'.repeat(50));
console.log(`Total Exits Processed:           ${sampleExitData.totalExits}`);
console.log(`Total Exit Volume:               ${formatCurrency(sampleExitData.totalVolume)}`);
console.log(`Average IRR:                     ${formatPercent(sampleExitData.averageIRR)}`);
console.log(`Average Multiple:                ${sampleExitData.averageMultiple.toFixed(2)}x`);
console.log(`Performance vs Projected:        +${formatPercent(sampleExitData.projectedVsActualReturns)} outperformance`);
console.log(`On-Time Closing Rate:            ${formatPercent(sampleExitData.onTimeClosingRate)}`);
console.log(`Average Time to Close:           ${sampleExitData.averageTimeToClose} days`);
console.log(`Average Closing Costs:           ${formatPercent(sampleExitData.averageClosingCosts)} of gross proceeds`);
console.log(`Investor Satisfaction:           ${sampleExitData.investorSatisfactionScore.toFixed(1)}/5.0`);
console.log(`Repeat Investor Rate:            ${formatPercent(sampleExitData.repeatInvestorRate)}`);

console.log('\n🏢 ACTIVE EXIT REQUESTS');
console.log('-'.repeat(50));
sampleExitRequests.forEach(exit => {
  console.log(`\n${exit.id} - ${exit.type} (${exit.status})`);
  console.log(`  Project: ${exit.projectId}`);
  console.log(`  Developer: ${exit.developerId}`);
  console.log(`  Submitted: ${formatDate(exit.submittedAt)}`);
  
  if (exit.status === 'EXECUTED') {
    console.log(`  Closed: ${formatDate(exit.actualClosingDate)}`);
    console.log(`  Gross Proceeds: ${formatCurrency(exit.grossProceeds)}`);
    console.log(`  Net to Investors: ${formatCurrency(exit.netProceeds)}`);
    console.log(`  Final IRR: ${formatPercent(exit.finalIRR)}`);
    console.log(`  Final Multiple: ${exit.finalMultiple.toFixed(2)}x`);
    console.log(`  ✅ Settlement Complete`);
  } else if (exit.status === 'UNDER_REVIEW') {
    console.log(`  Proposed Closing: ${formatDate(exit.proposedClosingDate)}`);
    console.log(`  Estimated Proceeds: ${formatCurrency(exit.estimatedProceeds)}`);
    console.log(`  🔍 Under Review`);
  } else if (exit.status === 'APPROVED') {
    console.log(`  Approved Closing: ${formatDate(exit.proposedClosingDate)}`);
    console.log(`  Buyback Price: ${formatCurrency(exit.buybackPrice)}`);
    console.log(`  ✅ Approved - Ready for Settlement`);
  }
});

console.log('\n📋 CLOSING STATEMENT BREAKDOWN - EXIT-001');
console.log('-'.repeat(50));
const closing = sampleClosingStatement;
console.log(`Project: ${closing.projectId}`);
console.log(`Statement ID: ${closing.id}`);
console.log('');
console.log('GROSS PROCEEDS CALCULATION:');
console.log(`  Gross Sale Price:               ${formatCurrency(closing.grossProceeds)}`);
console.log('');
console.log('CLOSING COSTS:');
console.log(`  Brokerage & Marketing:          -${formatCurrency(closing.closingCosts.brokerage)}`);
console.log(`  Legal & Professional:           -${formatCurrency(closing.closingCosts.legal)}`);
console.log(`  Transfer Taxes & Fees:          -${formatCurrency(closing.closingCosts.taxes)}`);
console.log(`  Title & Escrow:                 -${formatCurrency(closing.closingCosts.title)}`);
console.log(`  Total Closing Costs:            -${formatCurrency(closing.closingCosts.total)}`);
console.log('');
console.log('DEBT PAYOFF:');
console.log(`  Principal Balance:              -${formatCurrency(closing.debtPayoff.principal)}`);
console.log(`  Accrued Interest:               -${formatCurrency(closing.debtPayoff.interest)}`);
console.log(`  Prepayment Penalty:             -${formatCurrency(closing.debtPayoff.prepayment)}`);
console.log(`  Lender Fees:                    -${formatCurrency(closing.debtPayoff.fees)}`);
console.log(`  Total Debt Payoff:              -${formatCurrency(closing.debtPayoff.total)}`);
console.log('');
console.log('LUXIVANA PAYBACK:');
console.log(`  Platform Fees:                  -${formatCurrency(closing.luxivanaPayback.platformFees)}`);
console.log(`  Management Fees:                -${formatCurrency(closing.luxivanaPayback.managementFees)}`);
console.log(`  Marketing Advances:             -${formatCurrency(closing.luxivanaPayback.marketingAdvances)}`);
console.log(`  Other Charges:                  -${formatCurrency(closing.luxivanaPayback.otherCharges)}`);
console.log(`  Total Luxivana Payback:         -${formatCurrency(closing.luxivanaPayback.total)}`);
console.log('');
console.log('RESERVE ADJUSTMENTS:');
console.log(`  Net Reserve Release:            +${formatCurrency(closing.reserveAdjustments)}`);
console.log('');
console.log(`NET DISTRIBUTABLE PROCEEDS:       ${formatCurrency(closing.netDistributableProceeds)}`);

console.log('\n💰 WATERFALL DISTRIBUTION CALCULATION');
console.log('-'.repeat(50));
const totalInvestment = sampleInvestorAllocations.reduce((sum, inv) => sum + inv.originalInvestment, 0);
const waterfall = calculateWaterfall(closing.netDistributableProceeds, totalInvestment);

console.log(`Total Original Investment:        ${formatCurrency(totalInvestment)}`);
console.log(`Net Distributable Proceeds:       ${formatCurrency(closing.netDistributableProceeds)}`);
console.log('');
console.log('WATERFALL ALLOCATION:');
console.log(`  1. Preference Return (8%):      ${formatCurrency(waterfall.preference)}`);
console.log(`  2. Catch-up (20%):              ${formatCurrency(waterfall.catchUp)}`);
console.log(`  3. Investor Carry (80%):        ${formatCurrency(waterfall.investorCarry)}`);
console.log(`  4. Sponsor Carry (20%):         ${formatCurrency(waterfall.sponsorCarry)}`);
console.log('');
console.log(`Total to Investors:               ${formatCurrency(waterfall.totalInvestor)}`);
console.log(`Total to Sponsor:                 ${formatCurrency(waterfall.totalSponsor)}`);

console.log('\n👥 INVESTOR ALLOCATIONS & RETURNS');
console.log('-'.repeat(50));
sampleInvestorAllocations.forEach(allocation => {
  console.log(`\n${allocation.name} (${allocation.investorId})`);
  console.log(`  Type: ${allocation.type}`);
  console.log(`  Original Investment:            ${formatCurrency(allocation.originalInvestment)}`);
  console.log(`  Gross Distribution:             ${formatCurrency(allocation.grossDistribution)}`);
  console.log(`  Fees:                           -${formatCurrency(allocation.fees)}`);
  console.log(`  Net Distribution:               ${formatCurrency(allocation.netDistribution)}`);
  console.log(`  Final IRR:                      ${formatPercent(allocation.finalIRR)}`);
  console.log(`  Final Multiple:                 ${allocation.finalMultiple.toFixed(2)}x`);
  console.log(`  Profit:                         ${formatCurrency(allocation.netDistribution - allocation.originalInvestment)}`);
});

console.log('\n🏦 SETTLEMENT BATCH EXECUTION');
console.log('-'.repeat(50));
const settlement = sampleSettlementBatch;
console.log(`Settlement ID: ${settlement.id}`);
console.log(`Project: ${settlement.projectId}`);
console.log(`Type: ${settlement.type}`);
console.log(`Status: ${settlement.status}`);
console.log(`Executed: ${formatDate(settlement.executedAt)}`);
console.log('');
console.log('BATCH SUMMARY:');
console.log(`  Total Gross Amount:             ${formatCurrency(settlement.totalGross)}`);
console.log(`  Total Fees:                     -${formatCurrency(settlement.totalFees)}`);
console.log(`  Total Net Amount:               ${formatCurrency(settlement.totalNet)}`);
console.log(`  Settlement Items:               ${settlement.itemCount}`);
console.log(`  Payout Success Rate:            ${formatPercent(settlement.payoutSuccessRate)}`);
console.log('');
console.log('SETTLEMENT FLOW:');
console.log('  1. ✅ Closing statement approved');
console.log('  2. ✅ Investor wallets credited');
console.log('  3. ✅ Stripe payouts initiated');
console.log('  4. ✅ Bank transfers completed');
console.log('  5. ✅ Final statements generated');
console.log('  6. ✅ Tax documents prepared');
console.log('  7. ✅ Project archived');

console.log('\n🎯 EXIT TYPE PERFORMANCE BREAKDOWN');
console.log('-'.repeat(50));
const exitTypes = {
  'SALE': { count: 18, avgIRR: 0.132, avgMultiple: 1.21, avgDays: 115 },
  'REFI': { count: 6, avgIRR: 0.089, avgMultiple: 1.08, avgDays: 95 },
  'BUYBACK': { count: 3, avgIRR: 0.156, avgMultiple: 1.35, avgDays: 145 },
  'PARTIAL': { count: 1, avgIRR: 0.098, avgMultiple: 1.12, avgDays: 180 }
};

Object.entries(exitTypes).forEach(([type, data]) => {
  console.log(`\n${type}:`);
  console.log(`  Count: ${data.count} exits`);
  console.log(`  Average IRR: ${formatPercent(data.avgIRR)}`);
  console.log(`  Average Multiple: ${data.avgMultiple.toFixed(2)}x`);
  console.log(`  Average Days to Close: ${data.avgDays}`);
});

console.log('\n⚠️  ACTIVE ALERTS & TIMELINE');
console.log('-'.repeat(50));
sampleAlerts.forEach(alert => {
  const severityEmoji = {
    'ERROR': '🔴',
    'WARNING': '🟡',
    'INFO': '🔵'
  }[alert.severity];
  
  console.log(`${severityEmoji} ${alert.type} - ${alert.project}`);
  console.log(`   ${alert.message}`);
});

console.log('\n📈 KEY PERFORMANCE INDICATORS');
console.log('-'.repeat(50));
console.log(`✅ Average Returns:               ${formatPercent(sampleExitData.averageIRR)} IRR, ${sampleExitData.averageMultiple.toFixed(2)}x multiple`);
console.log(`✅ Outperformance:                +${formatPercent(sampleExitData.projectedVsActualReturns)} vs projections`);
console.log(`✅ Execution Efficiency:          ${formatPercent(sampleExitData.onTimeClosingRate)} on-time closing rate`);
console.log(`✅ Cost Control:                  ${formatPercent(sampleExitData.averageClosingCosts)} average closing costs`);
console.log(`✅ Investor Satisfaction:         ${sampleExitData.investorSatisfactionScore.toFixed(1)}/5.0 rating`);
console.log(`✅ Repeat Business:               ${formatPercent(sampleExitData.repeatInvestorRate)} repeat investor rate`);

console.log('\n🔄 INTEGRATION TOUCHPOINTS');
console.log('-'.repeat(50));
console.log('Phase 3 Integration:  ✅ Investor allocations and commitments');
console.log('Phase 4 Integration:  ✅ Latest statements and KPIs for exit decision');
console.log('Phase 5 Integration:  ✅ Milestone holdbacks identified for release');
console.log('Phase 6 Integration:  ✅ Wallet system for final distributions');
console.log('Phase 7 Integration:  ✅ Distribution infrastructure for payouts');
console.log('Stripe Integration:   ✅ Automated payouts and settlement');
console.log('Banking Integration:  ✅ Direct bank transfers and reconciliation');
console.log('Tax Integration:      ✅ K-1 generation and tax reporting');
console.log('Audit Integration:    ✅ Complete transaction logging');

console.log('\n📊 SYSTEM CAPABILITIES SUMMARY');
console.log('-'.repeat(50));
console.log('Exit Request Management:     ✅ Multi-type exit support (Sale/Refi/Buyback/Partial)');
console.log('Document Management:         ✅ Required docs by exit type, versioning, approvals');
console.log('RFI Workflow:               ✅ Request for information tracking and resolution');
console.log('Closing Calculations:       ✅ Automated waterfall and debt payoff calculations');
console.log('Settlement Processing:      ✅ Batch settlements with Stripe payout integration');
console.log('Final Statements:           ✅ Comprehensive investor performance reporting');
console.log('Token Management:           ✅ Position closure and token burn/lock');
console.log('Audit & Compliance:        ✅ Complete transaction audit trail');
console.log('Analytics & Reporting:      ✅ Portfolio-level exit performance metrics');
console.log('Timeline Management:        ✅ Milestone tracking and alert system');

console.log('\n🚀 PHASE 8 DEMONSTRATION COMPLETE');
console.log('=' * 80);
console.log('');
console.log('Phase 8 provides comprehensive end-of-investment lifecycle management:');
console.log('• Developer-initiated exit requests with document workflow');
console.log('• Sophisticated closing statement calculations and approvals');
console.log('• Automated waterfall distributions and settlement processing');
console.log('• Final investor statements with complete performance metrics');
console.log('• Token/position closure and project archival');
console.log('• Complete audit trail and compliance documentation');
console.log('');
console.log('Ready for production deployment with full integration across all phases!');
console.log('');