"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Calendar, DollarSign, FileText, Users, Clock, CheckCircle, AlertTriangle, CreditCard, Building, TrendingUp, Download, Upload, Eye, Send } from 'lucide-react'
import { format } from 'date-fns'
import { 
  ExitSettlement, 
  SettlementCost, 
  PartyDetails, 
  SettlementDocument, 
  ReceiptDocument,
  SettlementActivity
} from '@/lib/admin-types'

interface ExitSettlementManagementProps {
  settlements: ExitSettlement[]
  onInitiateSettlement: (exitRequestId: string, settlementData: Partial<ExitSettlement>) => void
  onProcessPayment: (settlementId: string) => void
  onCompleteSettlement: (settlementId: string) => void
  onUploadDocument: (settlementId: string, document: Partial<SettlementDocument>) => void
}

const mockSettlements: ExitSettlement[] = [
  {
    id: "settle_001",
    exitRequestId: "exit_001",
    settlementDate: new Date('2025-12-30'),
    settlementType: "full",
    settlementMethod: "bank_transfer",
    grossSettlementAmount: 3200000,
    settlementCosts: [
      {
        id: "cost_001",
        costType: "bank_fees",
        description: "Wire transfer fees",
        amount: 2500,
        payerType: "platform",
        receiptUrl: "/receipts/bank_fees.pdf"
      },
      {
        id: "cost_002", 
        costType: "legal_fees",
        description: "Settlement legal services",
        amount: 8500,
        payerType: "developer",
        receiptUrl: "/receipts/legal_fees.pdf"
      }
    ],
    netSettlementAmount: 3189000,
    currency: "AUD",
    payerDetails: {
      name: "Premium Developments Pty Ltd",
      entityType: "company",
      contactPerson: "Michael Thompson",
      email: "michael@premiumdev.com.au",
      phone: "+61 3 9876 5432",
      address: {
        street: "123 Collins Street",
        suburb: "Melbourne",
        state: "VIC",
        postcode: "3000",
        country: "Australia"
      },
      legalRepresentative: "Collins Legal Partners"
    },
    payeeDetails: {
      name: "Luxivana Platform Trust",
      entityType: "trust",
      contactPerson: "Sarah Williams",
      email: "settlements@luxivana.com",
      phone: "+61 2 8123 4567",
      address: {
        street: "456 George Street",
        suburb: "Sydney",
        state: "NSW",
        postcode: "2000",
        country: "Australia"
      }
    },
    paymentReference: "LUX-SETTLE-001-20251230",
    bankTransactionId: "TXN-456789123",
    developerRepaymentRequired: true,
    developerRepaymentAmount: 300000,
    developerRepaymentStatus: "completed",
    developerRepaymentDate: new Date('2025-12-28'),
    investorDistributionAmount: 2889000,
    investorDistributionStatus: "pending",
    status: "in_progress",
    settlementDocuments: [],
    receiptDocuments: [],
    activityLog: [
      {
        id: "act_001",
        action: "created",
        performedBy: "admin_001",
        performedAt: new Date('2025-12-20'),
        description: "Settlement initiated for Luxe Apartments Melbourne exit",
        amount: 3200000,
        reference: "LUX-SETTLE-001-20251230"
      }
    ],
    createdAt: new Date('2025-12-20'),
    updatedAt: new Date('2025-12-28'),
    metadata: {}
  }
]

export default function ExitSettlementManagement({
  settlements = mockSettlements,
  onInitiateSettlement,
  onProcessPayment,
  onCompleteSettlement,
  onUploadDocument
}: ExitSettlementManagementProps) {
  const [selectedSettlement, setSelectedSettlement] = useState<ExitSettlement | null>(null)
  const [isInitiatingSettlement, setIsInitiatingSettlement] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredSettlements = settlements.filter(settlement => 
    filterStatus === "all" || settlement.status === filterStatus
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "secondary"
      case "in_progress": return "default"
      case "completed": return "default"
      case "failed": return "destructive"
      case "cancelled": return "destructive"
      default: return "secondary"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return Clock
      case "in_progress": return CreditCard
      case "completed": return CheckCircle
      case "failed": return AlertTriangle
      case "cancelled": return AlertTriangle
      default: return Clock
    }
  }

  const totalPendingValue = settlements
    .filter(s => s.status === "pending" || s.status === "in_progress")
    .reduce((sum, s) => sum + s.grossSettlementAmount, 0)

  const completedThisMonth = settlements
    .filter(s => s.status === "completed" && s.completedAt && 
      format(s.completedAt, 'yyyy-MM') === format(new Date(), 'yyyy-MM'))
    .length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Exit Settlement Management</h2>
        <p className="text-muted-foreground">Manage final settlements, repayments, and investor distributions</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Settlements</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {settlements.filter(s => s.status === "pending" || s.status === "in_progress").length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Settlement Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${totalPendingValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed This Month</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedThisMonth}</div>
            <p className="text-xs text-muted-foreground">Settlements completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.2%</div>
            <p className="text-xs text-muted-foreground">Settlement success</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Settlements</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={() => setIsInitiatingSettlement(true)}
          >
            <DollarSign className="mr-2 h-4 w-4" />
            Initiate Settlement
          </Button>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Settlements
        </Button>
      </div>

      {/* Settlements List */}
      <Card>
        <CardHeader>
          <CardTitle>Active Settlements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSettlements.map((settlement) => {
              const StatusIcon = getStatusIcon(settlement.status)
              
              return (
                <div key={settlement.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">Settlement {settlement.id}</h3>
                        <Badge variant={getStatusColor(settlement.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {settlement.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant="outline">{settlement.settlementType}</Badge>
                        <Badge variant="outline">{settlement.settlementMethod.replace('_', ' ')}</Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Gross Amount:</span>
                          <div className="font-medium">{settlement.currency} ${settlement.grossSettlementAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Net Amount:</span>
                          <div className="font-medium">{settlement.currency} ${settlement.netSettlementAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Settlement Date:</span>
                          <div>{format(settlement.settlementDate, 'MMM dd, yyyy')}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Reference:</span>
                          <div className="font-mono text-xs">{settlement.paymentReference}</div>
                        </div>
                      </div>

                      {/* Payment Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Developer Repayment:</span>
                          <div className="flex items-center space-x-2">
                            <span>{settlement.currency} ${settlement.developerRepaymentAmount?.toLocaleString() || '0'}</span>
                            {settlement.developerRepaymentRequired && (
                              <Badge variant={settlement.developerRepaymentStatus === "completed" ? "default" : "secondary"}>
                                {settlement.developerRepaymentStatus}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Investor Distribution:</span>
                          <div className="flex items-center space-x-2">
                            <span>{settlement.currency} ${settlement.investorDistributionAmount.toLocaleString()}</span>
                            <Badge variant={settlement.investorDistributionStatus === "completed" ? "default" : "secondary"}>
                              {settlement.investorDistributionStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Settlement Costs */}
                      {settlement.settlementCosts.length > 0 && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Settlement Costs:</span>
                          <div className="mt-1 flex flex-wrap gap-2">
                            {settlement.settlementCosts.map((cost, index) => (
                              <Badge key={index} variant="outline">
                                {cost.description}: ${cost.amount.toLocaleString()}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="text-xs text-muted-foreground">
                        Created {format(settlement.createdAt, 'MMM dd, yyyy HH:mm')}
                        {settlement.completedAt && (
                          <span> • Completed {format(settlement.completedAt, 'MMM dd, yyyy HH:mm')}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedSettlement(settlement)}>
                            <Eye className="mr-1 h-3 w-3" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <SettlementDetailsDialog 
                            settlement={settlement}
                            onProcessPayment={() => onProcessPayment(settlement.id)}
                            onCompleteSettlement={() => onCompleteSettlement(settlement.id)}
                            onUploadDocument={(doc) => onUploadDocument(settlement.id, doc)}
                          />
                        </DialogContent>
                      </Dialog>

                      {settlement.status === "pending" && (
                        <Button size="sm" onClick={() => onProcessPayment(settlement.id)}>
                          Process Payment
                        </Button>
                      )}

                      {settlement.status === "in_progress" && (
                        <Button size="sm" onClick={() => onCompleteSettlement(settlement.id)}>
                          Complete Settlement
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredSettlements.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Building className="mx-auto h-12 w-12 mb-4" />
                <p>No settlements found</p>
                <p className="text-sm">Settlements will appear here when initiated from approved exit requests</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Initiate Settlement Dialog */}
      <Dialog open={isInitiatingSettlement} onOpenChange={setIsInitiatingSettlement}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Initiate Settlement</DialogTitle>
            <DialogDescription>
              Create a new settlement for an approved exit request
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Exit Request</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select approved exit request" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exit_001">Luxe Apartments Melbourne - Sale Exit</SelectItem>
                  <SelectItem value="exit_002">Premium Towers Sydney - Refinance Exit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Settlement Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Settlement</SelectItem>
                    <SelectItem value="partial">Partial Settlement</SelectItem>
                    <SelectItem value="staged">Staged Settlement</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Settlement Method</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                    <SelectItem value="escrow_release">Escrow Release</SelectItem>
                    <SelectItem value="trust_account">Trust Account</SelectItem>
                    <SelectItem value="direct_payment">Direct Payment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Settlement Date</Label>
              <Input type="date" />
            </div>

            <div className="space-y-2">
              <Label>Gross Settlement Amount (AUD)</Label>
              <Input type="number" placeholder="0.00" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsInitiatingSettlement(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Handle settlement initiation
              setIsInitiatingSettlement(false)
            }}>
              Initiate Settlement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function SettlementDetailsDialog({
  settlement,
  onProcessPayment,
  onCompleteSettlement,
  onUploadDocument
}: {
  settlement: ExitSettlement
  onProcessPayment: () => void
  onCompleteSettlement: () => void
  onUploadDocument: (doc: Partial<SettlementDocument>) => void
}) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Settlement Details</DialogTitle>
        <DialogDescription>
          Settlement {settlement.id} • {settlement.settlementType} • {format(settlement.settlementDate, 'MMM dd, yyyy')}
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="parties">Parties</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Settlement Details</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span>{settlement.settlementType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Method:</span>
                    <span>{settlement.settlementMethod.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>{format(settlement.settlementDate, 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reference:</span>
                    <span className="font-mono text-xs">{settlement.paymentReference}</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Financial Summary</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gross Amount:</span>
                    <span className="font-medium">{settlement.currency} ${settlement.grossSettlementAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Costs:</span>
                    <span>{settlement.currency} ${settlement.settlementCosts.reduce((sum, cost) => sum + cost.amount, 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-muted-foreground font-medium">Net Amount:</span>
                    <span className="font-medium">{settlement.currency} ${settlement.netSettlementAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Distribution Breakdown</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Developer Repayment:</span>
                    <div className="text-right">
                      <div>{settlement.currency} ${settlement.developerRepaymentAmount?.toLocaleString() || '0'}</div>
                      <Badge variant={settlement.developerRepaymentStatus === "completed" ? "default" : "secondary"} className="text-xs">
                        {settlement.developerRepaymentStatus}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Investor Distribution:</span>
                    <div className="text-right">
                      <div className="font-medium">{settlement.currency} ${settlement.investorDistributionAmount.toLocaleString()}</div>
                      <Badge variant={settlement.investorDistributionStatus === "completed" ? "default" : "secondary"} className="text-xs">
                        {settlement.investorDistributionStatus}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Settlement Costs</Label>
                <div className="mt-2 space-y-2">
                  {settlement.settlementCosts.map((cost, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <div>
                        <div>{cost.description}</div>
                        <div className="text-xs text-muted-foreground">Paid by: {cost.payerType}</div>
                      </div>
                      <div className="text-right">
                        <div>{settlement.currency} ${cost.amount.toLocaleString()}</div>
                        {cost.receiptUrl && (
                          <Button variant="link" size="sm" className="p-0 h-auto text-xs">
                            Receipt
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="parties" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Payer Details</h4>
              <div className="space-y-2 text-sm">
                <div><strong>{settlement.payerDetails.name}</strong></div>
                <div className="text-muted-foreground">{settlement.payerDetails.entityType}</div>
                {settlement.payerDetails.contactPerson && (
                  <div>Contact: {settlement.payerDetails.contactPerson}</div>
                )}
                <div>{settlement.payerDetails.email}</div>
                {settlement.payerDetails.phone && (
                  <div>{settlement.payerDetails.phone}</div>
                )}
                <div className="mt-2">
                  <div>{settlement.payerDetails.address.street}</div>
                  <div>{settlement.payerDetails.address.suburb}, {settlement.payerDetails.address.state} {settlement.payerDetails.address.postcode}</div>
                  <div>{settlement.payerDetails.address.country}</div>
                </div>
                {settlement.payerDetails.legalRepresentative && (
                  <div className="mt-2 text-muted-foreground">
                    Legal Rep: {settlement.payerDetails.legalRepresentative}
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Payee Details</h4>
              <div className="space-y-2 text-sm">
                <div><strong>{settlement.payeeDetails.name}</strong></div>
                <div className="text-muted-foreground">{settlement.payeeDetails.entityType}</div>
                {settlement.payeeDetails.contactPerson && (
                  <div>Contact: {settlement.payeeDetails.contactPerson}</div>
                )}
                <div>{settlement.payeeDetails.email}</div>
                {settlement.payeeDetails.phone && (
                  <div>{settlement.payeeDetails.phone}</div>
                )}
                <div className="mt-2">
                  <div>{settlement.payeeDetails.address.street}</div>
                  <div>{settlement.payeeDetails.address.suburb}, {settlement.payeeDetails.address.state} {settlement.payeeDetails.address.postcode}</div>
                  <div>{settlement.payeeDetails.address.country}</div>
                </div>
              </div>
            </div>
          </div>

          {(settlement.escrowAgent || settlement.legalRepresentative) && (
            <div className="grid grid-cols-2 gap-6 mt-6">
              {settlement.escrowAgent && (
                <div>
                  <h4 className="font-medium mb-3">Escrow Agent</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>{settlement.escrowAgent.name}</strong></div>
                    <div>{settlement.escrowAgent.email}</div>
                  </div>
                </div>
              )}

              {settlement.legalRepresentative && (
                <div>
                  <h4 className="font-medium mb-3">Legal Representative</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>{settlement.legalRepresentative.name}</strong></div>
                    <div>{settlement.legalRepresentative.email}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium">Settlement Documents</h4>
                <Button variant="outline" size="sm">
                  <Upload className="mr-1 h-3 w-3" />
                  Upload Document
                </Button>
              </div>
              {settlement.settlementDocuments.length > 0 ? (
                <div className="space-y-2">
                  {settlement.settlementDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <div>
                          <span className="text-sm font-medium">{doc.fileName}</span>
                          <div className="text-xs text-muted-foreground">
                            {doc.documentType.replace('_', ' ')} • Issued by {doc.issuedBy}
                          </div>
                        </div>
                        <Badge variant={doc.verificationStatus === "verified" ? "default" : "secondary"}>
                          {doc.verificationStatus}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="mr-1 h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No settlement documents uploaded</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Receipt Documents</h4>
              {settlement.receiptDocuments.length > 0 ? (
                <div className="space-y-2">
                  {settlement.receiptDocuments.map((receipt) => (
                    <div key={receipt.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <div>
                          <span className="text-sm font-medium">{receipt.fileName}</span>
                          <div className="text-xs text-muted-foreground">
                            {receipt.receiptType.replace('_', ' ')} • {settlement.currency} ${receipt.amount.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(receipt.receiptDate, 'MMM dd, yyyy')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No receipt documents available</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4 mt-4">
          <div>
            <h4 className="font-medium mb-3">Settlement Activity Log</h4>
            {settlement.activityLog.length > 0 ? (
              <div className="space-y-2">
                {settlement.activityLog.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-2 p-3 border rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{activity.action.replace('_', ' ')}</div>
                      <div className="text-sm text-muted-foreground">{activity.description}</div>
                      {activity.amount && (
                        <div className="text-sm">Amount: {settlement.currency} ${activity.amount.toLocaleString()}</div>
                      )}
                      {activity.reference && (
                        <div className="text-xs font-mono">{activity.reference}</div>
                      )}
                      {activity.notes && (
                        <div className="text-sm text-muted-foreground mt-1">{activity.notes}</div>
                      )}
                      <div className="text-xs text-muted-foreground mt-2">
                        {format(activity.performedAt, 'MMM dd, yyyy HH:mm')} by {activity.performedBy}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No activity recorded</p>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <DialogFooter className="flex justify-between">
        <div className="flex space-x-2">
          {settlement.status === "pending" && (
            <Button onClick={onProcessPayment}>
              <Send className="mr-2 h-4 w-4" />
              Process Payment
            </Button>
          )}
          {settlement.status === "in_progress" && (
            <Button onClick={onCompleteSettlement}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Complete Settlement
            </Button>
          )}
        </div>
      </DialogFooter>
    </>
  )
}