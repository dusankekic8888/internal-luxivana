"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Calendar, DollarSign, TrendingUp, Users, Download, FileText, BarChart3, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns'
import { 
  DistributionHistory, 
  HistoricalDistribution, 
  InvestorPaymentProfile 
} from '@/lib/admin-types'

interface DistributionHistoryAnalyticsProps {
  distributionHistory: DistributionHistory[]
  investorProfiles: InvestorPaymentProfile[]
}

const mockDistributionHistory: DistributionHistory[] = [
  {
    id: "hist_001",
    investorId: "inv_001",
    projectId: "proj_001",
    distributionRecords: [
      {
        id: "dist_001",
        distributionDate: new Date('2024-01-15'),
        period: {
          start: new Date('2024-01-01'),
          end: new Date('2024-01-31')
        },
        grossAmount: 5000,
        netAmount: 4750,
        fees: [],
        taxWithholding: 250,
        returnType: "rental_income",
        paymentMethod: "bank_transfer",
        transactionId: "txn_001",
        taxDocumentUrl: "/tax/2024-01-inv001.pdf"
      }
    ],
    totalDistributed: 54000,
    totalPeriods: 12,
    averageDistribution: 4500,
    annualizedReturn: 8.7,
    totalReturn: 8.2,
    irr: 8.5,
    returnOnInvestment: 8.2,
    distributionFrequency: "monthly",
    consistencyScore: 95,
    taxableDividends: 48000,
    capitalGains: 6000,
    taxWithheld: 2700,
    taxDocumentsGenerated: 12,
    firstDistribution: new Date('2023-02-15'),
    lastDistribution: new Date('2024-01-15'),
    nextExpectedDistribution: new Date('2024-02-15'),
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2024-01-15')
  }
]

export default function DistributionHistoryAnalytics({
  distributionHistory = mockDistributionHistory,
  investorProfiles = []
}: DistributionHistoryAnalyticsProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState("12months")
  const [selectedProject, setSelectedProject] = useState("all")
  const [selectedInvestor, setSelectedInvestor] = useState("all")

  // Calculate summary metrics
  const totalDistributed = distributionHistory.reduce((sum, hist) => sum + hist.totalDistributed, 0)
  const averageReturn = distributionHistory.reduce((sum, hist) => sum + hist.annualizedReturn, 0) / distributionHistory.length
  const totalPeriods = distributionHistory.reduce((sum, hist) => sum + hist.totalPeriods, 0)
  const averageConsistency = distributionHistory.reduce((sum, hist) => sum + hist.consistencyScore, 0) / distributionHistory.length

  // Mock chart data
  const monthlyDistributions = Array.from({length: 12}, (_, i) => {
    const date = subMonths(new Date(), 11 - i)
    return {
      month: format(date, 'MMM yyyy'),
      amount: Math.floor(Math.random() * 500000) + 200000,
      investors: Math.floor(Math.random() * 50) + 150
    }
  })

  const projectBreakdown = [
    { project: "Luxe Apartments Melbourne", amount: 1200000, percentage: 35, investors: 89 },
    { project: "Premium Towers Sydney", amount: 980000, percentage: 28, investors: 67 },
    { project: "Coastal Views Brisbane", amount: 750000, percentage: 22, investors: 45 },
    { project: "Heritage Residences Perth", amount: 520000, percentage: 15, investors: 31 }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Distribution History Analytics</h2>
        <p className="text-muted-foreground">Analyze historical distribution performance and investor returns</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Time Range</Label>
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="12months">Last 12 Months</SelectItem>
                  <SelectItem value="24months">Last 24 Months</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Project</Label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  <SelectItem value="proj_001">Luxe Apartments Melbourne</SelectItem>
                  <SelectItem value="proj_002">Premium Towers Sydney</SelectItem>
                  <SelectItem value="proj_003">Coastal Views Brisbane</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Investor Segment</Label>
              <Select value={selectedInvestor} onValueChange={setSelectedInvestor}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Investors</SelectItem>
                  <SelectItem value="high_value">High Value (&gt;$100k)</SelectItem>
                  <SelectItem value="medium_value">Medium Value ($25k-$100k)</SelectItem>
                  <SelectItem value="small_value">Small Value (&lt;$25k)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Distributed</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${totalDistributed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
              +12% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageReturn.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
              +0.3% annualized
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Distribution Periods</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPeriods}</div>
            <p className="text-xs text-muted-foreground">Completed distributions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consistency Score</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageConsistency.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">On-time distributions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="breakdown">Project Breakdown</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="detailed">Detailed History</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Distribution Trends</CardTitle>
                <CardDescription>Monthly distribution amounts and investor participation</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Mock chart area */}
                <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                    <p>Distribution trends chart would be displayed here</p>
                    <p className="text-sm">Showing monthly distribution amounts and growth trends</p>
                  </div>
                </div>

                {/* Monthly data table */}
                <div className="space-y-2">
                  <h4 className="font-medium">Monthly Distribution Summary</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm font-medium border-b pb-2">
                    <div>Month</div>
                    <div>Amount Distributed</div>
                    <div>Investors Paid</div>
                  </div>
                  {monthlyDistributions.slice(-6).map((month, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 text-sm py-2 border-b">
                      <div>{month.month}</div>
                      <div>AUD ${month.amount.toLocaleString()}</div>
                      <div>{month.investors}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Distribution by Project</CardTitle>
              <CardDescription>Breakdown of distributions across different projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectBreakdown.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{project.project}</span>
                      <span className="text-sm text-muted-foreground">
                        AUD ${project.amount.toLocaleString()} • {project.investors} investors
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Progress value={project.percentage} className="flex-1" />
                      <span className="text-sm font-medium">{project.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Distribution Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { method: "Bank Transfer", percentage: 85, count: 2890 },
                    { method: "Digital Wallet", percentage: 12, count: 415 },
                    { method: "Check", percentage: 2, count: 68 },
                    { method: "Reinvestment", percentage: 1, count: 34 }
                  ].map((method, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{method.method}</span>
                        <span>{method.count} payments</span>
                      </div>
                      <Progress value={method.percentage} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Return Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "Rental Income", percentage: 78, amount: 2890000 },
                    { type: "Capital Appreciation", percentage: 15, amount: 556000 },
                    { type: "Refinancing Proceeds", percentage: 5, amount: 185000 },
                    { type: "Interest Payments", percentage: 2, amount: 74000 }
                  ].map((type, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{type.type}</span>
                        <span>AUD ${type.amount.toLocaleString()}</span>
                      </div>
                      <Progress value={type.percentage} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Return Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Average IRR</span>
                    <span className="font-medium">8.5%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Total Return</span>
                    <span className="font-medium">24.3%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Annualized Return</span>
                    <span className="font-medium">8.7%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Distribution Yield</span>
                    <span className="font-medium">6.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribution Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>On-time Rate</span>
                    <span className="font-medium">95.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Average Processing</span>
                    <span className="font-medium">2.3 days</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Payment Success</span>
                    <span className="font-medium">99.1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Investor Satisfaction</span>
                    <span className="font-medium">4.8/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tax Efficiency</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Tax Withheld</span>
                    <span className="font-medium">AUD $127k</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Effective Tax Rate</span>
                    <span className="font-medium">5.1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax Documents Generated</span>
                    <span className="font-medium">2,847</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Compliance Rate</span>
                    <span className="font-medium">100%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="detailed" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Detailed Distribution History</CardTitle>
                <CardDescription>Complete record of all distributions</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Table headers */}
                <div className="grid grid-cols-6 gap-4 text-sm font-medium border-b pb-2">
                  <div>Date</div>
                  <div>Project</div>
                  <div>Amount</div>
                  <div>Investors</div>
                  <div>Method</div>
                  <div>Status</div>
                </div>

                {/* Sample distribution records */}
                {Array.from({length: 10}, (_, i) => (
                  <div key={i} className="grid grid-cols-6 gap-4 text-sm py-2 border-b">
                    <div>{format(subMonths(new Date(), i), 'MMM dd, yyyy')}</div>
                    <div>Luxe Apartments Melbourne</div>
                    <div>AUD ${(450000 + Math.random() * 100000).toLocaleString()}</div>
                    <div>{120 + Math.floor(Math.random() * 30)}</div>
                    <div>Bank Transfer</div>
                    <div>
                      <Badge variant="default">Completed</Badge>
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