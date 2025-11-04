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
import { Calendar, DollarSign, FileText, Users, Clock, CheckCircle, AlertTriangle, Download, Upload, Eye, MessageSquare, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import { 
  DistributionRequest, 
  RequestDocument, 
  FinancialStatementSummary, 
  RequestActivity 
} from '@/lib/admin-types'

interface DistributionRequestManagementProps {
  requests: DistributionRequest[]
  onApprove: (requestId: string) => void
  onReject: (requestId: string, reason: string) => void
  onRequestUpdate: (requestId: string, updates: Partial<DistributionRequest>) => void
}

export default function DistributionRequestManagement({
  requests,
  onApprove,
  onReject,
  onRequestUpdate
}: DistributionRequestManagementProps) {
  const [selectedRequest, setSelectedRequest] = useState<DistributionRequest | null>(null)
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
      case "processing": return "default"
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
      case "processing": return Clock
      case "completed": return CheckCircle
      default: return Clock
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Distribution Request Management</h2>
        <p className="text-muted-foreground">Review, approve, and manage distribution requests from developers</p>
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
            <CardTitle className="text-sm font-medium">Total Requested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              AUD ${requests.reduce((sum, r) => sum + r.requestedAmount, 0).toLocaleString()}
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
              {Array.from(new Set(requests.flatMap(r => r.affectedInvestors))).length}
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
            <div className="text-2xl font-bold">92%</div>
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
              <SelectItem value="processing">Processing</SelectItem>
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
          <CardTitle>Distribution Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRequests.map((request) => {
              const StatusIcon = getStatusIcon(request.status)
              return (
                <div key={request.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{request.projectName}</h3>
                        <Badge variant={getStatusColor(request.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {request.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Requested by:</span> {request.requestedByName}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Type:</span> {request.requestType.replace('_', ' ')}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Amount:</span> {request.currency} ${request.requestedAmount.toLocaleString()}
                        </div>
                        <div>
                          <span className="text-muted-foreground">Period:</span> {format(request.distributionPeriod.start, 'MMM dd')} - {format(request.distributionPeriod.end, 'MMM dd, yyyy')}
                        </div>
                      </div>

                      <div className="text-sm">
                        <span className="text-muted-foreground">Justification:</span> {request.justification}
                      </div>

                      {request.submittedAt && (
                        <div className="text-xs text-muted-foreground">
                          Submitted {format(request.submittedAt, 'MMM dd, yyyy HH:mm')}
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
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <RequestReviewDialog 
                            request={request} 
                            onApprove={() => {
                              onApprove(request.id)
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
                                <AlertDialogTitle>Reject Distribution Request</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Please provide a reason for rejecting this distribution request.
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
                            onClick={() => onApprove(request.id)}
                          >
                            Approve
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}

            {filteredRequests.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4" />
                <p>No distribution requests found</p>
                <p className="text-sm">Requests will appear here when submitted by developers</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function RequestReviewDialog({ 
  request, 
  onApprove, 
  onReject 
}: { 
  request: DistributionRequest
  onApprove: () => void
  onReject: (reason: string) => void 
}) {
  const [rejectReason, setRejectReason] = useState("")
  const [approvalNotes, setApprovalNotes] = useState("")

  return (
    <>
      <DialogHeader>
        <DialogTitle>Review Distribution Request</DialogTitle>
        <DialogDescription>
          {request.projectName} • Requested by {request.requestedByName}
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="details" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="details">Request Details</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="financial">Financial Info</TabsTrigger>
          <TabsTrigger value="activity">Activity Log</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Request Type</Label>
              <div className="text-sm">{request.requestType.replace('_', ' ')}</div>
            </div>
            <div className="space-y-2">
              <Label>Requested Amount</Label>
              <div className="text-sm font-medium">{request.currency} ${request.requestedAmount.toLocaleString()}</div>
            </div>
            <div className="space-y-2">
              <Label>Distribution Period</Label>
              <div className="text-sm">
                {format(request.distributionPeriod.start, 'MMM dd, yyyy')} - {format(request.distributionPeriod.end, 'MMM dd, yyyy')}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Affected Investors</Label>
              <div className="text-sm">{request.affectedInvestors.length} investors</div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Source of Funds</Label>
            <div className="text-sm">{request.sourceOfFunds}</div>
          </div>

          <div className="space-y-2">
            <Label>Justification</Label>
            <div className="text-sm">{request.justification}</div>
          </div>

          {request.distributionPeriod.description && (
            <div className="space-y-2">
              <Label>Period Description</Label>
              <div className="text-sm">{request.distributionPeriod.description}</div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4 mt-4">
          <div className="space-y-3">
            <h4 className="font-medium">Supporting Documents</h4>
            {request.supportingDocuments.length > 0 ? (
              <div className="space-y-2">
                {request.supportingDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">{doc.fileName}</span>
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
              <p className="text-sm text-muted-foreground">No documents attached</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4 mt-4">
          <div className="space-y-3">
            <h4 className="font-medium">Financial Statements</h4>
            {request.financialStatements.length > 0 ? (
              <div className="space-y-3">
                {request.financialStatements.map((statement) => (
                  <div key={statement.id} className="p-3 border rounded">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Period:</span> {format(statement.statementPeriod.start, 'MMM yyyy')} - {format(statement.statementPeriod.end, 'MMM yyyy')}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Gross Income:</span> ${statement.grossIncome.toLocaleString()}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Total Expenses:</span> ${statement.totalExpenses.toLocaleString()}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Net Income:</span> ${statement.netIncome.toLocaleString()}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Occupancy Rate:</span> {statement.occupancyRate}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No financial statements provided</p>
            )}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4 mt-4">
          <div className="space-y-3">
            <h4 className="font-medium">Request Activity</h4>
            {request.activityLog.length > 0 ? (
              <div className="space-y-2">
                {request.activityLog.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-2 p-2 border rounded">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{activity.action.replace('_', ' ')}</div>
                      <div className="text-sm text-muted-foreground">{activity.description}</div>
                      <div className="text-xs text-muted-foreground">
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
                    <AlertDialogTitle>Reject Request</AlertDialogTitle>
                    <AlertDialogDescription>
                      Please provide a reason for rejecting this request.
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

              <Button onClick={onApprove}>
                Approve Request
              </Button>
            </>
          )}
        </div>
      </DialogFooter>
    </>
  )
}