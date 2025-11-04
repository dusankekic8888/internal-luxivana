"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/contexts/auth-context"
import { FeeConfigurationService } from "@/lib/fee-config"
import { 
  Building2, 
  DollarSign, 
  Users, 
  Shield, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  TrendingUp,
  CreditCard,
  Lock,
  Unlock,
  ArrowRightLeft,
  Calculator,
  Receipt,
  Gavel,
  UserCheck,
  BanknoteIcon,
  Wallet,
  ArrowLeft,
  Calendar,
  Mail,
  Bell,
  MessageSquare,
  BarChart3
} from "lucide-react"
import { DeveloperFundsDeposit } from "./developer-funds-deposit"
import { AdminTitleManagement } from "./admin-title-management"
import { InvestorDistribution } from "./investor-distribution"
import { ProjectCompletionSummary } from "./project-completion-summary"
import { InvestorPropertyDashboard } from "@/components/property/investor-property-dashboard"
import { QuarterlyUpdateCreator } from "@/components/updates/quarterly-update-creator-simple"
import { InvestorNotifications } from "@/components/notifications/investor-notifications"
import { InvestorProjectUpdatesViewer } from "@/components/updates/investor-project-updates-viewer"
import { InvestorMeetings } from "@/components/meetings/investor-meetings"
import Link from "next/link"

// Sample data for Hardy St project completion - Synced with project creation data
const projectCompletionData = {
  project: {
    id: "hardy-st-duplex",
    name: "25 Hardy St Duplex",
    status: "DISTRIBUTION_COMPLETE",
    completionDate: "2027-05-03", // Corrected to match final milestone due date
    finalValuation: 4700000, // Conservative market valuation from project detail
    totalInvestment: 2850000, // Actual project cost from creation data
    actualCost: 2950000, // Reflects actual costs with variance
    profit: 1750000, // Updated profit: $4.7M - $2.95M = $1.75M
    developerFee: 0, // Will be calculated dynamically
    adminFee: 0, // Will be calculated dynamically  
    netDistribution: 0, // Will be calculated dynamically
  },
  investors: [
    {
      id: "inv-1",
      name: "James Investor",
      email: "equity@luxivana.com",
      investmentAmount: 1425000, // 50% of $2.85M total investment 
      shareholding: 50,
      expectedReturn: 2125000, // $1.425M + 50% of $1.4M net distribution
      status: "DISTRIBUTION_COMPLETE",
      distributedAmount: 2125000,
      distributionDate: "2027-05-20"
    },
    {
      id: "inv-2", 
      name: "Michael Chen",
      email: "michael@example.com",
      investmentAmount: 1425000, // 50% of $2.85M total investment
      shareholding: 50, 
      expectedReturn: 2125000, // $1.425M + 50% of $1.4M net distribution
      status: "DISTRIBUTION_COMPLETE",
      distributedAmount: 2125000,
      distributionDate: "2027-05-20"
    }
  ],
  titleHold: {
    status: "RELEASED",
    placedDate: "2027-05-10",
    releasedDate: "2027-05-20",
    reason: "PROJECT_COMPLETION_DISTRIBUTION",
    controlledBy: "luxivana_admin",
    releaseConditions: "All investor distributions completed and verified"
  },
  developerDeposit: {
    required: 1750000, // Full profit amount that developer needs to deposit
    deposited: 1750000, // Developer has completed the deposit
    status: "COMPLETED",
    dueDate: "2027-05-20", // Updated to be consistent with completion timeline
    depositedAt: "2027-05-10 14:23:45" // Updated deposit date
  },
  distributionStatus: {
    phase: "COMPLETED", // AWAITING_DEVELOPER_DEPOSIT, TITLE_HOLD_ACTIVE, DISTRIBUTING, COMPLETED
    completedDistributions: 2,
    totalDistributions: 2,
    totalDistributed: 4250000 // Total distributed to both investors
  }
}

interface ProjectCompletionDashboardProps {
  projectId?: string
}

export function ProjectCompletionDashboard({ projectId }: ProjectCompletionDashboardProps) {
  const { user } = useAuth()
  const userRole = user?.role || "investor"
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  
  // Set initial tab based on URL parameter or default based on role
  const getInitialTab = () => {
    if (tabParam && userRole === 'developer' && tabParam === 'deposit') {
      return 'deposit'
    }
    // Default investors to notifications tab to see latest updates
    if (userRole === 'investor') {
      return 'notifications'
    }
    return 'overview'
  }
  
  const [selectedTab, setSelectedTab] = useState(getInitialTab())
  const [showProjectUpdateDialog, setShowProjectUpdateDialog] = useState(false)
  const [showMeetingDialog, setShowMeetingDialog] = useState(false)
  const [updateForm, setUpdateForm] = useState({
    subject: '',
    message: '',
    priority: 'normal',
    sendToAll: true
  })
  const [meetingForm, setMeetingForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: '60',
    meetingType: 'video',
    agenda: '',
    inviteAll: true,
    meetingLink: '',
    phoneNumber: '',
    meetingPassword: '',
    locationAddress: ''
  })

  // Update tab when URL changes
  useEffect(() => {
    if (tabParam && userRole === 'developer' && tabParam === 'deposit') {
      setSelectedTab('deposit')
    }
  }, [tabParam, userRole])

  // Calculate dynamic fees based on current configuration
  const calculateProjectFees = (profit: number) => {
    const distribution = FeeConfigurationService.calculateProfitDistribution(profit)
    return {
      developerFee: distribution.developerAmount,
      adminFee: distribution.luxivanaAmount,
      netDistribution: distribution.investorAmount
    }
  }

  // Calculate fees for the Hardy St project
  const projectProfit = 1750000
  const calculatedFees = calculateProjectFees(projectProfit)
  
  // Update project data with dynamic fees
  const updatedProjectData = {
    ...projectCompletionData,
    project: {
      ...projectCompletionData.project,
      developerFee: calculatedFees.developerFee,
      adminFee: calculatedFees.adminFee,
      netDistribution: calculatedFees.netDistribution
    }
  }

  // Get project data based on projectId or default to Hardy St
  const getProjectData = (id?: string) => {
    if (!id || id === "hardy-st-duplex") {
      return updatedProjectData // Use dynamically calculated Hardy St data
    }
    
    // In real app, fetch data based on projectId
    // For demo, return modified data based on ID
    const baseData = { ...projectCompletionData }
    
    switch (id) {
      case "melbourne-tower": {
        const towerFees = calculateProjectFees(1400000)
        return {
          ...baseData,
          project: {
            ...baseData.project,
            id: "melbourne-tower",
            name: "Collins Street Tower",
            finalValuation: 3500000,
            totalInvestment: 2000000,
            actualCost: 2100000,
            profit: 1400000,
            ...towerFees
          },
          developerDeposit: {
            required: 1400000,
            deposited: 1400000,
            status: "COMPLETED",
            dueDate: "2025-10-20"
          },
          distributionStatus: {
            phase: "DISTRIBUTING",
            completedDistributions: 3,
            totalDistributions: 5,
            totalDistributed: 672000
          }
        }
      }
      case "sydney-waterfront": {
        const waterfrontFees = calculateProjectFees(1300000)
        return {
          ...baseData,
          project: {
            ...baseData.project,
            id: "sydney-waterfront",
            name: "Darling Harbour Waterfront",
            finalValuation: 4200000,
            totalInvestment: 2800000,
            actualCost: 2900000,
            profit: 1300000,
            ...waterfrontFees
          },
          developerDeposit: {
            required: 1300000,
            deposited: 1300000,
            status: "COMPLETED",
            dueDate: "2025-10-20"
          },
          distributionStatus: {
            phase: "DISTRIBUTING",
            completedDistributions: 7,
            totalDistributions: 8,
            totalDistributed: 910000
          }
        }
      }
      default:
        return baseData
    }
  }

  const currentProjectData = getProjectData(projectId)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED": return "bg-green-100 text-green-800"
      case "ACTIVE": return "bg-blue-100 text-blue-800"
      case "PENDING": return "bg-yellow-100 text-yellow-800"
      case "AWAITING_DISTRIBUTION": return "bg-orange-100 text-orange-800"
      case "READY_FOR_COMPLETION": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPhaseDescription = (phase: string) => {
    switch (phase) {
      case "AWAITING_DEVELOPER_DEPOSIT":
        return "Developer must deposit sale proceeds before distributions can begin"
      case "TITLE_HOLD_ACTIVE":
        return "Admin has placed title hold - distributions can proceed"
      case "DISTRIBUTING":
        return "Distributions are in progress"
      case "COMPLETED":
        return "All distributions completed successfully - title hold has been released to developer"
      default:
        return "Unknown phase"
    }
  }

  // Role-specific tabs
  const getRoleTabs = () => {
    const baseTabs = [
      { value: "overview", label: "Project Overview", icon: Building2 }
    ]

    switch (userRole) {
      case 'developer':
        return [
          ...baseTabs,
          { value: "deposit", label: "Deposit Funds", icon: CreditCard },
          { value: "summary", label: "Completion Summary", icon: Receipt }
        ]
      case 'property_manager':
        return [
          ...baseTabs,
          { value: "deposits", label: "Manage Deposits", icon: CreditCard },
          { value: "fund-verification", label: "Fund Verification", icon: Shield },
          { value: "investor-distributions", label: "Investor Distributions", icon: Users },
          { value: "title-management", label: "Title Management", icon: Lock },
          { value: "quarterly-updates", label: "Quarterly Updates", icon: Calendar },
          { value: "project-summary", label: "Project Summary", icon: Receipt }
        ]
      case 'luxivana_admin':
        return [
          ...baseTabs,
          { value: "title-management", label: "Title Management", icon: Shield },
          { value: "distributions", label: "Investor Distributions", icon: Users },
          { value: "admin-controls", label: "Admin Controls", icon: Gavel }
        ]
      case 'investor':
        return [
          ...baseTabs,
          { value: "notifications", label: "Notifications", icon: Bell, badge: 3 },
          { value: "project-updates", label: "Project Updates", icon: BarChart3, badge: 1 },
          { value: "meetings", label: "My Meetings", icon: Calendar, badge: 2 },
          { value: "property-updates", label: "Property Details", icon: FileText },
          { value: "my-distribution", label: "My Distribution", icon: Wallet },
          { value: "payment-status", label: "Payment Status", icon: CheckCircle }
        ]
      default:
        return baseTabs
    }
  }

  const tabs = getRoleTabs()

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          {projectId && (
            <Link href="/project-completion">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to List
              </Button>
            </Link>
          )}
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Building2 className="w-8 h-8 text-blue-600" />
              {userRole === 'investor' 
                ? `${currentProjectData.project.name} - Investor Portal`
                : `Project Completion: ${currentProjectData.project.name}`}
            </h1>
            <p className="text-muted-foreground mt-1">
              {tabParam === 'deposit' && userRole === 'developer' 
                ? 'Complete the required fund deposit to begin investor distributions'
                : userRole === 'investor'
                  ? 'Your complete project dashboard: notifications, updates, meetings, and distributions'
                  : 'Manage project completion, fund deposits, and investor distributions'
              }
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className={getStatusColor(currentProjectData.project.status)}>
                {currentProjectData.project.status.replace('_', ' ')}
              </Badge>
              <Badge variant="outline">
                Completion: {new Date(currentProjectData.project.completionDate).toLocaleDateString('en-AU')}
              </Badge>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          {userRole === 'investor' && (
            <>
              <Button variant="outline" size="sm" onClick={() => setSelectedTab('notifications')} className="relative">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                  3
                </Badge>
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelectedTab('meetings')}>
                <Calendar className="w-4 h-4 mr-2" />
                My Meetings
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelectedTab('my-distribution')}>
                <Wallet className="w-4 h-4 mr-2" />
                Distribution Options
              </Button>
            </>
          )}
          {userRole === 'developer' && currentProjectData.developerDeposit.status === 'PENDING' && (
            <Button className="bg-green-600 hover:bg-green-700">
              <CreditCard className="w-4 h-4 mr-2" />
              Deposit Funds
            </Button>
          )}
          {userRole === 'luxivana_admin' && (
            <Button variant="outline">
              <Shield className="w-4 h-4 mr-2" />
              Manage Title Hold
            </Button>
          )}
        </div>
      </div>

      {/* Deposit Flow Notice */}
      {tabParam === 'deposit' && userRole === 'developer' && (
        <Card className="border-2 border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CreditCard className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-green-800">Developer Fund Deposit Required</p>
                <p className="text-sm text-green-700">
                  You've been directed to complete the fund deposit process for {currentProjectData.project.name}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Final Valuation</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(currentProjectData.project.finalValuation)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Profit</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(currentProjectData.project.profit)}
                </p>
              </div>
              <Calculator className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Title Status</p>
                <p className={`text-lg font-bold flex items-center gap-1 ${
                  currentProjectData.titleHold.status === 'RELEASED' 
                    ? 'text-green-600' 
                    : 'text-orange-600'
                }`}>
                  {currentProjectData.titleHold.status === 'RELEASED' ? (
                    <Unlock className="w-4 h-4" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                  {currentProjectData.titleHold.status === 'RELEASED' ? 'RELEASED' : 'HELD'}
                </p>
              </div>
              <Shield className={`w-8 h-8 ${
                currentProjectData.titleHold.status === 'RELEASED' 
                  ? 'text-green-600' 
                  : 'text-orange-600'
              }`} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Distribution Progress</p>
                <p className="text-lg font-bold text-purple-600">
                  {currentProjectData.distributionStatus.completedDistributions}/{currentProjectData.distributionStatus.totalDistributions}
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Phase Status */}
      <Card className={`border-2 ${
        currentProjectData.distributionStatus.phase === 'COMPLETED' 
          ? 'border-green-200 bg-green-50' 
          : 'border-blue-200 bg-blue-50'
      }`}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {currentProjectData.distributionStatus.phase === 'COMPLETED' ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <Clock className="w-5 h-5 text-blue-600" />
            )}
            Current Phase: {currentProjectData.distributionStatus.phase.replace('_', ' ')}
          </CardTitle>
          <CardDescription>
            {getPhaseDescription(currentProjectData.distributionStatus.phase)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Completion Progress</span>
              <span className="text-sm text-muted-foreground">
                {Math.round((currentProjectData.distributionStatus.completedDistributions / currentProjectData.distributionStatus.totalDistributions) * 100)}%
              </span>
            </div>
            <Progress 
              value={(currentProjectData.distributionStatus.completedDistributions / currentProjectData.distributionStatus.totalDistributions) * 100} 
              className="w-full" 
            />
            
            {currentProjectData.distributionStatus.phase === "AWAITING_DEVELOPER_DEPOSIT" && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <p className="font-medium text-yellow-800">Action Required</p>
                </div>
                <p className="text-sm text-yellow-700 mt-1">
                  Developer must deposit {formatCurrency(currentProjectData.developerDeposit.required)} 
                  by {new Date(currentProjectData.developerDeposit.dueDate).toLocaleDateString('en-AU')}
                </p>
              </div>
            )}

            {currentProjectData.distributionStatus.phase === "COMPLETED" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="font-medium text-green-800">Project Completion Successful</p>
                </div>
                <div className="text-sm text-green-700 mt-1 space-y-1">
                  <p>✅ All {currentProjectData.distributionStatus.totalDistributions} investors received distributions</p>
                  <p>✅ Total distributed: {formatCurrency(currentProjectData.distributionStatus.totalDistributed)}</p>
                  <p>✅ Title hold released on {currentProjectData.titleHold.releasedDate && new Date(currentProjectData.titleHold.releasedDate).toLocaleDateString('en-AU')}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className={`grid w-full grid-cols-${tabs.length}`}>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex items-center gap-2 relative">
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {(tab as any).badge && (tab as any).badge > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                  {(tab as any).badge}
                </Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview">
          <ProjectCompletionSummary data={currentProjectData} userRole={userRole} />
        </TabsContent>

        {userRole === 'developer' && (
          <>
            <TabsContent value="deposit">
              <DeveloperFundsDeposit data={currentProjectData} />
            </TabsContent>
            <TabsContent value="summary">
              <ProjectCompletionSummary data={currentProjectData} userRole={userRole} />
            </TabsContent>
          </>
        )}

        {userRole === 'property_manager' && (
          <>
            <TabsContent value="deposits">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-green-600" />
                    Property Manager: Developer Fund Deposits
                  </CardTitle>
                  <CardDescription>
                    Monitor and coordinate developer profit deposits for project completion
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Deposit Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-2xl font-bold text-green-600">$1.75M</div>
                        <div className="text-sm text-green-700">Required Deposit</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-2xl font-bold text-blue-600">$1.75M</div>
                        <div className="text-sm text-blue-700">Deposited Amount</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="text-2xl font-bold text-purple-600">100%</div>
                        <div className="text-sm text-purple-700">Completion Rate</div>
                      </div>
                    </div>

                    {/* Property Manager Deposit Coordination */}
                    <Card className="bg-blue-50 border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-blue-800">Property Manager Coordination Role</CardTitle>
                        <CardDescription className="text-blue-700">
                          As Property Manager, you coordinate with developers to ensure timely fund deposits
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Developer Deposit Verification</div>
                                <div className="text-sm text-gray-600">Premier Development Group deposit confirmed</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Verified</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Bank Transfer Coordination</div>
                                <div className="text-sm text-gray-600">Assisted with Luxivana escrow account setup</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Complete</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Documentation Support</div>
                                <div className="text-sm text-gray-600">Provided completion certificates and reports</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Submitted</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Bank Transfer Instructions (Property Manager View) */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Luxivana Escrow Account Details</CardTitle>
                        <CardDescription>
                          Property Manager reference for coordinating developer deposits
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium">Account Name</Label>
                            <div className="mt-1 p-3 bg-gray-50 rounded border">Luxivana Holdings Pty Ltd - Escrow</div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">BSB</Label>
                            <div className="mt-1 p-3 bg-gray-50 rounded border">123-456</div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Account Number</Label>
                            <div className="mt-1 p-3 bg-gray-50 rounded border">789012345</div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Reference</Label>
                            <div className="mt-1 p-3 bg-gray-50 rounded border">HARDY-ST-COMPLETION</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Property Manager Actions */}
                    <div className="flex gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Deposit Report
                      </Button>
                      <Button variant="outline">
                        <Mail className="w-4 h-4 mr-2" />
                        Notify Admin of Completion
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="fund-verification">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Fund Verification & Tracking
                  </CardTitle>
                  <CardDescription>
                    Property Manager oversight of fund verification and document management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Verification Status */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-green-800">Developer Funds</div>
                        <div className="text-xs text-green-600">Verified</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-green-800">Bank Transfer</div>
                        <div className="text-xs text-green-600">Confirmed</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-green-800">Documentation</div>
                        <div className="text-xs text-green-600">Complete</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-green-800">Admin Approval</div>
                        <div className="text-xs text-green-600">Approved</div>
                      </div>
                    </div>

                    {/* Document Upload & Verification */}
                    <Card className="border-blue-200 bg-blue-50">
                      <CardHeader>
                        <CardTitle className="text-blue-800">Property Manager Document Management</CardTitle>
                        <CardDescription className="text-blue-700">
                          Upload and verify completion documents on behalf of the development team
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded border">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">Final Completion Certificate</span>
                                <Badge className="bg-green-100 text-green-800">Uploaded</Badge>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">
                                Property Manager verified final building completion and council approvals
                              </div>
                              <Button size="sm" variant="outline">
                                <FileText className="w-4 h-4 mr-2" />
                                View Document
                              </Button>
                            </div>
                            <div className="p-4 bg-white rounded border">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium">Financial Reconciliation</span>
                                <Badge className="bg-green-100 text-green-800">Verified</Badge>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">
                                Property Manager confirmed final costs and profit calculations
                              </div>
                              <Button size="sm" variant="outline">
                                <Calculator className="w-4 h-4 mr-2" />
                                View Report
                              </Button>
                            </div>
                          </div>
                          <div className="p-4 bg-white rounded border">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">Property Handover Documentation</span>
                              <Badge className="bg-green-100 text-green-800">Complete</Badge>
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                              Complete property handover package including keys, warranties, and maintenance guides
                            </div>
                            <Button size="sm" variant="outline">
                              <Building2 className="w-4 h-4 mr-2" />
                              Download Package
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Bank Transfer Tracking */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Bank Transfer Tracking</CardTitle>
                        <CardDescription>
                          Property Manager coordination of developer fund transfers
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Transfer Initiated</div>
                                <div className="text-sm text-gray-600">May 10, 2027 - 2:23 PM</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Funds Received</div>
                                <div className="text-sm text-gray-600">May 10, 2027 - 4:47 PM</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Verified</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Admin Verification</div>
                                <div className="text-sm text-gray-600">May 10, 2027 - 5:15 PM</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Approved</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="investor-distributions">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    Property Manager: Investor Distribution Oversight
                  </CardTitle>
                  <CardDescription>
                    Monitor and coordinate investor return distributions with administrative controls
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Distribution Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-2xl font-bold text-green-600">2</div>
                        <div className="text-sm text-green-700">Investors</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-2xl font-bold text-blue-600">$4.25M</div>
                        <div className="text-sm text-blue-700">Total Distributed</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="text-2xl font-bold text-purple-600">100%</div>
                        <div className="text-sm text-purple-700">Completion Rate</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="text-2xl font-bold text-orange-600">0</div>
                        <div className="text-sm text-orange-700">Pending Issues</div>
                      </div>
                    </div>

                    {/* Property Manager Distribution Controls */}
                    <Card className="bg-purple-50 border-purple-200">
                      <CardHeader>
                        <CardTitle className="text-purple-800">Property Manager Distribution Authority</CardTitle>
                        <CardDescription className="text-purple-700">
                          Property managers can coordinate distribution decisions and provide investment opportunities
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Available Investment Opportunities */}
                          <div className="p-4 bg-white rounded border">
                            <h4 className="font-semibold mb-3">Available Investment Opportunities for Reinvestment</h4>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between p-3 border rounded">
                                <div>
                                  <div className="font-medium">Chapel Street Apartments</div>
                                  <div className="text-sm text-gray-600">Mixed-use development • Target IRR: 25%</div>
                                </div>
                                <Badge variant="outline">Available</Badge>
                              </div>
                              <div className="flex items-center justify-between p-3 border rounded">
                                <div>
                                  <div className="font-medium">Melbourne CBD Tower</div>
                                  <div className="text-sm text-gray-600">Commercial development • Target IRR: 22%</div>
                                </div>
                                <Badge variant="outline">Available</Badge>
                              </div>
                            </div>
                          </div>

                          {/* Distribution Management Actions */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button className="bg-purple-600 hover:bg-purple-700">
                              <Users className="w-4 h-4 mr-2" />
                              Contact Investors
                            </Button>
                            <Button variant="outline">
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Present New Opportunities
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Investor Distribution Details */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Individual Investor Distributions</CardTitle>
                        <CardDescription>
                          Property Manager view of investor return distributions and decisions
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* James Investor */}
                          <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                  <span className="font-semibold text-green-600">JI</span>
                                </div>
                                <div>
                                  <h4 className="font-medium">James Investor</h4>
                                  <p className="text-sm text-gray-600">50% shareholding • $1,425,000 invested</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Distribution Complete</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">$2.125M</div>
                                <div className="text-xs text-gray-600">Total Return</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">Cashout</div>
                                <div className="text-xs text-gray-600">Distribution Choice</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">May 20</div>
                                <div className="text-xs text-gray-600">Payment Date</div>
                              </div>
                            </div>
                          </div>

                          {/* Michael Chen */}
                          <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                  <span className="font-semibold text-blue-600">MC</span>
                                </div>
                                <div>
                                  <h4 className="font-medium">Michael Chen</h4>
                                  <p className="text-sm text-gray-600">50% shareholding • $1,425,000 invested</p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Distribution Complete</Badge>
                            </div>
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-green-600">$2.125M</div>
                                <div className="text-xs text-gray-600">Total Return</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-blue-600">Cashout</div>
                                <div className="text-xs text-gray-600">Distribution Choice</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-purple-600">May 20</div>
                                <div className="text-xs text-gray-600">Payment Date</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Property Manager Wallet & Fund Management */}
                    <Card className="bg-orange-50 border-orange-200">
                      <CardHeader>
                        <CardTitle className="text-orange-800">Property Manager Fund Management</CardTitle>
                        <CardDescription className="text-orange-700">
                          Wallet and fund management capabilities for property managers
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-white rounded border">
                            <h4 className="font-semibold mb-2">Management Fee Distribution</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Total Management Fees</span>
                                <span className="font-medium">$85,000</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Project Duration (24 months)</span>
                                <span className="font-medium">$25K/month</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Final Completion Bonus</span>
                                <span className="font-medium">$25,000</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full mt-3 bg-orange-600 hover:bg-orange-700">
                              <Wallet className="w-4 h-4 mr-2" />
                              Request Fee Transfer
                            </Button>
                          </div>
                          <div className="p-4 bg-white rounded border">
                            <h4 className="font-semibold mb-2">Distribution Options Management</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>Cashout processing</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>Reinvestment coordination</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>Split option management</span>
                              </div>
                            </div>
                            <Button size="sm" variant="outline" className="w-full mt-3">
                              <ArrowRightLeft className="w-4 h-4 mr-2" />
                              Manage Distribution Options
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="title-management">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-red-600" />
                    Property Manager: Title Hold Coordination
                  </CardTitle>
                  <CardDescription>
                    Property Manager coordination with administrative title hold processes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Title Hold Status */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                        <Unlock className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-green-800">Title Status</div>
                        <div className="text-xs text-green-600">Released</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-blue-800">Hold Duration</div>
                        <div className="text-xs text-blue-600">10 days</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <div className="text-sm font-medium text-purple-800">Distribution</div>
                        <div className="text-xs text-purple-600">Complete</div>
                      </div>
                    </div>

                    {/* Property Manager Title Hold Authority */}
                    <Card className="bg-red-50 border-red-200">
                      <CardHeader>
                        <CardTitle className="text-red-800">Property Manager Title Hold Authority</CardTitle>
                        <CardDescription className="text-red-700">
                          Property managers can request and coordinate title hold processes
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 bg-white rounded border">
                            <h4 className="font-semibold mb-3">Title Hold Management Capabilities</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Request title hold placement</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Coordinate with admin for release</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Monitor distribution conditions</span>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Emergency hold capabilities</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Force distribution oversight</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  <span>Bulk operations coordination</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Emergency Controls */}
                          <div className="p-4 bg-white rounded border border-orange-200">
                            <h4 className="font-semibold text-orange-800 mb-3">Emergency Controls & System Overrides</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <Button variant="outline" className="border-orange-300 text-orange-700">
                                <AlertTriangle className="w-4 w-4 mr-2" />
                                Emergency Hold
                              </Button>
                              <Button variant="outline" className="border-red-300 text-red-700">
                                <Shield className="w-4 w-4 mr-2" />
                                Force Distribution
                              </Button>
                            </div>
                            <div className="mt-3 p-3 bg-orange-50 rounded text-sm text-orange-700">
                              <AlertTriangle className="w-4 h-4 inline mr-2" />
                              Emergency controls require additional admin verification
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Title Hold History */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Title Hold History & Timeline</CardTitle>
                        <CardDescription>
                          Complete timeline of title hold placement and release
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <Lock className="w-5 h-5 text-red-600" />
                              <div>
                                <div className="font-medium">Title Hold Placed</div>
                                <div className="text-sm text-gray-600">May 10, 2027 - Property Manager coordinated placement</div>
                              </div>
                            </div>
                            <Badge className="bg-red-100 text-red-800">Active</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Distribution Conditions Met</div>
                                <div className="text-sm text-gray-600">May 20, 2027 - All investor distributions verified</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Verified</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <Unlock className="w-5 h-5 text-green-600" />
                              <div>
                                <div className="font-medium">Title Hold Released</div>
                                <div className="text-sm text-gray-600">May 20, 2027 - Property Manager confirmed release</div>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Released</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Bulk Operations */}
                    <Card className="bg-blue-50 border-blue-200">
                      <CardHeader>
                        <CardTitle className="text-blue-800">Bulk Operations & Project Oversight</CardTitle>
                        <CardDescription className="text-blue-700">
                          Property Manager bulk operations for multiple projects and portfolio oversight
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded border">
                              <h4 className="font-semibold mb-2">Portfolio Operations</h4>
                              <div className="space-y-2 text-sm">
                                <div>• Manage multiple project completions</div>
                                <div>• Coordinate bulk investor distributions</div>
                                <div>• Oversight of 6 active projects</div>
                              </div>
                              <Button size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                                <Building2 className="w-4 h-4 mr-2" />
                                View Portfolio
                              </Button>
                            </div>
                            <div className="p-4 bg-white rounded border">
                              <h4 className="font-semibold mb-2">System Overrides</h4>
                              <div className="space-y-2 text-sm">
                                <div>• Emergency distribution controls</div>
                                <div>• Force completion processes</div>
                                <div>• Administrative override authority</div>
                              </div>
                              <Button size="sm" variant="outline" className="w-full mt-3">
                                <Shield className="w-4 h-4 mr-2" />
                                System Controls
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quarterly-updates">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    Quarterly Updates Management
                  </CardTitle>
                  <CardDescription>
                    Create and send quarterly updates to keep investors informed about {currentProjectData.project.name} progress
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <QuarterlyUpdateCreator
                    projectId={currentProjectData.project.id}
                    projectName={currentProjectData.project.name}
                    investors={[
                      { id: 'inv-1', name: 'James Investor', email: 'equity@luxivana.com', investmentAmount: 1425000, shareholding: 50 },
                      { id: 'inv-2', name: 'Michael Chen', email: 'michael@example.com', investmentAmount: 1425000, shareholding: 50 }
                    ]}
                    onUpdateCreated={(update) => {
                      console.log('Quarterly update created:', update)
                      // Could show success message, refresh data, etc.
                    }}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="project-summary">
              <ProjectCompletionSummary data={currentProjectData} userRole={userRole} />
            </TabsContent>
          </>
        )}

        {userRole === 'luxivana_admin' && (
          <>
            <TabsContent value="title-management">
              <AdminTitleManagement data={currentProjectData} />
            </TabsContent>
            <TabsContent value="distributions">
              <InvestorDistribution data={currentProjectData} />
            </TabsContent>
            <TabsContent value="admin-controls">
              <AdminTitleManagement data={currentProjectData} />
            </TabsContent>
          </>
        )}

        {userRole === 'investor' && (
          <>
            <TabsContent value="notifications">
              <InvestorNotifications />
            </TabsContent>
            <TabsContent value="project-updates">
              <InvestorProjectUpdatesViewer />
            </TabsContent>
            <TabsContent value="meetings">
              <InvestorMeetings />
            </TabsContent>
            <TabsContent value="property-updates">
              <InvestorPropertyDashboard projectId={currentProjectData.project.id} />
            </TabsContent>
            <TabsContent value="my-distribution">
              <InvestorDistribution data={currentProjectData} userRole={userRole} />
            </TabsContent>
            <TabsContent value="payment-status">
              <InvestorDistribution data={currentProjectData} userRole={userRole} />
            </TabsContent>
          </>
        )}
      </Tabs>

      {/* Project Update Dialog */}
      <Dialog open={showProjectUpdateDialog} onOpenChange={setShowProjectUpdateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Send Project Update</DialogTitle>
            <DialogDescription>
              Send a project update to investors for {currentProjectData.project.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="e.g., Important Project Milestone Update"
                value={updateForm.subject}
                onChange={(e) => setUpdateForm(prev => ({ ...prev, subject: e.target.value }))}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select 
                value={updateForm.priority} 
                onValueChange={(value) => setUpdateForm(prev => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">📘 Low Priority</SelectItem>
                  <SelectItem value="normal">📗 Normal Priority</SelectItem>
                  <SelectItem value="high">📙 High Priority</SelectItem>
                  <SelectItem value="urgent">📕 Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Write your project update message here..."
                rows={8}
                value={updateForm.message}
                onChange={(e) => setUpdateForm(prev => ({ ...prev, message: e.target.value }))}
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800">Recipients</span>
              </div>
              <div className="text-sm text-blue-700 space-y-1">
                <div className="flex items-center gap-2">
                  <span>✓ James Investor (equity@luxivana.com)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓ Michael Chen (michael@example.com)</span>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProjectUpdateDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={async () => {
                try {
                  // Simulate sending the update
                  console.log('Sending project update:', updateForm)
                  
                  // Here you would normally call an API to send the update
                  // await sendProjectUpdate(currentProjectData.project.id, updateForm)
                  
                  // Show success and close dialog
                  alert(`✅ Project update "${updateForm.subject}" sent successfully to all investors!`)
                  
                  // Reset form and close dialog
                  setUpdateForm({
                    subject: '',
                    message: '',
                    priority: 'normal',
                    sendToAll: true
                  })
                  setShowProjectUpdateDialog(false)
                } catch (error) {
                  console.error('Error sending project update:', error)
                  alert('❌ Failed to send project update. Please try again.')
                }
              }}
              disabled={!updateForm.subject || !updateForm.message}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Meeting Dialog */}
      <Dialog open={showMeetingDialog} onOpenChange={setShowMeetingDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule Investor Meeting</DialogTitle>
            <DialogDescription>
              Schedule a meeting with investors for {currentProjectData.project.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="meeting-title">Meeting Title</Label>
              <Input
                id="meeting-title"
                placeholder="e.g., Q4 2025 Project Review Meeting"
                value={meetingForm.title}
                onChange={(e) => setMeetingForm(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="meeting-date">Date</Label>
                <Input
                  id="meeting-date"
                  type="date"
                  value={meetingForm.date}
                  onChange={(e) => setMeetingForm(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="meeting-time">Time</Label>
                <Input
                  id="meeting-time"
                  type="time"
                  value={meetingForm.time}
                  onChange={(e) => setMeetingForm(prev => ({ ...prev, time: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select 
                  value={meetingForm.duration} 
                  onValueChange={(value) => setMeetingForm(prev => ({ ...prev, duration: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="90">1.5 hours</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="meeting-type">Meeting Type</Label>
                <Select 
                  value={meetingForm.meetingType} 
                  onValueChange={(value) => setMeetingForm(prev => ({ ...prev, meetingType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select meeting type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">📹 Video Conference</SelectItem>
                    <SelectItem value="in-person">🏢 In-Person Meeting</SelectItem>
                    <SelectItem value="phone">📞 Phone Call</SelectItem>
                    <SelectItem value="site-visit">🏗️ Site Visit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the meeting purpose..."
                rows={3}
                value={meetingForm.description}
                onChange={(e) => setMeetingForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="agenda">Meeting Agenda</Label>
              <Textarea
                id="agenda"
                placeholder="1. Project completion review&#10;2. Financial performance discussion&#10;3. Future opportunities&#10;4. Q&A session"
                rows={6}
                value={meetingForm.agenda}
                onChange={(e) => setMeetingForm(prev => ({ ...prev, agenda: e.target.value }))}
              />
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-green-600" />
                <span className="font-medium text-green-800">Meeting Invitees</span>
              </div>
              <div className="text-sm text-green-700 space-y-1">
                <div className="flex items-center gap-2">
                  <span>✓ James Investor (equity@luxivana.com) - 50% stakeholder</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✓ Michael Chen (michael@example.com) - 50% stakeholder</span>
                </div>
                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-green-200">
                  <span>📧 Calendar invitations will be sent to all attendees</span>
                </div>
              </div>
            </div>

            {meetingForm.meetingType === 'video' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-blue-600">📹</span>
                  <span className="font-medium text-blue-800">Video Conference Details</span>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="meeting-link">Meeting Link</Label>
                  <Input
                    id="meeting-link"
                    placeholder="https://zoom.us/j/123456789 or https://teams.microsoft.com/..."
                    value={meetingForm.meetingLink}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingLink: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="meeting-password">Meeting Password (Optional)</Label>
                  <Input
                    id="meeting-password"
                    placeholder="Enter meeting password if required"
                    value={meetingForm.meetingPassword}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingPassword: e.target.value }))}
                  />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Generate example meeting links
                    const meetingId = Math.floor(Math.random() * 1000000000)
                    const password = Math.random().toString(36).substring(2, 8).toUpperCase()
                    setMeetingForm(prev => ({
                      ...prev,
                      meetingLink: `https://zoom.us/j/${meetingId}`,
                      meetingPassword: password
                    }))
                  }}
                >
                  🎲 Generate Sample Zoom Link
                </Button>
              </div>
            )}

            {meetingForm.meetingType === 'phone' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">📞</span>
                  <span className="font-medium text-green-800">Phone Conference Details</span>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone-number">Conference Phone Number</Label>
                  <Input
                    id="phone-number"
                    placeholder="+61 2 1234 5678 or 1800 123 456"
                    value={meetingForm.phoneNumber}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, phoneNumber: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="conference-id">Conference ID</Label>
                  <Input
                    id="conference-id"
                    placeholder="123 456 789"
                    value={meetingForm.meetingPassword}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, meetingPassword: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {meetingForm.meetingType === 'in-person' && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-purple-600">🏢</span>
                  <span className="font-medium text-purple-800">Meeting Location</span>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location-address">Meeting Address</Label>
                  <Textarea
                    id="location-address"
                    placeholder="Enter full meeting address with parking and access instructions..."
                    rows={3}
                    value={meetingForm.locationAddress}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, locationAddress: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {meetingForm.meetingType === 'site-visit' && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-orange-600">🏗️</span>
                  <span className="font-medium text-orange-800">Site Visit Information</span>
                </div>
                
                <div className="text-sm text-orange-700 space-y-1">
                  <p><strong>Default Location:</strong> 25 Hardy St, South Yarra, VIC</p>
                  <p><strong>Parking:</strong> On-site parking available</p>
                  <p><strong>Safety:</strong> Hard hats and safety vests will be provided</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="site-address">Specific Meeting Point (Optional)</Label>
                  <Textarea
                    id="site-address"
                    placeholder="e.g., Meet at the main site office, Unit 2 entrance, or sales office..."
                    rows={3}
                    value={meetingForm.locationAddress}
                    onChange={(e) => setMeetingForm(prev => ({ ...prev, locationAddress: e.target.value }))}
                  />
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMeetingDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={async () => {
                try {
                  // Simulate scheduling the meeting
                  console.log('Scheduling meeting:', meetingForm)
                  
                  // Here you would normally call an API to schedule the meeting
                  // await scheduleMeeting(currentProjectData.project.id, meetingForm)
                  
                  const formattedDate = new Date(meetingForm.date + 'T' + meetingForm.time).toLocaleDateString('en-AU', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })
                  
                  // Build meeting details based on type
                  let meetingDetails = ''
                  if (meetingForm.meetingType === 'video' && meetingForm.meetingLink) {
                    meetingDetails = `\n🔗 Meeting Link: ${meetingForm.meetingLink}`
                    if (meetingForm.meetingPassword) {
                      meetingDetails += `\n🔐 Password: ${meetingForm.meetingPassword}`
                    }
                  } else if (meetingForm.meetingType === 'phone' && meetingForm.phoneNumber) {
                    meetingDetails = `\n📞 Phone: ${meetingForm.phoneNumber}`
                    if (meetingForm.meetingPassword) {
                      meetingDetails += `\n🔐 Conference ID: ${meetingForm.meetingPassword}`
                    }
                  } else if (meetingForm.meetingType === 'in-person' && meetingForm.locationAddress) {
                    meetingDetails = `\n📍 Location: ${meetingForm.locationAddress}`
                  } else if (meetingForm.meetingType === 'site-visit') {
                    meetingDetails = `\n🏗️ Location: 25 Hardy St, South Yarra, VIC`
                    if (meetingForm.locationAddress) {
                      meetingDetails += `\n📍 Meeting Point: ${meetingForm.locationAddress}`
                    }
                  }
                  
                  // Show success and close dialog
                  alert(`✅ Meeting "${meetingForm.title}" scheduled successfully!

📅 Date: ${formattedDate}
⏱️ Duration: ${meetingForm.duration} minutes
📍 Type: ${meetingForm.meetingType === 'video' ? 'Video Conference' : 
           meetingForm.meetingType === 'in-person' ? 'In-Person Meeting' :
           meetingForm.meetingType === 'phone' ? 'Phone Call' : 'Site Visit'}${meetingDetails}

Calendar invitations with meeting details have been sent to:
• James Investor (equity@luxivana.com)
• Michael Chen (michael@example.com)`)
                  
                  // Reset form and close dialog
                  setMeetingForm({
                    title: '',
                    description: '',
                    date: '',
                    time: '',
                    duration: '60',
                    meetingType: 'video',
                    agenda: '',
                    inviteAll: true,
                    meetingLink: '',
                    phoneNumber: '',
                    meetingPassword: '',
                    locationAddress: ''
                  })
                  setShowMeetingDialog(false)
                } catch (error) {
                  console.error('Error scheduling meeting:', error)
                  alert('❌ Failed to schedule meeting. Please try again.')
                }
              }}
              disabled={!meetingForm.title || !meetingForm.date || !meetingForm.time}
            >
              <Users className="w-4 h-4 mr-2" />
              Schedule Meeting
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}