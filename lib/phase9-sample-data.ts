// Phase 9: Investor Exit - Marketplace Sample Data
// Comprehensive secondary market data with realistic trading scenarios

import type {
  Listing,
  Offer,
  Trade,
  PriceReference,
  MarketplaceStats,
  ProjectMarketStats,
  UserMarketplaceProfile,
  UserHolding,
  MarketplaceAlert,
  MarketplaceDashboardData,
  ComplianceHold,
  MarketplaceActivity,
  UserTradingStats
} from './phase9-types';

// Sample Price References
export const samplePriceReferences: PriceReference[] = [
  {
    id: 'PRICE-REF-001',
    projectId: 'PROJ-CBD-001',
    instrumentType: 'EQUITY',
    referencePrice: 125.50,
    source: 'LAST_TRADE',
    asOf: new Date('2024-10-05'),
    validUntil: new Date('2024-10-12'),
    confidence: 95,
    metadata: {
      lastTradePrice: 125.50,
      lastTradeDate: new Date('2024-10-05'),
      lastTradeVolume: 2500,
      navPerUnit: 128.75,
      navDate: new Date('2024-09-30'),
      marketCondition: 'NORMAL',
      volumeWeightedAverage: 124.80,
      dayChange: 2.25,
      dayChangePercent: 0.0182
    }
  },
  {
    id: 'PRICE-REF-002',
    projectId: 'PROJ-DEBT-002',
    instrumentType: 'DEBT',
    referencePrice: 98.75,
    source: 'NAV',
    asOf: new Date('2024-10-01'),
    validUntil: new Date('2024-10-15'),
    confidence: 88,
    metadata: {
      navPerUnit: 98.75,
      navDate: new Date('2024-10-01'),
      marketCondition: 'NORMAL',
      dayChange: -0.50,
      dayChangePercent: -0.0050
    }
  },
  {
    id: 'PRICE-REF-003',
    projectId: 'PROJ-RESI-003',
    instrumentType: 'EQUITY',
    referencePrice: 87.25,
    source: 'ADMIN_OVERRIDE',
    asOf: new Date('2024-10-06'),
    validUntil: new Date('2024-10-13'),
    confidence: 75,
    metadata: {
      lastTradePrice: 85.00,
      lastTradeDate: new Date('2024-09-15'),
      navPerUnit: 89.50,
      navDate: new Date('2024-09-30'),
      adminOverrideReason: 'Stale last trade price, recent NAV more representative',
      marketCondition: 'VOLATILE',
      dayChange: 1.75,
      dayChangePercent: 0.0204
    }
  },
  {
    id: 'PRICE-REF-004',
    projectId: 'PROJ-HARDY-004',
    instrumentType: 'EQUITY',
    referencePrice: 1650.00,
    source: 'NAV',
    asOf: new Date('2024-10-08'),
    validUntil: new Date('2024-10-15'),
    confidence: 92,
    metadata: {
      navPerUnit: 1650.00,
      navDate: new Date('2024-10-01'),
      marketCondition: 'NORMAL',
      dayChange: 35.00,
      dayChangePercent: 0.0217,
      lastTradePrice: 1625.00,
      lastTradeDate: new Date('2024-09-28'),
      lastTradeVolume: 150,
      volumeWeightedAverage: 1638.50
    }
  }
];

// Sample Active Listings
export const sampleListings: Listing[] = [
  {
    id: 'LIST-001',
    sellerId: 'INV-001',
    sellerAlias: 'AusSuper***',
    projectId: 'PROJ-CBD-001',
    projectName: 'Melbourne CBD Development',
    instrumentType: 'EQUITY',
    quantity: 1000,
    originalQuantity: 1000,
    askPrice: 127.00,
    minPrice: 113.00,
    maxPrice: 138.00,
    referencePrice: 125.50,
    status: 'ACTIVE',
    createdAt: new Date('2024-10-06T09:30:00Z'),
    updatedAt: new Date('2024-10-06T09:30:00Z'),
    expiresAt: new Date('2024-10-13T09:30:00Z'),
    notes: 'Urgent sale due to rebalancing. Firm on price for quick settlement.',
    lockupExpiry: new Date('2024-08-15'),
    fees: {
      listingFee: 50,
      successFee: 635,
      platformFee: 127,
      transferFee: 25,
      total: 837
    },
    metadata: {
      unitType: 'Class A Common Units',
      yieldEstimate: 0.08,
      nextDistributionEstimate: new Date('2024-12-31'),
      riskRating: 'MEDIUM',
      liquidityScore: 78,
      historicalVolatility: 0.15
    }
  },
  {
    id: 'LIST-002',
    sellerId: 'INV-003',
    sellerAlias: 'PropTrust***',
    projectId: 'PROJ-DEBT-002',
    projectName: 'Sydney Debt Fund',
    instrumentType: 'DEBT',
    quantity: 5000,
    originalQuantity: 5000,
    askPrice: 99.50,
    minPrice: 88.90,
    maxPrice: 108.60,
    referencePrice: 98.75,
    status: 'ACTIVE',
    createdAt: new Date('2024-10-05T14:15:00Z'),
    updatedAt: new Date('2024-10-06T10:22:00Z'),
    expiresAt: new Date('2024-10-20T14:15:00Z'),
    notes: 'Senior secured notes, 6.5% coupon, maturing March 2026. Excellent credit quality.',
    fees: {
      listingFee: 75,
      successFee: 2487,
      platformFee: 497,
      transferFee: 50,
      total: 3109
    },
    metadata: {
      unitType: 'Senior Secured Notes',
      yieldEstimate: 0.065,
      maturityDate: new Date('2026-03-15'),
      lastDividendDate: new Date('2024-09-15'),
      nextDistributionEstimate: new Date('2024-12-15'),
      riskRating: 'LOW',
      liquidityScore: 65,
      historicalVolatility: 0.08
    }
  },
  {
    id: 'LIST-003',
    sellerId: 'INV-007',
    sellerAlias: 'RetireFund***',
    projectId: 'PROJ-RESI-003',
    projectName: 'Brisbane Residential Portfolio',
    instrumentType: 'EQUITY',
    quantity: 750,
    originalQuantity: 1500,
    askPrice: 88.75,
    minPrice: 78.50,
    maxPrice: 95.95,
    referencePrice: 87.25,
    status: 'ACTIVE',
    createdAt: new Date('2024-10-04T11:45:00Z'),
    updatedAt: new Date('2024-10-06T08:30:00Z'),
    expiresAt: new Date('2024-10-18T11:45:00Z'),
    notes: 'Partial position sale. Strong rental yields in growing Brisbane market.',
    fees: {
      listingFee: 40,
      successFee: 332,
      platformFee: 66,
      transferFee: 20,
      total: 458
    },
    metadata: {
      unitType: 'Class B Preferred Units',
      yieldEstimate: 0.095,
      nextDistributionEstimate: new Date('2024-11-30'),
      riskRating: 'MEDIUM',
      liquidityScore: 82,
      historicalVolatility: 0.12
    }
  },
  {
    id: 'LIST-004',
    sellerId: 'INV-005',
    sellerAlias: 'InstitutionalLP***',
    projectId: 'PROJ-MIXED-004',
    projectName: 'Perth Mixed Use Development',
    instrumentType: 'EQUITY',
    quantity: 2000,
    originalQuantity: 2000,
    askPrice: 142.50,
    minPrice: 128.25,
    maxPrice: 156.75,
    referencePrice: 142.50,
    status: 'PAUSED',
    createdAt: new Date('2024-10-02T16:20:00Z'),
    updatedAt: new Date('2024-10-05T13:45:00Z'),
    expiresAt: new Date('2024-10-16T16:20:00Z'),
    notes: 'Large block sale. Seeking institutional buyers. Paused pending market review.',
    fees: {
      listingFee: 100,
      successFee: 1425,
      platformFee: 285,
      transferFee: 50,
      total: 1860
    },
    metadata: {
      unitType: 'Class A Common Units',
      yieldEstimate: 0.12,
      nextDistributionEstimate: new Date('2025-01-31'),
      riskRating: 'HIGH',
      liquidityScore: 45,
      historicalVolatility: 0.22
    }
  },
  {
    id: 'LIST-005',
    sellerId: 'INV-007',
    sellerAlias: 'PrivateWealth***',
    projectId: 'PROJ-HARDY-004',
    projectName: '25 Hardy St Duplex',
    instrumentType: 'EQUITY',
    quantity: 500,
    originalQuantity: 750,
    askPrice: 167.50,  // Updated to match per-unit pricing
    minPrice: 150.75,
    maxPrice: 184.25,
    referencePrice: 165.00,
    status: 'ACTIVE',
    createdAt: new Date('2024-10-08T08:15:00Z'),
    updatedAt: new Date('2024-10-08T08:15:00Z'),
    expiresAt: new Date('2024-10-22T08:15:00Z'),
    notes: 'Premium South Yarra duplex units. Strong rental yields and capital growth potential. Partial exit from initial investment.',
    lockupExpiry: new Date('2025-05-01'),
    fees: {
      listingFee: 85,
      successFee: 4187,
      platformFee: 837,
      transferFee: 50,
      total: 5159
    },
    metadata: {
      unitType: 'Mixed Equity/Debt Units',
      yieldEstimate: 0.125,  // 12.5% yield matching project data
      nextDistributionEstimate: new Date('2024-12-15'),
      riskRating: 'MEDIUM',
      liquidityScore: 68,
      historicalVolatility: 0.18,
      isOwnedListing: true  // Mark this as user's own listing for sell functionality
    }
  }
];

// Sample Offers
export const sampleOffers: Offer[] = [
  {
    id: 'OFFER-001',
    listingId: 'LIST-001',
    buyerId: 'INV-009',
    buyerAlias: 'NewInvestor***',
    sellerId: 'INV-001',
    price: 125.00,
    quantity: 500,
    status: 'PENDING',
    createdAt: new Date('2024-10-06T11:30:00Z'),
    updatedAt: new Date('2024-10-06T11:30:00Z'),
    expiresAt: new Date('2024-10-07T11:30:00Z'),
    fundsHoldRef: 'HOLD-F-001',
    negotiationRound: 1,
    message: 'Interested in half the position at slightly below ask. Quick settlement preferred.',
    compliance: {
      kycVerified: true,
      walletActive: true,
      lockupRespected: true,
      priceInBand: true,
      sufficientFunds: true,
      sanctionsCheck: true,
      riskScore: 25,
      flags: []
    }
  },
  {
    id: 'OFFER-002',
    listingId: 'LIST-002',
    buyerId: 'INV-012',
    buyerAlias: 'DebtSpecialist***',
    sellerId: 'INV-003',
    price: 98.75,
    quantity: 2500,
    status: 'ACCEPTED',
    createdAt: new Date('2024-10-06T09:15:00Z'),
    updatedAt: new Date('2024-10-06T14:20:00Z'),
    expiresAt: new Date('2024-10-07T09:15:00Z'),
    fundsHoldRef: 'HOLD-F-002',
    negotiationRound: 2,
    parentOfferId: 'OFFER-002-PARENT',
    message: 'Accepted counter-offer for half position at reference price.',
    compliance: {
      kycVerified: true,
      walletActive: true,
      lockupRespected: true,
      priceInBand: true,
      sufficientFunds: true,
      sanctionsCheck: true,
      riskScore: 15,
      flags: []
    }
  },
  {
    id: 'OFFER-003',
    listingId: 'LIST-003',
    buyerId: 'INV-006',
    buyerAlias: 'ResidentialFund***',
    sellerId: 'INV-007',
    price: 89.00,
    quantity: 750,
    status: 'REJECTED',
    createdAt: new Date('2024-10-05T15:45:00Z'),
    updatedAt: new Date('2024-10-06T09:10:00Z'),
    expiresAt: new Date('2024-10-06T15:45:00Z'),
    negotiationRound: 1,
    message: 'Full position at small premium to ask.',
    compliance: {
      kycVerified: true,
      walletActive: true,
      lockupRespected: true,
      priceInBand: true,
      sufficientFunds: true,
      sanctionsCheck: true,
      riskScore: 20,
      flags: []
    }
  },
  {
    id: 'OFFER-004',
    listingId: 'LIST-005',  // 25 Hardy St Duplex listing
    buyerId: 'INV-011',
    buyerAlias: 'PremiumProperty***',
    sellerId: 'INV-007',  // Current user (PrivateWealth***)
    price: 165.00,
    quantity: 200,
    status: 'PENDING',
    createdAt: new Date('2024-10-08T14:20:00Z'),
    updatedAt: new Date('2024-10-08T14:20:00Z'),
    expiresAt: new Date('2024-10-09T14:20:00Z'),
    fundsHoldRef: 'HOLD-F-004',
    negotiationRound: 1,
    message: 'Interested in acquiring 200 units of this premium South Yarra duplex development. Willing to negotiate on price.',
    compliance: {
      kycVerified: true,
      walletActive: true,
      lockupRespected: true,
      priceInBand: true,
      sufficientFunds: true,
      sanctionsCheck: true,
      riskScore: 18,
      flags: []
    }
  },
  {
    id: 'OFFER-005',
    listingId: 'LIST-005',  // Another offer for 25 Hardy St Duplex
    buyerId: 'INV-013',
    buyerAlias: 'HighYieldSeeker***',
    sellerId: 'INV-007',
    price: 170.00,
    quantity: 300,
    status: 'PENDING',
    createdAt: new Date('2024-10-09T10:15:00Z'),
    updatedAt: new Date('2024-10-09T10:15:00Z'),
    expiresAt: new Date('2024-10-10T10:15:00Z'),
    fundsHoldRef: 'HOLD-F-005',
    negotiationRound: 1,
    message: 'Attractive 12.5% yield project. Offering above ask for quick settlement on 300 units.',
    compliance: {
      kycVerified: true,
      walletActive: true,
      lockupRespected: true,
      priceInBand: false,  // Above ask price
      sufficientFunds: true,
      sanctionsCheck: true,
      riskScore: 22,
      flags: ['ABOVE_ASK_PRICE']
    }
  }
];

// Sample Completed Trades
export const sampleTrades: Trade[] = [
  {
    id: 'TRADE-001',
    listingId: 'LIST-001-PREV',
    offerId: 'OFFER-001-PREV',
    sellerId: 'INV-002',
    sellerAlias: 'MelbSuper***',
    buyerId: 'INV-008',
    buyerAlias: 'GrowthFund***',
    projectId: 'PROJ-CBD-001',
    price: 123.25,
    quantity: 1500,
    grossAmount: 184875,
    fees: {
      platformFee: 924,
      sellerFee: 924,
      buyerFee: 462,
      transferFee: 50,
      total: 2360,
      feeStructure: {
        platformFeeRate: 0.005,
        sellerFeeRate: 0.005,
        buyerFeeRate: 0.0025,
        minimumFee: 25,
        maximumFee: 5000,
        feeModel: 'PERCENTAGE'
      }
    },
    tax: {
      capitalGainsTax: 2773,
      transactionTax: 185,
      stampDuty: 0,
      withholdingTax: 0,
      total: 2958,
      taxJurisdiction: 'AU'
    },
    netToSeller: 179557,
    netFromBuyer: 187397,
    status: 'SETTLED',
    settledAt: new Date('2024-10-05T16:30:00Z'),
    txRefs: {
      sellerWalletTxId: 'TXN-W-2024-5001',
      buyerWalletTxId: 'TXN-W-2024-5002',
      escrowTxId: 'TXN-E-2024-1234',
      payoutId: 'po_1P9M4K2eZvKYlo2CaD4vF6g9',
      ledgerEntries: ['LE-2024-9001', 'LE-2024-9002', 'LE-2024-9003'],
      blockchainTxHash: '0x2a3b4c5d6e7f8901bcdef2345678901cdef234567890def234567890def234567'
    },
    compliance: {
      reviewed: true,
      reviewedBy: 'ADM-001',
      reviewedAt: new Date('2024-10-05T14:15:00Z'),
      approved: true,
      flags: [],
      riskScore: 18,
      coolingOffExpiry: new Date('2024-10-07T16:30:00Z'),
      reversible: true
    },
    settlement: {
      escrowAccount: 'ESC-LUXIVANA-001',
      clearingTime: new Date('2024-10-05T16:30:00Z'),
      confirmationNumber: 'CONF-2024-MP-001',
      receiptGenerated: true,
      statementsUpdated: true,
      capTableUpdated: true,
      auditTrailComplete: true
    }
  },
  {
    id: 'TRADE-002',
    listingId: 'LIST-002-PREV',
    offerId: 'OFFER-002-PREV',
    sellerId: 'INV-004',
    sellerAlias: 'DebtInvestor***',
    buyerId: 'INV-011',
    buyerAlias: 'FixedIncome***',
    projectId: 'PROJ-DEBT-002',
    price: 99.00,
    quantity: 3000,
    grossAmount: 297000,
    fees: {
      platformFee: 1485,
      sellerFee: 1485,
      buyerFee: 743,
      transferFee: 75,
      total: 3788,
      feeStructure: {
        platformFeeRate: 0.005,
        sellerFeeRate: 0.005,
        buyerFeeRate: 0.0025,
        minimumFee: 25,
        maximumFee: 5000,
        feeModel: 'PERCENTAGE'
      }
    },
    tax: {
      capitalGainsTax: 445,
      transactionTax: 297,
      stampDuty: 0,
      withholdingTax: 0,
      total: 742,
      taxJurisdiction: 'AU'
    },
    netToSeller: 291470,
    netFromBuyer: 300531,
    status: 'SETTLED',
    settledAt: new Date('2024-10-04T10:45:00Z'),
    txRefs: {
      sellerWalletTxId: 'TXN-W-2024-5003',
      buyerWalletTxId: 'TXN-W-2024-5004',
      escrowTxId: 'TXN-E-2024-1235',
      payoutId: 'po_1P9M4L2eZvKYlo2CaD4vF6h0',
      ledgerEntries: ['LE-2024-9004', 'LE-2024-9005', 'LE-2024-9006']
    },
    compliance: {
      reviewed: true,
      reviewedBy: 'ADM-002',
      reviewedAt: new Date('2024-10-04T09:30:00Z'),
      approved: true,
      flags: [],
      riskScore: 12,
      coolingOffExpiry: new Date('2024-10-06T10:45:00Z'),
      reversible: false
    },
    settlement: {
      escrowAccount: 'ESC-LUXIVANA-002',
      clearingTime: new Date('2024-10-04T10:45:00Z'),
      confirmationNumber: 'CONF-2024-MP-002',
      receiptGenerated: true,
      statementsUpdated: true,
      capTableUpdated: true,
      auditTrailComplete: true
    }
  },
  {
    id: 'TRADE-003',
    listingId: 'LIST-005-PREV',
    offerId: 'OFFER-003-PREV',
    sellerId: 'INV-007',
    sellerAlias: 'PrivateWealth***',
    buyerId: 'INV-013',
    buyerAlias: 'PropertySeeker***',
    projectId: 'PROJ-HARDY-004',
    price: 165.00,
    quantity: 300,
    grossAmount: 49500,
    fees: {
      platformFee: 248,
      sellerFee: 248,
      buyerFee: 124,
      transferFee: 25,
      total: 645,
      feeStructure: {
        platformFeeRate: 0.005,
        sellerFeeRate: 0.005,
        buyerFeeRate: 0.0025,
        minimumFee: 25,
        maximumFee: 5000,
        feeModel: 'PERCENTAGE'
      }
    },
    tax: {
      capitalGainsTax: 1485,
      transactionTax: 99,
      stampDuty: 0,
      withholdingTax: 0,
      total: 1584,
      taxJurisdiction: 'AU'
    },
    netToSeller: 47271,
    netFromBuyer: 50269,
    status: 'SETTLED',
    settledAt: new Date('2024-10-03T14:20:00Z'),
    txRefs: {
      sellerWalletTxId: 'TXN-W-2024-5005',
      buyerWalletTxId: 'TXN-W-2024-5006',
      escrowTxId: 'TXN-E-2024-1236',
      payoutId: 'po_1P9M4M2eZvKYlo2CaD4vF6h1',
      ledgerEntries: ['LE-2024-9007', 'LE-2024-9008', 'LE-2024-9009'],
      blockchainTxHash: '0x3c4d5e6f7a8b9012cdef345678901def234567890def234567890def234567890'
    },
    compliance: {
      reviewed: true,
      reviewedBy: 'ADM-001',
      reviewedAt: new Date('2024-10-03T13:45:00Z'),
      approved: true,
      flags: [],
      riskScore: 15,
      coolingOffExpiry: new Date('2024-10-05T14:20:00Z'),
      reversible: true
    },
    settlement: {
      escrowAccount: 'ESC-LUXIVANA-003',
      clearingTime: new Date('2024-10-03T14:20:00Z'),
      confirmationNumber: 'CONF-2024-MP-003',
      receiptGenerated: true,
      statementsUpdated: true,
      capTableUpdated: true,
      auditTrailComplete: true
    }
  }
];

// Sample User Holdings
export const sampleUserHoldings: UserHolding[] = [
  {
    userId: 'INV-001',
    projectId: 'PROJ-CBD-001',
    instrumentType: 'EQUITY',
    totalUnits: 2500,
    availableUnits: 1500,
    lockedUnits: 1000,
    averageCostBasis: 118.75,
    currentMarketValue: 313750,
    unrealizedGainLoss: 17187.50,
    lockupExpiry: new Date('2024-08-15'),
    restrictions: [
      {
        type: 'LOCKUP',
        unitsAffected: 0,
        expiresAt: new Date('2024-08-15'),
        reason: 'Initial lockup period expired',
        releasable: true
      }
    ]
  },
  {
    userId: 'INV-003',
    projectId: 'PROJ-DEBT-002',
    instrumentType: 'DEBT',
    totalUnits: 10000,
    availableUnits: 5000,
    lockedUnits: 5000,
    averageCostBasis: 100.00,
    currentMarketValue: 987500,
    unrealizedGainLoss: -12500,
    restrictions: [
      {
        type: 'COMPLIANCE_HOLD',
        unitsAffected: 5000,
        reason: 'Listed for sale - escrowed pending trade',
        releasable: true
      }
    ]
  },
  {
    userId: 'INV-009',
    projectId: 'PROJ-CBD-001',
    instrumentType: 'EQUITY',
    totalUnits: 0,
    availableUnits: 0,
    lockedUnits: 0,
    averageCostBasis: 0,
    currentMarketValue: 0,
    unrealizedGainLoss: 0,
    restrictions: []
  }
];

// Sample User Profiles
export const sampleUserProfiles: UserMarketplaceProfile[] = [
  {
    userId: 'INV-001',
    alias: 'AusSuper***',
    kycStatus: 'VERIFIED',
    walletStatus: 'ACTIVE',
    tradingEnabled: true,
    complianceScore: 95,
    lastActivity: new Date('2024-10-06T09:30:00Z'),
    holds: [],
    statistics: {
      totalTrades: 12,
      totalVolume: 2850000,
      averageHoldingPeriod: 245,
      successfulTrades: 11,
      cancelledTrades: 1,
      averageTradeSize: 237500,
      favoriteProjects: ['PROJ-CBD-001', 'PROJ-RESI-003'],
      riskProfile: 'MODERATE'
    },
    preferences: {
      autoAcceptEnabled: false,
      maxAutoAcceptAmount: 0,
      notificationSettings: {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: true,
        newListingAlerts: true,
        priceChangeAlerts: true,
        tradeConfirmations: true,
        marketUpdates: false
      },
      defaultListingDuration: 168,
      preferredFeeStructure: 'SPLIT',
      priceTolerancePercent: 2.5
    }
  },
  {
    userId: 'INV-009',
    alias: 'NewInvestor***',
    kycStatus: 'VERIFIED',
    walletStatus: 'ACTIVE',
    tradingEnabled: true,
    complianceScore: 88,
    lastActivity: new Date('2024-10-06T11:30:00Z'),
    holds: [],
    statistics: {
      totalTrades: 0,
      totalVolume: 0,
      averageHoldingPeriod: 0,
      successfulTrades: 0,
      cancelledTrades: 0,
      averageTradeSize: 0,
      favoriteProjects: [],
      riskProfile: 'CONSERVATIVE'
    },
    preferences: {
      autoAcceptEnabled: false,
      maxAutoAcceptAmount: 100000,
      notificationSettings: {
        emailEnabled: true,
        smsEnabled: true,
        pushEnabled: true,
        newListingAlerts: true,
        priceChangeAlerts: true,
        tradeConfirmations: true,
        marketUpdates: true
      },
      defaultListingDuration: 72,
      preferredFeeStructure: 'BUYER_PAYS',
      priceTolerancePercent: 5.0
    }
  }
];

// Sample Compliance Holds
export const sampleComplianceHolds: ComplianceHold[] = [
  {
    id: 'HOLD-C-001',
    userId: 'INV-010',
    reason: 'Pending AML investigation - large cash deposits',
    holdType: 'USER_FREEZE',
    status: 'ACTIVE',
    placedBy: 'ADM-001',
    placedAt: new Date('2024-10-01T14:30:00Z'),
    expiresAt: new Date('2024-10-15T14:30:00Z'),
    metadata: {
      investigationId: 'AML-2024-045',
      severity: 'HIGH',
      estimatedResolution: '2024-10-12'
    }
  },
  {
    id: 'HOLD-C-002',
    instrumentId: 'PROJ-INDUSTRIAL-005',
    reason: 'Regulatory review - project compliance audit',
    holdType: 'PROJECT_FREEZE',
    status: 'ACTIVE',
    placedBy: 'ADM-002',
    placedAt: new Date('2024-09-28T10:00:00Z'),
    expiresAt: new Date('2024-10-28T10:00:00Z'),
    metadata: {
      auditId: 'AUDIT-2024-012',
      regulator: 'ASIC',
      expectedClearance: '2024-10-20'
    }
  }
];

// Sample Marketplace Stats
export const sampleMarketplaceStats: MarketplaceStats = {
  totalListings: 47,
  activeListings: 34,
  totalVolume: 15750000,
  averagePrice: 108.45,
  averageDiscount: 0.025,
  averagePremium: 0.018,
  totalTrades: 156,
  averageTimeToTrade: 72,
  liquidityIndex: 68,
  priceVolatility: 0.14,
  marketStats: [
    {
      projectId: 'PROJ-CBD-001',
      projectName: 'Melbourne CBD Development',
      listingCount: 8,
      averagePrice: 125.75,
      lastTradePrice: 123.25,
      volume24h: 875000,
      volume7d: 2450000,
      volume30d: 8750000,
      priceChange24h: 2.25,
      priceChange7d: -1.50,
      bid: 124.00,
      ask: 127.00,
      spread: 2.42,
      liquidityScore: 78
    },
    {
      projectId: 'PROJ-DEBT-002',
      projectName: 'Sydney Debt Fund',
      listingCount: 12,
      averagePrice: 98.95,
      lastTradePrice: 99.00,
      volume24h: 450000,
      volume7d: 1275000,
      volume30d: 4250000,
      priceChange24h: -0.25,
      priceChange7d: 0.75,
      bid: 98.50,
      ask: 99.50,
      spread: 1.01,
      liquidityScore: 65
    },
    {
      projectId: 'PROJ-RESI-003',
      projectName: 'Brisbane Residential Portfolio',
      listingCount: 6,
      averagePrice: 87.80,
      lastTradePrice: 86.50,
      volume24h: 320000,
      volume7d: 890000,
      volume30d: 2100000,
      priceChange24h: 1.25,
      priceChange7d: 3.50,
      bid: 87.00,
      ask: 88.75,
      spread: 2.01,
      liquidityScore: 82
    }
  ]
};

// Sample Marketplace Activity
export const sampleMarketplaceActivity: MarketplaceActivity = {
  listings: [
    {
      id: 'ACT-L-001',
      type: 'LISTING_CREATED',
      timestamp: new Date('2024-10-06T09:30:00Z'),
      projectId: 'PROJ-CBD-001',
      projectName: 'Melbourne CBD Development',
      userAlias: 'AusSuper***',
      price: 127.00,
      quantity: 1000,
      description: '1,000 units listed at $127.00'
    },
    {
      id: 'ACT-L-002',
      type: 'LISTING_UPDATED',
      timestamp: new Date('2024-10-06T10:22:00Z'),
      projectId: 'PROJ-DEBT-002',
      projectName: 'Sydney Debt Fund',
      userAlias: 'PropTrust***',
      price: 99.50,
      quantity: 5000,
      description: 'Price updated to $99.50'
    }
  ],
  offers: [
    {
      id: 'ACT-O-001',
      type: 'OFFER_MADE',
      timestamp: new Date('2024-10-06T11:30:00Z'),
      projectId: 'PROJ-CBD-001',
      projectName: 'Melbourne CBD Development',
      userAlias: 'NewInvestor***',
      price: 125.00,
      quantity: 500,
      description: 'Offer for 500 units at $125.00'
    },
    {
      id: 'ACT-O-002',
      type: 'OFFER_ACCEPTED',
      timestamp: new Date('2024-10-06T14:20:00Z'),
      projectId: 'PROJ-DEBT-002',
      projectName: 'Sydney Debt Fund',
      userAlias: 'DebtSpecialist***',
      price: 98.75,
      quantity: 2500,
      description: 'Offer accepted for 2,500 units at $98.75'
    }
  ],
  trades: [
    {
      id: 'ACT-T-001',
      type: 'TRADE_SETTLED',
      timestamp: new Date('2024-10-05T16:30:00Z'),
      projectId: 'PROJ-CBD-001',
      projectName: 'Melbourne CBD Development',
      userAlias: 'GrowthFund***',
      price: 123.25,
      quantity: 1500,
      description: 'Trade settled: 1,500 units at $123.25'
    }
  ]
};

// Sample Alerts
export const sampleMarketplaceAlerts: MarketplaceAlert[] = [
  {
    id: 'ALERT-MP-001',
    type: 'PRICE_CHANGE',
    severity: 'INFO',
    projectId: 'PROJ-CBD-001',
    projectName: 'Melbourne CBD Development',
    message: 'Price increased 1.8% in last 24 hours',
    createdAt: new Date('2024-10-06T08:00:00Z')
  },
  {
    id: 'ALERT-MP-002',
    type: 'NEW_LISTING',
    severity: 'INFO',
    projectId: 'PROJ-DEBT-002',
    projectName: 'Sydney Debt Fund',
    message: 'New listing: 5,000 units at $99.50',
    createdAt: new Date('2024-10-05T14:15:00Z')
  },
  {
    id: 'ALERT-MP-003',
    type: 'COMPLIANCE_ISSUE',
    severity: 'WARNING',
    projectId: 'PROJ-INDUSTRIAL-005',
    projectName: 'Adelaide Industrial Complex',
    message: 'Trading suspended pending regulatory review',
    actionRequired: 'Contact compliance team for updates',
    createdAt: new Date('2024-09-28T10:00:00Z')
  },
  {
    id: 'ALERT-MP-004',
    type: 'TRADE_OPPORTUNITY',
    severity: 'INFO',
    projectId: 'PROJ-RESI-003',
    projectName: 'Brisbane Residential Portfolio',
    message: 'Large block available at 2.5% discount to NAV',
    createdAt: new Date('2024-10-04T11:45:00Z')
  }
];

// Combined Dashboard Data
export const sampleMarketplaceDashboardData: MarketplaceDashboardData = {
  overview: sampleMarketplaceStats,
  recentActivity: sampleMarketplaceActivity,
  topProjects: sampleMarketplaceStats.marketStats,
  userProfile: sampleUserProfiles[0],
  userHoldings: sampleUserHoldings.filter(h => h.userId === 'INV-001'),
  alerts: sampleMarketplaceAlerts,
  priceReferences: samplePriceReferences
};

// Utility functions for marketplace calculations
export const calculatePriceBand = (referencePrice: number, bandPercent: number = 0.10) => {
  return {
    minPrice: referencePrice * (1 - bandPercent),
    maxPrice: referencePrice * (1 + bandPercent),
    bandPercent
  };
};

export const calculateTradeFees = (
  grossAmount: number,
  feeStructure: { platformFeeRate: number; sellerFeeRate: number; buyerFeeRate: number; minimumFee: number; maximumFee: number }
) => {
  const platformFee = Math.min(Math.max(grossAmount * feeStructure.platformFeeRate, feeStructure.minimumFee), feeStructure.maximumFee);
  const sellerFee = Math.min(Math.max(grossAmount * feeStructure.sellerFeeRate, feeStructure.minimumFee), feeStructure.maximumFee);
  const buyerFee = Math.min(Math.max(grossAmount * feeStructure.buyerFeeRate, feeStructure.minimumFee), feeStructure.maximumFee);
  const transferFee = grossAmount > 100000 ? 50 : 25;

  return {
    platformFee,
    sellerFee,
    buyerFee,
    transferFee,
    total: platformFee + sellerFee + buyerFee + transferFee
  };
};

export const calculateCapitalGainsTax = (
  salePrice: number,
  costBasis: number,
  holdingPeriodDays: number,
  taxJurisdiction: string = 'AU'
) => {
  const gain = salePrice - costBasis;
  if (gain <= 0) return 0;

  // Australian CGT: 50% discount for holdings > 12 months
  if (taxJurisdiction === 'AU') {
    const discount = holdingPeriodDays > 365 ? 0.5 : 0;
    const taxableGain = gain * (1 - discount);
    return taxableGain * 0.15; // Assuming 15% rate for simplicity
  }

  return gain * 0.20; // Default 20% rate
};

export const calculateLiquidityScore = (
  volume30d: number,
  averagePrice: number,
  listingCount: number,
  spread: number
) => {
  const volumeScore = Math.min((volume30d / 1000000) * 25, 40); // Max 40 points for volume
  const listingScore = Math.min(listingCount * 3, 30); // Max 30 points for listings
  const spreadScore = Math.max(30 - (spread * 10), 0); // Max 30 points for tight spreads

  return Math.round(volumeScore + listingScore + spreadScore);
};

export const isWithinLockup = (lockupExpiry?: Date): boolean => {
  if (!lockupExpiry) return false;
  return new Date() < lockupExpiry;
};

export const validatePriceInBand = (
  price: number,
  referencePrice: number,
  bandPercent: number = 0.10
): boolean => {
  const band = calculatePriceBand(referencePrice, bandPercent);
  return price >= band.minPrice && price <= band.maxPrice;
};

export const calculateMarketImpact = (
  tradeSize: number,
  averageDailyVolume: number
): { impactPercent: number; category: 'LOW' | 'MEDIUM' | 'HIGH' } => {
  const impactRatio = tradeSize / averageDailyVolume;
  const impactPercent = impactRatio * 0.05; // Simplified impact model

  let category: 'LOW' | 'MEDIUM' | 'HIGH';
  if (impactPercent < 0.01) category = 'LOW';
  else if (impactPercent < 0.05) category = 'MEDIUM';
  else category = 'HIGH';

  return { impactPercent, category };
};