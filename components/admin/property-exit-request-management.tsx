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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Progress } from "@/components/ui/progress"
import { Calendar, DollarSign, FileText, Users, Clock, CheckCircle, AlertTriangle, Download, Upload, Eye, MessageSquare, Building, TrendingUp, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import { 
  PropertyExitRequest, 
  ExitDocument, 
  ValuationReport, 
  LegalDocument,
  ExitComplianceCheck,
  LegalClearance,
  RegulatoryApproval
} from '@/lib/admin-types'

interface PropertyExitRequestManagementProps {
  requests: PropertyExitRequest[]
  onApprove: (requestId: string, approvalNotes: string) => void
  onReject: (requestId: string, reason: string) => void
  onRequestUpdate: (requestId: string, updates: Partial<PropertyExitRequest>) => void
}

export default function PropertyExitRequestManagement({
  requests,
  onApprove,
  onReject,
  onRequestUpdate
}: PropertyExitRequestManagementProps) {
  const [selectedRequest, setSelectedRequest] = useState<PropertyExitRequest | null>(null)
  const [rejectReason, setRejectReason] = useState("")
  const [approvalNotes, setApprovalNotes] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredRequests = requests.filter(request => 
    filterStatus === "all" || request.status === filterStatus
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted": return "secondary"
      case "under_review": return "default"
      case "approved": return "default"
      case "rejected": return "destructive"
      case "settlement_pending": return "default"
      case "completed": return "default"
      default: return "secondary"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted": return Clock
      case "under_review": return Eye
      case "approved": return CheckCircle
      case "rejected": return AlertTriangle
      case "settlement_pending": return Clock
      case "completed": return CheckCircle
      default: return Clock
    }
  }

  const getExitTypeColor = (exitType: string) => {
    switch (exitType) {
      case "sale": return "default"
      case "refinance": return "secondary"
      case "hold_completion": return "outline"
      case "liquidation": return "destructive"
      case "transfer": return "secondary"
      default: return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Property Exit Request Management</h2>
        <p className="text-muted-foreground">Review and approve developer exit submissions for accuracy and compliance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {requests.filter(r => r.status === "submitted" || r.status === "under_review").length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exit Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              AUD ${requests.reduce((sum, r) => sum + r.totalProjectValue, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Affected Investors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {requests.reduce((sum, r) => sum + r.totalInvestors, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Unique investors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Controls */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Requests</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="settlement_pending">Settlement Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Requests
        </Button>
      </div>

      {/* Requests List */}
      <Card>
        <CardHeader>
          <CardTitle>Property Exit Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRequests.map((request) => {
              const StatusIcon = getStatusIcon(request.status)
              const totalReturn = request.totalReturns > 0 ? ((request.totalReturns / request.totalInvestedCapital) * 100) : 0
              
              return (
                <div key={request.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{request.projectName}</h3>
                        <Badge variant={getStatusColor(request.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {request.status.replace('_', ' ')}
                        </Badge>
                        <Badge variant={getExitTypeColor(request.exitType)}>
                          {request.exitType.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Submitted by:</span>
                          <div>{request.developerName}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Project Value:</span>
                          <div className="font-medium">{request.currency} ${request.totalProjectValue.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Total Return:</span>
                          <div className="font-medium flex items-center">
                            {request.currency} ${request.totalReturns.toLocaleString()}
                            <span className="ml-1 text-green-600">({totalReturn.toFixed(1)}%)</span>
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Expected Date:</span>
                          <div>{format(request.expectedCompletionDate, 'MMM dd, yyyy')}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Final Distribution:</span>
                          <div className="font-medium">{request.currency} ${request.finalDistributionAmount.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Investors Affected:</span>
                          <div>{request.totalInvestors} investors</div>
                        </div>
                      </div>

                      <div className="text-sm">
                        <span className="text-muted-foreground">Exit Reason:</span>
                        <div className="mt-1">{request.exitReason}</div>
                      </div>

                      {/* Document Status Indicators */}
                      <div className="flex flex-wrap gap-2">
                        <Badge variant={request.exitDocuments.length > 0 ? "default" : "outline"}>
                          <FileText className="mr-1 h-3 w-3" />
                          {request.exitDocuments.length} Exit Docs
                        </Badge>
                        <Badge variant={request.valuationReports.length > 0 ? "default" : "outline"}>
                          <TrendingUp className="mr-1 h-3 w-3" />
                          {request.valuationReports.length} Valuations
                        </Badge>
                        <Badge variant={request.legalDocuments.length > 0 ? "default" : "outline"}>
                          <Building className="mr-1 h-3 w-3" />
                          {request.legalDocuments.length} Legal Docs
                        </Badge>
                        <Badge variant={request.financialStatements.length > 0 ? "default" : "outline"}>
                          <DollarSign className="mr-1 h-3 w-3" />
                          {request.financialStatements.length} Financial Statements
                        </Badge>
                      </div>

                      {request.submittedAt && (
                        <div className="text-xs text-muted-foreground">
                          Submitted {format(request.submittedAt, 'MMM dd, yyyy HH:mm')}
                          {request.reviewedAt && (
                            <span> • Reviewed {format(request.reviewedAt, 'MMM dd, yyyy HH:mm')}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedRequest(request)}>
                            <Eye className="mr-1 h-3 w-3" />
                            Review
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                          <ExitRequestReviewDialog 
                            request={request} 
                            onApprove={(notes) => {
                              onApprove(request.id, notes)
                              setSelectedRequest(null)
                            }}
                            onReject={(reason) => {
                              onReject(request.id, reason)
                              setSelectedRequest(null)
                            }}
                          />
                        </DialogContent>
                      </Dialog>

                      {request.status === "submitted" && (
                        <>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                Reject
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Reject Exit Request</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Please provide a reason for rejecting this exit request.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <Textarea
                                placeholder="Reason for rejection..."
                                value={rejectReason}
                                onChange={(e) => setRejectReason(e.target.value)}
                              />
                              <AlertDialogFooter>
                                <AlertDialogCancel onClick={() => setRejectReason("")}>
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => {
                                    onReject(request.id, rejectReason)
                                    setRejectReason("")
                                  }}
                                  disabled={!rejectReason.trim()}
                                >
                                  Reject Request
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>

                          <Button 
                            size="sm" 
                            onClick={() => {
                              const notes = prompt("Approval notes (optional):")
                              onApprove(request.id, notes || "")
                            }}
                          >
                            Approve
                          </Button>
                        </>
                      )}

                      {request.status === "approved" && (
                        <Button size="sm">
                          Manage Settlement
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredRequests.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Building className="mx-auto h-12 w-12 mb-4" />
                <p>No exit requests found</p>
                <p className="text-sm">Exit requests will appear here when submitted by developers</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ExitRequestReviewDialog({ 
  request, 
  onApprove, 
  onReject 
}: { 
  request: PropertyExitRequest
  onApprove: (notes: string) => void
  onReject: (reason: string) => void 
}) {
  const [rejectReason, setRejectReason] = useState("")
  const [approvalNotes, setApprovalNotes] = useState("")

  const totalReturn = request.totalReturns > 0 ? ((request.totalReturns / request.totalInvestedCapital) * 100) : 0

  return (
    <>
      <DialogHeader>
        <DialogTitle>Review Property Exit Request</DialogTitle>
        <DialogDescription>
          {request.projectName} • {request.exitType.replace('_', ' ')} • Submitted by {request.developerName}
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Exit Details</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Exit Type:</span>
                    <span>{request.exitType.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Exit Date:</span>
                    <span>{format(request.exitDate, 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expected Completion:</span>
                    <span>{format(request.expectedCompletionDate, 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Settlement Method:</span>
                    <span>{request.settlementMethod.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Exit Reason</Label>
                <div className="mt-2 p-3 bg-muted/20 rounded text-sm">
                  {request.exitReason}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Financial Summary</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Project Value:</span>
                    <span className="font-medium">{request.currency} ${request.totalProjectValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Invested Capital:</span>
                    <span>{request.currency} ${request.totalInvestedCapital.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Returns:</span>
                    <span className="font-medium text-green-600">
                      {request.currency} ${request.totalReturns.toLocaleString()} ({totalReturn.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Capital Gains:</span>
                    <span>{request.currency} ${request.capitalGains.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Distribution Details</Label>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Final Distribution:</span>
                    <span className="font-medium">{request.currency} ${request.finalDistributionAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Developer Repayment:</span>
                    <span>{request.currency} ${request.developerRepaymentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Investors:</span>
                    <span>{request.totalInvestors}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Exit Proceeds Breakdown</h4>
              <div className="space-y-2 text-sm">
                {request.grossSaleProceeds && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gross Sale Proceeds:</span>
                    <span className="font-medium">{request.currency} ${request.grossSaleProceeds.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Net Proceeds:</span>
                  <span className="font-medium">{request.currency} ${request.netProceeds.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Capital Gains:</span>
                  <span>{request.currency} ${request.capitalGains.toLocaleString()}</span>
                </div>
              </div>

              {request.salesCosts && request.salesCosts.length > 0 && (
                <div className="mt-4">
                  <h5 className="font-medium mb-2">Sales Costs</h5>
                  <div className="space-y-1 text-sm">
                    {request.salesCosts.map((cost, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-muted-foreground">{cost.description}:</span>
                        <span>{request.currency} ${cost.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Tax Liabilities</h4>
              {request.taxLiabilities.length > 0 ? (
                <div className="space-y-3">
                  {request.taxLiabilities.map((tax, index) => (
                    <div key={index} className="p-3 border rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{tax.description}</div>
                          <div className="text-sm text-muted-foreground">{tax.taxType.replace('_', ' ')}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{request.currency} ${tax.amount.toLocaleString()}</div>
                          <Badge variant={tax.status === "confirmed" ? "default" : "secondary"}>
                            {tax.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">Rate:</span> {tax.taxRate}% • 
                        <span className="text-muted-foreground ml-2">Due:</span> {format(tax.dueDate, 'MMM dd, yyyy')}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No tax liabilities specified</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h4 className="font-medium mb-3">Exit Documents</h4>
              {request.exitDocuments.length > 0 ? (
                <div className="space-y-2">
                  {request.exitDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <div>
                          <span className="text-sm font-medium">{doc.fileName}</span>
                          <div className="text-xs text-muted-foreground">{doc.documentType.replace('_', ' ')}</div>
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
                <p className="text-sm text-muted-foreground">No exit documents uploaded</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Valuation Reports</h4>
              {request.valuationReports.length > 0 ? (
                <div className="space-y-2">
                  {request.valuationReports.map((report) => (
                    <div key={report.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{report.valuationType.replace('_', ' ')}</div>
                          <div className="text-sm text-muted-foreground">
                            {report.valuationFirm} • {format(report.valuationDate, 'MMM dd, yyyy')}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{request.currency} ${report.valuationAmount.toLocaleString()}</div>
                          <Badge variant={report.isAcceptedByLender ? "default" : "outline"}>
                            {report.isAcceptedByLender ? "Accepted" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No valuation reports uploaded</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Legal Documents</h4>
              {request.legalDocuments.length > 0 ? (
                <div className="space-y-2">
                  {request.legalDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <div>
                          <span className="text-sm font-medium">{doc.fileName}</span>
                          <div className="text-xs text-muted-foreground">
                            {doc.documentType.replace('_', ' ')} • {doc.issuedBy}
                          </div>
                        </div>
                        <Badge variant={doc.legalReviewStatus === "approved" ? "default" : "secondary"}>
                          {doc.legalReviewStatus}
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
                <p className="text-sm text-muted-foreground">No legal documents uploaded</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h4 className="font-medium mb-3">Compliance Checks</h4>
              {request.complianceChecks.length > 0 ? (
                <div className="space-y-3">
                  {request.complianceChecks.map((check) => (
                    <div key={check.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{check.checkType.replace('_', ' ')}</div>
                          {check.notes && (
                            <div className="text-sm text-muted-foreground mt-1">{check.notes}</div>
                          )}
                        </div>
                        <Badge variant={check.status === "passed" ? "default" : 
                                      check.status === "failed" ? "destructive" : "secondary"}>
                          {check.status}
                        </Badge>
                      </div>
                      {check.checkedAt && (
                        <div className="text-xs text-muted-foreground mt-2">
                          Checked by {check.checkedBy} on {format(check.checkedAt, 'MMM dd, yyyy')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No compliance checks recorded</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Legal Clearances</h4>
              {request.legalClearances.length > 0 ? (
                <div className="space-y-3">
                  {request.legalClearances.map((clearance) => (
                    <div key={clearance.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{clearance.clearanceType.replace('_', ' ')}</div>
                          <div className="text-sm text-muted-foreground">{clearance.issuedBy}</div>
                        </div>
                        <Badge variant={clearance.status === "cleared" ? "default" : "secondary"}>
                          {clearance.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No legal clearances recorded</p>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-3">Regulatory Approvals</h4>
              {request.regulatoryApprovals.length > 0 ? (
                <div className="space-y-3">
                  {request.regulatoryApprovals.map((approval) => (
                    <div key={approval.id} className="p-3 border rounded">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{approval.approvalType.replace('_', ' ')}</div>
                          <div className="text-sm text-muted-foreground">{approval.approvalBody}</div>
                        </div>
                        <Badge variant={approval.status === "approved" ? "default" : "secondary"}>
                          {approval.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No regulatory approvals recorded</p>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4 mt-4">
          <div>
            <h4 className="font-medium mb-3">Request Activity Log</h4>
            {request.activityLog.length > 0 ? (
              <div className="space-y-2">
                {request.activityLog.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-2 p-2 border rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{activity.action.replace('_', ' ')}</div>
                      <div className="text-sm text-muted-foreground">{activity.description}</div>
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
          {request.status === "submitted" && (
            <>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline">Reject</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reject Exit Request</AlertDialogTitle>
                    <AlertDialogDescription>
                      Please provide a reason for rejecting this exit request.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <Textarea
                    placeholder="Reason for rejection..."
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                  />
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onReject(rejectReason)}>
                      Reject Request
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button>Approve Request</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Approve Exit Request</DialogTitle>
                    <DialogDescription>
                      Add any approval notes for this exit request.
                    </DialogDescription>
                  </DialogHeader>
                  <Textarea
                    placeholder="Approval notes (optional)..."
                    value={approvalNotes}
                    onChange={(e) => setApprovalNotes(e.target.value)}
                  />
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button onClick={() => onApprove(approvalNotes)}>
                      Approve Request
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          )}
        </div>
      </DialogFooter>
    </>
  )
}