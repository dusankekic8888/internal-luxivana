'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { usePermissions } from '@/hooks/use-permissions'
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Send,
  Plus,
  Download,
  Eye,
  Upload,
  Calculator,
  Wallet,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Banknote,
  Receipt,
  Target,
  Zap,
  Lock,
  Shield,
  AlertTriangle
} from 'lucide-react'
import { phase7SampleData } from '@/lib/phase7-sample-data'
import type { 
  DistributionRequest, 
  DistributionBatch, 
  DistributionItem,
  InvestorReturn 
} from '@/lib/phase7-types'
import type { PaybackSummary } from '@/lib/developer-payback-types'

export function DistributionDashboard() {
  const { canCreateDistributions, canExecuteDistributions, canReviewDistributions, canManageDistributions } = usePermissions()
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null)
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [reviewingRequest, setReviewingRequest] = useState<DistributionRequest | null>(null)
  const [reviewDecision, setReviewDecision] = useState<'approve' | 'reject' | ''>('')
  const [reviewNotes, setReviewNotes] = useState('')
  const [newRequest, setNewRequest] = useState({
    projectId: 'proj-004', // Default to 25 Hardy St Duplex
    period: '',
    type: 'EQUITY' as 'EQUITY' | 'DEBT',
    basis: 'CASH' as 'CASH' | 'ACCRUAL',
    notes: ''
  })

  const { 
    distributionRequests, 
    distributionBatches, 
    distributionItems,
    investorReturns,
    analytics,
    distributionPreview 
  } = phase7SampleData

  const [localRequests, setLocalRequests] = useState(distributionRequests)

  // Mock payback data for demonstration - Updated for 25 Hardy St Duplex ($10M project)
  const mockPaybackSummary: PaybackSummary = {
    projectId: "proj-004",
    project_name: "25 Hardy St Duplex",
    developerId: "dev-004", // Hardy Builders Pty Ltd
    total_obligations: 875000, // Scaled up for $10M project
    total_outstanding: 320000, // Platform fees + advance repayments
    total_paid: 555000, // Majority already paid
    total_overdue: 180000, // Q3 platform fee overdue
    high_priority_count: 2,
    blocking_distributions_count: 1,
    next_due_date: "2024-11-15",
    days_until_next_due: 32,
    can_proceed_with_distributions: false,
    blocking_obligations: [
      {
        id: "payback-001",
        projectId: "proj-004",
        developerId: "dev-004", 
        project_name: "25 Hardy St Duplex",
        type: "PLATFORM_FEE",
        description: "Q3 2024 Platform Management Fee (1.8% of $10M project)",
        original_amount: 180000, // 1.8% of $10M annual fee (quarterly = $45K)
        outstanding_amount: 180000,
        paid_amount: 0,
        due_date: "2024-10-31",
        status: "OVERDUE",
        priority: "HIGH",
        is_blocking_distributions: true,
        blocks_until_paid: true,
        created_at: "2024-09-01",
        notes: "Critical quarterly platform fee payment required before Q4 distributions"
      }
    ],
    recent_payments: [],
    last_updated: "2024-10-14T09:00:00Z"
  }

  // Status colors
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'DRAFT': return 'bg-gray-100 text-gray-800'
      case 'REQUESTED': return 'bg-blue-100 text-blue-800'
      case 'UNDER_REVIEW': return 'bg-yellow-100 text-yellow-800'
      case 'APPROVED': return 'bg-green-100 text-green-800'
      case 'REJECTED': return 'bg-red-100 text-red-800'
      case 'EXECUTED': return 'bg-emerald-100 text-emerald-800'
      case 'PARTIAL': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Format percentage
  const formatPercentage = (rate: number) => {
    return `${(rate * 100).toFixed(2)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Distribution Management</h1>
          <p className="text-muted-foreground">
            Manage ongoing returns and distributions to investors
          </p>
        </div>
        <div className="flex gap-2">
          {canCreateDistributions && (
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Distribution Request
            </Button>
          )}
          {(canCreateDistributions || canExecuteDistributions) && (
            <Button variant="outline" onClick={() => setActiveTab('preview')}>
              <Calculator className="h-4 w-4 mr-2" />
              Preview Calculator
            </Button>
          )}
        </div>
      </div>

      {/* Developer Payback Validation Alert */}
      {!mockPaybackSummary.can_proceed_with_distributions && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <Lock className="h-6 w-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Distribution Blocked - Developer Payback Required
                </h4>
                <p className="text-red-800 text-sm mb-4">
                  Before any investor distributions can be processed, the developer must first settle outstanding 
                  obligations to Luxivana. This ensures platform sustainability and regulatory compliance.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h5 className="font-medium text-red-900">Outstanding Obligations:</h5>
                    {mockPaybackSummary.blocking_obligations.map(obligation => (
                      <div key={obligation.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{obligation.description}</p>
                          <p className="text-xs text-gray-600">Due: {new Date(obligation.due_date).toLocaleDateString()}</p>
                          <Badge className="bg-red-100 text-red-800 text-xs mt-1">{obligation.status}</Badge>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-600">{formatCurrency(obligation.outstanding_amount)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-white rounded-lg">
                      <h6 className="font-medium text-sm mb-2">Payback Summary</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span>Total Outstanding:</span>
                          <span className="font-bold text-red-600">{formatCurrency(mockPaybackSummary.total_outstanding)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Overdue Amount:</span>
                          <span className="font-bold text-orange-600">{formatCurrency(mockPaybackSummary.total_overdue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Paid:</span>
                          <span className="text-green-600">{formatCurrency(mockPaybackSummary.total_paid)}</span>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => window.open('/distributions/payback', '_blank')}>
                      <DollarSign className="h-4 w-4 mr-2" />
                      Manage Developer Paybacks
                    </Button>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <div>
                      <p className="text-yellow-800 text-sm font-medium">Distribution Process Locked</p>
                      <p className="text-yellow-700 text-xs mt-1">
                        All distribution requests will remain in pending status until developer obligations are resolved. 
                        Investors will be notified of the delay with expected resolution timeline.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Distributed</p>
                <h3 className="text-2xl font-bold">{formatCurrency(analytics.total_amount_distributed)}</h3>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +12.5% from last quarter
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Distributions</p>
                <h3 className="text-2xl font-bold">{analytics.total_distributions}</h3>
                <p className="text-xs text-blue-600 flex items-center mt-1">
                  <Clock className="h-3 w-3 mr-1" />
                  {localRequests.filter(req => req.status === 'REQUESTED').length} pending review
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Receipt className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Yield</p>
                <h3 className="text-2xl font-bold">9.2%</h3>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <Target className="h-3 w-3 mr-1" />
                  +0.8% vs projection
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Processing Time</p>
                <h3 className="text-2xl font-bold">18.5h</h3>
                <p className="text-xs text-orange-600 flex items-center mt-1">
                  <Zap className="h-3 w-3 mr-1" />
                  96% on-time rate
                </p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className={`grid w-full ${canCreateDistributions || canReviewDistributions || canExecuteDistributions ? 'grid-cols-6' : 'grid-cols-3'}`}>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {(canReviewDistributions || canManageDistributions) && (
            <TabsTrigger value="requests">Requests</TabsTrigger>
          )}
          <TabsTrigger value="batches">Batches</TabsTrigger>
          <TabsTrigger value="returns">Returns</TabsTrigger>
          {(canCreateDistributions || canExecuteDistributions) && (
            <TabsTrigger value="preview">Preview</TabsTrigger>
          )}
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Distribution Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Distribution Requests
                </CardTitle>
                <CardDescription>
                  Latest distribution requests requiring attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {distributionRequests.slice(0, 3).map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{request.project_name}</p>
                          <Badge className={getStatusBadgeColor(request.status)}>
                            {request.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {request.period} • {formatCurrency(request.distributable_cash)}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Distribution Volume */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Monthly Distribution Volume
                </CardTitle>
                <CardDescription>
                  Distribution amounts over the last 6 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.monthly_volume.map((month) => (
                    <div key={month.period} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{month.period}</span>
                        <span className="font-medium">{formatCurrency(month.amount)}</span>
                      </div>
                      <Progress 
                        value={(month.amount / Math.max(...analytics.monthly_volume.map(m => m.amount))) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground">
                        {month.recipient_count} recipients
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance by Project */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Distribution Performance by Project
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Total Distributed</TableHead>
                    <TableHead>Distribution Count</TableHead>
                    <TableHead>Average Yield</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analytics.by_project.map((project) => (
                    <TableRow key={project.projectId}>
                      <TableCell className="font-medium">{project.project_name}</TableCell>
                      <TableCell>{formatCurrency(project.total_distributed)}</TableCell>
                      <TableCell>{project.distribution_count}</TableCell>
                      <TableCell>{formatPercentage(project.average_yield)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-green-600 text-sm">
                            +{formatPercentage(project.average_yield - 0.08)}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distribution Requests Tab */}
        {(canReviewDistributions || canManageDistributions) && (
          <TabsContent value="requests" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Distribution Requests
              </CardTitle>
              <CardDescription>
                Manage and review distribution requests from property managers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {localRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.project_name}</TableCell>
                      <TableCell>{request.period}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.type}</Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(request.distributable_cash)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(request.status)}>
                          {request.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(request.submitted_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {request.status === 'REQUESTED' && canReviewDistributions && (
                            <Button 
                              size="sm"
                              onClick={() => {
                                setReviewingRequest(request)
                                setShowReviewDialog(true)
                              }}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Review
                            </Button>
                          )}
                          {request.status === 'APPROVED' && canExecuteDistributions && (
                            <Button 
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => {
                                // Update the request status to EXECUTED
                                const updatedRequests = localRequests.map(req => 
                                  req.id === request.id 
                                    ? { 
                                        ...req, 
                                        status: 'EXECUTED' as const,
                                        executed_by: 'current-user', // This would come from auth context
                                        executed_at: new Date().toISOString()
                                      }
                                    : req
                                )
                                setLocalRequests(updatedRequests)
                                console.log('Distribution executed successfully:', request.id)
                              }}
                            >
                              <Send className="h-4 w-4 mr-1" />
                              Execute
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          </TabsContent>
        )}

        {/* Distribution Batches Tab */}
        <TabsContent value="batches" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Distribution Batches
              </CardTitle>
              <CardDescription>
                View executed and pending distribution batches
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Period</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Gross Amount</TableHead>
                    <TableHead>Net Amount</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Executed</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {distributionBatches.map((batch) => (
                    <TableRow key={batch.id}>
                      <TableCell className="font-medium">{batch.project_name}</TableCell>
                      <TableCell>{batch.period}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{batch.type}</Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(batch.total_gross)}</TableCell>
                      <TableCell>{formatCurrency(batch.total_net)}</TableCell>
                      <TableCell>{batch.items.length}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeColor(batch.status)}>
                          {batch.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {batch.executed_at && new Date(batch.executed_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Investor Returns Tab */}
        <TabsContent value="returns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Investor Return Performance
              </CardTitle>
              <CardDescription>
                Track individual investor returns and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Investor</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Total Invested</TableHead>
                    <TableHead>Current Value</TableHead>
                    <TableHead>Total Distributions</TableHead>
                    <TableHead>IRR</TableHead>
                    <TableHead>Multiple</TableHead>
                    <TableHead>Last Distribution</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {investorReturns.map((investor) => (
                    <TableRow key={investor.id}>
                      <TableCell className="font-medium">{investor.investor_id}</TableCell>
                      <TableCell>{investor.project_name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{investor.investment_type}</Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(investor.total_invested)}</TableCell>
                      <TableCell>{formatCurrency(investor.current_value)}</TableCell>
                      <TableCell>{formatCurrency(investor.total_distributions)}</TableCell>
                      <TableCell>
                        <span className="text-green-600 font-medium">
                          {formatPercentage(investor.irr)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">
                          {investor.multiple.toFixed(2)}x
                        </span>
                      </TableCell>
                      <TableCell>
                        {investor.last_distribution_date ? new Date(investor.last_distribution_date).toLocaleDateString() : 'Never'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Distribution Preview Tab */}
        {(canCreateDistributions || canExecuteDistributions) && (
          <TabsContent value="preview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Distribution Preview Calculator
              </CardTitle>
              <CardDescription>
                Preview distribution calculations before executing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Distribution Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Total Distributable</p>
                  <p className="text-2xl font-bold">{formatCurrency(distributionPreview.total_distributable)}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Total Fees</p>
                  <p className="text-2xl font-bold text-red-600">
                    -{formatCurrency(distributionPreview.fees_breakdown.total_fees)}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">Tax Withholding</p>
                  <p className="text-2xl font-bold text-orange-600">
                    -{formatCurrency(distributionPreview.tax_withholding.total_withheld)}
                  </p>
                </div>
              </div>

              {/* Equity Investors Preview */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Equity Investors</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Investor</TableHead>
                      <TableHead>Investment</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Estimated Distribution</TableHead>
                      <TableHead>Waterfall Tier</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {distributionPreview.equity_investors.map((investor) => (
                      <TableRow key={investor.investor_id}>
                        <TableCell className="font-medium">{investor.investor_name}</TableCell>
                        <TableCell>{formatCurrency(investor.investment_amount)}</TableCell>
                        <TableCell>{investor.percentage}%</TableCell>
                        <TableCell className="font-medium text-green-600">
                          {formatCurrency(investor.estimated_distribution)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{investor.waterfall_tier}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Fees Breakdown */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Fees Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm text-red-600">Management Fees</p>
                    <p className="text-lg font-bold text-red-700">
                      {formatCurrency(distributionPreview.fees_breakdown.management_fees)}
                    </p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="text-sm text-orange-600">Platform Fees</p>
                    <p className="text-lg font-bold text-orange-700">
                      {formatCurrency(distributionPreview.fees_breakdown.platform_fees)}
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-sm text-yellow-600">Processor Fees</p>
                    <p className="text-lg font-bold text-yellow-700">
                      {formatCurrency(distributionPreview.fees_breakdown.processor_fees)}
                    </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm text-red-600">Total Fees</p>
                    <p className="text-lg font-bold text-red-700">
                      {formatCurrency(distributionPreview.fees_breakdown.total_fees)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {canExecuteDistributions && (
                  <Button>Execute Distribution</Button>
                )}
                {canCreateDistributions && (
                  <Button variant="outline">Save as Draft</Button>
                )}
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Preview
                </Button>
              </div>
            </CardContent>
          </Card>
          </TabsContent>
        )}

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Projected vs Actual Variance</span>
                  <span className="font-medium text-green-600">
                    +{formatPercentage(analytics.performance_metrics.projected_vs_actual_variance)}
                  </span>
                </div>
                <Progress value={analytics.performance_metrics.projected_vs_actual_variance * 100 + 50} />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">On-time Distribution Rate</span>
                  <span className="font-medium">
                    {formatPercentage(analytics.performance_metrics.on_time_distribution_rate)}
                  </span>
                </div>
                <Progress value={analytics.performance_metrics.on_time_distribution_rate * 100} />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Auto-sweep Adoption</span>
                  <span className="font-medium">
                    {formatPercentage(analytics.performance_metrics.auto_sweep_adoption_rate)}
                  </span>
                </div>
                <Progress value={analytics.performance_metrics.auto_sweep_adoption_rate * 100} />
              </CardContent>
            </Card>

            {/* Distribution by Type */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Distribution by Investment Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.by_investment_type.map((type) => (
                    <div key={type.type} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{type.type}</span>
                        <span className="text-sm">
                          {formatCurrency(type.total_distributed)} • {type.investor_count} investors
                        </span>
                      </div>
                      <Progress 
                        value={(type.total_distributed / analytics.total_amount_distributed) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground">
                        Average yield: {formatPercentage(type.average_yield)}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* New Distribution Request Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Create New Distribution Request</DialogTitle>
            <DialogDescription>
              Submit a new distribution request for review and processing.
            </DialogDescription>
          </DialogHeader>
          
          {/* Payback Validation Warning */}
          {!mockPaybackSummary.can_proceed_with_distributions && (
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-orange-900 mb-1">Distribution Currently Blocked</h4>
                    <p className="text-orange-800 text-sm mb-2">
                      This request will remain in DRAFT status until developer payback obligations are resolved.
                    </p>
                    <div className="text-xs text-orange-700">
                      <p>• Outstanding: {formatCurrency(mockPaybackSummary.total_outstanding)}</p>
                      <p>• Overdue: {formatCurrency(mockPaybackSummary.total_overdue)}</p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="mt-2"
                      onClick={() => window.open('/distributions/payback', '_blank')}
                    >
                      Resolve Paybacks
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="project">Project</Label>
              <Select 
                value={newRequest.projectId} 
                onValueChange={(value) => setNewRequest({...newRequest, projectId: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="proj-004">25 Hardy St Duplex</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="period">Period</Label>
              <Input
                id="period"
                placeholder="e.g., 2024-Q4"
                value={newRequest.period}
                onChange={(e) => setNewRequest({...newRequest, period: e.target.value})}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="type">Type</Label>
                <Select 
                  value={newRequest.type} 
                  onValueChange={(value: 'EQUITY' | 'DEBT') => setNewRequest({...newRequest, type: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EQUITY">Equity Distribution</SelectItem>
                    <SelectItem value="DEBT">Debt Distribution</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="basis">Basis</Label>
                <Select 
                  value={newRequest.basis} 
                  onValueChange={(value: 'CASH' | 'ACCRUAL') => setNewRequest({...newRequest, basis: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CASH">Cash Basis</SelectItem>
                    <SelectItem value="ACCRUAL">Accrual Basis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any notes or special instructions..."
                value={newRequest.notes}
                onChange={(e) => setNewRequest({...newRequest, notes: e.target.value})}
                rows={3}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Here you would typically submit the request
              console.log('Submitting distribution request:', newRequest)
              setShowCreateDialog(false)
              // Reset form
              setNewRequest({
                projectId: 'proj-004',
                period: '',
                type: 'EQUITY',
                basis: 'CASH',
                notes: ''
              })
            }}>
              Submit Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Review Distribution Request Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle>Review Distribution Request</DialogTitle>
            <DialogDescription>
              Review and approve or reject the distribution request for {reviewingRequest?.project_name}.
            </DialogDescription>
          </DialogHeader>
          
          {reviewingRequest && (
            <div className="grid gap-6 py-4">
              {/* Request Details */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Project</Label>
                  <p className="font-medium">{reviewingRequest.project_name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Period</Label>
                  <p className="font-medium">{reviewingRequest.period}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Type</Label>
                  <Badge variant="outline">{reviewingRequest.type}</Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Basis</Label>
                  <Badge variant="outline">{reviewingRequest.basis}</Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Distributable Cash</Label>
                  <p className="font-medium text-lg">{formatCurrency(reviewingRequest.distributable_cash)}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Submitted By</Label>
                  <p className="font-medium">{reviewingRequest.submitted_by}</p>
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Financial Breakdown</Label>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span>Total NOI:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.total_noi)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Debt Service:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.debt_service)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CapEx Reserves:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.capex_reserves)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Management Fees:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.management_fees)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Fees:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.platform_fees)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax Withholding:</span>
                    <span className="font-medium">{formatCurrency(reviewingRequest.taxes_withholding)}</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-base font-medium">
                  <span>Distributable Cash:</span>
                  <span>{formatCurrency(reviewingRequest.distributable_cash)}</span>
                </div>
              </div>

              {/* Request Notes */}
              {reviewingRequest.notes && (
                <div className="space-y-2">
                  <Label className="text-base font-medium">Request Notes</Label>
                  <p className="text-sm text-muted-foreground p-3 bg-muted rounded">{reviewingRequest.notes}</p>
                </div>
              )}

              {/* Review Decision */}
              <div className="space-y-4">
                <Label className="text-base font-medium">Review Decision</Label>
                <div className="flex gap-4">
                  <Button
                    variant={reviewDecision === 'approve' ? 'default' : 'outline'}
                    onClick={() => setReviewDecision('approve')}
                    className="flex-1"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    variant={reviewDecision === 'reject' ? 'destructive' : 'outline'}
                    onClick={() => setReviewDecision('reject')}
                    className="flex-1"
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </div>

              {/* Review Notes */}
              <div className="space-y-2">
                <Label htmlFor="review-notes">Review Notes</Label>
                <Textarea
                  id="review-notes"
                  placeholder="Add your review comments and any required changes..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowReviewDialog(false)
              setReviewingRequest(null)
              setReviewDecision('')
              setReviewNotes('')
            }}>
              Cancel
            </Button>
            <Button 
              onClick={() => {
                if (reviewDecision && reviewingRequest) {
                  // Here you would typically submit the review
                  console.log('Submitting review:', {
                    requestId: reviewingRequest.id,
                    decision: reviewDecision,
                    notes: reviewNotes,
                    reviewedBy: 'current-user', // This would come from auth context
                    reviewedAt: new Date().toISOString()
                  })
                  
                  // Update the request status in the local state
                  const updatedRequests = localRequests.map(req => 
                    req.id === reviewingRequest.id 
                      ? {
                          ...req,
                          status: reviewDecision === 'approve' ? 'APPROVED' as const : 'REJECTED' as const,
                          reviewed_by: 'current-user',
                          reviewed_at: new Date().toISOString(),
                          review_notes: reviewNotes
                        }
                      : req
                  )
                  setLocalRequests(updatedRequests)
                  
                  console.log('Review submitted successfully:', reviewDecision)
                  
                  setShowReviewDialog(false)
                  setReviewingRequest(null)
                  setReviewDecision('')
                  setReviewNotes('')
                }
              }}
              disabled={!reviewDecision}
              className={reviewDecision === 'approve' ? 'bg-green-600 hover:bg-green-700' : 
                        reviewDecision === 'reject' ? 'bg-red-600 hover:bg-red-700' : ''}
            >
              {reviewDecision === 'approve' ? 'Approve Request' :
               reviewDecision === 'reject' ? 'Reject Request' : 'Submit Review'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
