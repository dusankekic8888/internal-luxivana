export type UserRole = "investor" | "developer" | "property_manager" | "luxivana_admin" | "exit_participant"

export type InvestmentType = "equity" | "debt" | "mixed"

export type KYCStatus = "pending" | "submitted" | "under_review" | "approved" | "rejected" | "changes_requested"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  kycStatus: KYCStatus
  investmentType?: InvestmentType
  riskTolerance?: "low" | "medium" | "high"
  developerCredentials?: {
    companyName?: string
    abn?: string
    yearsExperience?: number
    previousProjects?: number
  }
  propertyManagerDetails?: {
    licenseNumber?: string
    managedProperties?: number
    specializations?: string[]
  }
  amlStatus: "pending" | "verified" | "flagged"
  verificationLevel: "basic" | "enhanced" | "institutional"
  createdAt: Date
  updatedAt: Date
}

export interface KYCDocument {
  id: string
  userId: string
  documentType: "identity" | "address" | "financial" | "business"
  fileName: string
  fileUrl: string
  status: KYCStatus
  rejectionReason?: string
  uploadedAt: Date
  reviewedAt?: Date
  reviewedBy?: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  logout: () => void
  loading: boolean
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  role: UserRole
  investmentType?: InvestmentType
  riskTolerance?: "low" | "medium" | "high"
  companyName?: string
  abn?: string
}

export interface InvestmentOpportunity {
  id: string
  projectId: string
  type: InvestmentType
  minimumInvestment: number
  maximumInvestment?: number
  projectedReturn: number
  riskLevel: "low" | "medium" | "high"
  term: number // months
  status: "open" | "closed" | "funded"
}

export interface InvestorProfile {
  userId: string
  totalInvested: number
  activeInvestments: number
  portfolioValue: number
  preferredInvestmentType: InvestmentType
  riskTolerance: "low" | "medium" | "high"
  accreditedInvestor: boolean
}

export interface DeveloperProfile {
  userId: string
  companyName: string
  abn: string
  yearsExperience: number
  previousProjects: number
  totalFundsRaised: number
  successfulProjects: number
  averageROI: number
  rating: number
}
