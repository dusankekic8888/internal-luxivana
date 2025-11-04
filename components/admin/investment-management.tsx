"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  TrendingUp,
  DollarSign,
  Users,
  Mail,
  FileText,
  Calculator,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Eye,
  UserPlus,
  CreditCard,
  Receipt,
  Send
} from "lucide-react"
import { 
  InvestmentOpportunity,
  InvestmentRequest,
  InvestorInvitation,
  InvestorList,
  LedgerEntry,
  InvestmentCalculation,
  InvestmentCommunication
} from "@/lib/admin-types"
import { format } from "date-fns"

interface InvestmentManagementProps {
  opportunities: InvestmentOpportunity[]
  investmentRequests: InvestmentRequest[]
  invitations: InvestorInvitation[]
  investorLists: InvestorList[]
  ledgerEntries: LedgerEntry[]
  calculations: InvestmentCalculation[]
  communications: InvestmentCommunication[]
  onCreateOpportunity: (opportunity: Partial<InvestmentOpportunity>) => void
  onUpdateOpportunity: (id: string, updates: Partial<InvestmentOpportunity>) => void
  onApproveInvestment: (requestId: string, notes?: string) => void
  onRejectInvestment: (requestId: string, reason: string) => void
  onSendInvitation: (invitation: Partial<InvestorInvitation>) => void
  onProcessPayment: (requestId: string) => void
  onSendCommunication: (communication: Partial<InvestmentCommunication>) => void
  onAuditLedger: (entryId: string) => void
}

export function InvestmentManagement({
  opportunities,
  investmentRequests,
  invitations,
  investorLists,
  ledgerEntries,
  calculations,
  communications,
  onCreateOpportunity,
  onUpdateOpportunity,
  onApproveInvestment,
  onRejectInvestment,
  onSendInvitation,
  onProcessPayment,
  onSendCommunication,
  onAuditLedger
}: InvestmentManagementProps) {
  const [createOpportunityDialog, setCreateOpportunityDialog] = useState(false)
  const [inviteInvestorDialog, setInviteInvestorDialog] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<InvestmentRequest | null>(null)
  const [selectedOpportunity, setSelectedOpportunity] = useState<InvestmentOpportunity | null>(null)

  const [opportunityForm, setOpportunityForm] = useState({
    projectName: "",
    type: "equity" as "equity" | "debt",
    targetAmount: "",
    minimumInvestment: "",
    interestRate: "",
    equityPercentage: "",
    description: "",
    riskRating: "medium" as "low" | "medium" | "high"
  })

  const [invitationForm, setInvitationForm] = useState({
    opportunityId: "",
    inviteeEmail: "",
    inviteeName: "",
    invitationType: "public" as const,
    minimumAmount: "",
    specialTerms: ""
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": case "completed": case "paid": return "bg-green-100 text-green-800"
      case "pending": case "under_review": case "payment_pending": return "bg-yellow-100 text-yellow-800"
      case "rejected": case "failed": case "cancelled": return "bg-red-100 text-red-800"
      case "active": case "processing": return "bg-blue-100 text-blue-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getInvestmentTypeIcon = (type: "equity" | "debt") => {
    return type === "equity" ? <TrendingUp className="h-4 w-4" /> : <Receipt className="h-4 w-4" />
  }

  const calculateFundingProgress = (opportunity: InvestmentOpportunity) => {
    return Math.min((opportunity.currentAmount / opportunity.targetAmount) * 100, 100)
  }

  const handleCreateOpportunity = () => {
    if (!opportunityForm.projectName || !opportunityForm.targetAmount) return

    onCreateOpportunity({
      projectName: opportunityForm.projectName,
      type: opportunityForm.type,
      targetAmount: parseFloat(opportunityForm.targetAmount),
      minimumInvestment: parseFloat(opportunityForm.minimumInvestment),
      interestRate: opportunityForm.interestRate ? parseFloat(opportunityForm.interestRate) : undefined,
      equityPercentage: opportunityForm.equityPercentage ? parseFloat(opportunityForm.equityPercentage) : undefined,
      riskRating: opportunityForm.riskRating,
      projectDetails: {
        description: opportunityForm.description,
        location: "TBD",
        expectedReturns: 0,
        timeline: "TBD",
        documents: []
      }
    })

    setCreateOpportunityDialog(false)
    setOpportunityForm({
      projectName: "",
      type: "equity",
      targetAmount: "",
      minimumInvestment: "",
      interestRate: "",
      equityPercentage: "",
      description: "",
      riskRating: "medium"
    })
  }

  const handleSendInvitation = () => {
    if (!invitationForm.opportunityId || !invitationForm.inviteeEmail) return

    onSendInvitation({
      opportunityId: invitationForm.opportunityId,
      inviteeEmail: invitationForm.inviteeEmail,
      inviteeName: invitationForm.inviteeName,
      invitationType: invitationForm.invitationType,
      minimumAmount: invitationForm.minimumAmount ? parseFloat(invitationForm.minimumAmount) : undefined,
      specialTerms: invitationForm.specialTerms,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    })

    setInviteInvestorDialog(false)
    setInvitationForm({
      opportunityId: "",
      inviteeEmail: "",
      inviteeName: "",
      invitationType: "public",
      minimumAmount: "",
      specialTerms: ""
    })
  }

  // Filter data by status
  const pendingRequests = investmentRequests.filter(r => r.status === "pending" || r.status === "under_review")
  const activeOpportunities = opportunities.filter(o => o.status === "active")
  const pendingInvitations = invitations.filter(i => i.status === "sent")
  const unauditedLedger = ledgerEntries.filter(l => !l.reconciled)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Investment Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage investment opportunities, investor requests, and payment processing
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={inviteInvestorDialog} onOpenChange={setInviteInvestorDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <UserPlus className="h-4 w-4 mr-1" />
                Invite Investor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite New Investor</DialogTitle>
                <DialogDescription>
                  Send an investment invitation to a potential investor
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="invitation-opportunity">Investment Opportunity</Label>
                  <Select 
                    value={invitationForm.opportunityId} 
                    onValueChange={(value) => setInvitationForm(prev => ({ ...prev, opportunityId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select opportunity" />
                    </SelectTrigger>
                    <SelectContent>
                      {activeOpportunities.map(opp => (
                        <SelectItem key={opp.id} value={opp.id}>
                          {opp.projectName} ({opp.type})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invitee-email">Email Address</Label>
                    <Input
                      id="invitee-email"
                      type="email"
                      value={invitationForm.inviteeEmail}
                      onChange={(e) => setInvitationForm(prev => ({ ...prev, inviteeEmail: e.target.value }))}
                      placeholder="investor@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="invitee-name">Full Name</Label>
                    <Input
                      id="invitee-name"
                      value={invitationForm.inviteeName}
                      onChange={(e) => setInvitationForm(prev => ({ ...prev, inviteeName: e.target.value }))}
                      placeholder="John Smith"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="invitation-type">Invitation Type</Label>
                    <Select 
                      value={invitationForm.invitationType} 
                      onValueChange={(value: any) => setInvitationForm(prev => ({ ...prev, invitationType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public Offering</SelectItem>
                        <SelectItem value="private">Private Invitation</SelectItem>
                        <SelectItem value="exclusive">Exclusive Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minimum-amount">Minimum Investment (AUD)</Label>
                    <Input
                      id="minimum-amount"
                      type="number"
                      value={invitationForm.minimumAmount}
                      onChange={(e) => setInvitationForm(prev => ({ ...prev, minimumAmount: e.target.value }))}
                      placeholder="10000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="special-terms">Special Terms (Optional)</Label>
                  <Textarea
                    id="special-terms"
                    value={invitationForm.specialTerms}
                    onChange={(e) => setInvitationForm(prev => ({ ...prev, specialTerms: e.target.value }))}
                    placeholder="Any special terms or conditions for this investor..."
                    className="min-h-[80px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteInvestorDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSendInvitation}
                  disabled={!invitationForm.opportunityId || !invitationForm.inviteeEmail}
                >
                  <Send className="h-4 w-4 mr-1" />
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={createOpportunityDialog} onOpenChange={setCreateOpportunityDialog}>
            <DialogTrigger asChild>
              <Button>
                <TrendingUp className="h-4 w-4 mr-1" />
                Create Opportunity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Investment Opportunity</DialogTitle>
                <DialogDescription>
                  Set up a new equity or debt investment opportunity
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-name">Project Name</Label>
                    <Input
                      id="project-name"
                      value={opportunityForm.projectName}
                      onChange={(e) => setOpportunityForm(prev => ({ ...prev, projectName: e.target.value }))}
                      placeholder="Luxury Apartments Southbank"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="investment-type">Investment Type</Label>
                    <Select 
                      value={opportunityForm.type} 
                      onValueChange={(value: any) => setOpportunityForm(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="equity">Equity Investment</SelectItem>
                        <SelectItem value="debt">Debt Investment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="target-amount">Target Amount (AUD)</Label>
                    <Input
                      id="target-amount"
                      type="number"
                      value={opportunityForm.targetAmount}
                      onChange={(e) => setOpportunityForm(prev => ({ ...prev, targetAmount: e.target.value }))}
                      placeholder="5000000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minimum-investment">Minimum Investment (AUD)</Label>
                    <Input
                      id="minimum-investment"
                      type="number"
                      value={opportunityForm.minimumInvestment}
                      onChange={(e) => setOpportunityForm(prev => ({ ...prev, minimumInvestment: e.target.value }))}
                      placeholder="10000"
                    />
                  </div>
                </div>

                {opportunityForm.type === "debt" && (
                  <div className="space-y-2">
                    <Label htmlFor="interest-rate">Interest Rate (%)</Label>
                    <Input
                      id="interest-rate"
                      type="number"
                      step="0.1"
                      value={opportunityForm.interestRate}
                      onChange={(e) => setOpportunityForm(prev => ({ ...prev, interestRate: e.target.value }))}
                      placeholder="8.5"
                    />
                  </div>
                )}

                {opportunityForm.type === "equity" && (
                  <div className="space-y-2">
                    <Label htmlFor="equity-percentage">Equity Percentage (%)</Label>
                    <Input
                      id="equity-percentage"
                      type="number"
                      step="0.1"
                      value={opportunityForm.equityPercentage}
                      onChange={(e) => setOpportunityForm(prev => ({ ...prev, equityPercentage: e.target.value }))}
                      placeholder="25.0"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="risk-rating">Risk Rating</Label>
                  <Select 
                    value={opportunityForm.riskRating} 
                    onValueChange={(value: any) => setOpportunityForm(prev => ({ ...prev, riskRating: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Risk</SelectItem>
                      <SelectItem value="medium">Medium Risk</SelectItem>
                      <SelectItem value="high">High Risk</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    value={opportunityForm.description}
                    onChange={(e) => setOpportunityForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the investment opportunity, project details, and expected outcomes..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpportunityDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateOpportunity}
                  disabled={!opportunityForm.projectName || !opportunityForm.targetAmount}
                >
                  Create Opportunity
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
            <CardTitle className="text-sm font-medium">Active Opportunities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {activeOpportunities.length}
            </div>
            <p className="text-xs text-muted-foreground">Open for investment</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {pendingRequests.length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Committed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${opportunities.reduce((sum, opp) => sum + opp.currentAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Investment value</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Unaudited Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {unauditedLedger.length}
            </div>
            <p className="text-xs text-muted-foreground">Require audit</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="opportunities" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="opportunities">Opportunities ({activeOpportunities.length})</TabsTrigger>
          <TabsTrigger value="requests">Requests ({pendingRequests.length})</TabsTrigger>
          <TabsTrigger value="investors">Investors</TabsTrigger>
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
          <TabsTrigger value="checkout">Checkout</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
        </TabsList>

        <TabsContent value="opportunities" className="space-y-4">
          {activeOpportunities.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No active investment opportunities
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeOpportunities.map((opportunity) => {
                const fundingProgress = calculateFundingProgress(opportunity)
                const investorList = investorLists.find(il => il.opportunityId === opportunity.id)
                
                return (
                  <Card key={opportunity.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            {getInvestmentTypeIcon(opportunity.type)}
                            {opportunity.projectName}
                          </CardTitle>
                          <CardDescription>
                            {opportunity.type === "equity" ? "Equity Investment" : "Debt Investment"} •
                            Target: ${opportunity.targetAmount.toLocaleString()} •
                            Min: ${opportunity.minimumInvestment.toLocaleString()}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(opportunity.status)}>
                            {opportunity.status}
                          </Badge>
                          <Badge variant="outline" className={
                            opportunity.riskRating === "high" ? "border-red-200 text-red-800" :
                            opportunity.riskRating === "medium" ? "border-yellow-200 text-yellow-800" :
                            "border-green-200 text-green-800"
                          }>
                            {opportunity.riskRating} risk
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Funding Progress</span>
                          <span className="text-sm">{fundingProgress.toFixed(1)}%</span>
                        </div>
                        <Progress value={fundingProgress} className="w-full" />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>${opportunity.currentAmount.toLocaleString()} raised</span>
                          <span>${opportunity.targetAmount.toLocaleString()} target</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Investors:</span>
                          <div className="font-medium">{investorList?.totalInvestors || 0}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">
                            {opportunity.type === "equity" ? "Equity %:" : "Interest Rate:"}
                          </span>
                          <div className="font-medium">
                            {opportunity.type === "equity" 
                              ? `${opportunity.equityPercentage}%` 
                              : `${opportunity.interestRate}%`
                            }
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <div className="font-medium capitalize">{opportunity.status.replace("_", " ")}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedOpportunity(opportunity)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setInvitationForm(prev => ({ ...prev, opportunityId: opportunity.id }))
                            setInviteInvestorDialog(true)
                          }}
                        >
                          <UserPlus className="h-4 w-4 mr-1" />
                          Invite Investors
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => onUpdateOpportunity(opportunity.id, { status: "paused" })}
                        >
                          <Clock className="h-4 w-4 mr-1" />
                          Pause Offering
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          {pendingRequests.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No pending investment requests
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingRequests.map((request) => {
                const opportunity = opportunities.find(o => o.id === request.opportunityId)
                const calculation = calculations.find(c => c.investorId === request.investorId && c.opportunityId === request.opportunityId)
                
                return (
                  <Card key={request.id} className="border-l-4 border-l-yellow-400">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{request.investorName}</CardTitle>
                          <CardDescription>
                            {request.projectName} • {request.investmentType} Investment •
                            ${request.requestedAmount.toLocaleString()} • 
                            {format(request.submittedAt, "MMM dd, yyyy")}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(request.status)}>
                          {request.status.replace("_", " ")}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Investor Type:</span>
                          <div className="font-medium capitalize">{request.investorProfile.investorType}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Risk Tolerance:</span>
                          <div className="font-medium capitalize">{request.investorProfile.riskTolerance}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">KYC Status:</span>
                          <div className="font-medium">
                            <Badge variant="outline" className={getStatusColor(request.investorProfile.kycStatus)}>
                              {request.investorProfile.kycStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {calculation && (
                        <div className="p-3 bg-muted/50 rounded">
                          <div className="text-sm font-medium mb-2">Investment Terms Preview</div>
                          <div className="grid grid-cols-2 gap-4 text-xs">
                            <div>Final Amount: ${calculation.calculatedTerms.finalInvestmentAmount.toLocaleString()}</div>
                            <div>Entry Fee: ${calculation.fees.entryFee.toLocaleString()}</div>
                            {calculation.calculatedTerms.equityPercentage && (
                              <div>Equity Share: {calculation.calculatedTerms.equityPercentage}%</div>
                            )}
                            {calculation.calculatedTerms.interestRate && (
                              <div>Interest Rate: {calculation.calculatedTerms.interestRate}%</div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => onApproveInvestment(request.id, "Investment approved by admin")}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => onRejectInvestment(request.id, "Does not meet investment criteria")}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calculator className="h-4 w-4 mr-1" />
                          Recalculate Terms
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="h-4 w-4 mr-1" />
                          Contact Investor
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="investors" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Investor list management interface
          </div>
        </TabsContent>

        <TabsContent value="ledger" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Ledger management and audit interface
          </div>
        </TabsContent>

        <TabsContent value="checkout" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Investment checkout and calculation interface
          </div>
        </TabsContent>

        <TabsContent value="communications" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Investment communications management
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}