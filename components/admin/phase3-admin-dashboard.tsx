"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  Users,
  Mail,
  Download,
  RefreshCw
} from "lucide-react"
import { 
  sampleCommitments, 
  sampleAuditLogs, 
  sampleLedgerEntries, 
  sampleComplianceChecks,
  sampleInvestmentInvitations
} from "@/lib/phase3-sample-data"
import type { 
  InvestorCommitment, 
  AuditLog, 
  LedgerEntry, 
  ComplianceCheck,
  InvestmentInvitation 
} from "@/lib/investment-types"

export function Phase3AdminDashboard() {
  const [commitments] = useState<InvestorCommitment[]>(sampleCommitments)
  const [auditLogs] = useState<AuditLog[]>(sampleAuditLogs)
  const [ledgerEntries] = useState<LedgerEntry[]>(sampleLedgerEntries)
  const [complianceChecks] = useState<ComplianceCheck[]>(sampleComplianceChecks)
  const [invitations] = useState<InvestmentInvitation[]>(sampleInvestmentInvitations)
  
  const [selectedCommitment, setSelectedCommitment] = useState<InvestorCommitment | null>(null)
  const [rejectionReason, setRejectionReason] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-AU", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "under_review": return "bg-yellow-100 text-yellow-800"
      case "pending": return "bg-blue-100 text-blue-800"
      case "funded": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleApproveCommitment = async (commitmentId: string) => {
    setIsProcessing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    alert(`Commitment ${commitmentId} approved successfully`)
  }

  const handleRejectCommitment = async (commitmentId: string) => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason")
      return
    }
    
    setIsProcessing(true)
    // Simulate API call  
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setRejectionReason("")
    setSelectedCommitment(null)
    alert(`Commitment ${commitmentId} rejected and refund initiated`)
  }

  const pendingCommitments = commitments.filter(c => c.status === "under_review" || c.status === "pending")
  const approvedCommitments = commitments.filter(c => c.status === "approved")
  const rejectedCommitments = commitments.filter(c => c.status === "rejected")

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Phase 3 Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage investment commitments, compliance checks, and audit trails
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{pendingCommitments.length}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{approvedCommitments.length}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <XCircle className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-2xl font-bold">{rejectedCommitments.length}</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">
                  {formatCurrency(commitments.reduce((sum, c) => sum + c.amount, 0))}
                </p>
                <p className="text-sm text-muted-foreground">Total Volume</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="review-queue" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="review-queue">Review Queue</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
          <TabsTrigger value="invitations">Invitations</TabsTrigger>
        </TabsList>

        <TabsContent value="review-queue" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Commitment Review Queue</CardTitle>
              <CardDescription>
                Review and approve/reject pending investment commitments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCommitments.map((commitment) => (
                  <div key={commitment.id} className="border rounded-lg p-4 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Commitment {commitment.id}</h3>
                          <Badge className={getStatusColor(commitment.status)}>
                            {commitment.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Investment ID:</span>
                            <span className="ml-2 font-medium">{commitment.investmentId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Investor ID:</span>
                            <span className="ml-2 font-medium">{commitment.investorId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Amount:</span>
                            <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Type:</span>
                            <span className="ml-2 font-medium capitalize">{commitment.type}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date:</span>
                            <span className="ml-2 font-medium">{formatDate(commitment.commitmentDate)}</span>
                          </div>
                          {commitment.units && (
                            <div>
                              <span className="text-muted-foreground">Units:</span>
                              <span className="ml-2 font-medium">{commitment.units}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleApproveCommitment(commitment.id)}
                          disabled={isProcessing}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => setSelectedCommitment(commitment)}
                          disabled={isProcessing}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {pendingCommitments.length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                    <p className="text-muted-foreground">No pending commitments to review</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Checks</CardTitle>
              <CardDescription>Review KYC, AML, and other compliance verifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceChecks.map((check) => (
                  <div key={check.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Check {check.id}</h3>
                          <Badge className={getStatusColor(check.status)}>
                            {check.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">User ID:</span>
                            <span className="ml-2 font-medium">{check.userId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Check Type:</span>
                            <span className="ml-2 font-medium uppercase">{check.checkType}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Investment ID:</span>
                            <span className="ml-2 font-medium">{check.investmentId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Performed:</span>
                            <span className="ml-2 font-medium">{formatDate(check.performedAt)}</span>
                          </div>
                        </div>
                        {check.result && (
                          <div className="mt-2">
                            <span className="text-muted-foreground text-sm">Result:</span>
                            <pre className="text-xs bg-gray-50 p-2 rounded mt-1 overflow-auto">
                              {JSON.stringify(check.result, null, 2)}
                            </pre>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ledger" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ledger Entries</CardTitle>
              <CardDescription>Complete transaction ledger for audit trail</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {ledgerEntries.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center p-3 border rounded">
                    <div className="flex items-center space-x-4">
                      <Badge variant="outline" className="min-w-0">
                        {entry.type.toUpperCase()}
                      </Badge>
                      <div>
                        <p className="font-medium">{entry.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(entry.timestamp)} • {entry.userId}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(entry.amount)}</p>
                      <p className="text-sm text-muted-foreground">{entry.currency}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Audit Log</CardTitle>
              <CardDescription>System audit trail for all Phase 3 activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex justify-between items-start p-3 border rounded">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{log.actorType.toUpperCase()}</Badge>
                        <span className="font-medium">{log.action}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {log.resource} {log.resourceId} by {log.actorId}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(log.timestamp)} • {log.ipAddress}
                      </p>
                    </div>
                    {log.metadata && (
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invitations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Invitations</CardTitle>
              <CardDescription>Track developer invitations and investor responses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invitations.map((invitation) => (
                  <div key={invitation.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{invitation.email}</h3>
                          <Badge className={getStatusColor(invitation.status)}>
                            {invitation.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Investment ID:</span>
                            <span className="ml-2 font-medium">{invitation.investmentId}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Max Allocation:</span>
                            <span className="ml-2 font-medium">
                              {invitation.maxAllocation ? formatCurrency(invitation.maxAllocation) : 'No limit'}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Sent:</span>
                            <span className="ml-2 font-medium">{formatDate(invitation.sentAt)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Expires:</span>
                            <span className="ml-2 font-medium">{formatDate(invitation.expiresAt)}</span>
                          </div>
                        </div>
                        {invitation.personalizedMessage && (
                          <div className="mt-2">
                            <p className="text-sm text-muted-foreground">Message:</p>
                            <p className="text-sm bg-gray-50 p-2 rounded">
                              {invitation.personalizedMessage}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Rejection Modal */}
      {selectedCommitment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Reject Investment Commitment</CardTitle>
              <CardDescription>
                Provide a reason for rejecting commitment {selectedCommitment.id}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Rejection Reason</Label>
                <Textarea
                  placeholder="Please provide a detailed reason for rejection..."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCommitment(null)
                    setRejectionReason("")
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleRejectCommitment(selectedCommitment.id)}
                  disabled={!rejectionReason.trim() || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Reject & Refund'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}