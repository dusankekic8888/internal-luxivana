"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DollarSign, Shield, Clock, CheckCircle, AlertTriangle, FileText, Banknote, TrendingUp } from "lucide-react"
import type { FundingRequest, EscrowAccount } from "@/lib/funding-types"
import { useAuth } from "@/contexts/auth-context"
import { canAccess } from "@/lib/permissions"

// 25 Hardy St Duplex specific funding data
const mockFundingRequests: FundingRequest[] = [
  {
    id: "fund-req-hardy-1",
    milestoneId: "milestone-hardy-1", 
    projectId: "proj-004", // 25 Hardy St Duplex
    developerId: "dev-1",
    requestedAmount: 250000,
    justification: "Foundation and structural work completed as per specifications. Ready for next phase funding.",
    evidenceProvided: ["hardy-st-structural-report.pdf", "hardy-st-progress-photos.zip", "hardy-st-contractor-invoices.pdf"],
    milestoneProgress: 100,
    completionEvidence: ["hardy-st-engineering-sign-off.pdf", "hardy-st-council-inspection-pass.pdf"],
    qualityAssessment: "Excellent quality work, ahead of schedule. Foundation exceeds engineering requirements.",
    complianceStatus: "verified",
    workflowId: "workflow-hardy-1",
    currentApprovalStage: 2,
    requestDate: new Date("2024-02-15"),
    targetReleaseDate: new Date("2024-02-25"),
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-20"),
  },
  {
    id: "fund-req-hardy-2",
    milestoneId: "milestone-hardy-2",
    projectId: "proj-004", // 25 Hardy St Duplex
    developerId: "dev-1", 
    requestedAmount: 180000,
    justification: "Framing and roofing milestone completed. Weather protection in place for interior work.",
    evidenceProvided: ["hardy-st-framing-report.pdf", "hardy-st-roofing-completion.pdf"],
    milestoneProgress: 85,
    completionEvidence: ["hardy-st-weather-protection-cert.pdf"],
    qualityAssessment: "Good progress, minor adjustments needed for premium finish alignment",
    complianceStatus: "pending",
    workflowId: "workflow-hardy-2",
    currentApprovalStage: 1,
    requestDate: new Date("2024-08-10"),
    targetReleaseDate: new Date("2024-08-20"),
    createdAt: new Date("2024-08-10"),
    updatedAt: new Date("2024-08-15"),
  }
]

// 25 Hardy St Duplex escrow account
const mockEscrowAccount: EscrowAccount = {
  id: "escrow-hardy-st",
  projectId: "proj-004", // 25 Hardy St Duplex
  accountNumber: "ESC-HARDY-25-2024",
  balance: 1250000, // Remaining construction funds
  currency: "AUD",
  bankName: "Commonwealth Bank of Australia",
  accountName: "25 Hardy St Duplex Construction Escrow",
  bsb: "062-001",
  status: "active",
  managedBy: "admin-1",
  transactions: [],
  createdAt: new Date("2024-01-15"),
  updatedAt: new Date("2024-10-09")
}

export function MilestoneFundingDashboard() {
  const { user } = useAuth()
  const [fundingRequests, setFundingRequests] = useState<FundingRequest[]>(mockFundingRequests)
  const [escrowAccount] = useState<EscrowAccount>(mockEscrowAccount)
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false)
  const [newRequest, setNewRequest] = useState({
    milestoneId: "",
    requestedAmount: "",
    justification: "",
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateRequest = () => {
    const request: FundingRequest = {
      id: `fund-req-${Date.now()}`,
      milestoneId: newRequest.milestoneId,
      projectId: "proj-1",
      developerId: user?.id || "dev-1",
      requestedAmount: Number.parseInt(newRequest.requestedAmount),
      justification: newRequest.justification,
      evidenceProvided: [],
      milestoneProgress: 0,
      completionEvidence: [],
      complianceStatus: "pending",
      workflowId: `workflow-${Date.now()}`,
      currentApprovalStage: 1,
      requestDate: new Date(),
      targetReleaseDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setFundingRequests([request, ...fundingRequests])
    setNewRequest({ milestoneId: "", requestedAmount: "", justification: "" })
    setIsRequestDialogOpen(false)
  }

  const approveFundingRequest = (requestId: string) => {
    setFundingRequests(
      fundingRequests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              complianceStatus: "verified",
              currentApprovalStage: req.currentApprovalStage + 1,
              updatedAt: new Date(),
            }
          : req,
      ),
    )
  }

  const totalRequested = fundingRequests.reduce((sum, req) => sum + req.requestedAmount, 0)
  const totalApproved = fundingRequests
    .filter((req) => req.complianceStatus === "verified")
    .reduce((sum, req) => sum + req.requestedAmount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Milestone-Based Funding</h1>
          <p className="text-muted-foreground">Manage staged funding releases based on project milestones</p>
        </div>
        {canAccess.funding.request(user?.role || "investor") && (
          <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <DollarSign className="h-4 w-4 mr-2" />
                Request Funding
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Request Milestone Funding</DialogTitle>
                <DialogDescription>Submit a funding request for a completed milestone</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="milestoneId">Milestone ID</Label>
                  <Input
                    id="milestoneId"
                    placeholder="milestone-3"
                    value={newRequest.milestoneId}
                    onChange={(e) => setNewRequest({ ...newRequest, milestoneId: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Requested Amount (AUD)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="250000"
                    value={newRequest.requestedAmount}
                    onChange={(e) => setNewRequest({ ...newRequest, requestedAmount: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="justification">Justification</Label>
                  <Textarea
                    id="justification"
                    placeholder="Describe the milestone completion and why funding should be released..."
                    value={newRequest.justification}
                    onChange={(e) => setNewRequest({ ...newRequest, justification: e.target.value })}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsRequestDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateRequest}
                    disabled={!newRequest.milestoneId || !newRequest.requestedAmount || !newRequest.justification}
                  >
                    Submit Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Escrow Balance</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(escrowAccount.balance)}</div>
            <p className="text-xs text-muted-foreground">Available for release</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalRequested)}</div>
            <p className="text-xs text-muted-foreground">Across all requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved Funding</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalApproved)}</div>
            <p className="text-xs text-muted-foreground">Ready for release</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {fundingRequests.filter((req) => req.complianceStatus === "pending").length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="requests" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="requests">Funding Requests</TabsTrigger>
          <TabsTrigger value="escrow">Escrow Management</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="releases">Payment Releases</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Milestone Funding Requests</CardTitle>
              <CardDescription>Track and manage funding requests for completed milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fundingRequests.map((request) => (
                  <div key={request.id} className="flex items-start justify-between p-4 border rounded-lg">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">Milestone {request.milestoneId}</h4>
                        <Badge className={getStatusColor(request.complianceStatus)}>{request.complianceStatus}</Badge>
                        <Badge variant="outline">Stage {request.currentApprovalStage}</Badge>
                      </div>

                      <p className="text-sm text-muted-foreground text-pretty">{request.justification}</p>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          <span>Amount: {formatCurrency(request.requestedAmount)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          <span>Progress: {request.milestoneProgress}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Target: {request.targetReleaseDate.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          <span>Evidence: {request.evidenceProvided.length} files</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Milestone Progress</span>
                          <span>{request.milestoneProgress}%</span>
                        </div>
                        <Progress value={request.milestoneProgress} className="h-2" />
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(request.requestedAmount)}</p>
                        <p className="text-xs text-muted-foreground">
                          Requested {request.requestDate.toLocaleDateString()}
                        </p>
                      </div>

                      {canAccess.funding.approve(user?.role || "investor") && request.complianceStatus === "pending" && (
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" onClick={() => approveFundingRequest(request.id)}>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approve
                          </Button>
                          <Button variant="outline" size="sm">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Review
                          </Button>
                        </div>
                      )}

                      {request.complianceStatus === "verified" && (
                        <Button size="sm">
                          <Banknote className="h-3 w-3 mr-1" />
                          Release Funds
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="escrow" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Escrow Account Management</CardTitle>
              <CardDescription>Monitor and manage project escrow accounts and transactions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Account Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Account Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Account Number:</span>
                      <span className="font-medium">{escrowAccount.accountNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank:</span>
                      <span className="font-medium">{escrowAccount.bankName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">BSB:</span>
                      <span className="font-medium">{escrowAccount.bsb}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge className={getStatusColor(escrowAccount.status)}>{escrowAccount.status}</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Balance Overview</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Current Balance</span>
                      <span className="text-2xl font-bold text-green-600">{formatCurrency(escrowAccount.balance)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Deposits</span>
                      <span className="font-medium">
                        {formatCurrency(
                          escrowAccount.transactions
                            .filter((t) => t.type === "deposit" && t.status === "completed")
                            .reduce((sum, t) => sum + t.amount, 0),
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Releases</span>
                      <span className="font-medium">
                        {formatCurrency(
                          escrowAccount.transactions
                            .filter((t) => t.type === "release" && t.status === "completed")
                            .reduce((sum, t) => sum + t.amount, 0),
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="space-y-4">
                <h4 className="font-semibold">Recent Transactions</h4>
                <div className="space-y-2">
                  {escrowAccount.transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            transaction.type === "deposit"
                              ? "bg-green-500"
                              : transaction.type === "release"
                                ? "bg-blue-500"
                                : "bg-gray-500"
                          }`}
                        />
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.reference} • {transaction.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-semibold ${
                            transaction.type === "deposit" ? "text-green-600" : "text-blue-600"
                          }`}
                        >
                          {transaction.type === "deposit" ? "+" : "-"}
                          {formatCurrency(transaction.amount)}
                        </p>
                        <Badge className={getStatusColor(transaction.status)} variant="outline">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance & Verification</CardTitle>
              <CardDescription>Monitor KYC, AML, and regulatory compliance for funding releases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Compliance Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <p className="text-2xl font-bold text-green-600">✓</p>
                      <p className="text-sm text-muted-foreground">KYC Verified</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <p className="text-2xl font-bold text-green-600">✓</p>
                      <p className="text-sm text-muted-foreground">AML Cleared</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                      <p className="text-2xl font-bold text-yellow-600">⏳</p>
                      <p className="text-sm text-muted-foreground">Regulatory Review</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Compliance Checks */}
                <div className="space-y-4">
                  <h4 className="font-semibold">Recent Compliance Checks</h4>
                  <div className="space-y-2">
                    {[
                      {
                        type: "KYC Verification",
                        status: "passed",
                        date: "2024-02-20",
                        checker: "Compliance Officer",
                      },
                      {
                        type: "AML Screening",
                        status: "passed",
                        date: "2024-02-20",
                        checker: "AML Specialist",
                      },
                      {
                        type: "Regulatory Approval",
                        status: "pending",
                        date: "2024-02-22",
                        checker: "Regulatory Team",
                      },
                    ].map((check, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              check.status === "passed"
                                ? "bg-green-500"
                                : check.status === "pending"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                          />
                          <div>
                            <p className="font-medium">{check.type}</p>
                            <p className="text-sm text-muted-foreground">
                              {check.checker} • {check.date}
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(check.status)}>{check.status}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="releases" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Releases</CardTitle>
              <CardDescription>Track and manage milestone-based payment releases to developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "release-1",
                    milestone: "Foundation & Structure",
                    amount: 250000,
                    status: "completed",
                    date: "2024-02-01",
                    developer: "Premier Developments",
                  },
                  {
                    id: "release-2",
                    milestone: "Framing & Roofing",
                    amount: 180000,
                    status: "processing",
                    date: "2024-02-22",
                    developer: "Premier Developments",
                  },
                  {
                    id: "release-3",
                    milestone: "Mechanical & Electrical",
                    amount: 200000,
                    status: "authorized",
                    date: "2024-02-25",
                    developer: "Premier Developments",
                  },
                ].map((release) => (
                  <div key={release.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-semibold">{release.milestone}</h4>
                      <p className="text-sm text-muted-foreground">
                        {release.developer} • {release.date}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-semibold">{formatCurrency(release.amount)}</p>
                      <Badge className={getStatusColor(release.status)}>{release.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
