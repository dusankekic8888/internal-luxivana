"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, DollarSign, TrendingUp, Users, FileText, CreditCard, AlertTriangle, CheckCircle, Clock, Building, PieChart } from 'lucide-react'
import { format } from 'date-fns'
import { 
  InvestmentReturn, 
  DistributionRequest, 
  PaymentSystemIntegration, 
  DistributionHistory, 
  FinancialReporting 
} from '@/lib/admin-types'

// Mock data for demonstration
const mockInvestmentReturns: InvestmentReturn[] = [
  {
    id: "ret_001",
    projectId: "proj_001",
    projectName: "Luxe Apartments Melbourne",
    developerId: "dev_001",
    developerName: "Premium Developments",
    returnType: "rental_income",
    returnPeriod: "monthly",
    periodStart: new Date('2024-01-01'),
    periodEnd: new Date('2024-01-31'),
    totalAmount: 750000,
    currency: "AUD",
    grossIncome: 800000,
    expenses: [],
    netIncome: 750000,
    investorDistributions: [],
    totalDistributed: 720000,
    feesDeducted: [],
    retainedAmount: 30000,
    status: "distributed",
    processedAt: new Date('2024-02-05'),
    distributionMethod: "bank_transfer",
    sourceDocuments: [],
    distributionRecords: [],
    taxDocuments: [],
    verifiedBy: "admin_001",
    verifiedAt: new Date('2024-02-03'),
    complianceChecks: [],
    auditTrail: [],
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-05'),
    metadata: {}
  }
]

const mockDistributionRequests: DistributionRequest[] = [
  {
    id: "req_001",
    projectId: "proj_001",
    projectName: "Luxe Apartments Melbourne",
    requestedBy: "dev_001",
    requestedByName: "Premium Developments",
    requestType: "rental_income",
    distributionPeriod: {
      start: new Date('2024-02-01'),
      end: new Date('2024-02-29'),
      description: "February 2024 Rental Income"
    },
    requestedAmount: 780000,
    currency: "AUD",
    sourceOfFunds: "Monthly rental collections",
    justification: "Regular monthly rental income distribution to investors",
    supportingDocuments: [],
    financialStatements: [],
    status: "submitted",
    submittedAt: new Date('2024-03-01'),
    affectedInvestors: ["inv_001", "inv_002", "inv_003"],
    stakeholderNotifications: [],
    investorCommunications: [],
    activityLog: [],
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-03-01'),
    metadata: {}
  }
]

const mockPaymentSystems: PaymentSystemIntegration[] = [
  {
    id: "pay_001",
    provider: "stripe",
    isActive: true,
    isDefault: true,
    supportedCurrencies: ["AUD", "USD", "EUR"],
    supportedCountries: ["AU", "US", "UK"],
    apiCredentials: {
      publicKey: "pk_test_***",
      webhookEndpoint: "https://luxivana.com/webhook/stripe",
      environment: "production"
    },
    transactionFees: [
      {
        feeType: "percentage",
        domesticRate: 1.75,
        internationalRate: 2.9,
        description: "Standard processing fee"
      }
    ],
    capabilities: {
      instantTransfer: true,
      scheduledPayments: true,
      internationalTransfers: true,
      multiCurrency: true,
      recurringPayments: true,
      bulkPayments: true
    },
    dailyLimit: 1000000,
    monthlyLimit: 10000000,
    perTransactionLimit: 100000,
    minimumAmount: 1,
    maximumAmount: 100000,
    status: "active",
    lastHealthCheck: new Date(),
    uptime: 99.9,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date(),
    configuredBy: "admin_001"
  }
]

export default function Phase6Management() {
  const [activeTab, setActiveTab] = useState("returns")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Phase 6: Ongoing Return Distributions</h1>
        <p className="text-muted-foreground">
          Manage rental income distributions, payment systems, and investor returns
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="returns">Investment Returns</TabsTrigger>
          <TabsTrigger value="requests">Distribution Requests</TabsTrigger>
          <TabsTrigger value="payments">Payment Systems</TabsTrigger>
          <TabsTrigger value="history">Distribution History</TabsTrigger>
          <TabsTrigger value="reporting">Financial Reporting</TabsTrigger>
        </TabsList>

        <TabsContent value="returns" className="space-y-4">
          <InvestmentReturnsTab returns={mockInvestmentReturns} />
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <DistributionRequestsTab requests={mockDistributionRequests} />
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <PaymentSystemsTab systems={mockPaymentSystems} />
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <DistributionHistoryTab />
        </TabsContent>

        <TabsContent value="reporting" className="space-y-4">
          <FinancialReportingTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function InvestmentReturnsTab({ returns }: { returns: InvestmentReturn[] }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Investment Returns</h2>
          <p className="text-muted-foreground">Manage rental income and return distributions</p>
        </div>
        <Button>
          <DollarSign className="mr-2 h-4 w-4" />
          Process New Return
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Distributions</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $8.2M</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Returns</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              Processing this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investors Paid</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              Across all properties
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Return Rate</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.5%</div>
            <p className="text-xs text-muted-foreground">
              Annual yield
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Returns List */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Investment Returns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {returns.map((returnItem) => (
              <div key={returnItem.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{returnItem.projectName}</h3>
                    <Badge variant={returnItem.status === "distributed" ? "default" : 
                                  returnItem.status === "processing" ? "secondary" : "destructive"}>
                      {returnItem.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {returnItem.returnType.replace('_', ' ')} • {format(returnItem.periodStart, 'MMM yyyy')}
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Total: {returnItem.currency} ${returnItem.totalAmount.toLocaleString()}</span>
                    <span>Distributed: {returnItem.currency} ${returnItem.totalDistributed.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">View Details</Button>
                  <Button size="sm">Manage</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DistributionRequestsTab({ requests }: { requests: DistributionRequest[] }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Distribution Requests</h2>
          <p className="text-muted-foreground">Review and approve distribution requests from developers</p>
        </div>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          Request History
        </Button>
      </div>

      {/* Request Status Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $2.1M</div>
            <p className="text-xs text-muted-foreground">
              Pending approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Requests List */}
      <Card>
        <CardHeader>
          <CardTitle>Distribution Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{request.projectName}</h3>
                    <Badge variant={request.status === "submitted" ? "secondary" : 
                                  request.status === "approved" ? "default" : "destructive"}>
                      {request.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Requested by {request.requestedByName} • {request.requestType.replace('_', ' ')}
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Amount: {request.currency} ${request.requestedAmount.toLocaleString()}</span>
                    <span>Period: {format(request.distributionPeriod.start, 'MMM dd')} - {format(request.distributionPeriod.end, 'MMM dd, yyyy')}</span>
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
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function PaymentSystemsTab({ systems }: { systems: PaymentSystemIntegration[] }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Payment Systems</h2>
          <p className="text-muted-foreground">Configure and monitor payment gateway integrations</p>
        </div>
        <Button>
          <CreditCard className="mr-2 h-4 w-4" />
          Add Payment Method
        </Button>
      </div>

      {/* Payment System Status */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Systems</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Payment gateways
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.9%</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transaction Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.75%</div>
            <p className="text-xs text-muted-foreground">
              Average processing fee
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Systems List */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Gateway Integrations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {systems.map((system) => (
              <div key={system.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold capitalize">{system.provider}</h3>
                    <Badge variant={system.isDefault ? "default" : "secondary"}>
                      {system.isDefault ? "Default" : "Active"}
                    </Badge>
                    <Badge variant={system.status === "active" ? "default" : "destructive"}>
                      {system.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Supports: {system.supportedCurrencies.join(', ')} • Uptime: {system.uptime}%
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Daily Limit: ${system.dailyLimit?.toLocaleString()}</span>
                    <span>Per Transaction: ${system.perTransactionLimit?.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">Configure</Button>
                  <Button variant="outline" size="sm">Test</Button>
                  <Button size="sm">Manage</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DistributionHistoryTab() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Distribution History</h2>
          <p className="text-muted-foreground">Track historical distribution performance and investor returns</p>
        </div>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Historical Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Distributed</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD $45.2M</div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.7%</div>
            <p className="text-xs text-muted-foreground">
              Annualized
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Distribution Periods</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">
              Completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consistency Score</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">
              On-time distributions
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Distribution History Analysis</CardTitle>
          <CardDescription>Detailed breakdown of historical distributions and performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Building className="mx-auto h-12 w-12 mb-4" />
            <p>Distribution history analytics will be displayed here</p>
            <p className="text-sm">Including charts, trends, and detailed breakdowns</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FinancialReportingTab() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Financial Reporting</h2>
          <p className="text-muted-foreground">Generate and manage financial reports for distributions and performance</p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle>Report Generator</CardTitle>
          <CardDescription>Create custom financial reports for distributions and performance analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="report-type">Report Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly Distribution Report</SelectItem>
                  <SelectItem value="quarterly">Quarterly Performance Report</SelectItem>
                  <SelectItem value="annual">Annual Financial Summary</SelectItem>
                  <SelectItem value="custom">Custom Report</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time-period">Time Period</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current-month">Current Month</SelectItem>
                  <SelectItem value="last-month">Last Month</SelectItem>
                  <SelectItem value="current-quarter">Current Quarter</SelectItem>
                  <SelectItem value="last-quarter">Last Quarter</SelectItem>
                  <SelectItem value="ytd">Year to Date</SelectItem>
                  <SelectItem value="custom-range">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projects">Projects (Optional)</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All projects or select specific" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="luxe-melbourne">Luxe Apartments Melbourne</SelectItem>
                <SelectItem value="premium-sydney">Premium Towers Sydney</SelectItem>
                <SelectItem value="coastal-brisbane">Coastal Views Brisbane</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex space-x-2">
            <Button className="flex-1">Generate Report</Button>
            <Button variant="outline">Schedule Report</Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "February 2024 Distribution Report", date: "2024-03-01", type: "Monthly", status: "Ready" },
              { name: "Q1 2024 Performance Summary", date: "2024-02-28", type: "Quarterly", status: "Generating" },
              { name: "January 2024 Tax Summary", date: "2024-02-15", type: "Tax", status: "Ready" }
            ].map((report, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {report.type} • Generated {format(new Date(report.date), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={report.status === "Ready" ? "default" : "secondary"}>
                    {report.status}
                  </Badge>
                  {report.status === "Ready" && (
                    <Button variant="outline" size="sm">Download</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}