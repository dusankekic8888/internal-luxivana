"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { phase5SampleData } from "@/lib/phase5-sample-data"
import { 
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Calendar,
  TrendingUp,
  FileText,
  Users,
  Shield,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Banknote,
  Timer,
  AlertCircle,
  Eye,
  Download,
  Upload,
  Send,
  Building
} from "lucide-react"

export function Phase5MilestoneDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("current")
  const { dashboard, milestones, fundingRequests, disbursements, reviews, escrowAccounts } = phase5SampleData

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
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-green-100 text-green-800"
      case "approved": return "bg-blue-100 text-blue-800"
      case "requested": return "bg-yellow-100 text-yellow-800"
      case "under_review": return "bg-orange-100 text-orange-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "partial": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid": return <CheckCircle className="h-4 w-4" />
      case "approved": return <CheckCircle className="h-4 w-4" />
      case "requested": return <Clock className="h-4 w-4" />
      case "under_review": return <Eye className="h-4 w-4" />
      case "rejected": return <AlertTriangle className="h-4 w-4" />
      case "partial": return <Target className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getMilestoneProgress = (milestone: any) => {
    if (milestone.status === 'paid') return 100
    if (milestone.status === 'approved') return 95
    if (milestone.completion_percentage) return milestone.completion_percentage
    return 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Milestone Management</h1>
          <p className="text-muted-foreground">
            Phase 5 - Track milestone completion and funding disbursements
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Submit Request
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Disbursed</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(dashboard.project_summary.total_disbursed)}
            </div>
            <p className="text-xs text-muted-foreground">
              {dashboard.project_summary.completed_milestones} milestones completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {dashboard.project_summary.pending_approval}
            </div>
            <p className="text-xs text-muted-foreground">
              Avg approval time: {dashboard.compliance_status.avg_approval_time_hours}h
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retainage Held</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(dashboard.project_summary.retainage_held)}
            </div>
            <p className="text-xs text-muted-foreground">
              5% retention for defects liability
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((dashboard.project_summary.completed_milestones / dashboard.project_summary.total_milestones) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {dashboard.project_summary.completed_milestones}/{dashboard.project_summary.total_milestones} milestones
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="requests">Funding Requests</TabsTrigger>
          <TabsTrigger value="disbursements">Disbursements</TabsTrigger>
          <TabsTrigger value="escrow">Escrow Accounts</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Milestone Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Milestone Progress</CardTitle>
                <CardDescription>Project milestone status and completion</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {milestones.slice(0, 6).map((milestone) => (
                  <div key={milestone.id} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{milestone.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {milestone.weight_percent}% • Due {formatDate(milestone.scheduled_date)}
                        </div>
                      </div>
                      <Badge className={getStatusColor(milestone.status)}>
                        {getStatusIcon(milestone.status)}
                        <span className="ml-1 capitalize">{milestone.status.replace('_', ' ')}</span>
                      </Badge>
                    </div>
                    <Progress value={getMilestoneProgress(milestone)} className="h-2" />
                    <div className="text-xs text-muted-foreground text-right">
                      {getMilestoneProgress(milestone)}% complete
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest milestone and funding activity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Foundation Milestone Completed</div>
                      <div className="text-xs text-muted-foreground">
                        Melbourne CBD • {formatCurrency(2355413)} disbursed • 2 weeks ago
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Eye className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Structural Frame Under Review</div>
                      <div className="text-xs text-muted-foreground">
                        Melbourne CBD • 85% completion claimed • Review in progress
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                    <Clock className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Refinancing Request Pending</div>
                      <div className="text-xs text-muted-foreground">
                        Sydney Debt Fund • {formatCurrency(5000000)} requested • Submitted today
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <Target className="h-5 w-5 text-purple-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Portfolio Acquisition Approved</div>
                      <div className="text-xs text-muted-foreground">
                        Sydney Debt Fund • {formatCurrency(5625000)} approved • Partial (90%)
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Funding Requests Tab */}
        <TabsContent value="requests" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Active Funding Requests</h3>
            <Button variant="outline" size="sm">
              <Send className="h-4 w-4 mr-2" />
              Create Request
            </Button>
          </div>

          <div className="grid gap-4">
            {fundingRequests.map((request) => {
              const milestone = milestones.find(m => m.id === request.milestoneId)
              const review = reviews.find(r => r.milestoneId === request.milestoneId)
              
              return (
                <Card key={request.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{milestone?.title}</CardTitle>
                        <CardDescription>
                          Project: {milestone?.projectId === 'melbourne-cbd-dev' ? 'Melbourne CBD Development' : 'Sydney Debt Fund'}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(request.status)}>
                        {request.status.toUpperCase()}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-2xl font-bold">{formatCurrency(request.requested_amount)}</div>
                        <div className="text-sm text-muted-foreground">Requested Amount</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">{formatCurrency(request.eligible_amount)}</div>
                        <div className="text-sm text-muted-foreground">Eligible Amount</div>
                      </div>
                      {request.approved_amount && (
                        <div>
                          <div className="text-2xl font-bold text-green-600">{formatCurrency(request.approved_amount)}</div>
                          <div className="text-sm text-muted-foreground">Approved Amount</div>
                        </div>
                      )}
                      <div>
                        <div className="text-2xl font-bold">{milestone?.weight_percent}%</div>
                        <div className="text-sm text-muted-foreground">Milestone Weight</div>
                      </div>
                    </div>

                    {review && (
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium">Review Status</h4>
                          <Badge className={getStatusColor(review.status === 'completed' ? 'approved' : 'under_review')}>
                            {review.status === 'completed' ? 'COMPLETED' : 'IN PROGRESS'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{review.comments}</p>
                        {review.completion_percentage && (
                          <div className="text-sm">
                            <span className="font-medium">Verified Completion: {review.completion_percentage}%</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="text-sm text-muted-foreground">
                        Submitted {formatDate(request.created_at)}
                        {request.reviewed_at && ` • Reviewed ${formatDate(request.reviewed_at)}`}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">View Evidence</Button>
                        <Button variant="ghost" size="sm">View Details</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        {/* Disbursements Tab */}
        <TabsContent value="disbursements" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Disbursement History</h3>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export History
            </Button>
          </div>

          <div className="grid gap-4">
            {disbursements.map((disbursement) => (
              <Card key={disbursement.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {disbursement.fundingRequestId.includes('melb') ? 'Melbourne CBD Development' : 'Sydney Debt Fund'}
                      </CardTitle>
                      <CardDescription>
                        {disbursement.method === 'stripe_connect' ? 'Stripe Connect' : 'Bank Transfer'} • 
                        {disbursement.transfer_id || 'Bank Transfer'}
                      </CardDescription>
                    </div>
                    <Badge className={
                      disbursement.status === 'succeeded' ? 'bg-green-100 text-green-800' :
                      disbursement.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      disbursement.status === 'failed' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }>
                      {disbursement.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <div className="text-2xl font-bold">{formatCurrency(disbursement.amount)}</div>
                      <div className="text-sm text-muted-foreground">Gross Amount</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-600">-{formatCurrency(disbursement.fees)}</div>
                      <div className="text-sm text-muted-foreground">Platform Fees</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{formatCurrency(disbursement.net_amount)}</div>
                      <div className="text-sm text-muted-foreground">Net Amount</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{disbursement.currency}</div>
                      <div className="text-sm text-muted-foreground">Currency</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <div>
                      Processed {formatDate(disbursement.processed_at!)} • 
                      Settled {formatDate(disbursement.settled_at!)}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">View Receipt</Button>
                      <Button variant="ghost" size="sm">Transaction Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Escrow Accounts Tab */}
        <TabsContent value="escrow" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Escrow Account Balances</h3>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View Statements
            </Button>
          </div>

          <div className="grid gap-4">
            {escrowAccounts.map((account) => (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        {account.projectId === 'melbourne-cbd-dev' ? 'Melbourne CBD Development' : 'Sydney Debt Fund'}
                      </CardTitle>
                      <CardDescription>
                        {account.provider === 'stripe' ? 'Stripe Escrow' : 'Bank Trust Account'} • 
                        Last updated {formatDate(account.last_updated)}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{formatCurrency(account.available_balance)}</div>
                      <div className="text-sm text-muted-foreground">Available Balance</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div>
                      <div className="text-lg font-bold">{formatCurrency(account.total_funded)}</div>
                      <div className="text-sm text-muted-foreground">Total Funded</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">{formatCurrency(account.committed_amount)}</div>
                      <div className="text-sm text-muted-foreground">Committed</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">{formatCurrency(account.disbursed_amount)}</div>
                      <div className="text-sm text-muted-foreground">Disbursed</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-red-600">{formatCurrency(account.fees_deducted)}</div>
                      <div className="text-sm text-muted-foreground">Fees</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-amber-600">{formatCurrency(account.retainage_held)}</div>
                      <div className="text-sm text-muted-foreground">Retainage</div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-muted-foreground">
                        Utilization: {Math.round(((account.total_funded - account.available_balance) / account.total_funded) * 100)}%
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">View Transactions</Button>
                        <Button variant="ghost" size="sm">Account Details</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">
                  {dashboard.compliance_status.pending_reviews}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg Approval Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {dashboard.compliance_status.avg_approval_time_hours}h
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">SLA Breaches</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {dashboard.compliance_status.sla_breaches}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Overdue Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {dashboard.compliance_status.overdue_milestones}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Status</CardTitle>
              <CardDescription>Real-time compliance monitoring and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>All milestone documentation current</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <div className="flex items-center gap-3">
                    <Eye className="h-5 w-5 text-blue-500" />
                    <span>3 milestone requests under review</span>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded">
                  <div className="flex items-center gap-3">
                    <Timer className="h-5 w-5 text-amber-500" />
                    <span>Structural frame review approaching 48h SLA</span>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800">Attention</Badge>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span>All escrow account balances verified</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Verified</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}