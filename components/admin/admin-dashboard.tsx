"use client"

import { useState, useEffect } from "react"
import { AdminStats } from "./admin-stats"
import { DocumentReview } from "./document-review"
import { UserManagement } from "./user-management"
import { ProjectVettingComponent } from "./project-vetting"
import { KYCAMLCompliance } from "./kyc-aml-compliance"
import { MilestoneFundManagement } from "./milestone-fund-management"
import { ComplianceReporting } from "./compliance-reporting"
import { ContractDocumentManagement } from "./contract-document-management"
import { EnhancedMilestoneManagement } from "./enhanced-milestone-management"
import { OrderFreezeManagement } from "./order-freeze-management"
import { InvestmentManagement } from "./investment-management"
import { SystemSettings } from "./system-settings"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { KYCDocument, User } from "@/lib/types"
import type { 
  SystemAnalytics, 
  ProjectVetting, 
  EnhancedKYC, 
  MilestoneAudit, 
  FundFlow,
  ContractTemplate,
  GeneratedContract,
  EnhancedMilestone,
  MilestoneExtension,
  ProjectTimeline,
  OrderFreeze,
  DistributionEvent,
  SellOrder,
  BuyOrder,
  Project,
  InvestmentOpportunity,
  InvestmentRequest,
  InvestorProfile,
  LedgerEntry,
  InvestmentCommunication,
  CommunicationTemplate
} from "@/lib/admin-types"
import { useAuth } from "@/contexts/auth-context"
import { 
  FileText, 
  Users, 
  Settings, 
  Shield, 
  Scale, 
  DollarSign, 
  BarChart3, 
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Target
} from "lucide-react"

export function AdminDashboard() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState<KYCDocument[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [analytics, setAnalytics] = useState<SystemAnalytics>({
    totalUsers: 0,
    activeUsers: 0,
    newUsersThisMonth: 0,
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalInvestments: 0,
    platformRevenue: 0,
    kycApprovalRate: 0,
    averageProjectDuration: 0,
    userGrowthRate: 0,
    projectSuccessRate: 0,
    complianceScore: 0,
    amlAlerts: 0,
    pendingVettings: 0,
    fundsInEscrow: 0,
    distributionsPending: 0
  })

  // Mock data for investment management
  const mockInvestmentOpportunities: InvestmentOpportunity[] = []
  const mockInvestmentRequests: InvestmentRequest[] = []
  const mockInvestorInvitations: any[] = []
  const mockInvestorLists: any[] = []
  const mockLedgerEntries: LedgerEntry[] = []
  const mockInvestmentCalculations: any[] = []
  const mockInvestmentCommunications: InvestmentCommunication[] = []
  const [projectVettings, setProjectVettings] = useState<ProjectVetting[]>([])
  const [kycRecords, setKycRecords] = useState<EnhancedKYC[]>([])
  const [milestoneAudits, setMilestoneAudits] = useState<MilestoneAudit[]>([])
  const [fundFlows, setFundFlows] = useState<FundFlow[]>([])
  const [contractTemplates, setContractTemplates] = useState<ContractTemplate[]>([])
  const [generatedContracts, setGeneratedContracts] = useState<GeneratedContract[]>([])
  const [enhancedMilestones, setEnhancedMilestones] = useState<EnhancedMilestone[]>([])
  const [projectTimelines, setProjectTimelines] = useState<ProjectTimeline[]>([])
  const [orderFreezes, setOrderFreezes] = useState<OrderFreeze[]>([])
  const [distributionEvents, setDistributionEvents] = useState<DistributionEvent[]>([])
  const [sellOrders, setSellOrders] = useState<SellOrder[]>([])
  const [buyOrders, setBuyOrders] = useState<BuyOrder[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(false)

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockUsers: User[] = [
      {
        id: "1",
        email: "john.investor@example.com",
        firstName: "John",
        lastName: "Smith",
        role: "investor",
        kycStatus: "submitted",
        amlStatus: "verified",
        verificationLevel: "enhanced",
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-16"),
      },
      {
        id: "2",
        email: "jane.developer@example.com",
        firstName: "Jane",
        lastName: "Doe",
        role: "developer",
        kycStatus: "approved",
        amlStatus: "verified",
        verificationLevel: "institutional",
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-01-20"),
      },
      {
        id: "3",
        email: "bob.manager@example.com",
        firstName: "Bob",
        lastName: "Johnson",
        role: "property_manager",
        kycStatus: "pending",
        amlStatus: "pending",
        verificationLevel: "basic",
        createdAt: new Date("2024-01-20"),
        updatedAt: new Date("2024-01-20"),
      },
    ]

    const mockAnalytics: SystemAnalytics = {
      totalUsers: 1252,
      activeUsers: 892,
      newUsersThisMonth: 89,
      totalProjects: 46,
      activeProjects: 23,
      completedProjects: 19,
      totalInvestments: 15350000,
      platformRevenue: 712500,
      kycApprovalRate: 94.5,
      averageProjectDuration: 18,
      userGrowthRate: 15.3,
      projectSuccessRate: 86.4,
      complianceScore: 96.8,
      amlAlerts: 2,
      pendingVettings: 5,
      fundsInEscrow: 1750000,
      distributionsPending: 1400000
    }

    const mockProjectVettings: ProjectVetting[] = [
      {
        id: "pv1",
        projectId: "proj1",
        projectName: "Luxury Apartments Southbank",
        developerId: "dev1",
        developerName: "Premium Developments Pty Ltd",
        submittedAt: new Date("2024-01-20"),
        status: "submitted",
        vettingScore: 82,
        complianceChecks: [
          {
            id: "cc1",
            type: "financial_regulation",
            name: "ASIC Compliance Check",
            status: "passed",
            details: "All ASIC requirements met for managed investment scheme",
            checkedAt: new Date("2024-01-21")
          },
          {
            id: "cc2",
            type: "kyc_aml",
            name: "Developer KYC/AML Verification",
            status: "passed",
            details: "Enhanced due diligence completed",
            checkedAt: new Date("2024-01-21")
          }
        ],
        riskAssessment: {
          id: "ra1",
          overallRisk: "medium",
          financialRisk: 3,
          legalRisk: 2,
          operationalRisk: 4,
          reputationalRisk: 2,
          factors: [
            {
              category: "Market Risk",
              description: "Property market volatility in premium segment",
              impact: "medium",
              likelihood: "medium",
              severity: 6
            }
          ],
          mitigationStrategies: [
            "Diversified investment structure",
            "Independent valuations",
            "Construction insurance"
          ],
          reviewDate: new Date("2024-07-01")
        },
        dueDate: new Date("2024-02-15")
      }
    ]

    const mockKycRecords: EnhancedKYC[] = [
      {
        id: "kyc1",
        userId: "1",
        userType: "individual",
        verificationLevel: "enhanced",
        status: "in_progress",
        documents: [
          {
            id: "doc1",
            type: "identity",
            subType: "passport",
            fileName: "passport.pdf",
            fileUrl: "/docs/passport.pdf",
            status: "verified",
            verificationMethod: "manual",
            verifiedAt: new Date("2024-01-16")
          }
        ],
        screeningResults: [
          {
            id: "screen1",
            type: "pep",
            provider: "WorldCheck",
            result: "clear",
            details: {},
            screenedAt: new Date("2024-01-16")
          }
        ],
        riskRating: "low",
        lastReviewDate: new Date("2024-01-15"),
        nextReviewDate: new Date("2025-01-15"),
        notes: ["Initial verification completed successfully"]
      }
    ]

    setUsers(mockUsers)
    setAnalytics(mockAnalytics)
    setProjectVettings(mockProjectVettings)
    setKycRecords(mockKycRecords)

    // Mock data for enhanced milestone management
    const mockEnhancedMilestones: EnhancedMilestone[] = [
      {
        id: "em1",
        projectId: "proj1",
        name: "Foundation & Site Preparation",
        description: "Complete site preparation including excavation, foundation pouring, and utility connections",
        originalDate: new Date("2024-02-15"),
        currentDate: new Date("2024-02-15"),
        paymentAmount: 250000,
        status: "submitted",
        isOriginal: true,
        completionPercentage: 75,
        deliverables: [
          { 
            id: "d1", 
            name: "Site survey completed", 
            type: "document",
            status: "approved", 
            submittedAt: new Date(), 
            fileUrl: "survey-report.pdf" 
          },
          { 
            id: "d2", 
            name: "Foundation poured", 
            type: "progress_photo",
            status: "submitted", 
            submittedAt: new Date(), 
            fileUrl: "foundation-photos.pdf" 
          }
        ],
        complianceChecks: [
          {
            id: "cc1",
            type: "permits",
            name: "Building Permit Verification",
            status: "passed",
            details: "Valid building permit on file",
            checkedAt: new Date()
          }
        ],
        extensionRequests: [],
        paymentReleased: false
      }
    ]

    const mockProjectTimelines: ProjectTimeline[] = [
      {
        id: "pt1",
        projectId: "proj1",
        originalCompletion: new Date("2024-08-15"),
        currentEstimatedCompletion: new Date("2024-08-15"),
        status: "on_track",
        extensionsGranted: 0,
        totalExtensionTime: 0,
        milestones: [],
        investorImpact: {
          affectedInvestors: 45,
          totalInvestment: 2500000,
          proposedSolution: "No impact expected"
        }
      }
    ]

    const mockOrderFreezes: OrderFreeze[] = [
      {
        id: "of1",
        projectId: "proj1",
        projectName: "Luxury Apartments Southbank",
        freezeType: "all_orders",
        reason: "Pending milestone review - temporary suspension of trading while construction documentation is verified",
        startDate: new Date(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        status: "active",
        createdBy: user?.id || "admin",
        createdAt: new Date(),
        affectedOrders: ["so1", "so2", "bo1"],
        notificationSent: true
      }
    ]

    const mockProjects: Project[] = [
      {
        id: "hardy-st-duplex",
        name: "25 Hardy St Duplex",
        developerId: "dev-hardy",
        status: "completed",
        totalInvestment: 2850000,
        investorCount: 2
      },
      {
        id: "proj1",
        name: "Luxury Apartments Southbank",
        developerId: "dev1",
        status: "active",
        totalInvestment: 2500000,
        investorCount: 45
      },
      {
        id: "proj2", 
        name: "Brisbane Riverside Development",
        developerId: "dev2",
        status: "active",
        totalInvestment: 3200000,
        investorCount: 62
      }
    ]

    const mockSellOrders: SellOrder[] = [
      {
        id: "so1",
        userId: "u1",
        tokenHoldingId: "th1",
        projectId: "proj1",
        projectName: "Luxury Apartments Southbank",
        tokenAmount: 1000,
        originalPrice: 100,
        askingPrice: 105,
        orderType: "limit",
        status: "active",
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    ]

    const mockBuyOrders: BuyOrder[] = [
      {
        id: "bo1",
        userId: "u2",
        projectId: "proj1",
        projectName: "Luxury Apartments Southbank",
        tokenAmount: 500,
        bidPrice: 98,
        orderType: "limit",
        status: "active",
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    ]

    setEnhancedMilestones(mockEnhancedMilestones)
    setProjectTimelines(mockProjectTimelines)
    setOrderFreezes(mockOrderFreezes)
    setDistributionEvents([])
    setSellOrders(mockSellOrders)
    setBuyOrders(mockBuyOrders)
    setProjects(mockProjects)
  }, [user?.id])

  // Event handlers for admin actions
  const handleApproveProjectVetting = async (vettingId: string, notes?: string) => {
    setProjectVettings(prev => 
      prev.map(v => 
        v.id === vettingId 
          ? { ...v, status: "approved", reviewedBy: user?.id, reviewedAt: new Date() }
          : v
      )
    )
  }

  const handleRejectProjectVetting = async (vettingId: string, reason: string) => {
    setProjectVettings(prev => 
      prev.map(v => 
        v.id === vettingId 
          ? { 
              ...v, 
              status: "rejected", 
              rejectionReason: reason, 
              reviewedBy: user?.id, 
              reviewedAt: new Date() 
            }
          : v
      )
    )
  }

  const handleApproveKYC = async (kycId: string, notes?: string) => {
    setKycRecords(prev => 
      prev.map(k => 
        k.id === kycId 
          ? { ...k, status: "completed", reviewedBy: user?.id }
          : k
      )
    )
  }

  const handleRejectKYC = async (kycId: string, reason: string) => {
    setKycRecords(prev => 
      prev.map(k => 
        k.id === kycId 
          ? { ...k, status: "failed", notes: [...k.notes, `Rejected: ${reason}`] }
          : k
      )
    )
  }

  const handleFlagAML = async (kycId: string, reason: string) => {
    setKycRecords(prev => 
      prev.map(k => 
        k.id === kycId 
          ? { ...k, riskRating: "high", notes: [...k.notes, `AML Flag: ${reason}`] }
          : k
      )
    )
  }

  // Enhanced milestone management handlers
  const handleApproveMilestone = async (milestoneId: string, notes?: string) => {
    setEnhancedMilestones(prev => 
      prev.map(m => 
        m.id === milestoneId 
          ? { ...m, status: "approved", reviewedBy: user?.id, reviewedAt: new Date() }
          : m
      )
    )
  }

  const handleRequestExtension = async (milestoneId: string, extension: Partial<MilestoneExtension>) => {
    console.log("Extension requested for milestone:", milestoneId, extension)
    // Implementation would create extension request
  }

  const handleApproveExtension = async (extensionId: string, approved: boolean, reason?: string) => {
    console.log("Extension", approved ? "approved" : "rejected", "for:", extensionId, reason)
    // Implementation would update extension status
  }

  const handleReleaseFunds = async (milestoneId: string, amount: number) => {
    setEnhancedMilestones(prev => 
      prev.map(m => 
        m.id === milestoneId 
          ? { ...m, paymentReleased: true, paymentReleasedAt: new Date() }
          : m
      )
    )
  }

  const handleFreezeOrders = async (projectId: string, freeze: Partial<OrderFreeze>) => {
    const newFreeze: OrderFreeze = {
      id: Date.now().toString(),
      projectId,
      projectName: freeze.projectName || "Unknown Project",
      freezeType: freeze.freezeType || "all_orders",
      reason: freeze.reason || "",
      startDate: freeze.startDate || new Date(),
      endDate: freeze.endDate || new Date(),
      status: "active",
      createdBy: user?.id || "",
      createdAt: new Date(),
      affectedOrders: [],
      notificationSent: false
    }

    setOrderFreezes(prev => [...prev, newFreeze])
  }

  const handleUpdateFreeze = async (freezeId: string, updates: Partial<OrderFreeze>) => {
    setOrderFreezes(prev => 
      prev.map(f => 
        f.id === freezeId 
          ? { ...f, ...updates }
          : f
      )
    )
  }

  const handleCancelFreeze = async (freezeId: string, reason?: string) => {
    setOrderFreezes(prev => 
      prev.map(f => 
        f.id === freezeId 
          ? { 
              ...f, 
              status: "cancelled", 
              cancelledBy: user?.id, 
              cancelledAt: new Date()
            }
          : f
      )
    )
  }

  const handleExtendFreeze = async (freezeId: string, additionalHours: number, reason: string) => {
    setOrderFreezes(prev => 
      prev.map(f => {
        if (f.id === freezeId) {
          const newEndDate = new Date(f.endDate)
          newEndDate.setHours(newEndDate.getHours() + additionalHours)
          
          return {
            ...f,
            endDate: newEndDate,
            isExtended: true,
            extensionHistory: [
              ...(f.extensionHistory || []),
              {
                id: Date.now().toString(),
                originalEndDate: f.endDate,
                newEndDate,
                reason,
                extendedBy: user?.id || "",
                extendedAt: new Date()
              }
            ]
          }
        }
        return f
      })
    )
  }

  const handleCreateOrderFreeze = async (freeze: Partial<OrderFreeze>) => {
    const projectId = freeze.projectId || ""
    await handleFreezeOrders(projectId, freeze)
  }

  const handleDistributeFunds = async (distributionEvent: Partial<DistributionEvent>) => {
    console.log("Distribute funds:", distributionEvent)
    // Implementation would create distribution event
  }

  // Legacy handlers
  const handleApproveDocument = async (documentId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === documentId ? { ...doc, status: "approved", reviewedAt: new Date(), reviewedBy: user?.id } : doc,
      ),
    )
  }

  const handleRejectDocument = async (documentId: string, reason: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === documentId
          ? {
              ...doc,
              status: "rejected",
              rejectionReason: reason,
              reviewedAt: new Date(),
              reviewedBy: user?.id,
            }
          : doc,
      ),
    )
  }

  const handleViewUser = (userId: string) => {
    console.log("View user:", userId)
  }

  const handleSendEmail = (userId: string) => {
    console.log("Send email to user:", userId)
  }

  // Calculate legacy stats for compatibility
  const pendingDocuments = documents.filter((doc) => doc.status === "submitted")
  const stats = {
    totalUsers: analytics.totalUsers,
    pendingDocuments: pendingDocuments.length,
    approvedDocuments: documents.filter((doc) => doc.status === "approved").length,
    rejectedDocuments: documents.filter((doc) => doc.status === "rejected").length,
    completedKYCs: users.filter((user) => user.kycStatus === "approved").length,
    newUsersThisWeek: users.filter((user) => {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return new Date(user.createdAt) > weekAgo
    }).length,
  }

  if (user?.role !== "luxivana_admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You don't have permission to access the admin dashboard.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-balance">Luxivana Admin Dashboard</h2>
          <p className="text-muted-foreground text-pretty">
            Comprehensive platform management with compliance and regulatory oversight
          </p>
        </div>
        <div className="flex items-center gap-2">
          {analytics.amlAlerts > 0 && (
            <Badge variant="destructive" className="animate-pulse">
              {analytics.amlAlerts} AML Alert{analytics.amlAlerts > 1 ? "s" : ""}
            </Badge>
          )}
          {analytics.pendingVettings > 0 && (
            <Badge variant="secondary" className="bg-orange-100 text-orange-800">
              {analytics.pendingVettings} Pending Vetting{analytics.pendingVettings > 1 ? "s" : ""}
            </Badge>
          )}
          {pendingDocuments.length > 0 && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              {pendingDocuments.length} Pending Review{pendingDocuments.length > 1 ? "s" : ""}
            </Badge>
          )}
        </div>
      </div>

      {/* High Priority Alerts */}
      {(analytics.amlAlerts > 0 || analytics.complianceScore < 85) && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">Critical Attention Required</AlertTitle>
          <AlertDescription className="text-red-700">
            {analytics.amlAlerts > 0 && `${analytics.amlAlerts} AML alerts requiring immediate action. `}
            {analytics.complianceScore < 85 && `Compliance score (${analytics.complianceScore}%) below target threshold.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Developer Deposit Notifications */}
      <Alert className="border-green-200 bg-green-50">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertTitle className="text-green-800">Developer Fund Deposit Received</AlertTitle>
        <AlertDescription className="text-green-700">
          25 Hardy St Duplex: Developer has deposited $1,750,000 into escrow account. Ready to initiate distributions to 2 investors.
        </AlertDescription>
      </Alert>

      <AdminStats stats={stats} />

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-10">
          <TabsTrigger value="overview" className="flex items-center gap-1 text-xs">
            <BarChart3 className="h-3 w-3" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="vetting" className="flex items-center gap-1 text-xs">
            <Scale className="h-3 w-3" />
            Vetting
          </TabsTrigger>
          <TabsTrigger value="kyc-aml" className="flex items-center gap-1 text-xs">
            <Shield className="h-3 w-3" />
            KYC/AML
          </TabsTrigger>
          <TabsTrigger value="milestones" className="flex items-center gap-1 text-xs">
            <DollarSign className="h-3 w-3" />
            Milestones
          </TabsTrigger>
          <TabsTrigger value="enhanced-milestones" className="flex items-center gap-1 text-xs">
            <Clock className="h-3 w-3" />
            Timeline
          </TabsTrigger>
          <TabsTrigger value="trading" className="flex items-center gap-1 text-xs">
            <TrendingUp className="h-3 w-3" />
            Trading
          </TabsTrigger>
          <TabsTrigger value="contracts" className="flex items-center gap-1 text-xs">
            <FileText className="h-3 w-3" />
            Contracts
          </TabsTrigger>
          <TabsTrigger value="compliance" className="flex items-center gap-1 text-xs">
            <CheckCircle className="h-3 w-3" />
            Compliance
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-1 text-xs">
            <Users className="h-3 w-3" />
            Users
          </TabsTrigger>
          <TabsTrigger value="investments" className="flex items-center gap-1 text-xs">
            <Target className="h-3 w-3" />
            Investments
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-1 text-xs">
            <Settings className="h-3 w-3" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Platform Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Platform Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{analytics.activeUsers}</div>
                    <div className="text-xs text-muted-foreground">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{analytics.activeProjects}</div>
                    <div className="text-xs text-muted-foreground">Active Projects</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>User Growth</span>
                    <span className="font-medium text-green-600">+{analytics.userGrowthRate}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Project Success Rate</span>
                    <span className="font-medium text-green-600">{analytics.projectSuccessRate}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Financial Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-purple-600" />
                  Financial Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Platform Revenue</span>
                    <span className="font-bold text-purple-600">${analytics.platformRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Funds in Escrow</span>
                    <span className="font-medium">${analytics.fundsInEscrow.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Investments</span>
                    <span className="font-medium">${analytics.totalInvestments.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending Distributions</span>
                    <span className="font-medium text-orange-600">${analytics.distributionsPending.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compliance Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Compliance Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{analytics.complianceScore}%</div>
                  <div className="text-sm text-muted-foreground">Overall Compliance Score</div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>KYC Approval Rate</span>
                    <span className="font-medium">{analytics.kycApprovalRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>AML Alerts</span>
                    <span className={analytics.amlAlerts > 0 ? "font-medium text-red-600" : "font-medium text-green-600"}>
                      {analytics.amlAlerts > 0 ? analytics.amlAlerts : "None"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Regulatory Status</span>
                    <span className="font-medium text-green-600">Compliant</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="vetting" className="space-y-6">
          <ProjectVettingComponent
            vettings={projectVettings}
            onApprove={handleApproveProjectVetting}
            onReject={handleRejectProjectVetting}
            onRequestChanges={(vettingId, changes) => console.log("Request changes", vettingId, changes)}
          />
        </TabsContent>

        <TabsContent value="kyc-aml" className="space-y-6">
          <KYCAMLCompliance
            kycRecords={kycRecords}
            onApproveKYC={handleApproveKYC}
            onRejectKYC={handleRejectKYC}
            onRequestAdditionalDocs={(kycId, docs) => console.log("Request docs", kycId, docs)}
            onFlagAML={handleFlagAML}
          />
        </TabsContent>

        <TabsContent value="milestones" className="space-y-6">
          <MilestoneFundManagement
            milestoneAudits={milestoneAudits}
            fundFlows={fundFlows}
            onApproveMilestone={(id, notes) => console.log("Approve milestone", id, notes)}
            onRejectMilestone={(id, reason) => console.log("Reject milestone", id, reason)}
            onReleaseFunds={(id, amount) => console.log("Release funds", id, amount)}
            onAuditTransaction={(id) => console.log("Audit transaction", id)}
          />
        </TabsContent>

        <TabsContent value="enhanced-milestones" className="space-y-6">
          <EnhancedMilestoneManagement
            milestones={enhancedMilestones}
            projectTimelines={projectTimelines}
            orderFreezes={orderFreezes}
            distributionEvents={distributionEvents}
            onApproveMilestone={handleApproveMilestone}
            onRequestExtension={handleRequestExtension}
            onApproveExtension={handleApproveExtension}
            onReleaseFunds={handleReleaseFunds}
            onFreezeOrders={handleFreezeOrders}
            onDistributeFunds={handleDistributeFunds}
          />
        </TabsContent>

        <TabsContent value="trading" className="space-y-6">
          <OrderFreezeManagement
            orderFreezes={orderFreezes}
            sellOrders={sellOrders}
            buyOrders={buyOrders}
            projects={projects}
            onCreateFreeze={handleCreateOrderFreeze}
            onUpdateFreeze={handleUpdateFreeze}
            onCancelFreeze={handleCancelFreeze}
            onExtendFreeze={handleExtendFreeze}
          />
        </TabsContent>

        <TabsContent value="contracts" className="space-y-6">
          <ContractDocumentManagement
            templates={contractTemplates}
            generatedContracts={generatedContracts}
            onCreateTemplate={(template) => console.log("Create template", template)}
            onUpdateTemplate={(id, updates) => console.log("Update template", id, updates)}
            onGenerateContract={(templateId, projectId, variables) => console.log("Generate contract", templateId, projectId, variables)}
            onApproveContract={(contractId) => console.log("Approve contract", contractId)}
          />
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <ComplianceReporting
            analytics={analytics}
            onGenerateReport={(type, dateRange) => console.log("Generate report", type, dateRange)}
            onExportData={(type) => console.log("Export data", type)}
          />
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <UserManagement users={users} onViewUser={handleViewUser} onSendEmail={handleSendEmail} />
          
          {pendingDocuments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Pending Document Reviews</CardTitle>
                <CardDescription>Review and approve or reject submitted KYC documents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {pendingDocuments.map((document) => {
                    const documentUser = users.find((u) => u.id === document.userId)
                    if (!documentUser) return null

                    return (
                      <DocumentReview
                        key={document.id}
                        document={document}
                        user={documentUser}
                        onApprove={handleApproveDocument}
                        onReject={handleRejectDocument}
                      />
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="investments" className="space-y-6">
          <InvestmentManagement 
            opportunities={mockInvestmentOpportunities}
            investmentRequests={mockInvestmentRequests}
            invitations={mockInvestorInvitations}
            investorLists={mockInvestorLists}
            ledgerEntries={mockLedgerEntries}
            calculations={mockInvestmentCalculations}
            communications={mockInvestmentCommunications}
            onCreateOpportunity={(opportunity) => {
              console.log("Creating opportunity:", opportunity)
            }}
            onUpdateOpportunity={(id, updates) => {
              console.log("Updating opportunity:", id, updates)
            }}
            onApproveInvestment={(requestId, notes) => {
              console.log("Approving investment:", requestId, notes)
            }}
            onRejectInvestment={(requestId, reason) => {
              console.log("Rejecting investment:", requestId, reason)
            }}
            onSendInvitation={(invitation) => {
              console.log("Sending invitation:", invitation)
            }}
            onProcessPayment={(requestId) => {
              console.log("Processing payment:", requestId)
            }}
            onSendCommunication={(communication) => {
              console.log("Sending communication:", communication)
            }}
            onAuditLedger={(entryId) => {
              console.log("Auditing ledger:", entryId)
            }}
          />
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <SystemSettings />
        </TabsContent>
      </Tabs>
    </div>
  )
}
