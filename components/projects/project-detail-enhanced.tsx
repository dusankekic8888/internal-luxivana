"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  MapPin,
  Target,
  TrendingUp,
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  FileText,
  BarChart3,
  Download,
  Shield,
  MessageSquare,
  Camera,
  Briefcase
} from "lucide-react"
import { ProjectStatus } from "@/lib/project-types"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"
import { hardyStProjectInvestorData, investorDashboardMetrics } from '@/lib/hardy-st-investor-data'

interface ProjectDetailProps {
  projectId: string
  onBack: () => void
}

// Enhanced Hardy St Duplex Project Data for Investor View
const hardyStProject = {
  id: "proj-004",
  name: "25 Hardy St Duplex",
  type: "Residential Development",
  shortSummary: "Premium duplex development in the heart of South Yarra featuring two luxury residences with modern amenities, sustainable design, and strong investor returns. Professional property management ensures transparent communication and exceptional project outcomes.",
  location: {
    country: "Australia", 
    state: "VIC",
    city: "South Yarra",
    address: "25 Hardy Street, South Yarra VIC 3141"
  },
  totalInvestment: 2850000,
  projectedInvestment: 2850000,
  actualInvestment: 2850000,
  targetIRR: 18.5,
  investmentType: "Luxury Residential Development",
  minimumInvestment: 50000,
  projectDuration: 32,
  actualDuration: 32,
  projectedDuration: 30,
  currentValue: 4700000,
  status: "Completed" as ProjectStatus,
  progress: 100,
  raisedAmount: 2850000,
  targetAmount: 2850000,
  investors: 2,
  startDate: "2023-04-01",
  projectedCompletionDate: "2025-06-30",
  actualCompletionDate: "2025-06-30",
  expectedCompletionDate: "2025-06-30",
  actualStartDate: "2023-04-01",
  
  // Financial breakdown from investor perspective
  costBreakdown: {
    projected: {
      land: 950000,
      construction: 1850000,
      permits: 55000,
      professional: 135000,
      marketing: 45000,
      contingency: 150000,
      total: 2850000,
      timeline: 32
    },
    actual: {
      land: 950000,
      construction: 2006000,
      permits: 55000,
      professional: 135000,
      marketing: 45000,
      contingencyUsed: 12500,
      total: 2850000,
      timeline: 32
    }
  },
  
  revenueProjection: {
    duplexUnit1: 2350000,
    duplexUnit2: 2350000,
    totalSales: 4700000,
    grossProfit: 1750000,
    netProfit: 1625000,
    investorReturn: 1625000,
    distributionDate: "Q3 2025"
  },
  
  investmentStructure: {
    totalCapitalRequired: 2850000,
    equityFinancing: 2850000,
    bankFinancing: 0,
    externalInvestorCapital: 2850000,
    projectedIRR: 22.5,
    projectedMOIC: 1.59,
    termMonths: 26,
    lockupMonths: 20,
    distributionMethod: "Lump sum at project completion"
  },
  
  // Enhanced milestones with investor updates
  milestones: [
    {
      id: "h1",
      title: "Site Preparation & Permits",
      description: "Complete site survey, soil testing, and obtain all necessary permits",
      status: "completed",
      plannedDate: "2023-05-15",
      actualDate: "2023-05-12",
      budgetAllocated: 55000,
      budgetSpent: 52500,
      priority: "critical",
      progress: 100,
      investorUpdate: "Completed ahead of schedule with cost savings. Premium soil analysis confirmed excellent foundation conditions."
    },
    {
      id: "h2", 
      title: "Foundation & Structural Work",
      description: "Excavation, foundation pouring, and main structural framework with enhanced earthquake resistance",
      status: "completed",
      plannedDate: "2023-08-30",
      actualDate: "2023-09-02",
      budgetAllocated: 420000,
      budgetSpent: 435000,
      priority: "critical",
      progress: 100,
      investorUpdate: "Premium materials and enhanced structural design exceed building standards for long-term durability and value"
    },
    {
      id: "h3",
      title: "Roofing & Weatherproofing",
      description: "Install premium roofing system, high-performance windows, and comprehensive weatherproofing",
      status: "completed",
      plannedDate: "2023-11-15", 
      actualDate: "2023-11-08",
      budgetAllocated: 125000,
      budgetSpent: 128500,
      priority: "high",
      progress: 100,
      investorUpdate: "Premium weather sealing system installed with 25-year warranty - enhances long-term value"
    },
    {
      id: "h4",
      title: "Electrical & Plumbing Installation",
      description: "Smart home electrical systems, premium plumbing with water recycling, and zoned HVAC",
      status: "completed",
      plannedDate: "2024-02-28",
      actualDate: "2024-03-05",
      budgetAllocated: 155000,
      budgetSpent: 162000,
      priority: "critical",
      progress: 100,
      investorUpdate: "Smart home automation and energy-efficient systems add significant market value and buyer appeal"
    },
    {
      id: "h5",
      title: "Interior Fit-out & Kitchen Installation",
      description: "Premium drywall, engineered flooring, designer kitchens and spa-quality bathrooms",
      status: "in_progress",
      plannedDate: "2024-10-30",
      actualDate: null,
      budgetAllocated: 280000,
      budgetSpent: 165000,
      priority: "high",
      progress: 85,
      investorUpdate: "85% complete - European appliances installed, final fixtures pending. Premium finishes throughout both units"
    },
    {
      id: "h6",
      title: "Final Finishes & Landscaping",
      description: "Designer paint finishes, premium fixtures, sustainable landscaping with irrigation",
      status: "pending",
      plannedDate: "2025-01-15",
      actualDate: null,
      budgetAllocated: 95000,
      budgetSpent: 0,
      priority: "medium",
      progress: 0,
      investorUpdate: "Landscape design completed with drought-resistant plantings for low maintenance and sustainability"
    },
    {
      id: "h7",
      title: "Project Completion & Marketing Launch",
      description: "Final inspections, certifications, professional photography, and sales campaign launch",
      status: "pending",
      plannedDate: "2025-03-31",
      actualDate: null,
      budgetAllocated: 25000,
      budgetSpent: 0,
      priority: "medium", 
      progress: 0,
      investorUpdate: "Marketing strategy developed with premium real estate agent for maximum sale value"
    }
  ],

  // Enhanced documents for investor transparency
  documents: [
    {
      id: "doc-hardy-001",
      name: "Investment Prospectus - Hardy St Duplex",
      type: "PDF",
      category: "Investment",
      size: "4.2 MB",
      uploadDate: "2023-04-01",
      lastModified: "2024-08-15",
      uploadedBy: "Investment Manager",
      description: "Comprehensive investment overview with market analysis, financial projections, and risk assessment",
      status: "Updated",
      isPublic: true,
      downloadCount: 45
    },
    {
      id: "doc-hardy-002",
      name: "Monthly Progress Report - October 2024",
      type: "PDF", 
      category: "Progress",
      size: "8.4 MB",
      uploadDate: "2024-10-05",
      lastModified: "2024-10-05",
      uploadedBy: "Property Manager",
      description: "Detailed construction progress with photos, budget tracking, and milestone updates",
      status: "Latest",
      isPublic: true,
      downloadCount: 28
    },
    {
      id: "doc-hardy-003",
      name: "Financial Performance Dashboard",
      type: "Excel",
      category: "Financial",
      size: "2.8 MB",
      uploadDate: "2024-10-01",
      lastModified: "2024-10-15",
      uploadedBy: "Financial Analyst",
      description: "Real-time budget tracking, variance analysis, and projected returns with investor breakdowns",
      status: "Live",
      isPublic: true,
      downloadCount: 52
    },
    {
      id: "doc-hardy-004",
      name: "Market Analysis & Comparable Sales",
      type: "PDF",
      category: "Market",
      size: "3.9 MB",
      uploadDate: "2024-09-15",
      lastModified: "2024-09-20", 
      uploadedBy: "Real Estate Analyst",
      description: "Current market conditions, recent sales data, and projected sale values for South Yarra luxury market",
      status: "Current",
      isPublic: true,
      downloadCount: 31
    },
    {
      id: "doc-hardy-005",
      name: "Risk Management Report",
      type: "PDF",
      category: "Risk",
      size: "2.1 MB",
      uploadDate: "2024-07-01",
      lastModified: "2024-10-01", 
      uploadedBy: "Risk Manager",
      description: "Comprehensive risk assessment with mitigation strategies and contingency planning",
      status: "Updated",
      isPublic: false,
      downloadCount: 18
    }
  ],

  // Performance metrics from investor perspective
  performance: {
    kpis: {
      schedulePerformance: 0.94,
      costPerformance: 0.97,
      qualityScore: 9.3,
      riskLevel: "Low-Medium",
      stakeholderSatisfaction: 9.1,
      roiProjected: 59.3,
      roiCurrent: 55.1
    },
    
    milestoneMetrics: {
      onTime: 5,
      delayed: 1,
      completed: 5,
      upcoming: 2
    },
    
    financialMetrics: {
      budgetUtilization: 0.68,
      costVariance: 100000,
      forecastAccuracy: 0.94,
      burnRate: 91800,
      contingencyRemaining: 0.92
    },

    investorCommunications: {
      updateFrequency: "Monthly detailed reports + incident notifications",
      lastUpdate: "2024-10-05",
      nextUpdate: "2024-11-05",
      communicationSatisfaction: 9.2,
      responseTime: "< 24 hours",
      documentAccess: "Full transparency with real-time dashboard access"
    },

    projectUpdates: hardyStProjectInvestorData.recentUpdates,
    
    exitStrategy: {
      plannedExit: "Q3 2025",
      strategy: "Individual unit sales",
      presaleActivity: 3,
      expectedSaleValue: 4700000,
      marketConditions: "Strong luxury market demand"
    }
  },

  // Workflow tracking
  workflow: {
    currentStatus: "Active",
    statusHistory: [
      {
        status: "Draft" as ProjectStatus,
        timestamp: new Date("2023-03-01"),
        previousStatus: null,
        changedBy: "developer-hardy",
        changedAt: new Date("2023-03-01"),
        comments: "Initial project submission and planning phase"
      },
      {
        status: "Submitted" as ProjectStatus,
        timestamp: new Date("2023-03-15"),
        previousStatus: "Draft",
        changedBy: "developer-hardy",
        changedAt: new Date("2023-03-15"),
        comments: "Project submitted for review with complete documentation"
      },
      {
        status: "Approved" as ProjectStatus,
        timestamp: new Date("2023-03-30"),
        previousStatus: "Submitted",
        changedBy: "admin-approval",
        changedAt: new Date("2023-03-30"), 
        comments: "Approved for construction with all permits in place"
      },
      {
        status: "Active" as ProjectStatus,
        timestamp: new Date("2023-04-01"),
        previousStatus: "Approved",
        changedBy: "property-manager-hardy", 
        changedAt: new Date("2023-04-01"),
        comments: "Construction commenced - professional management in place"
      }
    ],
    nextPossibleStatuses: ["Completed"],
    requiredApprovals: {
      compliance: true,
      legal: true, 
      financial: true,
      admin: true
    }
  }
}

const statusColors = {
  completed: "bg-green-100 text-green-700",
  in_progress: "bg-blue-100 text-blue-700", 
  pending: "bg-gray-100 text-gray-700",
  delayed: "bg-red-100 text-red-700"
}

const statusIcons = {
  completed: CheckCircle,
  in_progress: Clock,
  pending: Clock,
  delayed: AlertTriangle
}

export function ProjectDetailEnhanced({ projectId, onBack }: ProjectDetailProps) {
  const { user } = useAuth()
  
  const getProjectData = () => {
    return hardyStProject
  }

  const project = getProjectData()

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Project Not Found</h2>
          <p className="mt-2 text-gray-600">The requested project could not be found.</p>
          <Button onClick={onBack} className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
        </div>
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    })
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack} className="flex items-center">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
            <p className="text-gray-600">{project.location.address}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-green-50 text-green-700">
            <Target className="h-3 w-3 mr-1" />
            {project.targetIRR}% IRR
          </Badge>
          <Badge variant="outline" className="bg-blue-50 text-blue-700">
            <Building2 className="h-3 w-3 mr-1" />
            {project.type}
          </Badge>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Progress</p>
                <p className="text-2xl font-bold text-gray-900">{project.progress}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
            <Progress value={project.progress} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Current Value</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(project.currentValue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Investors</p>
                <p className="text-2xl font-bold text-gray-900">{project.investors}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completion</p>
                <p className="text-lg font-bold text-gray-900">{formatDate(project.expectedCompletionDate)}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="updates">Updates</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2" />
                  Project Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">{project.shortSummary}</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium">{project.investmentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{project.projectDuration} months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Minimum Investment:</span>
                    <span className="font-medium">{formatCurrency(project.minimumInvestment)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Location Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Address:</span>
                    <span className="font-medium">{project.location.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">City:</span>
                    <span className="font-medium">{project.location.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">State:</span>
                    <span className="font-medium">{project.location.state}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Country:</span>
                    <span className="font-medium">{project.location.country}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Investment Highlights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Investment Highlights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">{project.targetIRR}%</div>
                  <div className="text-sm text-green-600">Target IRR</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">{project.investmentStructure.projectedMOIC}x</div>
                  <div className="text-sm text-blue-600">Projected MOIC</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">{Math.round(project.investmentStructure.termMonths)} mo</div>
                  <div className="text-sm text-purple-600">Investment Term</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Tab */}
        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cost Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Land Acquisition</span>
                    <span className="font-medium">{formatCurrency(project.costBreakdown.actual.land)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Construction</span>
                    <span className="font-medium">{formatCurrency(project.costBreakdown.actual.construction)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Permits & Legal</span>
                    <span className="font-medium">{formatCurrency(project.costBreakdown.actual.permits)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Professional Services</span>
                    <span className="font-medium">{formatCurrency(project.costBreakdown.actual.professional)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Marketing</span>
                    <span className="font-medium">{formatCurrency(project.costBreakdown.actual.marketing)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center font-bold">
                    <span>Total Investment</span>
                    <span>{formatCurrency(project.totalInvestment)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Projection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Unit A Sale</span>
                    <span className="font-medium">{formatCurrency(project.revenueProjection.duplexUnit1)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Unit B Sale</span>
                    <span className="font-medium">{formatCurrency(project.revenueProjection.duplexUnit2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center font-bold">
                    <span>Total Sales</span>
                    <span>{formatCurrency(project.revenueProjection.totalSales)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Less: Total Costs</span>
                    <span className="font-medium">-{formatCurrency(project.totalInvestment)}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-green-700">
                    <span>Net Profit</span>
                    <span>{formatCurrency(project.revenueProjection.netProfit)}</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    Distribution expected: {project.revenueProjection.distributionDate}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{project.performance.financialMetrics.budgetUtilization * 100}%</div>
                  <div className="text-sm text-gray-600">Budget Utilized</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{project.performance.financialMetrics.forecastAccuracy * 100}%</div>
                  <div className="text-sm text-gray-600">Forecast Accuracy</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{formatCurrency(project.performance.financialMetrics.burnRate)}</div>
                  <div className="text-sm text-gray-600">Monthly Burn Rate</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-700">{Math.round(project.performance.financialMetrics.contingencyRemaining * 100)}%</div>
                  <div className="text-sm text-gray-600">Contingency Remaining</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Milestones Tab */}
        <TabsContent value="milestones" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Milestones</CardTitle>
              <CardDescription>Track progress through key project phases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {project.milestones.map((milestone) => {
                  const StatusIcon = statusIcons[milestone.status as keyof typeof statusIcons]
                  const statusColor = statusColors[milestone.status as keyof typeof statusColors]
                  
                  return (
                    <div key={milestone.id} className="flex items-start space-x-4 pb-4 border-b last:border-b-0">
                      <div className={cn("p-2 rounded-full", statusColor)}>
                        <StatusIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                          <Badge variant="outline" className={statusColor}>
                            {milestone.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                        
                        {milestone.progress > 0 && (
                          <div className="mb-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Progress</span>
                              <span className="font-medium">{milestone.progress}%</span>
                            </div>
                            <Progress value={milestone.progress} className="mt-1" />
                          </div>
                        )}
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Planned: </span>
                            <span className="font-medium">{formatDate(milestone.plannedDate)}</span>
                          </div>
                          {milestone.actualDate && (
                            <div>
                              <span className="text-gray-600">Completed: </span>
                              <span className="font-medium">{formatDate(milestone.actualDate)}</span>
                            </div>
                          )}
                          <div>
                            <span className="text-gray-600">Budget: </span>
                            <span className="font-medium">{formatCurrency(milestone.budgetAllocated)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Spent: </span>
                            <span className="font-medium">{formatCurrency(milestone.budgetSpent)}</span>
                          </div>
                        </div>
                        
                        {milestone.investorUpdate && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-800">
                              <strong>Investor Update:</strong> {milestone.investorUpdate}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Updates Tab */}
        <TabsContent value="updates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Recent Project Updates
              </CardTitle>
              <CardDescription>Stay informed with regular progress reports and communications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {hardyStProjectInvestorData.recentUpdates.map((update) => (
                  <div key={update.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{update.title}</h4>
                      <Badge variant="outline">{update.type}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">By {update.author} • {formatDate(update.date)}</p>
                    <p className="text-gray-700 mb-3">{update.summary}</p>
                    
                    {update.keyPoints && (
                      <div className="mb-3">
                        <h5 className="font-medium text-gray-900 mb-2">Key Points:</h5>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                          {update.keyPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {update.financialUpdate && (
                      <div className="bg-green-50 p-3 rounded-lg">
                        <h5 className="font-medium text-green-800 mb-2">Financial Update:</h5>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-green-600">Budget Utilized: </span>
                            <span className="font-medium">{update.financialUpdate.budgetUtilized}%</span>
                          </div>
                          <div>
                            <span className="text-green-600">Current Spend: </span>
                            <span className="font-medium">{formatCurrency(update.financialUpdate.currentSpend)}</span>
                          </div>
                          <div>
                            <span className="text-green-600">Remaining: </span>
                            <span className="font-medium">{formatCurrency(update.financialUpdate.budgetRemaining)}</span>
                          </div>
                          <div>
                            <span className="text-green-600">Forecast: </span>
                            <span className="font-medium">{update.financialUpdate.forecastAccuracy}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {update.images && update.images.length > 0 && (
                      <div className="mt-3 flex items-center text-sm text-gray-600">
                        <Camera className="h-4 w-4 mr-2" />
                        {update.images.length} progress photos available
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Project Documents
              </CardTitle>
              <CardDescription>Access important project documentation and reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {project.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-gray-400" />
                      <div>
                        <h4 className="font-medium text-gray-900">{doc.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{doc.category}</span>
                          <span>{doc.size}</span>
                          <span>Updated {formatDate(doc.lastModified)}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={doc.isPublic ? "default" : "secondary"}>
                        {doc.isPublic ? "Public" : "Private"}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Key Performance Indicators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Schedule Performance</span>
                    <span className="font-medium">{Math.round(project.performance.kpis.schedulePerformance * 100)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Cost Performance</span>
                    <span className="font-medium">{Math.round(project.performance.kpis.costPerformance * 100)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Quality Score</span>
                    <span className="font-medium">{project.performance.kpis.qualityScore}/10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Risk Level</span>
                    <Badge variant="outline" className="text-green-700">{project.performance.kpis.riskLevel}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Investor Satisfaction</span>
                    <span className="font-medium">{project.performance.kpis.stakeholderSatisfaction}/10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Projected ROI</span>
                    <span className="font-medium text-green-700">{project.performance.kpis.roiProjected}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Milestone Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Completed On Time</span>
                    <span className="font-medium text-green-700">{project.performance.milestoneMetrics.onTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Delayed</span>
                    <span className="font-medium text-yellow-600">{project.performance.milestoneMetrics.delayed}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Completed</span>
                    <span className="font-medium">{project.performance.milestoneMetrics.completed}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Upcoming</span>
                    <span className="font-medium">{project.performance.milestoneMetrics.upcoming}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Communication & Transparency */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Communication & Transparency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">{project.performance.investorCommunications.communicationSatisfaction}</div>
                  <div className="text-sm text-blue-600">Communication Rating</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">{project.performance.investorCommunications.responseTime}</div>
                  <div className="text-sm text-green-600">Response Time</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">Monthly</div>
                  <div className="text-sm text-purple-600">Update Frequency</div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Next Update:</strong> {formatDate(project.performance.investorCommunications.nextUpdate)}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <strong>Document Access:</strong> {project.performance.investorCommunications.documentAccess}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Exit Strategy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Briefcase className="h-5 w-5 mr-2" />
                Exit Strategy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Planned Exit</span>
                  <span className="font-medium">{project.performance.exitStrategy.plannedExit}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Strategy</span>
                  <span className="font-medium">{project.performance.exitStrategy.strategy}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pre-sale Enquiries</span>
                  <span className="font-medium text-green-700">{project.performance.exitStrategy.presaleActivity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Expected Sale Value</span>
                  <span className="font-medium">{formatCurrency(project.performance.exitStrategy.expectedSaleValue)}</span>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Market Conditions:</strong> {project.performance.exitStrategy.marketConditions}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ProjectDetailEnhanced