"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Calendar, DollarSign, TrendingUp, Users, FileText, Building, CheckCircle, Clock, AlertTriangle, ExternalLink, ArrowUpRight } from 'lucide-react'
import { format } from 'date-fns'
import { 
  PropertyExitRequest, 
  ExitReportingStatement, 
  ExitSettlement, 
  FinancialHistoryRecord 
} from '@/lib/admin-types'

// Mock data for demonstration
const mockExitRequests: PropertyExitRequest[] = [
  {
    id: "exit_001",
    projectId: "proj_001",
    projectName: "Luxe Apartments Melbourne",
    developerId: "dev_001",
    developerName: "Premium Developments",
    exitType: "sale",
    exitDate: new Date('2025-12-15'),
    expectedCompletionDate: new Date('2025-12-30'),
    exitReason: "Project completion and successful sale to institutional buyer",
    totalProjectValue: 15500000,
    totalInvestedCapital: 12000000,
    totalReturns: 3500000,
    finalDistributionAmount: 3200000,
    developerRepaymentAmount: 300000,
    currency: "AUD",
    netProceeds: 14800000,
    capitalGains: 2800000,
    taxLiabilities: [],
    totalInvestors: 89,
    affectedInvestors: [],
    investorExitSummary: [],
    exitDocuments: [],
    valuationReports: [],
    legalDocuments: [],
    financialStatements: [],
    status: "submitted",
    submittedAt: new Date('2025-09-25'),
    settlementMethod: "bank_transfer",
    finalRepaymentCompleted: false,
    finalDistributionCompleted: false,
    complianceChecks: [],
    legalClearances: [],
    regulatoryApprovals: [],
    stakeholderNotifications: [],
    investorCommunications: [],
    activityLog: [],
    createdAt: new Date('2025-09-20'),
    updatedAt: new Date('2025-09-25'),
    metadata: {}
  }
]

const mockExitReports: ExitReportingStatement[] = [
  {
    id: "rep_exit_001",
    exitRequestId: "exit_001",
    projectId: "proj_001",
    projectName: "Luxe Apartments Melbourne",
    reportType: "exit_summary",
    reportPeriod: {
      start: new Date('2023-02-01'),
      end: new Date('2025-09-30')
    },
    generatedAt: new Date('2025-09-28'),
    generatedBy: "admin_001",
    totalProjectValue: 15500000,
    totalInvested: 12000000,
    totalReturned: 3500000,
    totalReturn: 29.2,
    irr: 12.5,
    holdingPeriod: 942,
    finalDistributionAmount: 3200000,
    totalInvestors: 89,
    averageDistribution: 35955,
    distributionMethod: "bank_transfer",
    distributionDate: new Date('2025-12-30'),
    annualizedReturn: 12.5,
    totalReturnPercentage: 29.2,
    distributionYield: 8.3,
    capitalAppreciation: 20.9,
    totalCapitalGains: 2800000,
    totalTaxWithheld: 420000,
    taxEfficiencyRatio: 85,
    projectStartDate: new Date('2023-02-01'),
    projectCompletionDate: new Date('2025-09-30'),
    totalProjectDuration: 942,
    majorMilestones: [],
    investorSummaries: [],
    reportDocument: "/reports/exit_summary_proj_001.pdf",
    supportingDocuments: [],
    distributedTo: [],
    metadata: {}
  }
]

export default function Phase7Management() {
  const [activeTab, setActiveTab] = useState("requests")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Phase 7: End of Investment - Developer Exit</h1>
        <p className="text-muted-foreground">
          Manage property exits, final distributions, and investment closure
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="requests">Exit Requests</TabsTrigger>
          <TabsTrigger value="reports">Exit Reports</TabsTrigger>
          <TabsTrigger value="settlements">Settlements</TabsTrigger>
          <TabsTrigger value="history">Financial History</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-4">
          <ExitRequestsTab requests={mockExitRequests} />
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <ExitReportsTab reports={mockExitReports} />
        </TabsContent>

        <TabsContent value="settlements" className="space-y-4">
          <SettlementsTab />
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <FinancialHistoryTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ExitRequestsTab({ requests }: { requests: PropertyExitRequest[] }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Property Exit Requests</h2>
          <p className="text-muted-foreground">Review and approve developer exit submissions</p>
        </div>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          Request History
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exit Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $45.2M</div>
            <p className="text-xs text-muted-foreground">
              Across all exits
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investors Affected</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">267</div>
            <p className="text-xs text-muted-foreground">
              Across 3 projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28.5%</div>
            <p className="text-xs text-muted-foreground">
              Total return
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Exit Requests List */}
      <Card>
        <CardHeader>
          <CardTitle>Property Exit Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{request.projectName}</h3>
                    <Badge variant={request.status === "submitted" ? "secondary" : 
                                  request.status === "approved" ? "default" : 
                                  request.status === "completed" ? "default" : "destructive"}>
                      {request.status.replace('_', ' ')}
                    </Badge>
                    <Badge variant="outline">{request.exitType}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Submitted by {request.developerName} • Expected completion: {format(request.expectedCompletionDate, 'MMM dd, yyyy')}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Project Value:</span>
                      <div>{request.currency} ${request.totalProjectValue.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Total Return:</span>
                      <div>{request.currency} ${request.totalReturns.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Final Distribution:</span>
                      <div>{request.currency} ${request.finalDistributionAmount.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Investors:</span>
                      <div>{request.totalInvestors} affected</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Exit Reason:</span> {request.exitReason}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">Review</Button>
                  {request.status === "submitted" && (
                    <>
                      <Button variant="outline" size="sm">Reject</Button>
                      <Button size="sm">Approve</Button>
                    </>
                  )}
                  {request.status === "approved" && (
                    <Button size="sm">Manage Settlement</Button>
                  )}
                </div>
              </div>
            ))}

            {requests.length === 0 && (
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

function ExitReportsTab({ reports }: { reports: ExitReportingStatement[] }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Exit Reports & Statements</h2>
          <p className="text-muted-foreground">Final reports and distribution statements for closed investments</p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Report Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Distributed</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $8.7M</div>
            <p className="text-xs text-muted-foreground">
              Final distributions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average IRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {reports.length > 0 ? reports[0].irr.toFixed(1) : '0'}%
            </div>
            <p className="text-xs text-muted-foreground">
              Internal rate of return
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Holding Period</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {reports.length > 0 ? Math.round(reports[0].holdingPeriod / 365 * 10) / 10 : '0'} years
            </div>
            <p className="text-xs text-muted-foreground">
              Average hold period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Generated</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground">
              Exit statements
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Exit Reports & Statements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{report.projectName}</h3>
                      <Badge variant="outline">
                        {report.reportType.replace('_', ' ')}
                      </Badge>
                      {report.approvedAt ? (
                        <Badge variant="default">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Approved
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <Clock className="mr-1 h-3 w-3" />
                          Pending
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total Return:</span>
                        <div className="font-medium">{report.totalReturn.toFixed(1)}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">IRR:</span>
                        <div className="font-medium">{report.irr.toFixed(1)}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Final Distribution:</span>
                        <div className="font-medium">AUD ${report.finalDistributionAmount.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Investors:</span>
                        <div className="font-medium">{report.totalInvestors}</div>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Project period: {format(report.projectStartDate, 'MMM dd, yyyy')} - {format(report.projectCompletionDate, 'MMM dd, yyyy')} 
                      ({Math.round(report.totalProjectDuration / 365 * 10) / 10} years)
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Generated by {report.generatedBy} on {format(report.generatedAt, 'MMM dd, yyyy HH:mm')}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      <FileText className="mr-1 h-3 w-3" />
                      View Report
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-1 h-3 w-3" />
                      Download
                    </Button>
                    <Button size="sm">Distribute</Button>
                  </div>
                </div>
              </div>
            ))}

            {reports.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4" />
                <p>No exit reports generated yet</p>
                <p className="text-sm">Reports will appear here when exits are processed</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SettlementsTab() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Settlement Management</h2>
          <p className="text-muted-foreground">Manage final settlements and repayments</p>
        </div>
        <Button>
          <DollarSign className="mr-2 h-4 w-4" />
          Initiate Settlement
        </Button>
      </div>

      {/* Settlement Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Settlements</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Awaiting processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Settlement Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $3.2M</div>
            <p className="text-xs text-muted-foreground">
              Total pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed This Month</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Settlements completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.2%</div>
            <p className="text-xs text-muted-foreground">
              Settlement success
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Settlement Pipeline</CardTitle>
          <CardDescription>Track settlement progress and manage final distributions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Sample settlement items */}
            {[
              {
                project: "Luxe Apartments Melbourne",
                amount: 3200000,
                status: "pending",
                dueDate: "2025-12-30",
                investors: 89,
                type: "Final Distribution"
              },
              {
                project: "Premium Towers Sydney",
                amount: 2800000,
                status: "processing",
                dueDate: "2025-11-15",
                investors: 67,
                type: "Exit Settlement"
              }
            ].map((settlement, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{settlement.project}</h3>
                    <Badge variant={settlement.status === "pending" ? "secondary" : 
                                  settlement.status === "processing" ? "default" : "default"}>
                      {settlement.status}
                    </Badge>
                    <Badge variant="outline">{settlement.type}</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Amount:</span> AUD ${settlement.amount.toLocaleString()}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due Date:</span> {settlement.dueDate}
                    </div>
                    <div>
                      <span className="text-muted-foreground">Investors:</span> {settlement.investors}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button size="sm">Process</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FinancialHistoryTab() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Financial History & Records</h2>
          <p className="text-muted-foreground">Complete financial transaction history for transparency</p>
        </div>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          Export History
        </Button>
      </div>

      {/* Financial Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">
              Across all projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $127M</div>
            <p className="text-xs text-muted-foreground">
              Transaction volume
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Exits</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Successful exits
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Exit Return</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.7%</div>
            <p className="text-xs text-muted-foreground">
              Total return
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Comprehensive record of all financial transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Table headers */}
            <div className="grid grid-cols-6 gap-4 text-sm font-medium border-b pb-2">
              <div>Date</div>
              <div>Project</div>
              <div>Type</div>
              <div>Amount</div>
              <div>Category</div>
              <div>Status</div>
            </div>

            {/* Sample transaction records */}
            {[
              {
                date: "2025-09-28",
                project: "Luxe Apartments Melbourne",
                type: "Exit Settlement",
                amount: 3200000,
                category: "Final Distribution",
                status: "Completed"
              },
              {
                date: "2025-09-25",
                project: "Premium Towers Sydney",
                type: "Distribution",
                amount: 450000,
                category: "Rental Income",
                status: "Completed"
              },
              {
                date: "2025-09-20",
                project: "Coastal Views Brisbane",
                type: "Milestone Payment",
                amount: 800000,
                category: "Construction",
                status: "Completed"
              }
            ].map((transaction, index) => (
              <div key={index} className="grid grid-cols-6 gap-4 text-sm py-2 border-b">
                <div>{transaction.date}</div>
                <div>{transaction.project}</div>
                <div>{transaction.type}</div>
                <div>AUD ${transaction.amount.toLocaleString()}</div>
                <div>{transaction.category}</div>
                <div>
                  <Badge variant="default">{transaction.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}