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
import { Calendar, DollarSign, FileText, Download, TrendingUp, Building, PieChart, BarChart3, Plus, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns'
import { 
  FinancialReporting, 
  ExpenseCategory, 
  ExpenseItem, 
  InvestorReturn, 
  PortfolioMetrics 
} from '@/lib/admin-types'

interface FinancialReportingDashboardProps {
  reports: FinancialReporting[]
  onGenerateReport: (reportConfig: ReportConfig) => void
  onScheduleReport: (reportConfig: ReportConfig, schedule: ReportSchedule) => void
}

interface ReportConfig {
  reportType: "monthly" | "quarterly" | "annual" | "custom"
  projectIds: string[]
  startDate: Date
  endDate: Date
  includeDistributions: boolean
  includePerformance: boolean
  includeTaxInfo: boolean
  includeExpenseBreakdown: boolean
}

interface ReportSchedule {
  frequency: "monthly" | "quarterly" | "annual"
  dayOfMonth: number
  recipients: string[]
  isActive: boolean
}

const mockReports: FinancialReporting[] = [
  {
    id: "rep_001",
    projectId: "proj_001",
    reportType: "monthly",
    reportPeriod: {
      start: new Date('2024-01-01'),
      end: new Date('2024-01-31')
    },
    totalIncome: 850000,
    totalExpenses: 120000,
    netIncome: 730000,
    cashFlow: 680000,
    totalDistributed: 650000,
    numberOfInvestors: 89,
    averageDistribution: 7303,
    distributionYield: 6.8,
    occupancyRate: 95,
    rentRoll: 820000,
    propertyValue: 12500000,
    propertyAppreciation: 2.3,
    expenseCategories: [
      { category: "Property Management", amount: 45000, percentage: 37.5, budgetVariance: -2.3 },
      { category: "Maintenance", amount: 32000, percentage: 26.7, budgetVariance: 1.2 },
      { category: "Insurance", amount: 18000, percentage: 15, budgetVariance: 0 },
      { category: "Taxes", amount: 15000, percentage: 12.5, budgetVariance: -0.8 },
      { category: "Utilities", amount: 10000, percentage: 8.3, budgetVariance: 0.5 }
    ],
    majorExpenses: [
      { description: "HVAC System Maintenance", amount: 15000, category: "Maintenance", vendor: "TechCool HVAC", isRecurring: false },
      { description: "Property Management Fee", amount: 12000, category: "Property Management", vendor: "Elite Property Group", isRecurring: true },
      { description: "Building Insurance Premium", amount: 9000, category: "Insurance", vendor: "Premium Insurance Co", isRecurring: true }
    ],
    investorReturns: [
      { investorId: "inv_001", investorName: "John Smith", distributionAmount: 12500, returnPercentage: 8.2, cumulativeReturn: 24.5, annualizedReturn: 8.7 },
      { investorId: "inv_002", investorName: "Sarah Johnson", distributionAmount: 8750, returnPercentage: 7.9, cumulativeReturn: 22.1, annualizedReturn: 8.4 }
    ],
    portfolioPerformance: {
      totalPortfolioValue: 12500000,
      totalInvested: 10200000,
      unrealizedGains: 1800000,
      realizedGains: 500000,
      totalReturn: 22.5,
      irr: 8.5,
      distributionYield: 6.8
    },
    taxLiabilities: [
      { taxType: "Property Tax", amount: 15000, dueDate: new Date('2024-03-31'), status: "pending" },
      { taxType: "GST", amount: 8500, dueDate: new Date('2024-02-28'), status: "paid" }
    ],
    complianceStatus: [
      { requirement: "ASIC Reporting", status: "compliant", dueDate: new Date('2024-03-31'), notes: "Filed on time" },
      { requirement: "APRA Compliance", status: "compliant" }
    ],
    reportDocument: "/reports/monthly_jan_2024.pdf",
    supportingDocuments: ["/docs/bank_statements_jan.pdf", "/docs/expense_receipts_jan.pdf"],
    generatedBy: "admin_001",
    generatedAt: new Date('2024-02-05'),
    metadata: {}
  }
]

export default function FinancialReportingDashboard({
  reports = mockReports,
  onGenerateReport,
  onScheduleReport
}: FinancialReportingDashboardProps) {
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [selectedReport, setSelectedReport] = useState<FinancialReporting | null>(null)
  const [reportConfig, setReportConfig] = useState<Partial<ReportConfig>>({
    reportType: "monthly",
    projectIds: [],
    includeDistributions: true,
    includePerformance: true,
    includeTaxInfo: true,
    includeExpenseBreakdown: true
  })

  const totalPortfolioValue = reports.reduce((sum, report) => sum + report.portfolioPerformance.totalPortfolioValue, 0)
  const totalIncome = reports.reduce((sum, report) => sum + report.totalIncome, 0)
  const totalDistributed = reports.reduce((sum, report) => sum + report.totalDistributed, 0)
  const averageYield = reports.reduce((sum, report) => sum + report.distributionYield, 0) / reports.length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Financial Reporting Dashboard</h2>
        <p className="text-muted-foreground">Generate and manage comprehensive financial reports for distributions and performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${(totalPortfolioValue / reports.length).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Average per project</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${totalIncome.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Last reporting period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Distributions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${totalDistributed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total distributed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Yield</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageYield.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Distribution yield</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex justify-between items-center">
        <div className="space-x-2">
          <Dialog open={isGeneratingReport} onOpenChange={setIsGeneratingReport}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <ReportGeneratorDialog
                config={reportConfig}
                onConfigChange={setReportConfig}
                onGenerate={(config) => {
                  onGenerateReport(config as ReportConfig)
                  setIsGeneratingReport(false)
                }}
                onSchedule={(config, schedule) => {
                  onScheduleReport(config as ReportConfig, schedule)
                  setIsGeneratingReport(false)
                }}
              />
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Reports
          </Button>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export All
        </Button>
      </div>

      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="reports">Recent Reports</TabsTrigger>
          <TabsTrigger value="performance">Performance Summary</TabsTrigger>
          <TabsTrigger value="expenses">Expense Analysis</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Financial Reports</CardTitle>
              <CardDescription>Generated reports for distribution and performance analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">
                            {report.reportType.charAt(0).toUpperCase() + report.reportType.slice(1)} Report
                          </h3>
                          <Badge variant="outline">
                            {format(report.reportPeriod.start, 'MMM yyyy')}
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
                            <span className="text-muted-foreground">Total Income:</span>
                            <div>AUD ${report.totalIncome.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Net Income:</span>
                            <div>AUD ${report.netIncome.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Distributed:</span>
                            <div>AUD ${report.totalDistributed.toLocaleString()}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Yield:</span>
                            <div>{report.distributionYield}%</div>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          Generated by {report.generatedBy} on {format(report.generatedAt, 'MMM dd, yyyy HH:mm')}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          <FileText className="mr-1 h-3 w-3" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="mr-1 h-3 w-3" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                {reports.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="mx-auto h-12 w-12 mb-4" />
                    <p>No financial reports generated yet</p>
                    <p className="text-sm">Generate your first report to track performance and distributions</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Performance</CardTitle>
              </CardHeader>
              <CardContent>
                {reports.length > 0 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total Return:</span>
                        <div className="text-xl font-bold">{reports[0].portfolioPerformance.totalReturn}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">IRR:</span>
                        <div className="text-xl font-bold">{reports[0].portfolioPerformance.irr}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Unrealized Gains:</span>
                        <div>AUD ${reports[0].portfolioPerformance.unrealizedGains.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Realized Gains:</span>
                        <div>AUD ${reports[0].portfolioPerformance.realizedGains.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribution Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reports.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Yield:</span>
                        <div className="text-xl font-bold">{reports[0].distributionYield}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Investors:</span>
                        <div className="text-xl font-bold">{reports[0].numberOfInvestors}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Avg Distribution:</span>
                        <div>AUD ${reports[0].averageDistribution.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Occupancy:</span>
                        <div>{reports[0].occupancyRate}%</div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Top Performing Investors</CardTitle>
            </CardHeader>
            <CardContent>
              {reports.length > 0 && reports[0].investorReturns.length > 0 && (
                <div className="space-y-3">
                  {reports[0].investorReturns.slice(0, 5).map((investor) => (
                    <div key={investor.investorId} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <div className="font-medium">{investor.investorName}</div>
                        <div className="text-sm text-muted-foreground">
                          AUD ${investor.distributionAmount.toLocaleString()} • {investor.returnPercentage}% return
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{investor.annualizedReturn}%</div>
                        <div className="text-sm text-muted-foreground">Annualized</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Expense Breakdown</CardTitle>
              <CardDescription>Analysis of operational expenses and budget performance</CardDescription>
            </CardHeader>
            <CardContent>
              {reports.length > 0 && reports[0].expenseCategories.length > 0 && (
                <div className="space-y-4">
                  {reports[0].expenseCategories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{category.category}</span>
                        <div className="text-sm text-muted-foreground">
                          AUD ${category.amount.toLocaleString()} • 
                          <span className={category.budgetVariance >= 0 ? "text-green-600" : "text-red-600"}>
                            {category.budgetVariance >= 0 ? '+' : ''}{category.budgetVariance}%
                          </span>
                        </div>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Major Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              {reports.length > 0 && reports[0].majorExpenses.length > 0 && (
                <div className="space-y-3">
                  {reports[0].majorExpenses.map((expense, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex-1">
                        <div className="font-medium">{expense.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {expense.vendor} • {expense.category}
                          {expense.isRecurring && (
                            <Badge variant="outline" className="ml-2">Recurring</Badge>
                          )}
                        </div>
                      </div>
                      <div className="font-medium">
                        AUD ${expense.amount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Predefined report templates for different scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    name: "Monthly Distribution Report",
                    description: "Comprehensive monthly report including distributions, performance, and expenses",
                    frequency: "Monthly",
                    lastUsed: "2024-02-01"
                  },
                  {
                    name: "Quarterly Performance Summary",
                    description: "Quarterly performance analysis with investor returns and portfolio metrics",
                    frequency: "Quarterly",
                    lastUsed: "2024-01-01"
                  },
                  {
                    name: "Annual Tax Report",
                    description: "Annual report focused on tax implications and compliance documentation",
                    frequency: "Annual",
                    lastUsed: "2023-12-31"
                  },
                  {
                    name: "Investor Communication Report",
                    description: "Investor-focused report with simplified metrics and performance highlights",
                    frequency: "Monthly",
                    lastUsed: "2024-02-01"
                  }
                ].map((template, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold">{template.name}</h3>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Frequency: {template.frequency}</span>
                        <span className="text-muted-foreground">Last used: {format(new Date(template.lastUsed), 'MMM dd, yyyy')}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">Use Template</Button>
                        <Button variant="outline" size="sm">Edit</Button>
                      </div>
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

function ReportGeneratorDialog({
  config,
  onConfigChange,
  onGenerate,
  onSchedule
}: {
  config: Partial<ReportConfig>
  onConfigChange: (config: Partial<ReportConfig>) => void
  onGenerate: (config: Partial<ReportConfig>) => void
  onSchedule: (config: Partial<ReportConfig>, schedule: ReportSchedule) => void
}) {
  const [isScheduling, setIsScheduling] = useState(false)
  const [schedule, setSchedule] = useState<Partial<ReportSchedule>>({
    frequency: "monthly",
    dayOfMonth: 1,
    recipients: [],
    isActive: true
  })

  return (
    <>
      <DialogHeader>
        <DialogTitle>Generate Financial Report</DialogTitle>
        <DialogDescription>
          Configure your financial report parameters and options
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Report Type</Label>
            <Select 
              value={config.reportType} 
              onValueChange={(value) => onConfigChange({...config, reportType: value as any})}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly Report</SelectItem>
                <SelectItem value="quarterly">Quarterly Report</SelectItem>
                <SelectItem value="annual">Annual Report</SelectItem>
                <SelectItem value="custom">Custom Period</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Projects</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select projects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="proj_001">Luxe Apartments Melbourne</SelectItem>
                <SelectItem value="proj_002">Premium Towers Sydney</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Report Sections</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={config.includeDistributions}
                onChange={(e) => onConfigChange({...config, includeDistributions: e.target.checked})}
              />
              <label className="text-sm">Include Distribution Analysis</label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={config.includePerformance}
                onChange={(e) => onConfigChange({...config, includePerformance: e.target.checked})}
              />
              <label className="text-sm">Include Performance Metrics</label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={config.includeTaxInfo}
                onChange={(e) => onConfigChange({...config, includeTaxInfo: e.target.checked})}
              />
              <label className="text-sm">Include Tax Information</label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={config.includeExpenseBreakdown}
                onChange={(e) => onConfigChange({...config, includeExpenseBreakdown: e.target.checked})}
              />
              <label className="text-sm">Include Expense Breakdown</label>
            </div>
          </div>
        </div>
      </div>

      <DialogFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setIsScheduling(!isScheduling)}>
          {isScheduling ? "Cancel Schedule" : "Schedule Report"}
        </Button>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => onGenerate(config)}>
            Generate Now
          </Button>
          {isScheduling && (
            <Button onClick={() => onSchedule(config, schedule as ReportSchedule)}>
              Schedule Report
            </Button>
          )}
        </div>
      </DialogFooter>

      {isScheduling && (
        <div className="mt-4 p-4 border rounded-lg space-y-4">
          <h4 className="font-medium">Schedule Settings</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select 
                value={schedule.frequency} 
                onValueChange={(value) => setSchedule({...schedule, frequency: value as any})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Day of Month</Label>
              <Input 
                type="number" 
                min="1" 
                max="28" 
                value={schedule.dayOfMonth} 
                onChange={(e) => setSchedule({...schedule, dayOfMonth: parseInt(e.target.value)})}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}