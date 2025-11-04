"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { 
  Building2, 
  DollarSign, 
  Users, 
  Shield, 
  Search, 
  Filter,
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  ArrowRight,
  MoreVertical,
  Lock,
  Unlock,
  FileText
} from "lucide-react"
import Link from "next/link"

// Sample data for multiple completed projects - Updated to sync with creation data
const completedProjects = [
  {
    id: "hardy-st-duplex",
    name: "25 Hardy St Duplex",
    location: "South Yarra, VIC", // Corrected location
    status: "DISTRIBUTION_COMPLETE",
    completionDate: "2027-05-03", // Corrected to match final milestone due date
    finalValuation: 4700000, // Conservative market valuation
    totalInvestment: 2850000, // Actual project cost from creation
    actualCost: 2950000, // Reflects real costs with variance
    profit: 1750000, // Updated profit calculation
    investorCount: 2, // Corrected to match creation data
    developerDeposit: {
      required: 1750000, // Full profit amount
      deposited: 1750000,
      status: "COMPLETED",
      depositedAt: "2027-05-10 14:23:45"
    },
    titleHold: {
      status: "RELEASED", // Updated to show title released
      placedDate: "2027-05-10",
      releasedDate: "2027-05-20"
    },
    distributionProgress: 100, // All distributions completed
    priority: "COMPLETED",
    lastActivity: "All distributions completed - Title released to developer"
  },
  {
    id: "melbourne-tower",
    name: "Collins Street Tower",
    location: "Melbourne, VIC",
    status: "FUNDS_DEPOSITED",
    completionDate: "2025-08-20",
    finalValuation: 3500000,
    totalInvestment: 2000000,
    actualCost: 2100000,
    profit: 1400000,
    investorCount: 5,
    developerDeposit: {
      required: 1400000,
      deposited: 1400000,
      status: "COMPLETED"
    },
    titleHold: {
      status: "ACTIVE",
      placedDate: "2025-09-15"
    },
    distributionProgress: 60,
    priority: "MEDIUM"
  },
  {
    id: "sydney-waterfront",
    name: "Darling Harbour Waterfront",
    location: "Sydney, NSW",
    status: "DISTRIBUTING",
    completionDate: "2025-09-30",
    finalValuation: 4200000,
    totalInvestment: 2800000,
    actualCost: 2900000,
    profit: 1300000,
    investorCount: 8,
    developerDeposit: {
      required: 1300000,
      deposited: 1300000,
      status: "COMPLETED"
    },
    titleHold: {
      status: "ACTIVE", 
      placedDate: "2025-09-30"
    },
    distributionProgress: 87,
    priority: "LOW"
  },
  {
    id: "brisbane-complex",
    name: "South Bank Residential Complex",
    location: "Brisbane, QLD",
    status: "DISTRIBUTION_COMPLETE",
    completionDate: "2025-07-10",
    finalValuation: 2800000,
    totalInvestment: 1600000,
    actualCost: 1650000,
    profit: 1150000,
    investorCount: 4,
    developerDeposit: {
      required: 1150000,
      deposited: 1150000,
      status: "COMPLETED"
    },
    titleHold: {
      status: "RELEASED",
      placedDate: "2025-07-10",
      releasedDate: "2025-10-05"
    },
    distributionProgress: 100,
    priority: "COMPLETED"
  }
]

export function ProjectCompletionList() {
  const { user } = useAuth()
  const userRole = user?.role || "investor"
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [isAdminControlsOpen, setIsAdminControlsOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const [isProjectActionsOpen, setIsProjectActionsOpen] = useState(false)
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false)

  const handleDepositFunds = (project: any) => {
    setSelectedProject(project)
    setIsDepositDialogOpen(true)
  }

  // Admin action handlers
  const handlePlaceTitleHold = async (project: any) => {
    console.log(`Placing title hold for ${project.name}`)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert(`Title hold successfully placed for ${project.name}`)
    setIsProjectActionsOpen(false)
  }

  const handleReleaseTitleHold = async (project: any) => {
    console.log(`Releasing title hold for ${project.name}`)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert(`Title hold successfully released for ${project.name}`)
    setIsProjectActionsOpen(false)
  }

  const handleForceDistribution = async (project: any) => {
    console.log(`Starting distribution process for ${project.name}`)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert(`Distribution process started for ${project.name}. ${project.investorCount} investors will be notified.`)
    setIsProjectActionsOpen(false)
  }

  const handleGenerateReport = (project: any) => {
    console.log(`Generating report for ${project.name}`)
    // In real app, this would generate and download a PDF report
    alert(`Generating comprehensive report for ${project.name}. Download will begin shortly.`)
  }

  const handleNotifyInvestors = async (project: any) => {
    console.log(`Notifying investors for ${project.name}`)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))
    alert(`All ${project.investorCount} investors have been notified about ${project.name} status update.`)
  }

  const handleSetPriority = (project: any, priority: string) => {
    console.log(`Setting priority to ${priority} for ${project.name}`)
    alert(`Priority set to ${priority} for ${project.name}`)
    setIsProjectActionsOpen(false)
  }

  const handleMarkComplete = (project: any) => {
    console.log(`Marking ${project.name} as complete`)
    alert(`${project.name} has been marked as complete. All distributions finalized.`)
    setIsProjectActionsOpen(false)
  }

  const handlePauseProcess = (project: any) => {
    console.log(`Pausing process for ${project.name}`)
    alert(`Process paused for ${project.name}. All distributions temporarily halted.`)
    setIsProjectActionsOpen(false)
  }

  const handleResumeProcess = (project: any) => {
    console.log(`Resuming process for ${project.name}`)
    alert(`Process resumed for ${project.name}. Distributions will continue.`)
    setIsProjectActionsOpen(false)
  }

  const handleEmergencyHalt = (project: any) => {
    const confirmed = confirm(`⚠️ EMERGENCY HALT for ${project.name}?\n\nThis will immediately stop all distributions and require manual intervention to resume. This action should only be used in case of serious issues.\n\nContinue?`)
    if (confirmed) {
      console.log(`Emergency halt activated for ${project.name}`)
      alert(`🚨 EMERGENCY HALT activated for ${project.name}. All processes stopped. Contact system administrator.`)
      setIsProjectActionsOpen(false)
    }
  }

  // Bulk action handlers
  const handleProcessAllPending = async () => {
    console.log("Processing all pending actions")
    await new Promise(resolve => setTimeout(resolve, 2000))
    alert("All pending actions have been processed successfully!")
    setIsAdminControlsOpen(false)
  }

  const handleUpdateTitleHolds = async () => {
    console.log("Updating all title holds")
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert("All title holds have been updated according to current project status!")
  }

  const handleGenerateReports = async () => {
    console.log("Generating comprehensive reports")
    await new Promise(resolve => setTimeout(resolve, 2000))
    alert("Comprehensive reports generated for all projects. Download package prepared.")
  }

  const handleNotifyAllInvestors = async () => {
    console.log("Notifying all investors")
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert("All investors across all projects have been notified with status updates!")
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "READY_FOR_COMPLETION": return "bg-yellow-100 text-yellow-800"
      case "FUNDS_DEPOSITED": return "bg-blue-100 text-blue-800"
      case "DISTRIBUTING": return "bg-purple-100 text-purple-800"
      case "DISTRIBUTION_COMPLETE": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "HIGH": return "bg-red-100 text-red-800"
      case "MEDIUM": return "bg-orange-100 text-orange-800"
      case "LOW": return "bg-blue-100 text-blue-800"
      case "COMPLETED": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "READY_FOR_COMPLETION": return <AlertTriangle className="w-4 h-4" />
      case "FUNDS_DEPOSITED": return <DollarSign className="w-4 h-4" />
      case "DISTRIBUTING": return <Clock className="w-4 h-4" />
      case "DISTRIBUTION_COMPLETE": return <CheckCircle className="w-4 h-4" />
      default: return <Building2 className="w-4 h-4" />
    }
  }

  // Filter projects based on search and status
  const filteredProjects = completedProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "ALL" || project.status === statusFilter
    
    // Filter by user role permissions
    if (userRole === 'investor') {
      // In real app, filter by user's investments
      return matchesSearch && matchesStatus
    }
    
    return matchesSearch && matchesStatus
  })

  // Statistics
  const stats = {
    total: completedProjects.length,
    pending: completedProjects.filter(p => p.status === "READY_FOR_COMPLETION").length,
    distributing: completedProjects.filter(p => p.status === "DISTRIBUTING").length,
    completed: completedProjects.filter(p => p.status === "DISTRIBUTION_COMPLETE").length,
    totalValue: completedProjects.reduce((sum, p) => sum + p.finalValuation, 0),
    totalProfit: completedProjects.reduce((sum, p) => sum + p.profit, 0)
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Building2 className="w-8 h-8 text-blue-600" />
            Project Completion Center
          </h1>
          <p className="text-muted-foreground mt-1">
            {userRole === 'luxivana_admin' && "Manage all project completions and distributions"}
            {userRole === 'developer' && "Track your project completions and fund deposits"}
            {userRole === 'property_manager' && "Monitor project completion distributions"}
            {userRole === 'investor' && "View your investment returns and distributions"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            {stats.total} Total Projects
          </Badge>
          {userRole === 'luxivana_admin' && (
            <Dialog open={isAdminControlsOpen} onOpenChange={setIsAdminControlsOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Shield className="w-4 h-4 mr-2" />
                  Admin Controls
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    Admin Controls - Project Completion Center
                  </DialogTitle>
                  <DialogDescription>
                    Administrative actions for managing all project completions
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  {/* Bulk Actions */}
                  <div>
                    <h4 className="font-medium mb-3">Bulk Actions</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={handleProcessAllPending}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Process All Pending
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={handleUpdateTitleHolds}
                      >
                        <Shield className="w-4 h-4 mr-2" />
                        Update Title Holds
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={handleGenerateReports}
                      >
                        <DollarSign className="w-4 h-4 mr-2" />
                        Generate Reports
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={handleNotifyAllInvestors}
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Notify Investors
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Urgent Admin Actions - Deposit Notifications */}
                  <div>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      Urgent Actions Required
                    </h4>
                    
                    {/* Projects needing title hold activation */}
                    {completedProjects
                      .filter(p => p.developerDeposit.status === "COMPLETED" && p.titleHold.status !== "ACTIVE")
                      .length > 0 && (
                      <div className="space-y-3">
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-orange-600" />
                            <span className="font-medium text-orange-800">New Deposits Awaiting Title Hold</span>
                          </div>
                          <div className="space-y-2">
                            {completedProjects
                              .filter(p => p.developerDeposit.status === "COMPLETED" && p.titleHold.status !== "ACTIVE")
                              .map(project => (
                                <div key={project.id} className="bg-white p-3 rounded border">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="font-medium">{project.name}</p>
                                      <p className="text-sm text-muted-foreground">
                                        Developer deposited ${project.developerDeposit.deposited?.toLocaleString()} • 2 hours ago
                                      </p>
                                    </div>
                                    <Button 
                                      size="sm" 
                                      className="bg-orange-600 hover:bg-orange-700"
                                      onClick={() => handlePlaceTitleHold(project)}
                                    >
                                      <Lock className="w-4 h-4 mr-2" />
                                      Activate Title Hold
                                    </Button>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Projects with confirmed deposits ready for distribution */}
                    {completedProjects
                      .filter(p => p.status === "FUNDS_DEPOSITED" && p.distributionProgress === 0)
                      .length > 0 && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="w-4 h-4 text-blue-600" />
                          <span className="font-medium text-blue-800">Ready to Begin Distributions</span>
                        </div>
                        <div className="space-y-2">
                          {completedProjects
                            .filter(p => p.status === "FUNDS_DEPOSITED" && p.distributionProgress === 0)
                            .map(project => (
                              <div key={project.id} className="bg-white p-3 rounded border">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="font-medium">{project.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                      Title hold active • ${project.profit.toLocaleString()} profit to distribute
                                    </p>
                                  </div>
                                  <Button 
                                    size="sm" 
                                    className="bg-blue-600 hover:bg-blue-700"
                                    onClick={() => handleForceDistribution(project)}
                                  >
                                    <Users className="w-4 h-4 mr-2" />
                                    Start Distributions
                                  </Button>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* If no urgent actions */}
                    {completedProjects.filter(p => 
                        (p.developerDeposit.status === "COMPLETED" && p.titleHold.status !== "ACTIVE") ||
                        (p.status === "FUNDS_DEPOSITED" && p.distributionProgress === 0)
                      ).length === 0 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-green-800">No urgent actions required</span>
                        </div>
                        <p className="text-sm text-green-700 mt-1">All projects are on track with no pending admin actions.</p>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* System Overview */}
                  <div>
                    <h4 className="font-medium mb-3">System Overview</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Pending Actions</p>
                        <p className="text-xl font-bold text-yellow-600">{stats.pending}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Active Distributions</p>
                        <p className="text-xl font-bold text-blue-600">{stats.distributing}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Total Value</p>
                        <p className="text-xl font-bold text-green-600">{formatCurrency(stats.totalValue)}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-sm text-muted-foreground">Total Profit</p>
                        <p className="text-xl font-bold text-purple-600">{formatCurrency(stats.totalProfit)}</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Emergency Actions */}
                  <div>
                    <h4 className="font-medium mb-3 text-red-600">Emergency Actions</h4>
                    <div className="space-y-2">
                      <Button variant="destructive" className="w-full justify-start">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Freeze All Distributions
                      </Button>
                      <Button variant="outline" className="w-full justify-start border-red-200">
                        <Shield className="w-4 h-4 mr-2" />
                        Emergency Title Holds
                      </Button>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAdminControlsOpen(false)}>
                    Close
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Completion</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Distributing</p>
                <p className="text-2xl font-bold text-purple-600">{stats.distributing}</p>
              </div>
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(stats.totalValue)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filter & Search Projects
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by project name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="md:w-64">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="ALL">All Status</option>
                <option value="READY_FOR_COMPLETION">Ready for Completion</option>
                <option value="FUNDS_DEPOSITED">Funds Deposited</option>
                <option value="DISTRIBUTING">Distributing</option>
                <option value="DISTRIBUTION_COMPLETE">Distribution Complete</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8 text-gray-500">
                <Building2 className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Projects Found</h3>
                <p>No projects match your current search criteria.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{project.name}</h3>
                      <Badge className={getStatusColor(project.status)}>
                        {getStatusIcon(project.status)}
                        <span className="ml-1">{project.status.replace('_', ' ')}</span>
                      </Badge>
                      <Badge variant="outline" className={getPriorityColor(project.priority)}>
                        {project.priority}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{project.location}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Final Value</p>
                        <p className="font-medium text-green-600">{formatCurrency(project.finalValuation)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Profit</p>
                        <p className="font-medium text-blue-600">{formatCurrency(project.profit)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Investors</p>
                        <p className="font-medium">{project.investorCount}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Completion Date</p>
                        <p className="font-medium">{new Date(project.completionDate).toLocaleDateString('en-AU')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Developer Deposit</p>
                        <p className={`font-medium ${project.developerDeposit.status === 'COMPLETED' ? 'text-green-600' : 'text-orange-600'}`}>
                          {project.developerDeposit.status === 'COMPLETED' ? 'Deposited' : 'Pending'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Distribution</p>
                        <p className="font-medium">{project.distributionProgress}%</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">Distribution Progress</span>
                        <span className="text-sm text-muted-foreground">{project.distributionProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${project.distributionProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 ml-6">
                    <Link href={`/project-completion/${project.id}`}>
                      <Button className="w-full">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                    
                    {userRole === 'developer' && project.developerDeposit.status === 'PENDING' && (
                      <Dialog open={isDepositDialogOpen && selectedProject?.id === project.id} onOpenChange={(open) => {
                        setIsDepositDialogOpen(open)
                        if (!open) setSelectedProject(null)
                      }}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => handleDepositFunds(project)}
                          >
                            <DollarSign className="w-4 h-4 mr-2" />
                            Start Deposit Process
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <DollarSign className="w-5 h-5 text-green-600" />
                              Fund Deposit Required - {project.name}
                            </DialogTitle>
                            <DialogDescription>
                              Review deposit requirements and proceed to the full deposit interface
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            {/* Deposit Summary */}
                            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">Required Deposit</p>
                                  <p className="text-xl font-bold text-green-600">
                                    {formatCurrency(project.developerDeposit.required)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Project Profit</p>
                                  <p className="text-xl font-bold text-blue-600">
                                    {formatCurrency(project.profit)}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Bank Details */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-medium mb-2">Luxivana Escrow Account</h4>
                              <div className="text-sm space-y-1">
                                <p><strong>Account Name:</strong> Luxivana Property Holdings Pty Ltd</p>
                                <p><strong>BSB:</strong> 082-401</p>
                                <p><strong>Account Number:</strong> 123-456-789</p>
                                <p><strong>Reference:</strong> {project.id.toUpperCase()}-COMPLETION</p>
                              </div>
                            </div>

                            {/* Process Steps */}
                            <div className="space-y-2">
                              <h4 className="font-medium">Next Steps:</h4>
                              <div className="text-sm space-y-1">
                                <p>1. Transfer funds to the escrow account above</p>
                                <p>2. Admin will verify the deposit</p>
                                <p>3. Title hold will be activated</p>
                                <p>4. Investor distributions will begin</p>
                              </div>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => {
                              setIsDepositDialogOpen(false)
                              setSelectedProject(null)
                            }}>
                              Close
                            </Button>
                            <Link href={`/project-completion/${project.id}?tab=deposit`}>
                              <Button>
                                <Eye className="w-4 h-4 mr-2" />
                                Full Deposit Process
                              </Button>
                            </Link>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}
                    
                    {userRole === 'luxivana_admin' && (
                      <Dialog open={isProjectActionsOpen && selectedProject?.id === project.id} onOpenChange={(open) => {
                        setIsProjectActionsOpen(open)
                        if (!open) setSelectedProject(null)
                      }}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => setSelectedProject(project)}
                          >
                            <Shield className="w-4 h-4 mr-2" />
                            Admin Actions
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Shield className="w-5 h-5 text-blue-600" />
                              Admin Actions - {project.name}
                            </DialogTitle>
                            <DialogDescription>
                              Administrative controls for this specific project
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            {/* Project Status */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">Current Status</p>
                                  <Badge className={getStatusColor(project.status)}>
                                    {project.status.replace('_', ' ')}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Priority</p>
                                  <Badge className={getPriorityColor(project.priority)}>
                                    {project.priority}
                                  </Badge>
                                </div>
                              </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="space-y-3">
                              <h4 className="font-medium">Quick Actions</h4>
                              
                              {project.titleHold?.status === "ACTIVE" ? (
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => handleReleaseTitleHold(project)}
                                >
                                  <Unlock className="w-4 h-4 mr-2" />
                                  Release Title Hold
                                </Button>
                              ) : (
                                <Button 
                                  variant="outline" 
                                  className="w-full justify-start"
                                  onClick={() => handlePlaceTitleHold(project)}
                                >
                                  <Lock className="w-4 h-4 mr-2" />
                                  Place Title Hold
                                </Button>
                              )}

                              <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={() => handleForceDistribution(project)}
                              >
                                <DollarSign className="w-4 h-4 mr-2" />
                                Force Distribution Process
                              </Button>

                              <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={() => handleGenerateReport(project)}
                              >
                                <FileText className="w-4 h-4 mr-2" />
                                Generate Project Report
                              </Button>

                              <Button 
                                variant="outline" 
                                className="w-full justify-start"
                                onClick={() => handleNotifyInvestors(project)}
                              >
                                <Users className="w-4 h-4 mr-2" />
                                Notify All Investors
                              </Button>
                            </div>

                            {/* Status Updates */}
                            <div className="space-y-3">
                              <h4 className="font-medium">Status Management</h4>
                              <div className="grid grid-cols-2 gap-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleSetPriority(project, "HIGH")}
                                >
                                  Set High Priority
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleMarkComplete(project)}
                                >
                                  Mark Complete
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handlePauseProcess(project)}
                                >
                                  Pause Process
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleResumeProcess(project)}
                                >
                                  Resume Process
                                </Button>
                              </div>
                            </div>

                            {/* Emergency Actions */}
                            {project.status !== "DISTRIBUTION_COMPLETE" && (
                              <div className="border-t pt-4">
                                <h4 className="font-medium text-red-600 mb-2">Emergency Actions</h4>
                                <Button 
                                  variant="destructive" 
                                  size="sm" 
                                  className="w-full"
                                  onClick={() => handleEmergencyHalt(project)}
                                >
                                  <AlertTriangle className="w-4 h-4 mr-2" />
                                  Emergency Halt
                                </Button>
                              </div>
                            )}
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => {
                              setIsProjectActionsOpen(false)
                              setSelectedProject(null)
                            }}>
                              Close
                            </Button>
                            <Link href={`/project-completion/${project.id}`}>
                              <Button>
                                <Eye className="w-4 h-4 mr-2" />
                                Open Project
                              </Button>
                            </Link>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}

                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Summary Footer */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Total Completed Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalValue)}</p>
              <p className="text-sm text-muted-foreground">Combined Property Value</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">{formatCurrency(stats.totalProfit)}</p>
              <p className="text-sm text-muted-foreground">Total Profit Generated</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}