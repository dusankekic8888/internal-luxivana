"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  AlertTriangle, 
  DollarSign, 
  Clock, 
  Users, 
  TrendingDown,
  RefreshCw,
  ArrowRight,
  Calculator,
  FileText,
  CheckCircle,
  XCircle,
  Calendar,
  Shield,
  CreditCard,
  Building2,
  BarChart3,
  MessageSquare,
  AlertCircle,
  Zap,
  Target,
  TrendingUp,
  Eye,
  Download,
  Bell
} from "lucide-react"
import type { 
  FundingShortfall, 
  FundingShortfallAction, 
  ProjectIntegration,
  FundingDecisionStatus
} from "@/lib/funding-shortfall-types"

interface AdminFundingShortfallProps {
  onActionDecision?: (shortfallId: string, action: FundingShortfallAction, details: any) => void
  onNotifyStakeholders?: (shortfallId: string, notification: any) => void
}

export function AdminFundingShortfall({ onActionDecision, onNotifyStakeholders }: AdminFundingShortfallProps) {
  const [shortfalls, setShortfalls] = useState<FundingShortfall[]>([])
  const [selectedShortfall, setSelectedShortfall] = useState<FundingShortfall | null>(null)
  const [selectedAction, setSelectedAction] = useState<FundingShortfallAction | "">("")
  const [actionDetails, setActionDetails] = useState<any>({})
  const [showActionDialog, setShowActionDialog] = useState(false)
  const [loading, setLoading] = useState(false)

  // Red border styling for highlighting changes
  const redBorderStyles = `
    .change-highlight {
      border: 2px solid #ef4444 !important;
      box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
      animation: pulse-red 2s infinite;
      border-radius: 8px;
    }
    
    @keyframes pulse-red {
      0%, 100% { box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1); }
      50% { box-shadow: 0 0 0 6px rgba(239, 68, 68, 0.2); }
    }
    
    .change-highlight-static {
      border: 2px solid #ef4444 !important;
      border-radius: 6px;
    }

    .new-feature-badge::before {
      content: "NEW FEATURE";
      position: absolute;
      top: -8px;
      left: 16px;
      background: #ef4444;
      color: white;
      padding: 2px 8px;
      font-size: 10px;
      font-weight: bold;
      border-radius: 4px;
      z-index: 10;
    }
  `

  // Sample data for testing the 4 resolution strategies
  useEffect(() => {
    const sampleShortfalls: FundingShortfall[] = [
      {
        id: "shortfall-hardy-st-001",
        projectId: "proj-hardy-st-004",
        project: {
          projectId: "proj-hardy-st-004",
          projectName: "Hardy Street Development",
          projectType: "residential",
          totalInvestors: 18,
          leadDeveloper: "Meridian Development Group",
          complianceStatus: "compliant"
        },
        targetAmount: 2850000,
        currentAmount: 2280000, // 80% funding
        shortfallAmount: 570000,
        shortfallPercentage: 20,
        minimumViableAmount: 2280000, // Exactly at minimum
        originalDeadline: new Date("2024-11-15"),
        currentDeadline: new Date("2024-11-15"),
        detectedAt: new Date("2024-11-13"),
        recommendedAction: "extend_marketing",
        decisionStatus: "pending",
        impact: {
          investorCount: 18,
          developmentTimeline: 14,
          returnAdjustment: -2.5,
          riskLevelChange: "increased",
          complianceImpact: "minor"
        },
        notifications: [],
        status: "decision_pending",
        priority: "high",
        assignedTo: "admin-finance-1",
        createdAt: new Date("2024-11-13"),
        updatedAt: new Date("2024-11-13")
      },
      {
        id: "shortfall-cbd-tower-002",
        projectId: "proj-cbd-tower-007",
        project: {
          projectId: "proj-cbd-tower-007",
          projectName: "Melbourne CBD Tower",
          projectType: "commercial",
          totalInvestors: 25,
          leadDeveloper: "Urban Capital Partners",
          complianceStatus: "compliant"
        },
        targetAmount: 5200000,
        currentAmount: 2080000, // 40% funding - severely underfunded
        shortfallAmount: 3120000,
        shortfallPercentage: 60,
        minimumViableAmount: 4160000, // 80% of target
        originalDeadline: new Date("2024-11-20"),
        currentDeadline: new Date("2024-11-20"),
        detectedAt: new Date("2024-11-10"),
        recommendedAction: "return_funds",
        decisionStatus: "pending",
        impact: {
          investorCount: 25,
          developmentTimeline: 0, // Project cancelled
          returnAdjustment: -100, // Total loss without refund
          riskLevelChange: "increased",
          complianceImpact: "significant"
        },
        notifications: [],
        status: "decision_pending",
        priority: "critical",
        assignedTo: "admin-compliance-1",
        createdAt: new Date("2024-11-10"),
        updatedAt: new Date("2024-11-10")
      },
      {
        id: "shortfall-riverside-003",
        projectId: "proj-riverside-009",
        project: {
          projectId: "proj-riverside-009",
          projectName: "Riverside Mixed Development",
          projectType: "mixed_use",
          totalInvestors: 12,
          leadDeveloper: "Riverside Developments",
          complianceStatus: "compliant"
        },
        targetAmount: 3400000,
        currentAmount: 2890000, // 85% funding - close to target
        shortfallAmount: 510000,
        shortfallPercentage: 15,
        minimumViableAmount: 2720000, // Already above minimum
        originalDeadline: new Date("2024-11-25"),
        currentDeadline: new Date("2024-11-25"),
        detectedAt: new Date("2024-11-14"),
        recommendedAction: "cover_gap",
        decisionStatus: "pending",
        impact: {
          investorCount: 12,
          developmentTimeline: 7,
          returnAdjustment: -1.2,
          riskLevelChange: "unchanged",
          complianceImpact: "none"
        },
        notifications: [],
        status: "decision_pending",
        priority: "medium",
        assignedTo: "admin-finance-1",
        createdAt: new Date("2024-11-14"),
        updatedAt: new Date("2024-11-14")
      }
    ]
    setShortfalls(sampleShortfalls)
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800 border-red-200"
      case "high": return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low": return "bg-green-100 text-green-800 border-green-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "decision_pending": return "bg-orange-100 text-orange-800"
      case "funds_returned": return "bg-gray-100 text-gray-800"
      case "gap_covered": return "bg-blue-100 text-blue-800"
      case "extended": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleActionSelection = (shortfall: FundingShortfall, action: FundingShortfallAction) => {
    setSelectedShortfall(shortfall)
    setSelectedAction(action)
    setActionDetails({})
    setShowActionDialog(true)
  }

  const executeAction = async () => {
    if (!selectedShortfall || !selectedAction) return

    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Update shortfall status locally
      setShortfalls(prev => prev.map(s => 
        s.id === selectedShortfall.id 
          ? { 
              ...s, 
              selectedAction: selectedAction as FundingShortfallAction,
              decisionStatus: "executed" as FundingDecisionStatus,
              decisionMadeAt: new Date(),
              decisionMadeBy: "admin-current",
              actionDetails,
              status: getNewStatus(selectedAction as FundingShortfallAction)
            }
          : s
      ))

      // Call parent handler if provided
      if (onActionDecision) {
        onActionDecision(selectedShortfall.id, selectedAction as FundingShortfallAction, actionDetails)
      }

      alert(`${getActionDisplayName(selectedAction as FundingShortfallAction)} executed successfully for ${selectedShortfall.project.projectName}!`)
      setShowActionDialog(false)
    } catch (error) {
      alert("Error executing action. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const getNewStatus = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return "funds_returned"
      case "cover_gap": return "gap_covered"
      case "extend_marketing": return "extended"
      case "scale_project": return "extended"
      default: return "decision_pending"
    }
  }

  const getActionDisplayName = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return "Return Funds"
      case "cover_gap": return "Cover Gap"
      case "extend_marketing": return "Extend Marketing"
      case "scale_project": return "Scale Project"
      default: return action
    }
  }

  const getActionIcon = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return <XCircle className="h-4 w-4" />
      case "cover_gap": return <DollarSign className="h-4 w-4" />
      case "extend_marketing": return <RefreshCw className="h-4 w-4" />
      case "scale_project": return <ArrowRight className="h-4 w-4" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getActionColor = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return "bg-red-50 border-red-200 text-red-800"
      case "cover_gap": return "bg-blue-50 border-blue-200 text-blue-800"
      case "extend_marketing": return "bg-green-50 border-green-200 text-green-800"
      case "scale_project": return "bg-purple-50 border-purple-200 text-purple-800"
      default: return "bg-gray-50 border-gray-200 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <style dangerouslySetInnerHTML={{ __html: redBorderStyles }} />
      
      {/* Header with RED BORDER highlighting */}
      <div className="change-highlight relative new-feature-badge">
        <div className="flex justify-between items-center p-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-red-700">Partial Funding Management</h1>
            <p className="text-muted-foreground mt-2">
              <strong className="text-red-600">NEW:</strong> Handle projects that don't reach full funding with 4 comprehensive strategies
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="change-highlight-static">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button variant="outline">
              <Bell className="h-4 w-4 mr-2" />
              Notify All
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Shortfalls</p>
                <p className="text-2xl font-bold">{shortfalls.filter(s => s.status === 'decision_pending').length}</p>
                <p className="text-xs text-orange-600">Require decision</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Shortfall</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(shortfalls.reduce((sum, s) => sum + s.shortfallAmount, 0))}
                </p>
                <p className="text-xs text-red-600">Across all projects</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Affected Investors</p>
                <p className="text-2xl font-bold">
                  {shortfalls.reduce((sum, s) => sum + s.impact.investorCount, 0)}
                </p>
                <p className="text-xs text-blue-600">Need communication</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold">2.5h</p>
                <p className="text-xs text-green-600">Decision to action</p>
              </div>
              <Clock className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shortfall Management Interface - HIGHLIGHTED */}
      <Card className="change-highlight">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-red-600" />
            Funding Shortfall Dashboard
          </CardTitle>
          <CardDescription className="text-red-600">
            Select resolution strategy for each project below minimum funding threshold
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {shortfalls.map((shortfall) => (
              <div key={shortfall.id} className="border rounded-lg p-6 bg-white">
                {/* Project Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{shortfall.project.projectName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {shortfall.project.projectType} • {shortfall.project.totalInvestors} investors • {shortfall.project.leadDeveloper}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getPriorityColor(shortfall.priority)}>
                      {shortfall.priority.toUpperCase()}
                    </Badge>
                    <Badge className={getStatusColor(shortfall.status)}>
                      {shortfall.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Funding Progress */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Target Amount</div>
                    <div className="font-semibold">{formatCurrency(shortfall.targetAmount)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Current Amount</div>
                    <div className="font-semibold text-blue-600">{formatCurrency(shortfall.currentAmount)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Shortfall</div>
                    <div className="font-semibold text-red-600">{formatCurrency(shortfall.shortfallAmount)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Deadline</div>
                    <div className="font-semibold">{formatDate(shortfall.currentDeadline)}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Funding Progress</span>
                    <span>{100 - shortfall.shortfallPercentage}% Complete</span>
                  </div>
                  <Progress value={100 - shortfall.shortfallPercentage} className="h-3" />
                </div>

                {/* Action Strategies - HIGHLIGHTED BUTTONS */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(["return_funds", "cover_gap", "extend_marketing", "scale_project"] as FundingShortfallAction[]).map((action) => (
                    <Button
                      key={action}
                      variant="outline"
                      className={`change-highlight-static ${getActionColor(action)} h-auto p-3 flex flex-col items-center gap-2`}
                      onClick={() => handleActionSelection(shortfall, action)}
                      disabled={shortfall.decisionStatus === "executed"}
                    >
                      {getActionIcon(action)}
                      <span className="text-xs font-medium">{getActionDisplayName(action)}</span>
                      {action === shortfall.recommendedAction && (
                        <Badge variant="secondary" className="text-xs">Recommended</Badge>
                      )}
                    </Button>
                  ))}
                </div>

                {/* Impact Preview */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm font-medium mb-2">Impact Assessment:</div>
                  <div className="grid grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Timeline:</span>
                      <div className="font-medium">{shortfall.impact.developmentTimeline > 0 ? `+${shortfall.impact.developmentTimeline}` : shortfall.impact.developmentTimeline} days</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Return Impact:</span>
                      <div className="font-medium">{shortfall.impact.returnAdjustment}%</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Risk Level:</span>
                      <div className="font-medium">{shortfall.impact.riskLevelChange}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Compliance:</span>
                      <div className="font-medium">{shortfall.impact.complianceImpact}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Configuration Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedAction && getActionIcon(selectedAction as FundingShortfallAction)}
              Configure {selectedAction && getActionDisplayName(selectedAction as FundingShortfallAction)}
            </DialogTitle>
            <DialogDescription>
              Set parameters for {selectedShortfall?.project.projectName}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {selectedAction === "return_funds" && (
              <div className="space-y-3">
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    This will initiate investor refunds and cancel the project. This action cannot be undone.
                  </AlertDescription>
                </Alert>
                <div>
                  <Label>Processing Fee (%)</Label>
                  <Input 
                    type="number" 
                    defaultValue="2.5" 
                    onChange={(e) => setActionDetails({...actionDetails, processingFee: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Refund Deadline</Label>
                  <Input 
                    type="date" 
                    onChange={(e) => setActionDetails({...actionDetails, refundDeadline: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Reason for Refund</Label>
                  <Textarea 
                    placeholder="Enter reason for project cancellation and refund..."
                    onChange={(e) => setActionDetails({...actionDetails, refundReason: e.target.value})}
                  />
                </div>
              </div>
            )}

            {selectedAction === "cover_gap" && (
              <div className="space-y-3">
                <div>
                  <Label>Coverage Source</Label>
                  <Select onValueChange={(value) => setActionDetails({...actionDetails, coverageSource: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select funding source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="company_reserves">Company Reserves</SelectItem>
                      <SelectItem value="developer_contribution">Developer Contribution</SelectItem>
                      <SelectItem value="bridge_loan">Bridge Loan</SelectItem>
                      <SelectItem value="investor_additional">Additional Investor Funds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Coverage Amount</Label>
                  <Input 
                    type="number" 
                    defaultValue={selectedShortfall?.shortfallAmount} 
                    onChange={(e) => setActionDetails({...actionDetails, coverageAmount: e.target.value})}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="isLoan"
                    onCheckedChange={(checked) => setActionDetails({...actionDetails, isLoan: checked === true})}
                  />
                  <Label htmlFor="isLoan">Structure as loan (requires repayment)</Label>
                </div>
              </div>
            )}

            {selectedAction === "extend_marketing" && (
              <div className="space-y-3">
                <div>
                  <Label>Extension Period (days)</Label>
                  <Input 
                    type="number" 
                    defaultValue="30" 
                    onChange={(e) => setActionDetails({...actionDetails, extensionDays: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Additional Marketing Budget</Label>
                  <Input 
                    type="number" 
                    defaultValue="15000" 
                    onChange={(e) => setActionDetails({...actionDetails, marketingBudget: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Marketing Channels</Label>
                  <div className="space-y-2">
                    {["Digital Advertising", "Email Campaigns", "Social Media", "Direct Mail", "Referral Program"].map((channel) => (
                      <div key={channel} className="flex items-center space-x-2">
                        <Checkbox 
                          id={channel}
                          defaultChecked={["Digital Advertising", "Email Campaigns"].includes(channel)}
                          onCheckedChange={(checked) => {
                            const channels = actionDetails.marketingChannels || []
                            if (checked) {
                              setActionDetails({...actionDetails, marketingChannels: [...channels, channel]})
                            } else {
                              setActionDetails({...actionDetails, marketingChannels: channels.filter((c: string) => c !== channel)})
                            }
                          }}
                        />
                        <Label htmlFor={channel} className="text-sm">{channel}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedAction === "scale_project" && (
              <div className="space-y-3">
                <div>
                  <Label>Scaling Factor (%)</Label>
                  <Input 
                    type="number" 
                    defaultValue="80" 
                    onChange={(e) => setActionDetails({...actionDetails, scalingFactor: e.target.value})}
                  />
                </div>
                <div>
                  <Label>New Project Scope</Label>
                  <Textarea 
                    placeholder="Describe the scaled project scope..."
                    onChange={(e) => setActionDetails({...actionDetails, newProjectScope: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Adjusted Returns (%)</Label>
                  <Input 
                    type="number" 
                    defaultValue="12.5" 
                    onChange={(e) => setActionDetails({...actionDetails, adjustedReturns: e.target.value})}
                  />
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowActionDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={executeAction} 
              disabled={loading}
              className="change-highlight-static"
            >
              {loading ? "Executing..." : "Execute Action"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}