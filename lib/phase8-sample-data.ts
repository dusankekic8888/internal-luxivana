// Phase 8: End of Investment - Sample Data
// Comprehensive exit scenarios with realistic calculations and timelines

import type {
  ExitRequest,
  ExitType,
  ExitStatus,
  ClosingStatement,
  SettlementBatch,
  ExitAnalytics,
  FinalStatement,
  ExitDashboardData,
  PaybackRecord,
  TokenAction,
  ExitAlert,
  ExitTimelineItem
} from './phase8-types';

// Sample Exit Requests
export const sampleExitRequests: ExitRequest[] = [
  {
    id: 'EXIT-001',
    projectId: 'PROJ-CBD-001',
    developerId: 'DEV-001',
    type: 'SALE',
    status: 'EXECUTED',
    submittedAt: new Date('2024-08-15'),
    timeline: {
      proposedClosingDate: new Date('2024-10-30'),
      dueDiligenceDeadline: new Date('2024-09-15'),
      contractExecutionDate: new Date('2024-09-20'),
      estimatedFundingDate: new Date('2024-10-25'),
      actualClosingDate: new Date('2024-10-28')
    },
    counterparties: [
      {
        id: 'CP-001',
        name: 'Meridian Property Group',
        type: 'BUYER',
        contact: {
          email: 'acquisitions@meridianpg.com',
          phone: '+61-2-9876-5432',
          address: {
            street: '123 Collins Street',
            city: 'Melbourne',
            state: 'VIC',
            zipCode: '3000',
            country: 'Australia'
          },
          taxId: 'ABN 12 345 678 901'
        },
        kycStatus: 'VERIFIED',
        documents: ['buyer-entity-docs.pdf', 'financial-capacity.pdf']
      },
      {
        id: 'CP-002',
        name: 'Elite Commercial Brokers',
        type: 'BROKER',
        contact: {
          email: 'transactions@elitecommercial.com.au',
          phone: '+61-2-9555-0123'
        },
        kycStatus: 'VERIFIED',
        documents: ['broker-agreement.pdf']
      }
    ],
    documents: [
      {
        id: 'DOC-001',
        type: 'PSA',
        name: 'Purchase & Sale Agreement - Melbourne CBD Development',
        url: '/documents/exit/CBD-001/psa-final.pdf',
        uploadedAt: new Date('2024-08-20'),
        uploadedBy: 'DEV-001',
        version: 3,
        required: true,
        approved: true,
        approvedBy: 'ADM-001',
        approvedAt: new Date('2024-08-25')
      },
      {
        id: 'DOC-002',
        type: 'CLOSING_STATEMENT_DRAFT',
        name: 'HUD-1 Settlement Statement',
        url: '/documents/exit/CBD-001/closing-statement.pdf',
        uploadedAt: new Date('2024-10-20'),
        uploadedBy: 'ESCROW-001',
        version: 2,
        required: true,
        approved: true,
        approvedBy: 'FIN-001',
        approvedAt: new Date('2024-10-22')
      }
    ],
    rfis: [
      {
        id: 'RFI-001',
        exitRequestId: 'EXIT-001',
        issuedBy: 'ADM-001',
        issuedAt: new Date('2024-08-22'),
        dueDate: new Date('2024-08-26'),
        category: 'DOCUMENTATION',
        priority: 'HIGH',
        title: 'Buyer Financial Verification',
        description: 'Please provide updated buyer financial statements and proof of funds',
        checklist: [
          {
            id: 'CHK-001',
            description: 'Audited financial statements (last 2 years)',
            required: true,
            completed: true,
            notes: 'CPA certified statements provided'
          },
          {
            id: 'CHK-002',
            description: 'Bank letter confirming available funds',
            required: true,
            completed: true,
            notes: 'ANZ Bank confirmation letter received'
          }
        ],
        status: 'RESOLVED',
        responses: [
          {
            id: 'RESP-001',
            respondedBy: 'DEV-001',
            respondedAt: new Date('2024-08-24'),
            itemId: 'CHK-001',
            response: 'Financial statements attached - Ernst & Young audited',
            documents: ['buyer-financials-2023.pdf', 'buyer-financials-2022.pdf']
          }
        ]
      }
    ],
    reviewedBy: 'ADM-001',
    reviewedAt: new Date('2024-08-28'),
    notes: 'Premium sale price achieved - 15% above appraisal'
  },
  {
    id: 'EXIT-002',
    projectId: 'PROJ-DEBT-002',
    developerId: 'DEV-002',
    type: 'REFI',
    status: 'UNDER_REVIEW',
    submittedAt: new Date('2024-09-01'),
    timeline: {
      proposedClosingDate: new Date('2024-11-15'),
      dueDiligenceDeadline: new Date('2024-10-01'),
      contractExecutionDate: new Date('2024-10-15'),
      estimatedFundingDate: new Date('2024-11-10')
    },
    counterparties: [
      {
        id: 'CP-003',
        name: 'Commonwealth Bank of Australia',
        type: 'LENDER',
        contact: {
          email: 'commercial.lending@cba.com.au',
          phone: '+61-2-9999-1234'
        },
        kycStatus: 'VERIFIED',
        documents: ['lender-commitment.pdf']
      }
    ],
    documents: [
      {
        id: 'DOC-003',
        type: 'LOAN_TERM_SHEET',
        name: 'CBA Term Sheet - Refinancing',
        url: '/documents/exit/DEBT-002/term-sheet.pdf',
        uploadedAt: new Date('2024-09-05'),
        uploadedBy: 'DEV-002',
        version: 1,
        required: true,
        approved: false
      }
    ],
    rfis: [
      {
        id: 'RFI-002',
        exitRequestId: 'EXIT-002',
        issuedBy: 'FIN-001',
        issuedAt: new Date('2024-09-10'),
        dueDate: new Date('2024-09-17'),
        category: 'FINANCIAL',
        priority: 'MEDIUM',
        title: 'Updated Property Appraisal',
        description: 'Current appraisal is 8 months old, need recent valuation for refi',
        checklist: [
          {
            id: 'CHK-003',
            description: 'MAI appraisal dated within 90 days',
            required: true,
            completed: false
          }
        ],
        status: 'OPEN',
        responses: []
      }
    ],
    notes: 'Seeking to reduce interest rate from 6.5% to 4.8%'
  },
  {
    id: 'EXIT-003',
    projectId: 'PROJ-RESI-003',
    developerId: 'DEV-003',
    type: 'BUYBACK',
    status: 'APPROVED',
    submittedAt: new Date('2024-09-20'),
    timeline: {
      proposedClosingDate: new Date('2024-10-31'),
      actualClosingDate: new Date('2024-10-31')
    },
    counterparties: [],
    documents: [
      {
        id: 'DOC-004',
        type: 'NAV_REPORT',
        name: 'Independent NAV Assessment',
        url: '/documents/exit/RESI-003/nav-report.pdf',
        uploadedAt: new Date('2024-09-22'),
        uploadedBy: 'DEV-003',
        version: 1,
        required: true,
        approved: true,
        approvedBy: 'ADM-001',
        approvedAt: new Date('2024-09-25')
      }
    ],
    rfis: [],
    reviewedBy: 'ADM-001',
    reviewedAt: new Date('2024-09-26'),
    notes: 'Developer exercising contractual buyback option at 110% of NAV'
  }
];

// Sample Closing Statements
export const sampleClosingStatements: ClosingStatement[] = [
  {
    id: 'CLOSING-001',
    projectId: 'PROJ-CBD-001',
    version: 2,
    createdAt: new Date('2024-10-22'),
    createdBy: 'FIN-001',
    approved: true,
    approvedBy: 'ADM-001',
    approvedAt: new Date('2024-10-24'),
    components: {
      grossProceeds: 28500000,
      closingCosts: [
        {
          id: 'COST-001',
          category: 'BROKERAGE',
          description: 'Sales Commission - Elite Commercial',
          amount: 570000,
          vendor: 'Elite Commercial Brokers',
          invoiceNumber: 'ECB-2024-1145',
          approved: true
        },
        {
          id: 'COST-002',
          category: 'LEGAL',
          description: 'Legal Fees - Transaction Counsel',
          amount: 85000,
          vendor: 'Maddocks Lawyers',
          invoiceNumber: 'MAD-2024-8834',
          approved: true
        },
        {
          id: 'COST-003',
          category: 'TAXES',
          description: 'Stamp Duty & Transfer Taxes',
          amount: 285000,
          approved: true
        },
        {
          id: 'COST-004',
          category: 'TITLE',
          description: 'Title Insurance & Escrow',
          amount: 45000,
          vendor: 'First American Title',
          approved: true
        }
      ],
      debtPayoffs: [
        {
          id: 'DEBT-001',
          lenderName: 'Westpac Banking Corporation',
          principalBalance: 15200000,
          accruedInterest: 127000,
          prepaymentPenalty: 76000,
          fees: 15000,
          totalPayoff: 15418000,
          payoffDate: new Date('2024-10-28'),
          confirmationNumber: 'WBC-PPO-447821'
        }
      ],
      reserveAdjustments: [
        {
          id: 'RES-001',
          type: 'RELEASE',
          category: 'Capital Reserve',
          amount: 450000,
          description: 'Capital improvement reserve release'
        },
        {
          id: 'RES-002',
          type: 'HOLDBACK',
          category: 'Warranty Reserve',
          amount: -150000,
          description: '12-month warranty holdback',
          releaseConditions: ['No warranty claims', 'Lien waiver certificates']
        }
      ],
      luxivanaPayback: {
        platformFees: 285000,
        managementFees: 142000,
        marketingAdvances: 67000,
        penalties: 0,
        otherCharges: 28000,
        total: 522000,
        method: 'NET_OFF',
        settledAt: new Date('2024-10-28')
      },
      totalCosts: 16970000,
      netProceeds: 11530000
    },
    netDistributableProceeds: 11530000,
    allocations: [
      {
        investorId: 'INV-001',
        investorName: 'Australian Super Fund',
        investorType: 'EQUITY',
        originalInvestment: 2500000,
        accruedReturns: 312500,
        waterfallAllocation: {
          preferenceReturn: 312500,
          catchUp: 125000,
          carry: 0,
          promote: 0,
          total: 437500
        },
        grossDistribution: 2937500,
        fees: 29375,
        taxWithholding: 0,
        netDistribution: 2908125,
        finalIRR: 0.142,
        finalMultiple: 1.175
      },
      {
        investorId: 'INV-002',
        investorName: 'Melbourne Property Trust',
        investorType: 'EQUITY',
        originalInvestment: 3500000,
        accruedReturns: 437500,
        waterfallAllocation: {
          preferenceReturn: 437500,
          catchUp: 175000,
          carry: 245000,
          promote: 61250,
          total: 918750
        },
        grossDistribution: 4418750,
        fees: 44188,
        taxWithholding: 0,
        netDistribution: 4374562,
        finalIRR: 0.158,
        finalMultiple: 1.262
      },
      {
        investorId: 'DEV-001',
        investorName: 'Pinnacle Development Group',
        investorType: 'EQUITY',
        originalInvestment: 1500000,
        accruedReturns: 187500,
        waterfallAllocation: {
          preferenceReturn: 187500,
          catchUp: 75000,
          carry: 613750,
          promote: 153438,
          total: 1029688
        },
        grossDistribution: 2529688,
        fees: 0, // Developer fees waived
        taxWithholding: 0,
        netDistribution: 2529688,
        finalIRR: 0.247,
        finalMultiple: 1.686
      }
    ],
    currency: 'AUD',
    notes: 'Successful exit with strong returns above projections'
  }
];

// Sample Settlement Batches
export const sampleSettlementBatches: SettlementBatch[] = [
  {
    id: 'SETTLE-001',
    projectId: 'PROJ-CBD-001',
    exitRequestId: 'EXIT-001',
    type: 'EXIT',
    status: 'COMPLETED',
    createdAt: new Date('2024-10-28'),
    executedAt: new Date('2024-10-28'),
    executedBy: 'FIN-001',
    totalGross: 11530000,
    totalFees: 73563,
    totalTax: 0,
    totalNet: 11456437,
    currency: 'AUD',
    items: [
      {
        id: 'ITEM-001',
        batchId: 'SETTLE-001',
        recipientId: 'INV-001',
        recipientName: 'Australian Super Fund',
        recipientType: 'INVESTOR',
        amountGross: 2937500,
        fees: 29375,
        taxWithheld: 0,
        amountNet: 2908125,
        walletTransactionId: 'TXN-W-2024-4471',
        payoutId: 'po_1P8K2H2eZvKYlo2CaB3vD4f5',
        status: 'PAID',
        memo: 'Final distribution - Melbourne CBD Development exit'
      },
      {
        id: 'ITEM-002',
        batchId: 'SETTLE-001',
        recipientId: 'INV-002',
        recipientName: 'Melbourne Property Trust',
        recipientType: 'INVESTOR',
        amountGross: 4418750,
        fees: 44188,
        taxWithheld: 0,
        amountNet: 4374562,
        walletTransactionId: 'TXN-W-2024-4472',
        payoutId: 'po_1P8K2I2eZvKYlo2CaB3vD4f6',
        status: 'PAID',
        memo: 'Final distribution - Melbourne CBD Development exit'
      },
      {
        id: 'ITEM-003',
        batchId: 'SETTLE-001',
        recipientId: 'DEV-001',
        recipientName: 'Pinnacle Development Group',
        recipientType: 'DEVELOPER',
        amountGross: 2529688,
        fees: 0,
        taxWithheld: 0,
        amountNet: 2529688,
        walletTransactionId: 'TXN-W-2024-4473',
        payoutId: 'po_1P8K2J2eZvKYlo2CaB3vD4f7',
        status: 'PAID',
        memo: 'Developer share - Melbourne CBD Development exit'
      },
      {
        id: 'ITEM-004',
        batchId: 'SETTLE-001',
        recipientId: 'LUXIVANA',
        recipientName: 'Luxivana Platform',
        recipientType: 'LUXIVANA',
        amountGross: 522000,
        fees: 0,
        taxWithheld: 0,
        amountNet: 522000,
        walletTransactionId: 'TXN-W-2024-4474',
        status: 'CREDITED',
        memo: 'Platform fees and advances recovery'
      }
    ],
    payouts: [
      {
        id: 'PAYOUT-001',
        settledItemId: 'ITEM-001',
        stripePayoutId: 'po_1P8K2H2eZvKYlo2CaB3vD4f5',
        amount: 2908125,
        currency: 'AUD',
        status: 'paid',
        arrivalDate: new Date('2024-10-30')
      },
      {
        id: 'PAYOUT-002',
        settledItemId: 'ITEM-002',
        stripePayoutId: 'po_1P8K2I2eZvKYlo2CaB3vD4f6',
        amount: 4374562,
        currency: 'AUD',
        status: 'paid',
        arrivalDate: new Date('2024-10-30')
      },
      {
        id: 'PAYOUT-003',
        settledItemId: 'ITEM-003',
        stripePayoutId: 'po_1P8K2J2eZvKYlo2CaB3vD4f7',
        amount: 2529688,
        currency: 'AUD',
        status: 'paid',
        arrivalDate: new Date('2024-10-30')
      }
    ],
    ledgerEntries: ['LE-2024-8841', 'LE-2024-8842', 'LE-2024-8843'],
    notes: 'Complete exit settlement executed successfully'
  }
];

// Sample Payback Records
export const samplePaybackRecords: PaybackRecord[] = [
  {
    id: 'PAYBACK-001',
    projectId: 'PROJ-CBD-001',
    exitRequestId: 'EXIT-001',
    amount: 522000,
    method: 'NET_OFF',
    settledAt: new Date('2024-10-28'),
    settledBy: 'FIN-001',
    description: 'Platform fees, management fees, and marketing advances'
  },
  {
    id: 'PAYBACK-002',
    projectId: 'PROJ-RESI-003',
    exitRequestId: 'EXIT-003',
    amount: 125000,
    method: 'PAY_IN',
    stripeRef: 'pi_1P9L3K2eZvKYlo2CaC4wE5g8',
    settledAt: new Date('2024-10-31'),
    settledBy: 'DEV-003',
    description: 'Outstanding management fees for buyback transaction'
  }
];

// Sample Token Actions
export const sampleTokenActions: TokenAction[] = [
  {
    id: 'TOKEN-001',
    projectId: 'PROJ-CBD-001',
    action: 'BURN',
    executedAt: new Date('2024-10-29'),
    executedBy: 'SYS-001',
    affectedTokens: 750000,
    transactionRef: 'TXN-BURN-2024-115',
    blockchainTxHash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
    notes: 'Token burn following successful project exit'
  },
  {
    id: 'TOKEN-002',
    projectId: 'PROJ-RESI-003',
    action: 'CLOSE',
    executedAt: new Date('2024-10-31'),
    executedBy: 'ADM-001',
    affectedTokens: 250000,
    notes: 'Position closure for developer buyback'
  }
];

// Sample Final Statements
export const sampleFinalStatements: FinalStatement[] = [
  {
    id: 'STMT-FINAL-001',
    projectId: 'PROJ-CBD-001',
    investorId: 'INV-001',
    generatedAt: new Date('2024-10-30'),
    periodStart: new Date('2023-03-15'),
    periodEnd: new Date('2024-10-28'),
    investmentSummary: {
      originalCommitment: 2500000,
      totalFunded: 2500000,
      averageOwnership: 25.5,
      investmentPeriod: 593,
      projectType: 'Commercial Office Development',
      projectLocation: 'Melbourne CBD, Australia'
    },
    returnSummary: {
      totalDistributions: 2908125,
      capitalReturned: 2500000,
      incomeDistributions: 95625,
      finalDistribution: 2908125,
      grossIRR: 0.142,
      netIRR: 0.138,
      totalMultiple: 1.163,
      annualizedReturn: 0.095
    },
    distributionHistory: [
      {
        date: new Date('2023-09-30'),
        type: 'RENTAL',
        amount: 31250,
        description: 'Q3 2023 Rental Income Distribution',
        cumulativeTotal: 31250
      },
      {
        date: new Date('2023-12-31'),
        type: 'RENTAL',
        amount: 32500,
        description: 'Q4 2023 Rental Income Distribution',
        cumulativeTotal: 63750
      },
      {
        date: new Date('2024-03-31'),
        type: 'RENTAL',
        amount: 31875,
        description: 'Q1 2024 Rental Income Distribution',
        cumulativeTotal: 95625
      },
      {
        date: new Date('2024-10-28'),
        type: 'EXIT',
        amount: 2908125,
        description: 'Final Exit Distribution - Property Sale',
        cumulativeTotal: 3003750
      }
    ],
    taxInformation: {
      taxYear: 2024,
      k1Generated: true,
      k1DocumentId: 'K1-2024-INV-001-CBD-001',
      taxableIncome: 95625,
      capitalGains: 312500,
      depreciation: 62500,
      withholdingTax: 0
    },
    performanceMetrics: {
      riskAdjustedReturn: 0.124,
      volatility: 0.085,
      sharpeRatio: 1.45,
      maxDrawdown: 0.0,
      timeToBreakeven: 287
    },
    documents: [
      {
        id: 'DOC-K1-001',
        type: 'K1',
        name: 'Schedule K-1 2024 - Melbourne CBD Development',
        url: '/documents/tax/K1-2024-INV-001-CBD-001.pdf',
        generatedAt: new Date('2024-10-30')
      },
      {
        id: 'DOC-FINAL-001',
        type: 'FINAL_STATEMENT',
        name: 'Final Investment Statement - Melbourne CBD Development',
        url: '/documents/statements/FINAL-STMT-INV-001-CBD-001.pdf',
        generatedAt: new Date('2024-10-30')
      }
    ]
  }
];

// Sample Analytics
export const sampleExitAnalytics: ExitAnalytics = {
  totalExits: 28,
  totalVolume: 247500000,
  averageIRR: 0.125,
  averageMultiple: 1.18,
  exitsByType: {
    'SALE': 18,
    'REFI': 6,
    'BUYBACK': 3,
    'PARTIAL': 1
  },
  exitsByStatus: {
    'REQUESTED': 2,
    'UNDER_REVIEW': 4,
    'APPROVED': 1,
    'REJECTED': 3,
    'EXECUTED': 18,
    'CLOSED': 18
  },
  averageTimeToClose: 127,
  performanceMetrics: {
    projectedVsActualReturns: 0.08, // 8% outperformance
    onTimeClosingRate: 0.78, // 78% on-time
    averageClosingCosts: 0.045, // 4.5% of gross proceeds
    investorSatisfactionScore: 4.3,
    repeatInvestorRate: 0.82 // 82% repeat rate
  }
};

// Sample Timeline Items
export const sampleTimelineItems: ExitTimelineItem[] = [
  {
    id: 'TL-001',
    projectId: 'PROJ-DEBT-002',
    projectName: 'Sydney Debt Fund',
    milestone: 'Updated Appraisal Due',
    dueDate: new Date('2024-09-17'),
    status: 'AT_RISK',
    owner: 'DEV-002',
    priority: 'HIGH'
  },
  {
    id: 'TL-002',
    projectId: 'PROJ-RESI-003',
    projectName: 'Brisbane Residential',
    milestone: 'Buyback Settlement',
    dueDate: new Date('2024-10-31'),
    status: 'ON_TRACK',
    owner: 'FIN-001',
    priority: 'MEDIUM'
  },
  {
    id: 'TL-003',
    projectId: 'PROJ-MIXED-004',
    projectName: 'Perth Mixed Use',
    milestone: 'Final Due Diligence',
    dueDate: new Date('2024-11-05'),
    status: 'ON_TRACK',
    owner: 'ADM-001',
    priority: 'MEDIUM'
  }
];

// Sample Alerts
export const sampleExitAlerts: ExitAlert[] = [
  {
    id: 'ALERT-001',
    type: 'DOCUMENT_MISSING',
    severity: 'WARNING',
    projectId: 'PROJ-DEBT-002',
    projectName: 'Sydney Debt Fund',
    message: 'Updated property appraisal required for refinancing approval',
    actionRequired: 'Order new MAI appraisal within 90 days',
    assignedTo: 'DEV-002',
    createdAt: new Date('2024-09-10')
  },
  {
    id: 'ALERT-002',
    type: 'APPROVAL_OVERDUE',
    severity: 'ERROR',
    projectId: 'PROJ-INDUSTRIAL-005',
    projectName: 'Adelaide Industrial',
    message: 'Exit request approval overdue by 5 business days',
    actionRequired: 'Expedite admin review and approval decision',
    assignedTo: 'ADM-001',
    createdAt: new Date('2024-09-25')
  },
  {
    id: 'ALERT-003',
    type: 'CLOSING_DELAYED',
    severity: 'WARNING',
    projectId: 'PROJ-RETAIL-006',
    projectName: 'Gold Coast Retail',
    message: 'Buyer financing contingency expires in 3 days',
    actionRequired: 'Follow up with buyer on loan approval status',
    assignedTo: 'DEV-003',
    createdAt: new Date('2024-10-01')
  }
];

// Combined Dashboard Data
export const sampleExitDashboardData: ExitDashboardData = {
  activeExits: sampleExitRequests.filter(req => 
    ['REQUESTED', 'UNDER_REVIEW', 'APPROVED'].includes(req.status)
  ),
  recentClosings: sampleExitRequests.filter(req => 
    req.status === 'EXECUTED' && 
    req.timeline.actualClosingDate && 
    req.timeline.actualClosingDate > new Date('2024-09-01')
  ),
  pendingApprovals: sampleExitRequests.filter(req => 
    req.status === 'UNDER_REVIEW'
  ),
  analytics: sampleExitAnalytics,
  timeline: sampleTimelineItems,
  alerts: sampleExitAlerts
};

// Utility functions for calculations
export const calculateNetDistributableProceeds = (
  grossProceeds: number,
  closingCosts: number,
  debtPayoffs: number,
  luxivanaPayback: number,
  reserveAdjustments: number = 0
): number => {
  return grossProceeds - closingCosts - debtPayoffs - luxivanaPayback + reserveAdjustments;
};

export const calculateWaterfallDistribution = (
  netProceeds: number,
  totalInvestment: number,
  preferenceRate: number = 0.08,
  catchUpRate: number = 0.20,
  carryRate: number = 0.20
) => {
  const preferenceAmount = totalInvestment * preferenceRate;
  const catchUpAmount = preferenceAmount * catchUpRate;
  
  let remaining = netProceeds;
  let preference = Math.min(remaining, preferenceAmount);
  remaining -= preference;
  
  let catchUp = Math.min(remaining, catchUpAmount);
  remaining -= catchUp;
  
  let investorCarry = remaining * (1 - carryRate);
  let sponsorCarry = remaining * carryRate;
  
  return {
    preference,
    catchUp,
    investorCarry,
    sponsorCarry,
    totalInvestor: preference + catchUp + investorCarry,
    totalSponsor: sponsorCarry
  };
};

export const calculateIRR = (
  initialInvestment: number,
  finalValue: number,
  periodDays: number
): number => {
  const periodYears = periodDays / 365.25;
  return Math.pow(finalValue / initialInvestment, 1 / periodYears) - 1;
};

export const calculateMultiple = (
  totalDistributions: number,
  initialInvestment: number
): number => {
  return totalDistributions / initialInvestment;
};