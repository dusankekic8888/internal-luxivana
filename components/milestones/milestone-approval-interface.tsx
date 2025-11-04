"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { phase5SampleData } from "@/lib/phase5-sample-data"
import { 
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Download,
  MapPin,
  Calendar,
  DollarSign,
  AlertTriangle,
  FileText,
  Image,
  User,
  Building,
  CreditCard,
  Zap,
  Archive,
  Filter,
  Search,
  ChevronDown,
  MessageSquare,
  History,
  ExternalLink
} from "lucide-react"

interface ApprovalAction {
  id: string
  type: 'approve' | 'reject' | 'request_changes'
  amount?: number
  notes: string
  conditions?: string[]
}

export function MilestoneApprovalInterface() {
  const [selectedRequest, setSelectedRequest] = useState<string>("")
  const [approvalAction, setApprovalAction] = useState<ApprovalAction>({
    id: '',
    type: 'approve',
    notes: '',
    conditions: []
  })
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [showEvidenceModal, setShowEvidenceModal] = useState(false)
  const [selectedEvidence, setSelectedEvidence] = useState<any>(null)

  const { milestones, fundingRequests } = phase5SampleData

  // Create approval requests from milestones under review
  const approvalRequests = milestones
    .filter(m => ['requested', 'under_review'].includes(m.status))
    .map(milestone => {
      const request = fundingRequests.find(fr => fr.milestoneId === milestone.id)
      const projectFunding = milestone.projectId === 'melbourne-cbd-dev' ? 15750000 : 25000000
      const milestoneValue = (projectFunding * milestone.weight_percent) / 100
      
      return {
        id: `approval-${milestone.id}`,
        milestoneId: milestone.id,
        milestone: milestone,
        request: request,
        projectName: milestone.projectId === 'melbourne-cbd-dev' ? 'Melbourne CBD Development' : 'Sydney Debt Fund',
        requestedAmount: milestoneValue * 0.9, // After 10% retainage
        submittedDate: new Date().toISOString(),
        submittedBy: "Sarah Chen",
        status: milestone.status,
        priority: milestone.weight_percent > 15 ? 'high' : milestone.weight_percent > 10 ? 'medium' : 'low',
        riskScore: Math.floor(Math.random() * 30) + 70, // 70-100 risk score
        evidence: [
          { type: 'photo', name: 'Progress_Photos_1.jpg', size: '2.4 MB', verified: true },
          { type: 'photo', name: 'Progress_Photos_2.jpg', size: '1.8 MB', verified: true },
          { type: 'certificate', name: 'Engineer_Certificate.pdf', size: '450 KB', verified: true },
          { type: 'invoice', name: 'Contractor_Invoice.pdf', size: '280 KB', verified: false }
        ]
      }
    })

  const filteredRequests = approvalRequests.filter(request => {
    if (filterStatus !== "all" && request.status !== filterStatus) return false
    if (searchTerm && !request.milestone.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !request.projectName.toLowerCase().includes(searchTerm.toLowerCase())) return false
    return true
  })

  const selectedRequestData = approvalRequests.find(r => r.id === selectedRequest)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "requested": return "bg-yellow-100 text-yellow-800"
      case "under_review": return "bg-blue-100 text-blue-800"
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  const handleApproval = (action: 'approve' | 'reject' | 'request_changes') => {
    console.log("Processing approval:", { selectedRequest, action, approvalAction })
    // API call would go here
  }

  const viewEvidence = (evidence: any) => {
    setSelectedEvidence(evidence)
    setShowEvidenceModal(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Milestone Approvals</h1>
          <p className="text-muted-foreground">
            Review and approve milestone completion requests
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <Archive className="h-4 w-4 mr-2" />
            Bulk Actions
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                <Input
                  placeholder="Search milestones or projects..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All ({approvalRequests.length})
              </Button>
              <Button
                variant={filterStatus === "requested" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("requested")}
              >
                Requested ({approvalRequests.filter(r => r.status === 'requested').length})
              </Button>
              <Button
                variant={filterStatus === "under_review" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("under_review")}
              >
                Under Review ({approvalRequests.filter(r => r.status === 'under_review').length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-semibold">Pending Requests ({filteredRequests.length})</h3>
          <div className="space-y-3 max-h-[800px] overflow-y-auto">
            {filteredRequests.map((request) => (
              <Card
                key={request.id}
                className={`cursor-pointer transition-all ${
                  selectedRequest === request.id ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300'
                }`}
                onClick={() => setSelectedRequest(request.id)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{request.milestone.title}</h4>
                        <p className="text-xs text-muted-foreground">{request.projectName}</p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Badge className={getStatusColor(request.status)} size="sm">
                          {request.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge className={getPriorityColor(request.priority)} size="sm">
                          {request.priority.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Amount:</span>
                        <span className="font-medium">{formatCurrency(request.requestedAmount)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Risk Score:</span>
                        <span className={`font-medium ${getRiskColor(request.riskScore)}`}>
                          {request.riskScore}/100
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Submitted:</span>
                        <span>{new Date(request.submittedDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="h-3 w-3" />
                      {request.submittedBy}
                      <Clock className="h-3 w-3 ml-2" />
                      2 days ago
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Request Details */}
        <div className="lg:col-span-2">
          {selectedRequestData ? (
            <Tabs defaultValue="details" className="space-y-6">
              <TabsList>
                <TabsTrigger value="details">Request Details</TabsTrigger>
                <TabsTrigger value="evidence">Evidence</TabsTrigger>
                <TabsTrigger value="verification">Verification</TabsTrigger>
                <TabsTrigger value="approval">Approval</TabsTrigger>
              </TabsList>

              {/* Request Details */}
              <TabsContent value="details">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {selectedRequestData.milestone.title}
                        <Badge className={getStatusColor(selectedRequestData.status)}>
                          {selectedRequestData.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        {selectedRequestData.milestone.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground">Project</div>
                          <div className="font-medium">{selectedRequestData.projectName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Submitted By</div>
                          <div className="font-medium">{selectedRequestData.submittedBy}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Weight</div>
                          <div className="font-medium">{selectedRequestData.milestone.weight_percent}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Due Date</div>
                          <div className="font-medium">
                            {new Date(selectedRequestData.milestone.scheduled_date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency(selectedRequestData.requestedAmount)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Requested amount (after {selectedRequestData.milestone.retainage_percent}% retainage)
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Milestone Progress</div>
                        <Progress value={95} className="h-2" />
                        <div className="text-sm">95% Complete</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Risk Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>Overall Risk Score</span>
                          <span className={`text-2xl font-bold ${getRiskColor(selectedRequestData.riskScore)}`}>
                            {selectedRequestData.riskScore}/100
                          </span>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span>Documentation Completeness</span>
                            <span className="text-green-600">✓ 95%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>GPS Verification</span>
                            <span className="text-green-600">✓ Verified</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Timeline Adherence</span>
                            <span className="text-green-600">✓ On Schedule</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span>Budget Variance</span>
                            <span className="text-yellow-600">⚠ 3% Over</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Evidence */}
              <TabsContent value="evidence">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Uploaded Evidence</CardTitle>
                      <CardDescription>
                        Review all submitted documentation and media
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedRequestData.evidence.map((evidence, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              {evidence.type === 'photo' && <Image className="h-5 w-5 text-blue-500" />}
                              {evidence.type === 'certificate' && <FileText className="h-5 w-5 text-red-500" />}
                              {evidence.type === 'invoice' && <FileText className="h-5 w-5 text-green-500" />}
                              <div>
                                <div className="font-medium">{evidence.name}</div>
                                <div className="text-sm text-muted-foreground">{evidence.size}</div>
                              </div>
                              {evidence.verified ? (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              ) : (
                                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => viewEvidence(evidence)}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>GPS Verification</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-green-500" />
                          <div>
                            <div className="font-medium">Location Verified</div>
                            <div className="text-sm text-muted-foreground">
                              All photos captured within project boundary
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Verification */}
              <TabsContent value="verification">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Verification Checklist</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <div className="flex-1">
                            <div className="font-medium">All required documentation submitted</div>
                            <div className="text-sm text-muted-foreground">4/4 document types provided</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <div className="flex-1">
                            <div className="font-medium">Engineer certification verified</div>
                            <div className="text-sm text-muted-foreground">Professional stamp and signature validated</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <div className="flex-1">
                            <div className="font-medium">Photo metadata verified</div>
                            <div className="text-sm text-muted-foreground">EXIF data confirms location and timestamp</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded">
                          <AlertTriangle className="h-5 w-5 text-yellow-500" />
                          <div className="flex-1">
                            <div className="font-medium">Invoice verification pending</div>
                            <div className="text-sm text-muted-foreground">Contractor invoice requires manual review</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Quality Control</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">98%</div>
                            <div className="text-sm text-muted-foreground">Quality Score</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">15</div>
                            <div className="text-sm text-muted-foreground">Photos Analyzed</div>
                          </div>
                        </div>
                        
                        <div className="text-sm space-y-2">
                          <div className="flex justify-between">
                            <span>Image Quality</span>
                            <span className="text-green-600">Excellent</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Construction Progress</span>
                            <span className="text-green-600">Matches Specifications</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Safety Compliance</span>
                            <span className="text-green-600">All Standards Met</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Approval */}
              <TabsContent value="approval">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Approval Decision</CardTitle>
                      <CardDescription>
                        Review and approve or reject this milestone completion request
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        <Button
                          variant={approvalAction.type === 'approve' ? "default" : "outline"}
                          className="h-20 flex-col"
                          onClick={() => setApprovalAction(prev => ({ ...prev, type: 'approve' }))}
                        >
                          <CheckCircle className="h-6 w-6 mb-2" />
                          Approve
                        </Button>
                        <Button
                          variant={approvalAction.type === 'request_changes' ? "default" : "outline"}
                          className="h-20 flex-col"
                          onClick={() => setApprovalAction(prev => ({ ...prev, type: 'request_changes' }))}
                        >
                          <MessageSquare className="h-6 w-6 mb-2" />
                          Request Changes
                        </Button>
                        <Button
                          variant={approvalAction.type === 'reject' ? "destructive" : "outline"}
                          className="h-20 flex-col"
                          onClick={() => setApprovalAction(prev => ({ ...prev, type: 'reject' }))}
                        >
                          <XCircle className="h-6 w-6 mb-2" />
                          Reject
                        </Button>
                      </div>

                      {approvalAction.type === 'approve' && (
                        <div className="space-y-4 p-4 bg-green-50 rounded-lg">
                          <h4 className="font-medium text-green-800">Approval Details</h4>
                          <div className="space-y-3">
                            <div>
                              <Label htmlFor="approved-amount">Approved Amount</Label>
                              <Input
                                id="approved-amount"
                                type="number"
                                value={approvalAction.amount || selectedRequestData.requestedAmount}
                                onChange={(e) => setApprovalAction(prev => ({ 
                                  ...prev, 
                                  amount: parseFloat(e.target.value) 
                                }))}
                              />
                            </div>
                            <div>
                              <Label htmlFor="approval-notes">Approval Notes</Label>
                              <Textarea
                                id="approval-notes"
                                placeholder="Additional comments or conditions..."
                                value={approvalAction.notes}
                                onChange={(e) => setApprovalAction(prev => ({ 
                                  ...prev, 
                                  notes: e.target.value 
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {approvalAction.type === 'request_changes' && (
                        <div className="space-y-4 p-4 bg-yellow-50 rounded-lg">
                          <h4 className="font-medium text-yellow-800">Required Changes</h4>
                          <Textarea
                            placeholder="Specify what changes are needed before approval..."
                            value={approvalAction.notes}
                            onChange={(e) => setApprovalAction(prev => ({ 
                              ...prev, 
                              notes: e.target.value 
                            }))}
                          />
                        </div>
                      )}

                      {approvalAction.type === 'reject' && (
                        <div className="space-y-4 p-4 bg-red-50 rounded-lg">
                          <h4 className="font-medium text-red-800">Rejection Reason</h4>
                          <Textarea
                            placeholder="Explain why this request is being rejected..."
                            value={approvalAction.notes}
                            onChange={(e) => setApprovalAction(prev => ({ 
                              ...prev, 
                              notes: e.target.value 
                            }))}
                          />
                        </div>
                      )}

                      <div className="flex gap-3">
                        <Button
                          onClick={() => handleApproval(approvalAction.type)}
                          variant={approvalAction.type === 'reject' ? "destructive" : "default"}
                        >
                          {approvalAction.type === 'approve' && <CheckCircle className="h-4 w-4 mr-2" />}
                          {approvalAction.type === 'request_changes' && <MessageSquare className="h-4 w-4 mr-2" />}
                          {approvalAction.type === 'reject' && <XCircle className="h-4 w-4 mr-2" />}
                          {approvalAction.type === 'approve' ? 'Approve & Disburse' : 
                           approvalAction.type === 'request_changes' ? 'Request Changes' : 'Reject Request'}
                        </Button>
                        <Button variant="outline">
                          <History className="h-4 w-4 mr-2" />
                          View History
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Disbursement Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="text-sm text-muted-foreground">Gross Amount</div>
                            <div className="font-bold">{formatCurrency(selectedRequestData.requestedAmount / 0.9)}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Retainage (10%)</div>
                            <div className="font-bold text-red-600">
                              -{formatCurrency(selectedRequestData.requestedAmount / 0.9 * 0.1)}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Net Disbursement</div>
                            <div className="font-bold text-green-600">
                              {formatCurrency(selectedRequestData.requestedAmount)}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Processing Time</div>
                            <div className="font-bold">24 hours</div>
                          </div>
                        </div>
                        
                        <div className="text-sm text-muted-foreground">
                          Funds will be disbursed via Stripe Connect to the registered contractor account within 24 hours of approval.
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium">Select a Request</h3>
                  <p className="text-muted-foreground">
                    Choose a milestone request from the list to review details
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Evidence Modal */}
      <Dialog open={showEvidenceModal} onOpenChange={setShowEvidenceModal}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Evidence Preview</DialogTitle>
            <DialogDescription>
              {selectedEvidence?.name} - {selectedEvidence?.size}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            {selectedEvidence?.type === 'photo' ? (
              <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
                <Image className="h-16 w-16 text-gray-400" />
                <span className="ml-2 text-gray-500">Image Preview</span>
              </div>
            ) : (
              <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
                <FileText className="h-16 w-16 text-gray-400" />
                <span className="ml-2 text-gray-500">Document Preview</span>
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Full Screen
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}