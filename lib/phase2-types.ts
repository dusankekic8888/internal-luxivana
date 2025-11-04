// Phase 2 - Project Management Types
export type ProjectStatus = 
  | 'draft' 
  | 'pending_approval'
  | 'pending_admin_review' 
  | 'approved' 
  | 'rejected' 
  | 'active' 
  | 'completed' 
  | 'cancelled'

export type MilestoneStatus = 
  | 'draft' 
  | 'pending_admin_approval' 
  | 'approved' 
  | 'in_progress' 
  | 'completed' 
  | 'rejected'

export type UserRole = 'developer' | 'admin' | 'investor' | 'property_manager' | 'system'

// Developer Profile
export interface DeveloperProfile {
  id: string
  name: string
  email: string
  company: string
  phone: string
  credentials: {
    licenses: string[]
    certifications: string[]
    experience: string
    rating: number
    completedProjects: number
    totalValueDelivered: number
  }
  createdAt: string
  updatedAt: string
}

// Project Structure
export interface Project {
  id: string
  title: string
  description: string
  location: {
    address: string
    city: string
    state: string
    country: string
    zipCode: string
  }
  type: 'residential' | 'commercial' | 'mixed_use' | 'industrial' | 'hospitality'
  developerId: string
  developer: DeveloperProfile
  
  // Basic Information
  basics: {
    projectSize: string
    estimatedUnits: number
    expectedCompletion: string
    images: string[]
    videos: string[]
    documents: string[]
  }

  // Funding Structure
  fundingStructure: {
    totalProjectCost: number
    developerEquityPct: number
    bankFinancingPct: number
    externalCapitalPct: number
    totalRaiseTarget: number
    minInvestment: number
    maxInvestment: number
    fundingDeadline: string
  }

  // Financial Projections
  financials: {
    estimatedCosts: {
      landAcquisition: number
      construction: number
      softCosts: number
      contingency: number
      total: number
    }
    projectedReturns: {
      grossRevenue: number
      netRevenue: number
      irr: number
      moic: number
      cashOnCashReturn: number
    }
    cashFlow: {
      year: number
      revenue: number
      expenses: number
      netCashFlow: number
    }[]
    operatingCosts: {
      category: string
      monthlyAmount: number
      annualAmount: number
    }[]
    rentalYield: number
  }

  // Terms & Conditions
  terms: {
    investmentType: 'equity' | 'debt' | 'preferred_equity' | 'hybrid'
    lockInPeriod: number // months
    projectedHoldPeriod: number // months
    exitStrategy: string
    distributionSchedule: string
    managementFee: number
    performanceFee: number
    investorRights: string[]
  }

  // Legal Agreement (Developer Signature)
  legalAgreement?: {
    agreedToTerms: boolean
    agreedToLegalCompliance: boolean
    agreedToFeeStructure: boolean
    digitalSignature: string
    signatureDate: string
    agreementVersion: string
    submittedAt: string
    ipAddress: string
  }

  // Timeline & Milestones
  timeline: {
    phases: ProjectPhase[]
    keyDates: {
      name: string
      date: string
      status: 'upcoming' | 'in_progress' | 'completed' | 'delayed'
    }[]
  }

  // Status & Tracking
  status: ProjectStatus
  adminNotes: string
  rejectionReason?: string
  approvedAt?: string
  approvedBy?: string
  
  // Metadata
  createdAt: string
  updatedAt: string
  viewCount: number
  favoriteCount: number
  
  // Phase 3 Readiness
  isReadyForInvestment: boolean
  investmentOpenDate?: string
}

// Project Phase/Milestone
export interface ProjectPhase {
  id: string
  projectId: string
  name: string
  description: string
  startDate: string
  endDate: string
  estimatedCost: number
  status: MilestoneStatus
  dependencies: string[] // other phase IDs
  deliverables: string[]
  progressPct: number
  adminNotes: string
  approvedAt?: string
  approvedBy?: string
  rejectionReason?: string
  createdAt: string
  updatedAt: string
}

// Project Review
export interface ProjectReview {
  id: string
  projectId: string
  reviewerId: string
  reviewerName: string
  reviewType: 'financial' | 'legal' | 'technical' | 'compliance' | 'final'
  status: 'pending' | 'approved' | 'rejected' | 'requires_changes'
  score: number // 1-10
  comments: string
  recommendations: string[]
  requiredChanges: string[]
  reviewedAt: string
  createdAt: string
}

// Communication & Alerts
export interface ProjectAlert {
  id: string
  type: 'project_created' | 'project_approved' | 'project_rejected' | 'milestone_created' | 'milestone_approved' | 'milestone_rejected' | 'status_update_required' | 'funding_milestone' | 'maintenance_scheduled' | 'occupancy_milestone'
  projectId: string
  recipientId: string
  recipientRole: UserRole
  title: string
  message: string
  actionRequired: boolean
  actionUrl?: string
  readAt?: string
  createdAt: string
}

// Email Templates
export interface EmailTemplate {
  type: string
  subject: string
  htmlBody: string
  textBody: string
  variables: Record<string, any>
}

// Filter Options
export interface ProjectFilters {
  status?: ProjectStatus[]
  type?: string[]
  location?: string[]
  minInvestment?: number
  maxInvestment?: number
  expectedReturns?: { min: number; max: number }
  developerRating?: number
  fundingProgress?: { min: number; max: number }
  searchTerm?: string
}

// Dashboard Stats
export interface ProjectStats {
  totalProjects: number
  projectsByStatus: Record<ProjectStatus, number>
  totalFundingTarget: number
  totalFundingRaised: number
  averageProjectSize: number
  averageDeveloperRating: number
  projectsByType: Record<string, number>
  projectsByLocation: Record<string, number>
  monthlyProjectCreation: { month: string; count: number }[]
}