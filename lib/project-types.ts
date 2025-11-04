export type ProjectType = "Residential" | "Commercial" | "Industrial" | "Special Purpose"

export type InvestmentType = "Equity" | "Debt" | "Mix"

export type ProjectStatus =
  | "Draft"              // Developer creating project
  | "Submitted"          // Submitted for review
  | "Approved"           // Approved and ready to launch
  | "Rejected"           // Rejected during review
  | "Active"             // Project is active/in progress
  | "Completed"          // Project completed successfully

// Simple status colors for UI
export const STATUS_COLORS = {
  "Draft": "bg-gray-100 text-gray-700 border-gray-300",
  "Submitted": "bg-blue-100 text-blue-700 border-blue-300", 
  "Approved": "bg-green-100 text-green-700 border-green-300",
  "Rejected": "bg-red-100 text-red-700 border-red-300",
  "Active": "bg-emerald-100 text-emerald-700 border-emerald-300",
  "Completed": "bg-purple-100 text-purple-700 border-purple-300"
}

// Status icons
export const STATUS_ICONS = {
  "Draft": "📝",
  "Submitted": "📤",
  "Approved": "✅", 
  "Rejected": "❌",
  "Active": "🚀",
  "Completed": "🏆"
}

export type FinancialStatus = "Not Funded" | "Raising" | "Funded" | "Disbursing" | "Operating" | "Exited"

export interface ProjectStatusHistory {
  id: string
  projectId: string
  status: ProjectStatus
  previousStatus?: ProjectStatus
  changedBy: string
  changedAt: Date
  reason?: string
  comments?: string
  reviewNotes?: string
  requiredActions?: string[]
}

export interface ProjectWorkflow {
  currentStatus: ProjectStatus
  statusHistory: ProjectStatusHistory[]
  nextPossibleStatuses: ProjectStatus[]
  requiredApprovals: {
    compliance?: boolean
    legal?: boolean
    financial?: boolean
    admin?: boolean
  }
  assignedReviewers?: {
    compliance?: string[]
    legal?: string[]
    financial?: string[]
    admin?: string[]
  }
  deadlines?: {
    complianceDeadline?: Date
    legalDeadline?: Date
    financialDeadline?: Date
    launchDeadline?: Date
  }
}

export type ProjectPhase =
  | "Project Forecasting"
  | "Project Initiation"
  | "Project Development"
  | "Project Implementation"
  | "Finish"

export interface Developer {
  id: string
  name: string
  email: string
  rating: number
  trackRecord: string
  licenses: string[]
  totalProjects: number
  successfulExits: number
}

export interface ProjectBasics {
  name: string
  shortSummary: string
  type: ProjectType
  location: {
    country: string
    state: string
    city: string
  }
  visuals: {
    coverImage?: string
    gallery: string[]
    documents: string[]
  }
}

export interface FundingStructure {
  developerEquityPct: number
  bankFinancingPct: number
  externalCapitalPct: number
  capitalStackNotes: string
}

export interface InvestmentTerms {
  // Core terms
  term?: number;
  returnType?: "fixed" | "floating";
  targetRate?: number;
  distributionFrequency?: "monthly" | "quarterly" | "annually";
  minimumInvestment?: number;
  maximumInvestment?: number;
  
  // IRR specific terms
  irrTerms?: {
    expectedIRR?: number;
    minimumIRR?: number;
    paymentSchedule?: string;
    riskFactors?: string[];
  };
  
  // Fees
  managementFee?: number;
  performanceFee?: number;
  
  // Projected returns
  projectedReturns?: {
    irr?: number;
    multiple?: number;
  };
  
  // Additional terms for backward compatibility
  catchUpProvision?: boolean;
  investmentType?: string;
  lockInPeriod?: number;
  minInvestment?: number;
  softCap?: number;
  hardCap?: number;
  fixedRate?: number;
  hurdleRate?: number;
  returnCalculationMethod?: string;
  returnTermsConditions?: string;
  exitConditions?: string;
  distributionSchedule?: string;
}

export interface CashFlow {
  month: number
  cashIn: number
  cashOut: number
  netCashFlow: number
}

export interface OpexBreakdown {
  category: string
  monthlyAmount: number
  description: string
}

export interface ProjectRevenueItem {
  id: string
  type: string
  description: string
  value: number
  taxInclusive: boolean
  date: string
  milestoneId?: string
}

export interface ProjectExpenditureItem {
  id: string
  type: string
  description: string
  value: number
  taxInclusive: boolean
  date: string
  milestoneId?: string
}

export interface ProjectMilestone {
  id: string
  name: string
  revenues: ProjectRevenueItem[]
  expenditures: ProjectExpenditureItem[]
  forecastingVsActual?: {
    forecastRevenue: number
    actualRevenue: number
    forecastExpenditure: number
    actualExpenditure: number
  }
}

export interface ProjectFinancials {
  projectedCashFlow: CashFlow[]
  opexBreakdown: OpexBreakdown[]
  expectedRentalIncome: number
  expectedRentalExpense: number
  rentalYieldTarget: number
  revenues: ProjectRevenueItem[]
  expenditures: ProjectExpenditureItem[]
  milestones: ProjectMilestone[]
}

export interface KeyDate {
  id: string
  title: string
  date: string
  description: string
  completed: boolean
}

export interface GanttMilestone {
  id: string
  title: string
  startDate: string
  endDate: string
  dependencies: string[]
  progress: number
}

export interface ProjectTimelines {
  overallStart: string
  overallEnd: string
  keyDates: KeyDate[]
  ganttMilestones: GanttMilestone[]
}

export interface ProjectVariance {
  projectedLandCost: number
  actualLandCost: number
  projectedConstructionCost: number
  actualConstructionCost: number
  projectedTotalCost: number
  actualTotalCost: number
  projectedDurationYears: number
  actualDurationYears: number
  lastUpdated: string
}

export interface Project {
  id: string
  basics: ProjectBasics
  developer: Developer
  fundingStructure: FundingStructure
  investmentTerms: InvestmentTerms
  financials: ProjectFinancials
  timelines: ProjectTimelines
  variance?: ProjectVariance
  status: ProjectStatus
  financialStatus: FinancialStatus
  workflow: ProjectWorkflow
  createdAt: string
  updatedAt: string
  lastUpdated: string
}

export interface ProjectFilters {
  type?: ProjectType[]
  projectedReturnsMin?: number
  projectedReturnsMax?: number
  location?: string
  developerRatingMin?: number
  investmentType?: InvestmentType[]
  status?: ProjectStatus[]
  financialStatus?: FinancialStatus[]
}

// Sample project data for 25 Hardy St Duplex
// This project demonstrates variance tracking with:
// - Land cost: On budget ($1.5M projected vs $1.5M actual)
// - Construction cost: $100K overrun ($1.2M projected vs $1.3M actual = +8.3%)
// - Total project cost: $2.85M (consistent with projections)
// - Timeline: 2 month delay (30 months projected vs 32 months actual = +6.7%)
export const sampleProject25Hardy: Project = {
  id: "proj-004",
  basics: {
    name: "25 Hardy St Duplex",
    shortSummary: "Luxurious duplex development in South Yarra featuring modern architecture, premium finishes, and prime location. Two spacious 3-bedroom residences with private gardens, garage spaces, and high-end appointments throughout.",
    type: "Residential",
    location: {
      country: "Australia",
      state: "VIC", 
      city: "South Yarra"
    },
    visuals: {
      coverImage: "/placeholder.jpg",
      gallery: ["/placeholder.jpg"],
      documents: []
    }
  },
  developer: {
    id: "dev-004",
    name: "Hardy Builders Pty Ltd",
    email: "contact@hardybuilders.com.au", 
    rating: 4.5,
    trackRecord: "15+ years in luxury residential development in South Yarra and surrounding areas. Specializing in premium duplex and townhouse projects with strong track record of delivering quality outcomes.",
    licenses: ["VIC Building License #123456"],
    totalProjects: 28,
    successfulExits: 26
  },
  fundingStructure: {
    developerEquityPct: 42,     // $1.2M (42% of $2.85M)
    investorEquityPct: 0,       // No additional equity investors beyond developer
    externalCapitalPct: 58,     // $2.85M target (58% external investors)
    capitalStackNotes: "Developer equity ($1.2M), external investor capital ($2.85M target). Project structured as mixed equity/debt investment with strong premium duplex fundamentals. Consistent project cost of $2.85M."
  },
  investmentTerms: {
    term: 30,
    returnType: "floating",
    targetRate: 22.5,
    distributionFrequency: "quarterly",
    minimumInvestment: 75000,
    maximumInvestment: 750000,
    minInvestment: 75000,
    projectedReturns: {
      irr: 22.5,
      multiple: 1.65
    },
    irrTerms: {
      expectedIRR: 22.5,
      minimumIRR: 15.0,
      paymentSchedule: "Quarterly distributions for debt component, profit share on exit",
      riskFactors: [
        "South Yarra market premium pricing volatility",
        "Luxury segment buyer demand fluctuations", 
        "Construction quality and timeline adherence",
        "Duplex zoning and regulatory compliance",
        "Premium finishes cost overrun risk"
      ]
    },
    managementFee: 1.8,
    performanceFee: 18.0
  },
  financials: {
    projectedCashFlow: [],
    opexBreakdown: [
      {
        category: "Property Management",
        monthlyAmount: 850, // South Yarra premium management
        description: "Professional property management for luxury duplex"
      },
      {
        category: "Insurance", 
        monthlyAmount: 420, // Duplex insurance rates
        description: "Comprehensive building and landlord insurance"
      },
      {
        category: "Council Rates",
        monthlyAmount: 680, // South Yarra premium location
        description: "Local council rates and charges - Sydney premium area"
      },
      {
        category: "Maintenance",
        monthlyAmount: 320, // Efficient maintenance program
        description: "Preventive maintenance and repairs reserve"
      },
      {
        category: "Utilities",
        monthlyAmount: 100, // Common area utilities
        description: "Common area utilities and services"
      }
    ],
    expectedRentalIncome: 180000, // Increased significantly - duplex in prime Sydney location
    expectedRentalExpense: 34200, // Updated: (1100+580+750+320+100) × 12 = $34,200
    rentalYieldTarget: 8.2, // Strong yield despite higher costs
    revenues: [],
    expenditures: [],
    milestones: []
  },
  timelines: {
    overallStart: "2024-01-15",
    overallEnd: "2029-01-15", // Updated to reflect 5-year actual duration
    keyDates: [
      {
        id: "land-settlement",
        title: "Land Settlement",
        date: "2024-02-15",
        description: "Complete land acquisition and settlement",
        completed: true
      },
      {
        id: "construction-start",
        title: "Construction Commencement",
        date: "2024-04-01",
        description: "Begin construction works",
        completed: true
      },
      {
        id: "construction-completion",
        title: "Construction Completion",
        date: "2029-01-01", // Updated to reflect actual 5-year timeline
        description: "Final construction and handover",
        completed: false
      },
      {
        id: "rental-commencement",
        title: "Rental Commencement", 
        date: "2029-03-01", // Updated accordingly
        description: "Begin rental operations",
        completed: false
      }
    ],
    ganttMilestones: []
  },
  variance: {
    projectedLandCost: 7000000,
    actualLandCost: 7000000,
    projectedConstructionCost: 3000000,
    actualConstructionCost: 4000000,
    projectedTotalCost: 10000000,
    actualTotalCost: 11000000,
    projectedDurationYears: 4,
    actualDurationYears: 5,
    lastUpdated: "2025-09-22"
  },
  status: "Active",
  financialStatus: "Disbursing", // Updated to reflect active construction with cost issues
  workflow: {
    currentStatus: "Active",
    statusHistory: [
      {
        id: "hist-001",
        projectId: "proj-004",
        status: "Draft",
        changedBy: "dev-hardy-st",
        changedAt: new Date("2024-01-01"),
        comments: "Initial project creation"
      },
      {
        id: "hist-002", 
        projectId: "proj-004",
        status: "Submitted",
        previousStatus: "Draft",
        changedBy: "dev-hardy-st",
        changedAt: new Date("2024-01-15"),
        comments: "Project submitted for review"
      },
      {
        id: "hist-003",
        projectId: "proj-004", 
        status: "Approved",
        previousStatus: "Submitted",
        changedBy: "admin-sarah",
        changedAt: new Date("2024-01-15"),
        reason: "Compliance and reviews completed",
        comments: "All reviews completed successfully. Project approved for launch."
      },
      {
        id: "hist-004",
        projectId: "proj-004",
        status: "Active",
        previousStatus: "Approved",
        changedBy: "property-manager-mike",
        changedAt: new Date("2024-02-01"),
        reason: "Project launched",
        comments: "Project is now active and in construction phase"
      }
    ],
    nextPossibleStatuses: ["Completed"],
    ],
    nextPossibleStatuses: ["Funded", "Paused", "Cancelled"],
    requiredApprovals: {
      compliance: true,
      legal: true, 
      financial: true,
      admin: true
    },
    assignedReviewers: {
      compliance: ["compliance-officer-1"],
      legal: ["legal-team-1"],
      financial: ["financial-analyst-1"], 
      admin: ["luxivana-admin-1"]
    },
    deadlines: {
      launchDeadline: new Date("2024-04-01")
    }
  },
  createdAt: "2024-01-01",
  updatedAt: "2025-09-22", 
  lastUpdated: "2025-09-22"
}
