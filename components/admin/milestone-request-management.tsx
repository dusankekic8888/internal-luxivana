"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Plus,
  FileCheck,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Upload,
  Download,
  Search,
  Filter,
  Calendar,
  DollarSign,
  Building,
  User,
  MessageSquare,
  Paperclip,
  Send,
  Edit,
  Trash2
} from "lucide-react"
import { MilestoneCompletionRequest } from "@/lib/admin-types"
import { format } from "date-fns"

interface MilestoneRequestManagementProps {
  requests: MilestoneCompletionRequest[]
  onCreateRequest: (request: Partial<MilestoneCompletionRequest>) => void
  onUpdateRequest: (id: string, updates: Partial<MilestoneCompletionRequest>) => void
  onApproveRequest: (id: string, notes: string) => void
  onRejectRequest: (id: string, reason: string, nextSteps: string[]) => void
  onSendNotification: (template: string, recipients: string[], data: any) => void
}

export function MilestoneRequestManagement({
  requests,
  onCreateRequest,
  onUpdateRequest,
  onApproveRequest,
  onRejectRequest,
  onSendNotification
}: MilestoneRequestManagementProps) {
  const [createRequestDialog, setCreateRequestDialog] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<MilestoneCompletionRequest | null>(null)
  const [reviewDialog, setReviewDialog] = useState(false)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [requestForm, setRequestForm] = useState({
    projectName: "",
    milestoneType: "construction" as const,
    milestoneName: "",
    requestTitle: "",
    description: "",
    completionDate: "",
    requiresInspection: false,
    fundingAmount: "",
    investorVisibility: "all" as const
  })

  const [reviewForm, setReviewForm] = useState({
    action: "approve" as "approve" | "reject",
    notes: "",
    rejectionReason: "",
    nextSteps: [] as string[]
  })

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.requestTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.milestoneName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.developerName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || request.status === filterStatus
    const matchesType = filterType === "all" || request.milestoneType === filterType
    
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800"
      case "submitted": return "bg-blue-100 text-blue-800"
      case "under_review": return "bg-yellow-100 text-yellow-800"
      case "pending_documents": return "bg-orange-100 text-orange-800"
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "funding_released": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />
      case "rejected": return <XCircle className="h-4 w-4" />
      case "under_review": return <Clock className="h-4 w-4" />
      case "submitted": return <FileCheck className="h-4 w-4" />
      case "pending_documents": return <AlertTriangle className="h-4 w-4" />
      case "funding_released": return <DollarSign className="h-4 w-4" />
      default: return <FileCheck className="h-4 w-4" />
    }
  }

  const getMilestoneTypeColor = (type: string) => {
    switch (type) {
      case "construction": return "bg-blue-100 text-blue-800"
      case "rental": return "bg-green-100 text-green-800"
      case "financial": return "bg-yellow-100 text-yellow-800"
      case "legal": return "bg-purple-100 text-purple-800"
      case "compliance": return "bg-red-100 text-red-800"
      case "sales": return "bg-cyan-100 text-cyan-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateRequest = () => {
    if (!requestForm.projectName || !requestForm.milestoneName || !requestForm.requestTitle) return

    const newRequest: Partial<MilestoneCompletionRequest> = {
      projectName: requestForm.projectName,
      milestoneType: requestForm.milestoneType,
      milestoneName: requestForm.milestoneName,
      requestTitle: requestForm.requestTitle,
      description: requestForm.description,
      completionDate: new Date(requestForm.completionDate),
      submittedDate: new Date(),
      requiresInspection: requestForm.requiresInspection,
      status: "draft",
      investorVisibility: requestForm.investorVisibility,
      associatedFunding: requestForm.fundingAmount ? {
        amount: parseFloat(requestForm.fundingAmount),
        currency: "AUD",
        fundingTranche: 1,
        totalTranches: 1,
        releaseConditions: []
      } : undefined,
      completionEvidence: [],
      attachments: [],
      complianceDocuments: [],
      stakeholderNotifications: [],
      activityLog: []
    }

    onCreateRequest(newRequest)
    setCreateRequestDialog(false)
    setRequestForm({
      projectName: "",
      milestoneType: "construction",
      milestoneName: "",
      requestTitle: "",
      description: "",
      completionDate: "",
      requiresInspection: false,
      fundingAmount: "",
      investorVisibility: "all"
    })
  }

  const handleReviewSubmission = () => {
    if (!selectedRequest) return

    if (reviewForm.action === "approve") {
      onApproveRequest(selectedRequest.id, reviewForm.notes)
    } else {
      onRejectRequest(selectedRequest.id, reviewForm.rejectionReason, reviewForm.nextSteps)
    }

    setReviewDialog(false)
    setSelectedRequest(null)
    setReviewForm({
      action: "approve",
      notes: "",
      rejectionReason: "",
      nextSteps: []
    })
  }

  // Calculate summary statistics
  const totalRequests = requests.length
  const pendingRequests = requests.filter(r => r.status === "submitted" || r.status === "under_review").length
  const approvedRequests = requests.filter(r => r.status === "approved").length
  const overdueRequests = requests.filter(r => 
    (r.status === "submitted" || r.status === "under_review") &&
    new Date().getTime() - new Date(r.submittedDate).getTime() > 7 * 24 * 60 * 60 * 1000
  ).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileCheck className="h-5 w-5" />
            Milestone Request Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Review and approve milestone completion requests with staged funding releases
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={reviewDialog} onOpenChange={setReviewDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" disabled={!selectedRequest || selectedRequest.status !== "submitted"}>
                <CheckCircle className="h-4 w-4 mr-1" />
                Review Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Review Milestone Request</DialogTitle>
                <DialogDescription>
                  {selectedRequest && `${selectedRequest.milestoneName} - ${selectedRequest.projectName}`}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="review-action">Review Decision</Label>
                  <Select 
                    value={reviewForm.action} 
                    onValueChange={(value: "approve" | "reject") => setReviewForm(prev => ({ ...prev, action: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="approve">Approve</SelectItem>
                      <SelectItem value="reject">Reject</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {reviewForm.action === "approve" ? (
                  <div className="space-y-2">
                    <Label htmlFor="approval-notes">Approval Notes</Label>
                    <Textarea
                      id="approval-notes"
                      value={reviewForm.notes}
                      onChange={(e) => setReviewForm(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Optional notes about the approval..."
                      className="min-h-[80px]"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="rejection-reason">Rejection Reason</Label>
                      <Textarea
                        id="rejection-reason"
                        value={reviewForm.rejectionReason}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, rejectionReason: e.target.value }))}
                        placeholder="Explain why this milestone request is being rejected..."
                        className="min-h-[80px]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="next-steps">Next Steps</Label>
                      <Textarea
                        id="next-steps"
                        value={reviewForm.nextSteps.join("\n")}
                        onChange={(e) => setReviewForm(prev => ({ 
                          ...prev, 
                          nextSteps: e.target.value.split("\n").filter(step => step.trim()) 
                        }))}
                        placeholder="List the required next steps (one per line)..."
                        className="min-h-[100px]"
                      />
                    </div>
                  </div>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setReviewDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleReviewSubmission}
                  disabled={reviewForm.action === "reject" && !reviewForm.rejectionReason}
                  className={reviewForm.action === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}
                >
                  {reviewForm.action === "approve" ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve & Release Funding
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject Request
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={createRequestDialog} onOpenChange={setCreateRequestDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-1" />
                Create Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Milestone Request</DialogTitle>
                <DialogDescription>
                  Submit a new milestone completion request for review
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="request-project">Project Name</Label>
                    <Input
                      id="request-project"
                      value={requestForm.projectName}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, projectName: e.target.value }))}
                      placeholder="Project name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="request-type">Milestone Type</Label>
                    <Select 
                      value={requestForm.milestoneType} 
                      onValueChange={(value: any) => setRequestForm(prev => ({ ...prev, milestoneType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="rental">Rental</SelectItem>
                        <SelectItem value="financial">Financial</SelectItem>
                        <SelectItem value="legal">Legal</SelectItem>
                        <SelectItem value="compliance">Compliance</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request-milestone">Milestone Name</Label>
                  <Input
                    id="request-milestone"
                    value={requestForm.milestoneName}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, milestoneName: e.target.value }))}
                    placeholder="e.g., Foundation Completion, First Tenant Secured"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request-title">Request Title</Label>
                  <Input
                    id="request-title"
                    value={requestForm.requestTitle}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, requestTitle: e.target.value }))}
                    placeholder="Brief title for this completion request"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request-description">Description</Label>
                  <Textarea
                    id="request-description"
                    value={requestForm.description}
                    onChange={(e) => setRequestForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed description of the completed milestone..."
                    className="min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="request-completion">Completion Date</Label>
                    <Input
                      id="request-completion"
                      type="date"
                      value={requestForm.completionDate}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, completionDate: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="request-funding">Associated Funding (AUD)</Label>
                    <Input
                      id="request-funding"
                      type="number"
                      value={requestForm.fundingAmount}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, fundingAmount: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request-visibility">Investor Visibility</Label>
                  <Select 
                    value={requestForm.investorVisibility} 
                    onValueChange={(value: any) => setRequestForm(prev => ({ ...prev, investorVisibility: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Investors</SelectItem>
                      <SelectItem value="specific">Specific Investors</SelectItem>
                      <SelectItem value="none">Admin Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-medium">Additional Requirements</Label>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={requestForm.requiresInspection}
                        onChange={(e) => setRequestForm(prev => ({ ...prev, requiresInspection: e.target.checked }))}
                      />
                      <span className="text-sm">Requires physical inspection</span>
                    </label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateRequestDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateRequest}
                  disabled={!requestForm.projectName || !requestForm.milestoneName || !requestForm.requestTitle}
                >
                  Create Request
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalRequests}</div>
            <p className="text-xs text-muted-foreground">All milestone requests</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingRequests}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedRequests}</div>
            <p className="text-xs text-muted-foreground">Funding released</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueRequests}</div>
            <p className="text-xs text-muted-foreground">Over 7 days pending</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="under_review">Under Review</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="funding_released">Funding Released</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="construction">Construction</SelectItem>
            <SelectItem value="rental">Rental</SelectItem>
            <SelectItem value="financial">Financial</SelectItem>
            <SelectItem value="legal">Legal</SelectItem>
            <SelectItem value="compliance">Compliance</SelectItem>
            <SelectItem value="sales">Sales</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Requests List */}
      <div className="grid gap-4">
        {filteredRequests.map((request) => (
          <Card 
            key={request.id} 
            className={`cursor-pointer transition-colors ${
              selectedRequest?.id === request.id ? 'ring-2 ring-blue-500' : ''
            } ${
              request.status === 'submitted' && 
              new Date().getTime() - new Date(request.submittedDate).getTime() > 7 * 24 * 60 * 60 * 1000
                ? 'border-orange-200 bg-orange-50/50' : ''
            }`}
            onClick={() => setSelectedRequest(request)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(request.status)}
                    <CardTitle className="text-lg">{request.requestTitle}</CardTitle>
                    <Badge className={getMilestoneTypeColor(request.milestoneType)}>
                      {request.milestoneType}
                    </Badge>
                    {request.requiresInspection && (
                      <Badge variant="outline">Inspection Required</Badge>
                    )}
                  </div>
                  <CardDescription>
                    {request.milestoneName} • {request.projectName} • {request.developerName}
                  </CardDescription>
                  <CardDescription className="text-xs">
                    Submitted {format(request.submittedDate, "MMM dd, yyyy")} • 
                    Completed {format(request.completionDate, "MMM dd, yyyy")}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(request.status)}>
                    {request.status.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{request.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Evidence</div>
                  <div className="font-medium">{request.completionEvidence.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Attachments</div>
                  <div className="font-medium">{request.attachments.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Compliance Docs</div>
                  <div className="font-medium">{request.complianceDocuments.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Associated Funding</div>
                  <div className="font-medium">
                    {request.associatedFunding 
                      ? `$${(request.associatedFunding.amount / 1000).toFixed(0)}K`
                      : "None"
                    }
                  </div>
                </div>
              </div>

              {request.associatedFunding && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <DollarSign className="h-4 w-4" />
                    <span className="font-medium">
                      Funding Tranche {request.associatedFunding.fundingTranche} of {request.associatedFunding.totalTranches}
                    </span>
                  </div>
                  <div className="text-sm text-green-700 mt-1">
                    ${request.associatedFunding.amount.toLocaleString()} {request.associatedFunding.currency} to be released upon approval
                  </div>
                </div>
              )}

              {request.rejectionReason && (
                <div className="bg-red-50 p-3 rounded-lg">
                  <div className="text-red-800 font-medium mb-1">Rejection Reason:</div>
                  <div className="text-red-700 text-sm">{request.rejectionReason}</div>
                  {request.nextSteps && request.nextSteps.length > 0 && (
                    <div className="mt-2">
                      <div className="text-red-800 font-medium mb-1">Next Steps:</div>
                      <ul className="text-red-700 text-sm list-disc list-inside">
                        {request.nextSteps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {request.approvalNotes && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-green-800 font-medium mb-1">Approval Notes:</div>
                  <div className="text-green-700 text-sm">{request.approvalNotes}</div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    {request.projectName}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {request.developerName}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {format(request.completionDate, "MMM dd, yyyy")}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  {request.status === "submitted" && (
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedRequest(request)
                        setReviewDialog(true)
                      }}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Review
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredRequests.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No milestone requests found matching your criteria
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}