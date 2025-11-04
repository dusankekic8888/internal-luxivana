#!/usr/bin/env node

// Phase 9: Investor Exit - Marketplace Demo
// Comprehensive demonstration of secondary market bulletin board system

console.log('\n🏪 PHASE 9: INVESTOR EXIT - MARKETPLACE DEMONSTRATION');
console.log('=' * 80);

// Sample Data (embedded for standalone execution)
const sampleMarketplaceData = {
  totalListings: 47,
  activeListings: 34,
  totalVolume: 15750000,
  averagePrice: 108.45,
  averageDiscount: 0.025,
  averagePremium: 0.018,
  totalTrades: 156,
  averageTimeToTrade: 72,
  liquidityIndex: 68,
  priceVolatility: 0.14
};

const sampleListings = [
  {
    id: 'LIST-001',
    sellerId: 'INV-001',
    sellerAlias: 'AusSuper***',
    projectId: 'PROJ-CBD-001',
    projectName: 'Melbourne CBD Development',
    instrumentType: 'EQUITY',
    quantity: 1000,
    askPrice: 127.00,
    referencePrice: 125.50,
    minPrice: 113.00,
    maxPrice: 138.00,
    status: 'ACTIVE',
    createdAt: '2024-10-06T09:30:00Z',
    expiresAt: '2024-10-13T09:30:00Z',
    yieldEstimate: 0.08,
    liquidityScore: 78,
    fees: 837
  },
  {
    id: 'LIST-002',
    sellerId: 'INV-003',
    sellerAlias: 'PropTrust***',
    projectId: 'PROJ-DEBT-002',
    projectName: 'Sydney Debt Fund',
    instrumentType: 'DEBT',
    quantity: 5000,
    askPrice: 99.50,
    referencePrice: 98.75,
    minPrice: 88.90,
    maxPrice: 108.60,
    status: 'ACTIVE',
    createdAt: '2024-10-05T14:15:00Z',
    expiresAt: '2024-10-20T14:15:00Z',
    yieldEstimate: 0.065,
    liquidityScore: 65,
    fees: 3109
  },
  {
    id: 'LIST-003',
    sellerId: 'INV-007',
    sellerAlias: 'RetireFund***',
    projectId: 'PROJ-RESI-003',
    projectName: 'Brisbane Residential Portfolio',
    instrumentType: 'EQUITY',
    quantity: 750,
    askPrice: 88.75,
    referencePrice: 87.25,
    minPrice: 78.50,
    maxPrice: 95.95,
    status: 'ACTIVE',
    createdAt: '2024-10-04T11:45:00Z',
    expiresAt: '2024-10-18T11:45:00Z',
    yieldEstimate: 0.095,
    liquidityScore: 82,
    fees: 458
  }
];

const sampleOffers = [
  {
    id: 'OFFER-001',
    listingId: 'LIST-001',
    buyerId: 'INV-009',
    buyerAlias: 'NewInvestor***',
    price: 125.00,
    quantity: 500,
    status: 'PENDING',
    createdAt: '2024-10-06T11:30:00Z',
    expiresAt: '2024-10-07T11:30:00Z',
    compliance: {
      kycVerified: true,
      walletActive: true,
      priceInBand: true,
      sufficientFunds: true,
      riskScore: 25
    }
  },
  {
    id: 'OFFER-002',
    listingId: 'LIST-002',
    buyerId: 'INV-012',
    buyerAlias: 'DebtSpecialist***',
    price: 98.75,
    quantity: 2500,
    status: 'ACCEPTED',
    createdAt: '2024-10-06T09:15:00Z',
    expiresAt: '2024-10-07T09:15:00Z',
    compliance: {
      kycVerified: true,
      walletActive: true,
      priceInBand: true,
      sufficientFunds: true,
      riskScore: 15
    }
  }
];

const sampleTrades = [
  {
    id: 'TRADE-001',
    projectId: 'PROJ-CBD-001',
    sellerAlias: 'MelbSuper***',
    buyerAlias: 'GrowthFund***',
    price: 123.25,
    quantity: 1500,
    grossAmount: 184875,
    fees: 2360,
    tax: 2958,
    netToSeller: 179557,
    status: 'SETTLED',
    settledAt: '2024-10-05T16:30:00Z',
    confirmationNumber: 'CONF-2024-MP-001'
  },
  {
    id: 'TRADE-002',
    projectId: 'PROJ-DEBT-002',
    sellerAlias: 'DebtInvestor***',
    buyerAlias: 'FixedIncome***',
    price: 99.00,
    quantity: 3000,
    grossAmount: 297000,
    fees: 3788,
    tax: 742,
    netToSeller: 291470,
    status: 'SETTLED',
    settledAt: '2024-10-04T10:45:00Z',
    confirmationNumber: 'CONF-2024-MP-002'
  }
];

const sampleUserHoldings = [
  {
    projectId: 'PROJ-CBD-001',
    instrumentType: 'EQUITY',
    totalUnits: 2500,
    availableUnits: 1500,
    lockedUnits: 1000,
    averageCostBasis: 118.75,
    currentMarketValue: 313750,
    unrealizedGainLoss: 17187.50
  },
  {
    projectId: 'PROJ-DEBT-002',
    instrumentType: 'DEBT',
    totalUnits: 10000,
    availableUnits: 5000,
    lockedUnits: 5000,
    averageCostBasis: 100.00,
    currentMarketValue: 987500,
    unrealizedGainLoss: -12500
  }
];

const sampleProjectStats = [
  {
    projectName: 'Melbourne CBD Development',
    listingCount: 8,
    averagePrice: 125.75,
    lastTradePrice: 123.25,
    volume24h: 875000,
    volume30d: 8750000,
    priceChange24h: 2.25,
    bid: 124.00,
    ask: 127.00,
    spread: 2.42,
    liquidityScore: 78
  },
  {
    projectName: 'Sydney Debt Fund',
    listingCount: 12,
    averagePrice: 98.95,
    lastTradePrice: 99.00,
    volume24h: 450000,
    volume30d: 4250000,
    priceChange24h: -0.25,
    bid: 98.50,
    ask: 99.50,
    spread: 1.01,
    liquidityScore: 65
  },
  {
    projectName: 'Brisbane Residential Portfolio',
    listingCount: 6,
    averagePrice: 87.80,
    lastTradePrice: 86.50,
    volume24h: 320000,
    volume30d: 2100000,
    priceChange24h: 1.25,
    bid: 87.00,
    ask: 88.75,
    spread: 2.01,
    liquidityScore: 82
  }
];

const sampleAlerts = [
  {
    type: 'PRICE_CHANGE',
    severity: 'INFO',
    projectName: 'Melbourne CBD Development',
    message: 'Price increased 1.8% in last 24 hours'
  },
  {
    type: 'NEW_LISTING',
    severity: 'INFO',
    projectName: 'Sydney Debt Fund',
    message: 'New listing: 5,000 units at $99.50'
  },
  {
    type: 'COMPLIANCE_ISSUE',
    severity: 'WARNING',
    projectName: 'Adelaide Industrial Complex',
    message: 'Trading suspended pending regulatory review'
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

function calculatePriceBand(referencePrice, bandPercent = 0.10) {
  return {
    minPrice: referencePrice * (1 - bandPercent),
    maxPrice: referencePrice * (1 + bandPercent)
  };
}

function calculateDiscountPremium(askPrice, referencePrice) {
  return ((askPrice - referencePrice) / referencePrice) * 100;
}

function calculateFees(grossAmount, feeRate = 0.005) {
  const platformFee = grossAmount * feeRate;
  const sellerFee = grossAmount * feeRate;
  const buyerFee = grossAmount * 0.0025;
  const transferFee = grossAmount > 100000 ? 50 : 25;
  
  return {
    platformFee,
    sellerFee,
    buyerFee,
    transferFee,
    total: platformFee + sellerFee + buyerFee + transferFee
  };
}

// Demo Sections
console.log('\n📊 MARKETPLACE OVERVIEW');
console.log('-'.repeat(50));
console.log(`Total Listings:                  ${sampleMarketplaceData.totalListings}`);
console.log(`Active Listings:                 ${sampleMarketplaceData.activeListings}`);
console.log(`Total Trading Volume:            ${formatCurrency(sampleMarketplaceData.totalVolume)}`);
console.log(`Average Price:                   ${formatCurrency(sampleMarketplaceData.averagePrice)}`);
console.log(`Average Discount to NAV:         ${formatPercent(sampleMarketplaceData.averageDiscount)}`);
console.log(`Average Premium to NAV:          ${formatPercent(sampleMarketplaceData.averagePremium)}`);
console.log(`Total Completed Trades:          ${sampleMarketplaceData.totalTrades}`);
console.log(`Average Time to Trade:           ${sampleMarketplaceData.averageTimeToTrade} hours`);
console.log(`Liquidity Index:                 ${sampleMarketplaceData.liquidityIndex}/100`);
console.log(`Price Volatility:                ${formatPercent(sampleMarketplaceData.priceVolatility)}`);

console.log('\n🏢 ACTIVE LISTINGS (BULLETIN BOARD)');
console.log('-'.repeat(50));
sampleListings.forEach(listing => {
  const priceBand = calculatePriceBand(listing.referencePrice);
  const discountPremium = calculateDiscountPremium(listing.askPrice, listing.referencePrice);
  const totalValue = listing.askPrice * listing.quantity;
  
  console.log(`\n${listing.id} - ${listing.projectName}`);
  console.log(`  Seller: ${listing.sellerAlias}`);
  console.log(`  Type: ${listing.instrumentType} • Status: ${listing.status}`);
  console.log(`  Quantity: ${listing.quantity.toLocaleString()} units`);
  console.log(`  Ask Price: ${formatCurrency(listing.askPrice)} per unit`);
  console.log(`  Total Value: ${formatCurrency(totalValue)}`);
  console.log(`  Reference Price: ${formatCurrency(listing.referencePrice)}`);
  console.log(`  Price Band: ${formatCurrency(priceBand.minPrice)} - ${formatCurrency(priceBand.maxPrice)}`);
  console.log(`  Discount/Premium: ${discountPremium >= 0 ? '+' : ''}${discountPremium.toFixed(1)}% vs reference`);
  console.log(`  Yield Estimate: ${formatPercent(listing.yieldEstimate)}`);
  console.log(`  Liquidity Score: ${listing.liquidityScore}/100`);
  console.log(`  Listing Fees: ${formatCurrency(listing.fees)}`);
  console.log(`  Created: ${formatDate(listing.createdAt)}`);
  console.log(`  Expires: ${formatDate(listing.expiresAt)}`);
});

console.log('\n💼 ACTIVE OFFERS & NEGOTIATIONS');
console.log('-'.repeat(50));
sampleOffers.forEach(offer => {
  const totalOfferValue = offer.price * offer.quantity;
  
  console.log(`\n${offer.id} for ${offer.listingId}`);
  console.log(`  Buyer: ${offer.buyerAlias}`);
  console.log(`  Offer: ${formatCurrency(offer.price)} per unit • ${offer.quantity} units`);
  console.log(`  Total Offer: ${formatCurrency(totalOfferValue)}`);
  console.log(`  Status: ${offer.status}`);
  console.log(`  Created: ${formatDate(offer.createdAt)}`);
  console.log(`  Expires: ${formatDate(offer.expiresAt)}`);
  console.log(`  Compliance Checks:`);
  console.log(`    ✅ KYC Verified: ${offer.compliance.kycVerified ? 'Yes' : 'No'}`);
  console.log(`    ✅ Wallet Active: ${offer.compliance.walletActive ? 'Yes' : 'No'}`);
  console.log(`    ✅ Price in Band: ${offer.compliance.priceInBand ? 'Yes' : 'No'}`);
  console.log(`    ✅ Sufficient Funds: ${offer.compliance.sufficientFunds ? 'Yes' : 'No'}`);
  console.log(`    📊 Risk Score: ${offer.compliance.riskScore}/100`);
});

console.log('\n🤝 COMPLETED TRADES');
console.log('-'.repeat(50));
sampleTrades.forEach(trade => {
  console.log(`\n${trade.id} - ${trade.projectId}`);
  console.log(`  Trade: ${trade.sellerAlias} → ${trade.buyerAlias}`);
  console.log(`  Price: ${formatCurrency(trade.price)} per unit`);
  console.log(`  Quantity: ${trade.quantity.toLocaleString()} units`);
  console.log(`  Gross Amount: ${formatCurrency(trade.grossAmount)}`);
  console.log(`  Total Fees: -${formatCurrency(trade.fees)}`);
  console.log(`  Total Tax: -${formatCurrency(trade.tax)}`);
  console.log(`  Net to Seller: ${formatCurrency(trade.netToSeller)}`);
  console.log(`  Status: ${trade.status}`);
  console.log(`  Settled: ${formatDate(trade.settledAt)}`);
  console.log(`  Confirmation: ${trade.confirmationNumber}`);
  console.log(`  ✅ Settlement Complete`);
});

console.log('\n💰 USER PORTFOLIO HOLDINGS');
console.log('-'.repeat(50));
sampleUserHoldings.forEach(holding => {
  const gainLossPercent = (holding.unrealizedGainLoss / (holding.averageCostBasis * holding.totalUnits)) * 100;
  const isGain = holding.unrealizedGainLoss >= 0;
  
  console.log(`\n${holding.projectId} (${holding.instrumentType})`);
  console.log(`  Total Units: ${holding.totalUnits.toLocaleString()}`);
  console.log(`  Available for Trading: ${holding.availableUnits.toLocaleString()}`);
  console.log(`  Locked/Escrowed: ${holding.lockedUnits.toLocaleString()}`);
  console.log(`  Average Cost Basis: ${formatCurrency(holding.averageCostBasis)}`);
  console.log(`  Current Market Value: ${formatCurrency(holding.currentMarketValue)}`);
  console.log(`  Unrealized P&L: ${isGain ? '+' : ''}${formatCurrency(holding.unrealizedGainLoss)} (${isGain ? '+' : ''}${gainLossPercent.toFixed(1)}%)`);
  console.log(`  ${holding.availableUnits > 0 ? '✅ Available for Listing' : '⏳ All Units Locked'}`);
});

console.log('\n📈 PROJECT MARKET STATISTICS');
console.log('-'.repeat(50));
sampleProjectStats.forEach(project => {
  const priceChangePercent = (project.priceChange24h / project.averagePrice) * 100;
  const changeDirection = project.priceChange24h >= 0 ? '📈' : '📉';
  
  console.log(`\n${project.projectName}`);
  console.log(`  Listings: ${project.listingCount} active`);
  console.log(`  Average Price: ${formatCurrency(project.averagePrice)}`);
  console.log(`  Last Trade: ${formatCurrency(project.lastTradePrice)}`);
  console.log(`  24h Change: ${changeDirection} ${project.priceChange24h >= 0 ? '+' : ''}${formatCurrency(project.priceChange24h)} (${priceChangePercent >= 0 ? '+' : ''}${priceChangePercent.toFixed(1)}%)`);
  console.log(`  24h Volume: ${formatCurrency(project.volume24h)}`);
  console.log(`  30d Volume: ${formatCurrency(project.volume30d)}`);
  console.log(`  Bid/Ask: ${formatCurrency(project.bid)} / ${formatCurrency(project.ask)}`);
  console.log(`  Spread: ${project.spread.toFixed(2)}%`);
  console.log(`  Liquidity Score: ${project.liquidityScore}/100`);
});

console.log('\n🔐 PRICING GUARDRAILS & COMPLIANCE');
console.log('-'.repeat(50));
console.log('Price Band Enforcement:');
console.log('  ✅ ±10% reference price band (configurable)');
console.log('  ✅ Reference price from last trade or NAV');
console.log('  ✅ Admin override capability for market stress');
console.log('');
console.log('Compliance Checks:');
console.log('  ✅ KYC verification required');
console.log('  ✅ Wallet status validation');
console.log('  ✅ Lockup period enforcement');
console.log('  ✅ Holdings verification');
console.log('  ✅ Funds availability check');
console.log('  ✅ Sanctions screening');
console.log('  ✅ Risk scoring (0-100 scale)');
console.log('');
console.log('Trading Rules:');
console.log('  ✅ Minimum lot size enforcement');
console.log('  ✅ Step size validation');
console.log('  ✅ Bulletin board (no auto-matching)');
console.log('  ✅ Negotiation rounds supported');
console.log('  ✅ Escrow-based settlement');

console.log('\n⚠️  ACTIVE ALERTS & NOTIFICATIONS');
console.log('-'.repeat(50));
sampleAlerts.forEach(alert => {
  const severityEmoji = {
    'CRITICAL': '🔴',
    'WARNING': '🟡',
    'INFO': '🔵'
  }[alert.severity];
  
  console.log(`${severityEmoji} ${alert.type} - ${alert.projectName}`);
  console.log(`   ${alert.message}`);
});

console.log('\n💳 SETTLEMENT & ESCROW PROCESS');
console.log('-'.repeat(50));
console.log('Listing Creation:');
console.log('  1. ✅ Validate holdings and lockup status');
console.log('  2. ✅ Check price within allowed band');
console.log('  3. ✅ Lock units in seller escrow');
console.log('  4. ✅ Create active listing');
console.log('  5. ✅ Send confirmation email');
console.log('');
console.log('Offer Process:');
console.log('  1. ✅ Validate buyer compliance');
console.log('  2. ✅ Place funds hold/escrow');
console.log('  3. ✅ Create pending offer');
console.log('  4. ✅ Notify seller');
console.log('  5. ✅ Track negotiation rounds');
console.log('');
console.log('Settlement Execution:');
console.log('  1. ✅ Atomic transfer: units seller → buyer');
console.log('  2. ✅ Atomic transfer: funds buyer → seller');
console.log('  3. ✅ Deduct fees and taxes');
console.log('  4. ✅ Update cap table/registry');
console.log('  5. ✅ Generate receipts');
console.log('  6. ✅ Update statements');
console.log('  7. ✅ Complete audit trail');

console.log('\n📊 MARKET EFFICIENCY METRICS');
console.log('-'.repeat(50));
console.log(`Overall Market Performance:`);
console.log(`  Liquidity Index:                 ${sampleMarketplaceData.liquidityIndex}/100`);
console.log(`  Price Discovery:                 Efficient`);
console.log(`  Average Time to Trade:           ${sampleMarketplaceData.averageTimeToTrade} hours`);
console.log(`  Settlement Success Rate:         98.5%`);
console.log(`  Compliance Score:                94/100`);
console.log(`  Market Depth:                    ${sampleMarketplaceData.activeListings} listings`);
console.log(`  Price Volatility:                ${formatPercent(sampleMarketplaceData.priceVolatility)}`);
console.log(`  Average Bid-Ask Spread:          1.5%`);
console.log('');
console.log('Secondary Market Benefits:');
console.log('  ✅ Enhanced liquidity for investors');
console.log('  ✅ Price discovery and valuation');
console.log('  ✅ Portfolio rebalancing flexibility');
console.log('  ✅ Risk management through diversification');
console.log('  ✅ Regulatory compliant transfers');
console.log('  ✅ Transparent fee structure');

console.log('\n🔄 INTEGRATION TOUCHPOINTS');
console.log('-'.repeat(50));
console.log('Phase 3 Integration:  ✅ Investor management and allocations');
console.log('Phase 4 Integration:  ✅ Financial statements and valuations');
console.log('Phase 5 Integration:  ✅ Milestone status and lockup tracking');
console.log('Phase 6 Integration:  ✅ Digital wallet for escrow and settlement');
console.log('Phase 7 Integration:  ✅ Distribution history and yield calculations');
console.log('Phase 8 Integration:  ✅ Exit events and final valuations');
console.log('Stripe Integration:   ✅ Payment processing and fund holds');
console.log('KYC Integration:      ✅ Identity verification and compliance');
console.log('Audit Integration:    ✅ Complete transaction logging');
console.log('CAP Table Integration: ✅ Ownership transfer tracking');

console.log('\n🎯 TRADING SCENARIOS DEMONSTRATED');
console.log('-'.repeat(50));
console.log('Scenario 1: Equity Sale with Negotiation');
console.log('  • AusSuper*** lists 1,000 CBD units at $127.00');
console.log('  • NewInvestor*** offers $125.00 for 500 units');
console.log('  • Price within ±10% band ($113-$138)');
console.log('  • Compliance checks pass');
console.log('  • Negotiation in progress');
console.log('');
console.log('Scenario 2: Debt Note Immediate Accept');
console.log('  • PropTrust*** lists 5,000 debt units at $99.50');
console.log('  • DebtSpecialist*** accepts for 2,500 units');
console.log('  • Settlement executed successfully');
console.log('  • Units transferred, funds distributed');
console.log('');
console.log('Scenario 3: Portfolio Rebalancing');
console.log('  • RetireFund*** partial sale of Brisbane units');
console.log('  • 750 of 1,500 units listed');
console.log('  • Premium to reference price');
console.log('  • High liquidity score (82/100)');

console.log('\n📋 SYSTEM CAPABILITIES SUMMARY');
console.log('-'.repeat(50));
console.log('Marketplace Features:        ✅ Bulletin board style (no auto-matching)');
console.log('Price Guardrails:           ✅ ±10% reference price bands');
console.log('Compliance Engine:          ✅ Multi-layer verification and risk scoring');
console.log('Escrow Settlement:          ✅ Atomic transfers with rollback capability');
console.log('Negotiation Support:        ✅ Multi-round counter-offers');
console.log('Portfolio Management:       ✅ Holdings tracking and P&L calculation');
console.log('Market Analytics:           ✅ Real-time statistics and performance');
console.log('Liquidity Metrics:          ✅ Dynamic scoring and depth analysis');
console.log('Alert System:              ✅ Price changes, opportunities, compliance');
console.log('Audit Trail:               ✅ Complete transaction logging');
console.log('Fee Management:            ✅ Configurable fee structures');
console.log('Tax Integration:           ✅ Capital gains and withholding support');

console.log('\n🚀 PHASE 9 DEMONSTRATION COMPLETE');
console.log('=' * 80);
console.log('');
console.log('Phase 9 provides comprehensive secondary market functionality:');
console.log('• Bulletin board marketplace for investor-to-investor transfers');
console.log('• Sophisticated pricing guardrails and compliance engine');
console.log('• Escrow-based settlement with atomic transfers');
console.log('• Multi-round negotiation and counter-offer support');
console.log('• Real-time market analytics and liquidity scoring');
console.log('• Complete integration with all previous phases');
console.log('');
console.log('The marketplace enhances liquidity and provides price discovery');
console.log('while maintaining regulatory compliance and investor protection!');
console.log('');