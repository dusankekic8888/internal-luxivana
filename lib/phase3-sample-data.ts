import type { 
  Investment, 
  InvestorCommitment, 
  InvestmentIntent, 
  PaymentRecord, 
  LedgerEntry, 
  AuditLog,
  ComplianceCheck,
  InvestmentInvitation
} from './investment-types'
import { FeeConfigurationService } from './fee-config'

// Get dynamic profit sharing structure
const getProfitSharingStructure = () => FeeConfigurationService.getProfitSharingStructure()

// Phase 3 Sample Investments with comprehensive data
export const sampleInvestments: Investment[] = [
  {
    id: "inv-001",
    projectId: "proj-001",
    type: "equity",
    title: "Melbourne CBD Premium Mixed-Use Development",
    description: "A prestigious mixed-use development in Melbourne's CBD featuring 120 luxury apartments, 15,000 sqm of premium office space, and ground-floor retail. Located in the heart of the financial district with excellent transport connectivity.",
    location: {
      address: "123 Collins Street",
      city: "Melbourne",
      state: "VIC",
      country: "Australia"
    },
    
    // Financial Terms
    minimumInvestment: 50000,
    maximumInvestment: 500000,
    totalTargetAmount: 8000000,
    currentlyRaised: 5200000,
    stepSize: 10000,
    pricePerUnit: 1000,
    
    // Fees
    platformFee: 2.5, // 2.5%
    paymentFee: 0.5, // 0.5%
    managementFee: 2.0, // 2% annual
    performanceFee: 20, // 20% of profits
    
    // Equity Terms
    projectedIRR: 18.5,
    projectedCapitalAppreciation: 25,
    projectedMOIC: 1.45,
    profitSharingStructure: getProfitSharingStructure(),
    
    // Risk & Timeline
    riskLevel: "medium",
    riskFactors: [
      "Market volatility in CBD commercial real estate",
      "Construction delays and cost overruns",
      "Interest rate fluctuations",
      "Tenant lease-up risk",
      "Economic downturn impact"
    ],
    termMonths: 36,
    lockupMonths: 24,
    expectedStartDate: new Date("2024-03-01"),
    expectedExitDate: new Date("2027-03-01"),
    
    // Legal Documents
    documents: {
      ppm: "/documents/melbourne-cbd-ppm.pdf",
      subscriptionAgreement: "/documents/melbourne-cbd-subscription.pdf",
      termSheet: "/documents/melbourne-cbd-terms.pdf",
      riskDisclosure: "/documents/melbourne-cbd-risks.pdf",
      faq: "/documents/melbourne-cbd-faq.pdf"
    },
    
    // Status & Compliance
    status: "open",
    isAccreditedOnly: false,
    jurisdictionRestrictions: ["US", "CN"],
    maxInvestorsLimit: 100,
    currentInvestorCount: 52,
    
    // Developer Information
    developerId: "dev-001",
    developerEquity: 4000000,
    bankFinancing: 15000000,
    externalCapitalRequired: 8000000,
    
    // Compliance Requirements
    complianceChecks: {
      kycRequired: true,
      amlRequired: true,
      sanctionsCheck: true,
      pepCheck: true,
      jurisdictionCheck: true
    },
    
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-02-15")
  },
  
  {
    id: "inv-002",
    projectId: "proj-002", 
    type: "debt",
    title: "Sydney Inner West Residential - Senior Debt",
    description: "First mortgage security on an 80-unit boutique residential development in Sydney's trendy inner west. The project features contemporary architecture with premium finishes, targeting young professionals and downsizers.",
    location: {
      address: "456 King Street",
      city: "Sydney", 
      state: "NSW",
      country: "Australia"
    },
    
    // Financial Terms
    minimumInvestment: 25000,
    maximumInvestment: 1000000,
    totalTargetAmount: 4500000,
    currentlyRaised: 2700000,
    stepSize: 5000,
    
    // Fees
    platformFee: 1.5, // 1.5%
    paymentFee: 0.3, // 0.3%
    
    // Debt Terms
    interestRate: 12.5,
    repaymentSchedule: "quarterly",
    capitalStackPosition: "senior_debt",
    securityType: "first_mortgage",
    loanToValue: 65,
    
    // Risk & Timeline
    riskLevel: "low",
    riskFactors: [
      "Construction completion risk",
      "Market demand fluctuations", 
      "Interest rate changes",
      "Developer default risk (mitigated by first mortgage)"
    ],
    termMonths: 24,
    lockupMonths: 18,
    expectedStartDate: new Date("2024-04-01"),
    expectedExitDate: new Date("2026-04-01"),
    
    // Legal Documents
    documents: {
      termSheet: "/documents/sydney-debt-terms.pdf",
      riskDisclosure: "/documents/sydney-debt-risks.pdf",
      subscriptionAgreement: "/documents/sydney-debt-subscription.pdf"
    },
    
    // Status & Compliance
    status: "open",
    isAccreditedOnly: true,
    jurisdictionRestrictions: ["US"],
    maxInvestorsLimit: 50,
    currentInvestorCount: 27,
    
    // Developer Information
    developerId: "dev-002",
    developerEquity: 2500000,
    bankFinancing: 8000000,
    externalCapitalRequired: 4500000,
    
    // Compliance Requirements
    complianceChecks: {
      kycRequired: true,
      amlRequired: true,
      sanctionsCheck: true,
      pepCheck: true,
      jurisdictionCheck: true
    },
    
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-02-10")
  },
  
  {
    id: "inv-003",
    projectId: "proj-003",
    type: "mixed",
    title: "Brisbane Waterfront Resort & Residential",
    description: "Mixed investment opportunity combining equity and debt positions in a luxury waterfront resort and residential complex. Features 150 resort-style apartments, hotel facilities, marina, and premium amenities.",
    location: {
      address: "789 Marine Parade",
      city: "Brisbane",
      state: "QLD", 
      country: "Australia"
    },
    
    // Financial Terms
    minimumInvestment: 100000,
    maximumInvestment: 2000000,
    totalTargetAmount: 12000000,
    currentlyRaised: 7200000,
    stepSize: 25000,
    pricePerUnit: 2500,
    
    // Fees
    platformFee: 3.0, // 3%
    paymentFee: 0.5, // 0.5%
    managementFee: 2.5, // 2.5% annual
    performanceFee: 25, // 25% of profits
    
    // Mixed Terms (Equity + Debt components)
    projectedIRR: 16.8,
    projectedCapitalAppreciation: 30,
    projectedMOIC: 1.55,
    interestRate: 10.5, // Debt component
    repaymentSchedule: "quarterly",
    profitSharingStructure: getProfitSharingStructure(),
    
    // Risk & Timeline
    riskLevel: "high",
    riskFactors: [
      "Tourism industry volatility",
      "Weather and natural disaster risk",
      "Complex mixed-use development execution",
      "Hotel management and operations risk",
      "Market timing for luxury segment"
    ],
    termMonths: 48,
    lockupMonths: 36,
    expectedStartDate: new Date("2024-06-01"),
    expectedExitDate: new Date("2028-06-01"),
    
    // Legal Documents
    documents: {
      ppm: "/documents/brisbane-resort-ppm.pdf",
      subscriptionAgreement: "/documents/brisbane-resort-subscription.pdf", 
      termSheet: "/documents/brisbane-resort-terms.pdf",
      riskDisclosure: "/documents/brisbane-resort-risks.pdf",
      faq: "/documents/brisbane-resort-faq.pdf"
    },
    
    // Status & Compliance
    status: "open",
    isAccreditedOnly: true,
    jurisdictionRestrictions: ["US", "CN", "RU"],
    maxInvestorsLimit: 80,
    currentInvestorCount: 36,
    
    // Developer Information
    developerId: "dev-003",
    developerEquity: 8000000,
    bankFinancing: 25000000,
    externalCapitalRequired: 12000000,
    
    // Compliance Requirements
    complianceChecks: {
      kycRequired: true,
      amlRequired: true,
      sanctionsCheck: true,
      pepCheck: true,
      jurisdictionCheck: true
    },
    
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-20")
  },

  {
    id: "inv-004",
    projectId: "proj-004",
    type: "mixed",
    title: "25 Hardy St Duplex - Premium Residential Investment",
    description: "Luxurious duplex development in South Yarra featuring modern architecture, premium finishes, and prime location. Two spacious 3-bedroom residences with private gardens, garage spaces, and high-end appointments throughout.",
    location: {
      address: "25 Hardy Street",
      city: "South Yarra",
      state: "VIC",
      country: "Australia"
    },
    
    // Financial Terms
    minimumInvestment: 75000,
    maximumInvestment: 750000,
    totalTargetAmount: 2850000, // Consistent project cost
    currentlyRaised: 1950000,
    stepSize: 15000,
    pricePerUnit: 1500,
    
    // Fees
    platformFee: 2.0, // 2%
    paymentFee: 0.4, // 0.4%
    managementFee: 1.8, // 1.8% annual
    performanceFee: 18, // 18% of profits
    
    // Mixed Terms (Equity + Debt components)
    projectedIRR: 22.5,
    projectedCapitalAppreciation: 35,
    projectedMOIC: 1.65,
    interestRate: 11.5, // Debt component
    repaymentSchedule: "quarterly",
    profitSharingStructure: getProfitSharingStructure(),
    
    // Risk & Timeline
    riskLevel: "medium",
    riskFactors: [
      "South Yarra market premium pricing volatility",
      "Luxury segment buyer demand fluctuations",
      "Construction quality and timeline adherence",
      "Duplex zoning and regulatory compliance",
      "Premium finishes cost overrun risk"
    ],
    termMonths: 30,
    lockupMonths: 18,
    expectedStartDate: new Date("2024-11-01"),
    expectedExitDate: new Date("2027-05-01"),
    
    // Legal Documents
    documents: {
      ppm: "/documents/hardy-st-duplex-ppm.pdf",
      subscriptionAgreement: "/documents/hardy-st-duplex-subscription.pdf",
      termSheet: "/documents/hardy-st-duplex-terms.pdf",
      riskDisclosure: "/documents/hardy-st-duplex-risks.pdf",
      faq: "/documents/hardy-st-duplex-faq.pdf"
    },
    
    // Status & Compliance
    status: "open",
    isAccreditedOnly: false,
    jurisdictionRestrictions: ["US"],
    maxInvestorsLimit: 60,
    currentInvestorCount: 2,
    
    // Developer Information
    developerId: "dev-004",
    developerEquity: 1200000,
    bankFinancing: 3500000,
    externalCapitalRequired: 2850000, // Consistent project cost
    
    // Compliance Requirements
    complianceChecks: {
      kycRequired: true,
      amlRequired: true,
      sanctionsCheck: true,
      pepCheck: true,
      jurisdictionCheck: true
    },
    
    createdAt: new Date("2024-10-01"),
    updatedAt: new Date("2024-10-08")
  }
];

// Sample Investment Commitments
export const sampleCommitments: InvestorCommitment[] = [
  {
    id: "commit-001",
    investmentId: "inv-001",
    investorId: "investor-001",
    investmentIntentId: "intent-001",
    paymentRecordId: "pay-001",
    amount: 100000,
    units: 100,
    type: "equity",
    status: "approved",
    commitmentDate: new Date("2024-02-01"),
    fundingDate: new Date("2024-02-03"),
    approvedBy: "admin-001",
    approvalDate: new Date("2024-02-02"),
    subscriptionAgreementSigned: true,
    subscriptionAgreementDate: new Date("2024-02-02"),
    certificateIssued: true,
    certificateNumber: "CERT-001-100",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-03")
  },
  {
    id: "commit-002", 
    investmentId: "inv-002",
    investorId: "investor-002",
    investmentIntentId: "intent-002",
    paymentRecordId: "pay-002",
    amount: 50000,
    type: "debt",
    status: "under_review",
    commitmentDate: new Date("2024-02-10"),
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10")
  },
  {
    id: "commit-003",
    investmentId: "inv-001", 
    investorId: "investor-003",
    investmentIntentId: "intent-003",
    paymentRecordId: "pay-003",
    amount: 250000,
    units: 250,
    type: "equity",
    status: "rejected",
    commitmentDate: new Date("2024-02-05"),
    rejectionReason: "Insufficient suitability assessment for investment amount",
    rejectionReasonCodes: ["SUITABILITY_FAIL", "AMOUNT_EXCEEDS_LIMIT"],
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-07")
  }
];

// Sample Investment Intents
export const sampleInvestmentIntents: InvestmentIntent[] = [
  {
    id: "intent-001",
    investmentId: "inv-001", 
    investorId: "investor-001",
    investmentType: "equity",
    amount: 100000,
    units: 100,
    calculationBreakdown: {
      subtotal: 100000,
      platformFee: 2500, // 2.5%
      paymentFee: 500,   // 0.5%
      taxes: 0,
      totalDue: 103000,
      estimatedOwnership: 1.25 // 1.25% of project
    },
    status: "converted",
    expiresAt: new Date("2024-02-02"),
    idempotencyKey: "idem-001-investor-001",
    stripePaymentIntentId: "pi_001_stripe",
    createdAt: new Date("2024-02-01")
  },
  {
    id: "intent-002",
    investmentId: "inv-002",
    investorId: "investor-002", 
    investmentType: "debt",
    amount: 50000,
    calculationBreakdown: {
      subtotal: 50000,
      platformFee: 750,  // 1.5%
      paymentFee: 150,   // 0.3%
      taxes: 0,
      totalDue: 50900,
      expectedCouponSchedule: [
        { date: new Date("2024-07-01"), amount: 1562.50 },
        { date: new Date("2024-10-01"), amount: 1562.50 },
        { date: new Date("2025-01-01"), amount: 1562.50 },
        { date: new Date("2025-04-01"), amount: 1562.50 }
      ]
    },
    status: "created",
    expiresAt: new Date("2024-02-12"),
    idempotencyKey: "idem-002-investor-002",
    stripePaymentIntentId: "pi_002_stripe",
    createdAt: new Date("2024-02-10")
  }
];

// Sample Payment Records
export const samplePaymentRecords: PaymentRecord[] = [
  {
    id: "pay-001",
    investmentIntentId: "intent-001",
    stripePaymentIntentId: "pi_001_stripe",
    stripeChargeId: "ch_001_stripe",
    method: "card",
    status: "succeeded",
    amount: 103000,
    currency: "AUD",
    receiptUrl: "https://pay.stripe.com/receipts/001",
    metadata: {
      investmentId: "inv-001",
      investorId: "investor-001",
      platformFee: 2500,
      paymentFee: 500
    },
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01")
  },
  {
    id: "pay-002",
    investmentIntentId: "intent-002", 
    stripePaymentIntentId: "pi_002_stripe",
    method: "bank_transfer",
    status: "processing",
    amount: 50900,
    currency: "AUD",
    metadata: {
      investmentId: "inv-002",
      investorId: "investor-002",
      platformFee: 750,
      paymentFee: 150
    },
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10")
  }
];

// Sample Ledger Entries
export const sampleLedgerEntries: LedgerEntry[] = [
  {
    id: "ledger-001",
    userId: "investor-001",
    investmentId: "inv-001",
    commitmentId: "commit-001",
    type: "commitment",
    amount: 100000,
    currency: "AUD",
    description: "Investment commitment - Melbourne CBD Development",
    referenceId: "pay-001",
    metadata: {
      units: 100,
      pricePerUnit: 1000,
      ownershipPercentage: 1.25
    },
    timestamp: new Date("2024-02-01"),
    createdBy: "system"
  },
  {
    id: "ledger-002",
    userId: "investor-001",
    investmentId: "inv-001", 
    commitmentId: "commit-001",
    type: "fee",
    amount: 2500,
    currency: "AUD",
    description: "Platform fee - Melbourne CBD Development",
    referenceId: "pay-001",
    metadata: {
      feeType: "platform",
      percentage: 2.5
    },
    timestamp: new Date("2024-02-01"),
    createdBy: "system"
  },
  {
    id: "ledger-003",
    userId: "investor-001",
    investmentId: "inv-001",
    commitmentId: "commit-001", 
    type: "fee",
    amount: 500,
    currency: "AUD",
    description: "Payment processing fee - Melbourne CBD Development",
    referenceId: "pay-001",
    metadata: {
      feeType: "payment",
      percentage: 0.5
    },
    timestamp: new Date("2024-02-01"),
    createdBy: "system"
  }
];

// Sample Audit Logs
export const sampleAuditLogs: AuditLog[] = [
  {
    id: "audit-001",
    actorId: "investor-001",
    actorType: "investor",
    action: "INVESTMENT_INTENT_CREATED",
    resource: "InvestmentIntent",
    resourceId: "intent-001",
    metadata: {
      investmentId: "inv-001",
      amount: 100000,
      totalDue: 103000
    },
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0...",
    timestamp: new Date("2024-02-01T10:00:00Z")
  },
  {
    id: "audit-002",
    actorId: "admin-001", 
    actorType: "admin",
    action: "COMMITMENT_APPROVED",
    resource: "InvestorCommitment",
    resourceId: "commit-001",
    metadata: {
      investmentId: "inv-001",
      investorId: "investor-001",
      amount: 100000
    },
    ipAddress: "10.0.0.5",
    userAgent: "Mozilla/5.0...",
    timestamp: new Date("2024-02-02T14:30:00Z")
  },
  {
    id: "audit-003",
    actorId: "admin-002",
    actorType: "admin", 
    action: "COMMITMENT_REJECTED",
    resource: "InvestorCommitment",
    resourceId: "commit-003",
    reasonCodes: ["SUITABILITY_FAIL", "AMOUNT_EXCEEDS_LIMIT"],
    metadata: {
      investmentId: "inv-001",
      investorId: "investor-003",
      amount: 250000,
      rejectionReason: "Insufficient suitability assessment for investment amount"
    },
    ipAddress: "10.0.0.6",
    userAgent: "Mozilla/5.0...",
    timestamp: new Date("2024-02-07T09:15:00Z")
  }
];

// Sample Compliance Checks
export const sampleComplianceChecks: ComplianceCheck[] = [
  {
    id: "compliance-001",
    userId: "investor-001",
    investmentId: "inv-001",
    checkType: "kyc",
    status: "passed",
    result: {
      provider: "stripe_identity",
      verificationId: "vi_001_stripe",
      documentsVerified: ["passport", "utility_bill"],
      score: 0.95
    },
    performedAt: new Date("2024-01-30"),
    performedBy: "system"
  },
  {
    id: "compliance-002",
    userId: "investor-003",
    investmentId: "inv-001", 
    checkType: "suitability",
    status: "failed",
    result: {
      riskTolerance: "conservative",
      investmentExperience: "beginner",
      requestedAmount: 250000,
      recommendedMaxAmount: 100000,
      reason: "Investment amount exceeds suitability profile"
    },
    performedAt: new Date("2024-02-05"),
    performedBy: "compliance-engine"
  }
];

// Sample Investment Invitations
export const sampleInvestmentInvitations: InvestmentInvitation[] = [
  {
    id: "invite-001",
    investmentId: "inv-001",
    developerId: "dev-001", 
    email: "investor@example.com",
    maxAllocation: 150000,
    personalizedMessage: "We're excited to offer you priority access to our Melbourne CBD development. This is a limited opportunity for qualified investors.",
    invitationCode: "MELB-CBD-001-PRIORITY",
    status: "committed",
    sentAt: new Date("2024-01-25"),
    openedAt: new Date("2024-01-26"),
    clickedAt: new Date("2024-01-28"),
    committedAt: new Date("2024-02-01"),
    expiresAt: new Date("2024-02-25")
  },
  {
    id: "invite-002",
    investmentId: "inv-002",
    developerId: "dev-002",
    email: "accredited.investor@example.com", 
    maxAllocation: 500000,
    personalizedMessage: "As an accredited investor, you have exclusive access to our senior debt opportunity in Sydney's inner west.",
    invitationCode: "SYD-DEBT-002-ACCREDITED",
    status: "opened",
    sentAt: new Date("2024-02-05"),
    openedAt: new Date("2024-02-06"),
    expiresAt: new Date("2024-03-05")
  }
];

// Email Templates for Phase 3
export const phase3EmailTemplates = {
  investmentRequestSummary: {
    subject: "Investment Request Summary - {{projectTitle}}",
    template: `
      <h2>Investment Request Received</h2>
      <p>Dear {{investorName}},</p>
      <p>We have received your investment request for <strong>{{projectTitle}}</strong>.</p>
      
      <h3>Investment Details:</h3>
      <ul>
        <li>Investment Type: {{investmentType}}</li>
        <li>Amount: {{amount}}</li>
        <li>Total Due: {{totalDue}}</li>
        <li>Status: {{status}}</li>
      </ul>
      
      <p>Your investment is currently being processed and will be reviewed for approval.</p>
      <p>You will receive a confirmation email once your investment has been approved and allocated.</p>
    `
  },
  
  investmentAccepted: {
    subject: "Investment Approved - {{projectTitle}}", 
    template: `
      <h2>Investment Approved!</h2>
      <p>Dear {{investorName}},</p>
      <p>Congratulations! Your investment in <strong>{{projectTitle}}</strong> has been approved and allocated.</p>
      
      <h3>Final Investment Details:</h3>
      <ul>
        <li>Amount Invested: {{amount}}</li>
        <li>Ownership: {{ownership}}%</li>
        <li>Certificate Number: {{certificateNumber}}</li>
        <li>Approval Date: {{approvalDate}}</li>
      </ul>
      
      <p>You can download your investment certificate and subscription agreement from your investor dashboard.</p>
    `
  },
  
  investmentRejected: {
    subject: "Investment Update - {{projectTitle}}",
    template: `
      <h2>Investment Update</h2> 
      <p>Dear {{investorName}},</p>
      <p>Thank you for your interest in <strong>{{projectTitle}}</strong>.</p>
      
      <p>After careful review, we are unable to proceed with your investment request at this time.</p>
      <p><strong>Reason:</strong> {{rejectionReason}}</p>
      
      <p>A full refund of {{refundAmount}} has been processed and will appear in your account within 3-5 business days.</p>
      
      <p>Please contact our investor relations team if you have any questions.</p>
    `
  }
};

// Calculation Functions
export function calculateInvestmentBreakdown(
  amount: number,
  investment: Investment,
  investmentType: "equity" | "debt"
) {
  const subtotal = amount;
  const platformFee = (subtotal * investment.platformFee) / 100;
  const paymentFee = (subtotal * investment.paymentFee) / 100;
  const taxes = 0; // TODO: Implement tax calculation based on jurisdiction
  const totalDue = subtotal + platformFee + paymentFee + taxes;
  
  const result = {
    subtotal,
    platformFee,
    paymentFee, 
    taxes,
    totalDue,
    estimatedOwnership: 0,
    lockupEndDate: new Date(Date.now() + investment.lockupMonths * 30 * 24 * 60 * 60 * 1000),
    expectedCouponSchedule: [] as Array<{ date: Date; amount: number; type: "interest" | "principal" }>
  };
  
  if (investmentType === "equity" && investment.pricePerUnit) {
    const units = amount / investment.pricePerUnit;
    const totalUnits = investment.totalTargetAmount / investment.pricePerUnit;
    result.estimatedOwnership = (units / totalUnits) * 100;
  }
  
  if (investmentType === "debt" && investment.interestRate && investment.repaymentSchedule) {
    // Calculate quarterly coupon payments
    const quarterlyRate = investment.interestRate / 4 / 100;
    const quarterlyPayment = amount * quarterlyRate;
    const quarters = investment.termMonths / 3;
    
    for (let i = 1; i <= quarters; i++) {
      const paymentDate = new Date();
      paymentDate.setMonth(paymentDate.getMonth() + (i * 3));
      
      result.expectedCouponSchedule.push({
        date: paymentDate,
        amount: quarterlyPayment,
        type: "interest"
      });
    }
  }
  
  return result;
}