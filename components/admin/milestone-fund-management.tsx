"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { 
  DollarSign,
  CheckCircle, 
  XCircle, 
  Clock,
  AlertTriangle,
  FileText,
  Download,
  Eye,
  Calendar,
  TrendingUp,
  Shield,
  ArrowRightLeft,
  Banknote
} from "lucide-react"
import { MilestoneAudit, Deliverable, FundFlow, AuditEntry } from "@/lib/admin-types"
import { format } from "date-fns"

interface MilestoneFundManagementProps {
  milestoneAudits: MilestoneAudit[]
  fundFlows: FundFlow[]
  onApproveMilestone: (milestoneId: string, notes?: string) => void
  onRejectMilestone: (milestoneId: string, reason: string) => void
  onReleaseFunds: (milestoneId: string, amount: number) => void
  onAuditTransaction: (transactionId: string) => void
}

export function MilestoneFundManagement({ 
  milestoneAudits,
  fundFlows,
  onApproveMilestone, 
  onRejectMilestone, 
  onReleaseFunds,
  onAuditTransaction
}: MilestoneFundManagementProps) {
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneAudit | null>(null)
  const [selectedTransaction, setSelectedTransaction] = useState<FundFlow | null>(null)
  const [auditNotes, setAuditNotes] = useState("")
  const [rejectionReason, setRejectionReason] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "submitted": return "bg-blue-100 text-blue-800"
      case "in_progress": return "bg-yellow-100 text-yellow-800"
      case "paid": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTransactionStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "failed": return "bg-red-100 text-red-800"
      case "processing": return "bg-blue-100 text-blue-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "reversed": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "capital_in": return <TrendingUp className="h-4 w-4 text-green-600" />
      case "platform_fee": return <DollarSign className="h-4 w-4 text-blue-600" />
      case "distribution": return <ArrowRightLeft className="h-4 w-4 text-purple-600" />
      case "escrow_release": return <Shield className="h-4 w-4 text-orange-600" />
      case "refund": return <Banknote className="h-4 w-4 text-red-600" />
      default: return <DollarSign className="h-4 w-4" />
    }
  }

  const pendingMilestones = milestoneAudits.filter(m => m.status === "submitted")
  const pendingTransactions = fundFlows.filter(f => f.status === "pending" || f.status === "processing")
  const completedMilestones = milestoneAudits.filter(m => m.status === "approved" || m.status === "paid")

  // Calculate summary statistics
  const totalFundsInEscrow = fundFlows
    .filter(f => f.type === "capital_in" && f.status === "completed")
    .reduce((sum, f) => sum + f.amount, 0)
  
  const totalDistributions = fundFlows
    .filter(f => f.type === "distribution" && f.status === "completed")
    .reduce((sum, f) => sum + f.amount, 0)

  const totalPlatformFees = fundFlows
    .filter(f => f.type === "platform_fee" && f.status === "completed")
    .reduce((sum, f) => sum + f.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Milestone Audits & Fund Management</h3>
          <p className="text-sm text-muted-foreground">
            Control milestone payments and fund distributions with compliance checks
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {pendingMilestones.length} Pending Audits
          </Badge>
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            {pendingTransactions.length} Pending Transactions
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Funds in Escrow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ${totalFundsInEscrow.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Available for release</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Distributions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${totalDistributions.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Paid to developers</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Platform Fees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ${totalPlatformFees.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Revenue generated</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {pendingMilestones.length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="milestones" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="milestones">Milestone Audits ({pendingMilestones.length})</TabsTrigger>
          <TabsTrigger value="transactions">Fund Flows ({pendingTransactions.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="milestones" className="space-y-4">
          {pendingMilestones.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No milestones pending audit
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingMilestones.map((milestone) => (
                <Card key={milestone.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{milestone.milestoneName}</CardTitle>
                        <CardDescription>
                          Project ID: {milestone.projectId} • 
                          Expected: {format(milestone.expectedCompletionDate, "MMM dd, yyyy")} •
                          Payment: ${milestone.paymentAmount.toLocaleString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(milestone.status)}>
                          {milestone.status.replace("_", " ")}
                        </Badge>
                        <Badge className={getStatusColor(milestone.paymentStatus)}>
                          {milestone.paymentStatus}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Deliverables Progress</span>
                        <span className="text-sm">
                          {milestone.deliverables.filter(d => d.status === "approved").length}/
                          {milestone.deliverables.length} Approved
                        </span>
                      </div>
                      <Progress 
                        value={(milestone.deliverables.filter(d => d.status === "approved").length / 
                               milestone.deliverables.length) * 100} 
                        className="w-full" 
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {milestone.deliverables.map((deliverable) => (
                        <div key={deliverable.id} className="p-2 bg-muted/50 rounded text-xs">
                          <div className="flex items-center gap-1 mb-1">
                            {deliverable.status === "approved" && <CheckCircle className="h-3 w-3 text-green-600" />}
                            {deliverable.status === "rejected" && <XCircle className="h-3 w-3 text-red-600" />}
                            {deliverable.status === "submitted" && <Clock className="h-3 w-3 text-blue-600" />}
                            {deliverable.status === "pending" && <AlertTriangle className="h-3 w-3 text-yellow-600" />}
                            <span className="font-medium truncate">{deliverable.name}</span>
                          </div>
                          <div className="text-muted-foreground capitalize">{deliverable.type}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedMilestone(milestone)}>
                            <Eye className="h-4 w-4 mr-1" />
                            Audit Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Milestone Audit - {milestone.milestoneName}</DialogTitle>
                            <DialogDescription>
                              Review deliverables and compliance before fund release
                            </DialogDescription>
                          </DialogHeader>
                          
                          <Tabs defaultValue="deliverables" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                              <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
                              <TabsTrigger value="compliance">Compliance Checks</TabsTrigger>
                              <TabsTrigger value="payment">Payment Details</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="deliverables" className="space-y-4">
                              <div className="grid gap-4">
                                {milestone.deliverables.map((deliverable) => (
                                  <Card key={deliverable.id}>
                                    <CardHeader>
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <CardTitle className="text-base">{deliverable.name}</CardTitle>
                                          <CardDescription>{deliverable.description}</CardDescription>
                                        </div>
                                        <Badge variant={
                                          deliverable.status === "approved" ? "default" : 
                                          deliverable.status === "rejected" ? "destructive" : "secondary"
                                        }>
                                          {deliverable.status}
                                        </Badge>
                                      </div>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                          <span>Type: {deliverable.type}</span>
                                          {deliverable.verifiedAt && (
                                            <span>• Verified: {format(deliverable.verifiedAt, "MMM dd, yyyy")}</span>
                                          )}
                                        </div>
                                        <div className="flex gap-2">
                                          {deliverable.fileUrl && (
                                            <Button size="sm" variant="outline">
                                              <Download className="h-4 w-4 mr-1" />
                                              Download
                                            </Button>
                                          )}
                                          <Button size="sm" variant="default">Approve</Button>
                                          <Button size="sm" variant="destructive">Reject</Button>
                                        </div>
                                      </div>
                                      {deliverable.notes && (
                                        <div className="mt-2 p-2 bg-muted/50 rounded text-sm">
                                          <strong>Notes:</strong> {deliverable.notes}
                                        </div>
                                      )}
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="compliance" className="space-y-4">
                              <div className="grid gap-4">
                                {milestone.complianceChecks.map((check) => (
                                  <Card key={check.id}>
                                    <CardHeader>
                                      <div className="flex items-center justify-between">
                                        <CardTitle className="text-base">{check.name}</CardTitle>
                                        <Badge variant={
                                          check.status === "passed" ? "default" : 
                                          check.status === "failed" ? "destructive" : "secondary"
                                        }>
                                          {check.status}
                                        </Badge>
                                      </div>
                                    </CardHeader>
                                    <CardContent>
                                      <p className="text-sm text-muted-foreground mb-2">{check.details}</p>
                                      {check.notes && (
                                        <div className="bg-muted/50 p-2 rounded text-sm">
                                          <strong>Notes:</strong> {check.notes}
                                        </div>
                                      )}
                                    </CardContent>
                                  </Card>
                                ))}
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="payment" className="space-y-4">
                              <Card>
                                <CardHeader>
                                  <CardTitle>Payment Information</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <div className="text-sm font-medium">Payment Amount</div>
                                      <div className="text-2xl font-bold text-green-600">
                                        ${milestone.paymentAmount.toLocaleString()}
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-sm font-medium">Payment Status</div>
                                      <Badge className={getStatusColor(milestone.paymentStatus)}>
                                        {milestone.paymentStatus}
                                      </Badge>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="font-semibold mb-2">Release Conditions</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                        All deliverables must be approved
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                        Compliance checks must pass
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-600" />
                                        Admin approval required
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>
                          </Tabs>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium">Audit Notes</label>
                              <Textarea
                                placeholder="Enter audit notes and observations..."
                                value={auditNotes}
                                onChange={(e) => setAuditNotes(e.target.value)}
                                className="mt-1"
                              />
                            </div>
                          </div>
                          
                          <DialogFooter className="gap-2">
                            <Button variant="outline" onClick={() => setSelectedMilestone(null)}>
                              Close
                            </Button>
                            <Button variant="destructive" onClick={() => onRejectMilestone(milestone.id, rejectionReason)}>
                              Reject Milestone
                            </Button>
                            <Button onClick={() => onApproveMilestone(milestone.id, auditNotes)}>
                              Approve & Release Funds
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={() => onApproveMilestone(milestone.id)}
                        disabled={milestone.deliverables.some(d => d.status !== "approved")}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      
                      <Button 
                        variant="secondary" 
                        size="sm"
                        onClick={() => onReleaseFunds(milestone.id, milestone.paymentAmount)}
                        disabled={milestone.status !== "approved"}
                      >
                        <DollarSign className="h-4 w-4 mr-1" />
                        Release Funds
                      </Button>
                      
                      <Button variant="destructive" size="sm">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          {pendingTransactions.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No pending transactions
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingTransactions.map((transaction) => (
                <Card key={transaction.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getTransactionIcon(transaction.type)}
                        <div>
                          <CardTitle className="text-lg">
                            ${transaction.amount.toLocaleString()} - {transaction.type.replace("_", " ").toUpperCase()}
                          </CardTitle>
                          <CardDescription>
                            From: {transaction.fromAccount} → To: {transaction.toAccount}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge className={getTransactionStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Project: {transaction.projectId} • 
                        {transaction.transactionId && ` TX: ${transaction.transactionId}`}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => onAuditTransaction(transaction.id)}>
                          <Shield className="h-4 w-4 mr-1" />
                          Audit
                        </Button>
                        <Button variant="default" size="sm">
                          Approve
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Completed milestones and transactions view
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}