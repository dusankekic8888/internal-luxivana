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
import { Separator } from "@/components/ui/separator"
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
  TrendingUp
} from "lucide-react"
import type { 
  FundingShortfall, 
  FundingShortfallAction, 
  MinimumFundingThreshold,
  FundingExtension,
  GapCoverage,
  InvestorRefund,
  FundingDecisionWorkflow
} from "@/lib/funding-shortfall-types"

// Interface for action form details
interface ActionDetails {
  processingFee?: string;
  refundDeadline?: string;
  refundReason?: string;
  coverageSource?: string;
  coverageAmount?: string;
  isLoan?: boolean;
  interestRate?: string;
  marketingChannels?: string[];
  extensionDuration?: string;
  extensionDays?: string;
  marketingBudget?: string;
  newDeadline?: string;
  scalingFactor?: string;
  scaledAmount?: string;
  newProjectScope?: string;
  scopeAdjustments?: string;
  adjustedIRR?: string;
  timelineImpact?: string;
  requiresInvestorConsent?: boolean;
}

interface FundingShortfallManagementProps {
  shortfalls: FundingShortfall[]
  thresholds: MinimumFundingThreshold[]
  onActionDecision: (shortfallId: string, action: FundingShortfallAction, details: any) => void
  onProcessRefunds: (shortfallId: string) => void
  onExtendFunding: (shortfallId: string, extension: Partial<FundingExtension>) => void
  onCoverGap: (shortfallId: string, coverage: Partial<GapCoverage>) => void
  onNotifyStakeholders: (shortfallId: string, notification: any) => void
}

// Sample data for demonstration
const sampleShortfalls: FundingShortfall[] = [
  {
    id: "shortfall-hardy-st",
    projectId: "proj-004",
    targetAmount: 2850000,
    currentAmount: 2280000, // 80% funding
    shortfallAmount: 570000,
    shortfallPercentage: 20,
    originalDeadline: new Date("2024-11-15"),
    currentDeadline: new Date("2024-11-15"),
    detectedAt: new Date("2024-11-13"),
    recommendedAction: "extend_marketing",
    impact: {
      investorCount: 18,
      developmentTimeline: 14,
      returnAdjustment: -2.5,
      riskLevelChange: "increased"
    },
    notifications: [],
    status: "decision_pending",
    createdAt: new Date("2024-11-13"),
    updatedAt: new Date("2024-11-13")
  },
  {
    id: "shortfall-melbourne-tower",
    projectId: "proj-005", 
    targetAmount: 15000000,
    currentAmount: 8500000, // 56.7% funding
    shortfallAmount: 6500000,
    shortfallPercentage: 43.3,
    originalDeadline: new Date("2024-11-20"),
    currentDeadline: new Date("2024-11-20"),
    detectedAt: new Date("2024-11-18"),
    recommendedAction: "return_funds",
    selectedAction: "scale_project",
    decisionMadeAt: new Date("2024-11-19"),
    decisionMadeBy: "admin-001",
    actionDetails: {
      scaledAmount: 8500000,
      scaledScope: "Reduce from 24 to 16 units, maintain premium specifications",
      adjustedReturns: 16.5
    },
    impact: {
      investorCount: 32,
      developmentTimeline: -45,
      returnAdjustment: -1.8,
      riskLevelChange: "decreased"
    },
    notifications: [],
    status: "decision_pending",
    createdAt: new Date("2024-11-18"),
    updatedAt: new Date("2024-11-19")
  }
]

export function FundingShortfallManagement({
  shortfalls = sampleShortfalls,
  thresholds = [],
  onActionDecision,
  onProcessRefunds,
  onExtendFunding,
  onCoverGap,
  onNotifyStakeholders
}: FundingShortfallManagementProps) {
  const [selectedShortfall, setSelectedShortfall] = useState<FundingShortfall | null>(null)
  const [actionDialogOpen, setActionDialogOpen] = useState(false)
  const [selectedAction, setSelectedAction] = useState<FundingShortfallAction | "">("")
  const [actionDetails, setActionDetails] = useState<ActionDetails>({})
  const [activeTab, setActiveTab] = useState("overview")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800"
      case "approaching_deadline": return "bg-yellow-100 text-yellow-800"
      case "deadline_reached": return "bg-red-100 text-red-800"
      case "shortfall_detected": return "bg-orange-100 text-orange-800"
      case "decision_pending": return "bg-blue-100 text-blue-800"
      case "funds_returned": return "bg-gray-100 text-gray-800"
      case "gap_covered": return "bg-green-100 text-green-800"
      case "extended": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getActionIcon = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return <CreditCard className="h-4 w-4" />
      case "cover_gap": return <Shield className="h-4 w-4" />
      case "extend_marketing": return <Calendar className="h-4 w-4" />
      case "scale_project": return <Target className="h-4 w-4" />
      default: return <AlertCircle className="h-4 w-4" />
    }
  }

  const getActionColor = (action: FundingShortfallAction) => {
    switch (action) {
      case "return_funds": return "text-red-600"
      case "cover_gap": return "text-blue-600"
      case "extend_marketing": return "text-orange-600"
      case "scale_project": return "text-purple-600"
      default: return "text-gray-600"
    }
  }

  const handleActionSubmit = () => {
    if (selectedShortfall && selectedAction && onActionDecision) {
      onActionDecision(selectedShortfall.id, selectedAction as FundingShortfallAction, actionDetails)
      setActionDialogOpen(false)
      setSelectedAction("")
      setActionDetails({})
    }
  }

  const criticalShortfalls = shortfalls.filter(s => s.shortfallPercentage > 30)
  const moderateShortfalls = shortfalls.filter(s => s.shortfallPercentage > 10 && s.shortfallPercentage <= 30)
  const minorShortfalls = shortfalls.filter(s => s.shortfallPercentage <= 10)

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Critical Shortfalls</p>
                <p className="text-xl font-bold text-red-600">{criticalShortfalls.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingDown className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Moderate Shortfalls</p>
                <p className="text-xl font-bold text-orange-600">{moderateShortfalls.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Decisions Pending</p>
                <p className="text-xl font-bold text-yellow-600">
                  {shortfalls.filter(s => s.status === "decision_pending").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total at Risk</p>
                <p className="text-xl font-bold text-blue-600">
                  {formatCurrency(shortfalls.reduce((sum, s) => sum + s.currentAmount, 0))}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="critical">Critical Issues</TabsTrigger>
          <TabsTrigger value="actions">Action Center</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Funding Shortfall Overview</CardTitle>
              <CardDescription>
                Monitor and manage projects with funding shortfalls
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {shortfalls.map((shortfall) => (
                  <Card key={shortfall.id} className="border-l-4 border-l-orange-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">Project {shortfall.projectId}</h4>
                            <Badge className={getStatusColor(shortfall.status)}>
                              {shortfall.status.replace('_', ' ')}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Target:</span>
                              <p className="font-medium">{formatCurrency(shortfall.targetAmount)}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Current:</span>
                              <p className="font-medium">{formatCurrency(shortfall.currentAmount)}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Shortfall:</span>
                              <p className="font-medium text-red-600">
                                {formatCurrency(shortfall.shortfallAmount)} ({formatPercentage(shortfall.shortfallPercentage)})
                              </p>
                            </div>
                            <div>
                              <span className="text-gray-600">Deadline:</span>
                              <p className="font-medium">
                                {shortfall.currentDeadline.toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Funding Progress</span>
                              <span>{formatPercentage((shortfall.currentAmount / shortfall.targetAmount) * 100)}</span>
                            </div>
                            <Progress 
                              value={(shortfall.currentAmount / shortfall.targetAmount) * 100} 
                              className="h-2"
                            />
                          </div>

                          {shortfall.recommendedAction && (
                            <div className="flex items-center gap-2 mt-3">
                              <div className={`p-1 rounded ${getActionColor(shortfall.recommendedAction)}`}>
                                {getActionIcon(shortfall.recommendedAction)}
                              </div>
                              <span className="text-sm font-medium">
                                Recommended: {shortfall.recommendedAction.replace('_', ' ')}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedShortfall(shortfall)
                              setActionDialogOpen(true)
                            }}
                          >
                            Take Action
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedShortfall(shortfall)}
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="critical" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Critical Funding Shortfalls
              </CardTitle>
              <CardDescription>
                Projects requiring immediate attention ({">"} 30% shortfall)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {criticalShortfalls.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p>No critical funding shortfalls detected</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {criticalShortfalls.map((shortfall) => (
                    <Alert key={shortfall.id} className="border-red-200 bg-red-50">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <AlertDescription>
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold text-red-900">
                                Project {shortfall.projectId} - {formatPercentage(shortfall.shortfallPercentage)} Shortfall
                              </h4>
                              <p className="text-red-800">
                                Missing {formatCurrency(shortfall.shortfallAmount)} of {formatCurrency(shortfall.targetAmount)} target
                              </p>
                            </div>
                            <Badge className="bg-red-100 text-red-800">
                              {Math.ceil((shortfall.currentDeadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                            </Badge>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-red-700">Investors Affected:</span>
                              <p className="font-medium">{shortfall.impact.investorCount}</p>
                            </div>
                            <div>
                              <span className="text-red-700">Timeline Impact:</span>
                              <p className="font-medium">+{shortfall.impact.developmentTimeline} days</p>
                            </div>
                            <div>
                              <span className="text-red-700">Return Impact:</span>
                              <p className="font-medium">{shortfall.impact.returnAdjustment}%</p>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => {
                                setSelectedShortfall(shortfall)
                                setActionDialogOpen(true)
                              }}
                            >
                              <AlertTriangle className="h-4 w-4 mr-2" />
                              Emergency Action Required
                            </Button>
                            <Button size="sm" variant="outline">
                              Notify Stakeholders
                            </Button>
                          </div>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="actions" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Return Funds Option */}
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <CreditCard className="h-5 w-5" />
                  Return Funds
                </CardTitle>
                <CardDescription>
                  Refund all investments if minimum funding threshold not met
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 rounded-lg">
                    <h5 className="font-medium text-red-800 mb-2">When to Use</h5>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• Shortfall exceeds 40% of target</li>
                      <li>• Project not viable at current funding level</li>
                      <li>• Developer cannot proceed with reduced scope</li>
                      <li>• Regulatory or compliance issues</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Processing Time:</span>
                      <span className="font-medium">3-5 business days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processing Fee:</span>
                      <span className="font-medium">2.5% of refund amount</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Platform Fee:</span>
                      <span className="font-medium text-red-600">Non-refundable</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cover Gap Option */}
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <Shield className="h-5 w-5" />
                  Cover the Gap
                </CardTitle>
                <CardDescription>
                  Platform or developer covers funding shortfall
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h5 className="font-medium text-blue-800 mb-2">Coverage Options</h5>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Platform bridging loan (6-12% interest)</li>
                      <li>• Developer additional equity contribution</li>
                      <li>• Combined platform-developer coverage</li>
                      <li>• Strategic investor introduction</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Typical Coverage:</span>
                      <span className="font-medium">Up to 25% shortfall</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Implementation:</span>
                      <span className="font-medium">24-48 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Risk Assessment:</span>
                      <span className="font-medium text-blue-600">Required</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Extend Marketing Option */}
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700">
                  <Calendar className="h-5 w-5" />
                  Extend Marketing
                </CardTitle>
                <CardDescription>
                  Extend funding period with enhanced marketing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <h5 className="font-medium text-orange-800 mb-2">Marketing Boost</h5>
                    <ul className="text-sm text-orange-700 space-y-1">
                      <li>• Enhanced digital marketing campaigns</li>
                      <li>• Targeted investor outreach</li>
                      <li>• Early bird incentives for new investors</li>
                      <li>• Referral bonus programs</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Extension Period:</span>
                      <span className="font-medium">14-30 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Marketing Budget:</span>
                      <span className="font-medium">$10K-50K additional</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Success Rate:</span>
                      <span className="font-medium text-orange-600">65-75%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scale Project Option */}
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700">
                  <Target className="h-5 w-5" />
                  Scale Project
                </CardTitle>
                <CardDescription>
                  Adjust project scope to match available funding
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h5 className="font-medium text-purple-800 mb-2">Scaling Options</h5>
                    <ul className="text-sm text-purple-700 space-y-1">
                      <li>• Reduce unit count (maintain quality)</li>
                      <li>• Phase development approach</li>
                      <li>• Adjust specifications/finishes</li>
                      <li>• Alternative site utilization</li>
                    </ul>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Typical Reduction:</span>
                      <span className="font-medium">10-40% of scope</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Return Impact:</span>
                      <span className="font-medium">-1% to -3% IRR</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Investor Consent:</span>
                      <span className="font-medium text-purple-600">Required</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Shortfall Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {formatPercentage((criticalShortfalls.length / shortfalls.length) * 100)}
                      </div>
                      <div className="text-sm text-red-800">Critical Rate</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {formatCurrency(shortfalls.reduce((sum, s) => sum + s.shortfallAmount, 0))}
                      </div>
                      <div className="text-sm text-blue-800">Total Shortfall</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-medium">Shortfall Distribution</h5>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Critical ({">"} 30%)</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-red-500 h-2 rounded-full" 
                              style={{ width: `${(criticalShortfalls.length / shortfalls.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{criticalShortfalls.length}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Moderate (10-30%)</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-orange-500 h-2 rounded-full" 
                              style={{ width: `${(moderateShortfalls.length / shortfalls.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{moderateShortfalls.length}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Minor ({"<"} 10%)</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-yellow-500 h-2 rounded-full" 
                              style={{ width: `${(minorShortfalls.length / shortfalls.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{minorShortfalls.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Success Rates by Action
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Extend Marketing</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">72%</div>
                      <div className="text-xs text-green-700">Success Rate</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Cover Gap</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">88%</div>
                      <div className="text-xs text-blue-700">Success Rate</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium">Scale Project</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-600">94%</div>
                      <div className="text-xs text-purple-700">Success Rate</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium">Return Funds</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-600">100%</div>
                      <div className="text-xs text-gray-700">Completion Rate</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Action Decision Dialog */}
      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Take Action on Funding Shortfall</DialogTitle>
            <DialogDescription>
              Choose the best action for {selectedShortfall?.projectId} with {formatPercentage(selectedShortfall?.shortfallPercentage || 0)} shortfall
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Action Type</Label>
              <Select value={selectedAction} onValueChange={(value) => setSelectedAction(value as FundingShortfallAction | "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select action type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="return_funds">Return Funds to Investors</SelectItem>
                  <SelectItem value="cover_gap">Cover Funding Gap</SelectItem>
                  <SelectItem value="extend_marketing">Extend Marketing Period</SelectItem>
                  <SelectItem value="scale_project">Scale Project Scope</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedAction === "return_funds" && (
              <div className="space-y-3 p-4 bg-red-50 rounded-lg border border-red-200">
                <h4 className="font-medium text-red-800">Refund Configuration</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Processing Fee (%)</Label>
                    <Input
                      type="number"
                      placeholder="2.5"
                      value={actionDetails.processingFee || ""}
                      onChange={(e) => setActionDetails({...actionDetails, processingFee: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Refund Deadline</Label>
                    <Input
                      type="date"
                      value={actionDetails.refundDeadline || ""}
                      onChange={(e) => setActionDetails({...actionDetails, refundDeadline: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label>Refund Reason</Label>
                  <Textarea
                    placeholder="Explain why funds are being returned..."
                    value={actionDetails.refundReason || ""}
                    onChange={(e) => setActionDetails({...actionDetails, refundReason: e.target.value})}
                  />
                </div>
              </div>
            )}

            {selectedAction === "cover_gap" && (
              <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-medium text-blue-800">Gap Coverage Configuration</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Coverage Source</Label>
                    <Select
                      value={actionDetails.coverageSource || ""}
                      onValueChange={(value) => setActionDetails({...actionDetails, coverageSource: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="platform">Platform</SelectItem>
                        <SelectItem value="developer">Developer</SelectItem>
                        <SelectItem value="combined">Combined</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Coverage Amount</Label>
                    <Input
                      type="number"
                      placeholder={selectedShortfall?.shortfallAmount.toString()}
                      value={actionDetails.coverageAmount || ""}
                      onChange={(e) => setActionDetails({...actionDetails, coverageAmount: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isLoan"
                    checked={actionDetails.isLoan || false}
                    onCheckedChange={(checked) => setActionDetails({...actionDetails, isLoan: checked === true})}
                  />
                  <Label htmlFor="isLoan">Structure as loan (with interest)</Label>
                </div>
                {actionDetails.isLoan && (
                  <div>
                    <Label>Interest Rate (%)</Label>
                    <Input
                      type="number"
                      placeholder="8.5"
                      value={actionDetails.interestRate || ""}
                      onChange={(e) => setActionDetails({...actionDetails, interestRate: e.target.value})}
                    />
                  </div>
                )}
              </div>
            )}

            {selectedAction === "extend_marketing" && (
              <div className="space-y-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <h4 className="font-medium text-orange-800">Marketing Extension Configuration</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Extension Period (days)</Label>
                    <Input
                      type="number"
                      placeholder="21"
                      value={actionDetails.extensionDays || ""}
                      onChange={(e) => setActionDetails({...actionDetails, extensionDays: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Additional Marketing Budget</Label>
                    <Input
                      type="number"
                      placeholder="25000"
                      value={actionDetails.marketingBudget || ""}
                      onChange={(e) => setActionDetails({...actionDetails, marketingBudget: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label>Marketing Channels</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {["Digital Marketing", "Investor Outreach", "Referral Program", "Early Bird Incentives"].map((channel) => (
                      <div key={channel} className="flex items-center space-x-2">
                        <Checkbox
                          id={channel}
                          checked={(actionDetails.marketingChannels || []).includes(channel)}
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
              <div className="space-y-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h4 className="font-medium text-purple-800">Project Scaling Configuration</h4>
                <div>
                  <Label>Scaled Funding Amount</Label>
                  <Input
                    type="number"
                    placeholder={selectedShortfall?.currentAmount.toString()}
                    value={actionDetails.scaledAmount || ""}
                    onChange={(e) => setActionDetails({...actionDetails, scaledAmount: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Scope Adjustments</Label>
                  <Textarea
                    placeholder="Describe how the project scope will be adjusted..."
                    value={actionDetails.scopeAdjustments || ""}
                    onChange={(e) => setActionDetails({...actionDetails, scopeAdjustments: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Adjusted Target IRR (%)</Label>
                    <Input
                      type="number"
                      placeholder="18.5"
                      value={actionDetails.adjustedIRR || ""}
                      onChange={(e) => setActionDetails({...actionDetails, adjustedIRR: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Timeline Impact (days)</Label>
                    <Input
                      type="number"
                      placeholder="-30"
                      value={actionDetails.timelineImpact || ""}
                      onChange={(e) => setActionDetails({...actionDetails, timelineImpact: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="requiresConsent"
                    checked={actionDetails.requiresInvestorConsent !== false}
                    onCheckedChange={(checked) => setActionDetails({...actionDetails, requiresInvestorConsent: checked === true})}
                  />
                  <Label htmlFor="requiresConsent">Requires investor consent</Label>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleActionSubmit}
              disabled={!selectedAction}
            >
              Execute Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}