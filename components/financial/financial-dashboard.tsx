"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, DollarSign, PieChartIcon, BarChart3, AlertTriangle, Download } from "lucide-react"
import type { PortfolioSummary, CashFlowEntry } from "@/lib/financial-types"

interface FinancialDashboardProps {
  portfolioSummary: PortfolioSummary
  selectedProjectId?: string
  onProjectChange?: (projectId: string) => void
}

// Hardy St Duplex specific cash flow data
const mockCashFlowData: CashFlowEntry[] = [
  {
    id: "1",
    projectId: "proj-004",
    month: 1,
    year: 2024,
    cashIn: 0, // No income during construction
    cashOut: 95000, // Monthly construction costs
    netCashFlow: -95000,
    category: "Construction",
    description: "Hardy St Duplex construction costs",
    isActual: true,
    createdAt: "2024-11-30",
  },
  {
    id: "2",
    projectId: "proj-004",
    month: 2,
    year: 2024,
    cashIn: 0,
    cashOut: 98000, // Slightly higher costs
    netCashFlow: -98000,
    category: "Construction",
    description: "Hardy St Duplex construction costs",
    isActual: true,
    createdAt: "2024-12-31",
  },
  {
    id: "3",
    projectId: "proj-004",
    month: 3,
    year: 2025,
    cashIn: 0,
    cashOut: 105000, // Higher costs due to premium finishes
    netCashFlow: -105000,
    category: "Construction",
    description: "Hardy St Duplex construction costs",
    isActual: false,
    createdAt: "2025-01-31",
  },
  {
    id: "4",
    projectId: "proj-004",
    month: 4,
    year: 2025,
    cashIn: 0,
    cashOut: 110000, // Peak construction phase
    netCashFlow: -110000,
    category: "Construction",
    description: "Hardy St Duplex construction costs",
    isActual: false,
    createdAt: "2025-02-28",
  },
]

// Hardy St Duplex performance data (construction phase + projected sale)
const mockPerformanceData = [
  { month: "Jan", projected: -95000, actual: -95000, budget: -90000 },
  { month: "Feb", projected: -98000, actual: -98000, budget: -90000 },
  { month: "Mar", projected: -105000, actual: null, budget: -90000 },
  { month: "Apr", projected: -110000, actual: null, budget: -90000 },
  { month: "May", projected: -108000, actual: null, budget: -90000 },
  { month: "Jun", projected: 4700000, actual: null, budget: 4500000 }, // Projected sale completion
]

// Hardy St Duplex focused allocation (single project view)
const mockAllocationData = [
  { name: "Residential", value: 100, color: "#059669" }, // 100% residential (duplex)
  { name: "Commercial", value: 0, color: "#10b981" },
  { name: "Industrial", value: 0, color: "#0891b2" },
  { name: "Special Purpose", value: 0, color: "#4b5563" },
]

export function FinancialDashboard({ portfolioSummary, selectedProjectId, onProjectChange }: FinancialDashboardProps) {
  const [timeRange, setTimeRange] = useState("12m")
  const [activeTab, setActiveTab] = useState("overview")

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Financial Dashboard</h1>
          <p className="text-muted-foreground text-pretty">
            Track performance, cash flow, and investment metrics across your portfolio
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="12m">12 Months</SelectItem>
              <SelectItem value="24m">24 Months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Portfolio Value</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(portfolioSummary.totalValue)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-primary" />
                  <span className="text-xs text-primary">25 Hardy St Duplex</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Projected Returns</p>
                <p className="text-2xl font-bold text-primary">{formatCurrency(portfolioSummary.totalReturns)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-primary" />
                  <span className="text-xs text-primary">+{formatPercentage(portfolioSummary.averageROI)}</span>
                </div>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Cash Flow</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(portfolioSummary.totalCashFlow)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <AlertTriangle className="h-3 w-3 text-orange-500" />
                  <span className="text-xs text-gray-500">Construction Phase</span>
                </div>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Target IRR</p>
                <p className="text-2xl font-bold text-primary">+{formatPercentage(portfolioSummary.portfolioIRR)}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-primary" />
                  <span className="text-xs text-primary">18-Month Project</span>
                </div>
              </div>
              <PieChartIcon className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 25 Hardy St Project Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            25 Hardy St Duplex - Project Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Project Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Project Type:</span>
                  <span>Duplex Construction</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span>25 Hardy St</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="outline" className="text-orange-600 border-orange-600">In Construction</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Completion:</span>
                  <span>Q2 2025 (Est.)</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Financial Breakdown</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Land Cost:</span>
                  <span>{formatCurrency(148000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Construction:</span>
                  <span>{formatCurrency(285000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Soft Costs:</span>
                  <span>{formatCurrency(67000)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total Investment:</span>
                  <span>{formatCurrency(portfolioSummary.totalInvestments)}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Projected Returns</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Projected Sale:</span>
                  <span>{formatCurrency(portfolioSummary.totalValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gross Profit:</span>
                  <span className="text-green-600">{formatCurrency(portfolioSummary.totalReturns)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ROI:</span>
                  <span className="text-green-600">+{formatPercentage(portfolioSummary.averageROI)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Target IRR:</span>
                  <span className="text-green-600">+{formatPercentage(portfolioSummary.portfolioIRR)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="cashflow">Cash Flow</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="allocation">Allocation</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cash Flow Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={(value) => [formatCurrency(value as number), ""]} />
                    <Area
                      type="monotone"
                      dataKey="projected"
                      stackId="1"
                      stroke="#059669"
                      fill="#059669"
                      fillOpacity={0.6}
                      name="Projected"
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stackId="2"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.8}
                      name="Actual"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Portfolio Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockAllocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mockAllocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, ""]} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Active Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{portfolioSummary.activeProjects}</p>
                  <p className="text-sm text-muted-foreground">Currently active</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Completed Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">{portfolioSummary.completedProjects}</p>
                  <p className="text-sm text-muted-foreground">Successfully exited</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">
                    {Math.round(
                      (portfolioSummary.completedProjects /
                        (portfolioSummary.activeProjects + portfolioSummary.completedProjects)) *
                        100,
                    )}
                    %
                  </p>
                  <p className="text-sm text-muted-foreground">Project success rate</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cashflow" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cash Flow Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={mockPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                  <Tooltip formatter={(value) => [formatCurrency(value as number), ""]} />
                  <Legend />
                  <Bar dataKey="projected" fill="#059669" name="Projected" />
                  <Bar dataKey="actual" fill="#10b981" name="Actual" />
                  <Bar dataKey="budget" fill="#0891b2" name="Budget" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>25 Hardy St Duplex - Construction Cash Flow</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Monthly Construction Costs</span>
                    <span className="font-medium text-red-600">{formatCurrency(portfolioSummary.monthlyExpenses)}</span>
                  </div>
                  <Progress value={68} className="h-2" />
                  <div className="text-xs text-gray-500">68% construction complete</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Invested</span>
                    <span className="font-medium">{formatCurrency(1950000)}</span>
                  </div>
                  <Progress value={66} className="h-2" />
                  <div className="text-xs text-gray-500">66% of total budget raised</div>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="font-medium">Remaining Required</span>
                    <span className="font-bold text-orange-600">
                      {formatCurrency(1000000)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cash Flow Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={mockPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={(value) => [formatCurrency(value as number), ""]} />
                    <Line
                      type="monotone"
                      dataKey="projected"
                      stroke="#059669"
                      strokeWidth={2}
                      dot={{ fill: "#059669" }}
                      name="Projected"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">YTD Return</p>
                <p className="text-2xl font-bold text-primary">{formatPercentage(15.2)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">1-Year Return</p>
                <p className="text-2xl font-bold text-primary">{formatPercentage(22.8)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">3-Year Return</p>
                <p className="text-2xl font-bold text-primary">{formatPercentage(18.5)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">Inception Return</p>
                <p className="text-2xl font-bold text-primary">{formatPercentage(24.1)}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance vs Benchmark</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={mockPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value) => [`${value}%`, ""]} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="projected"
                    stroke="#059669"
                    strokeWidth={2}
                    name="Portfolio Performance"
                  />
                  <Line
                    type="monotone"
                    dataKey="budget"
                    stroke="#4b5563"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Market Benchmark"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Asset Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockAllocationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {mockAllocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Allocation Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAllocationData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }} />
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{item.value}%</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency((portfolioSummary.totalValue * item.value) / 100)}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>25 Hardy St Duplex - Financial Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-4 border border-yellow-200 bg-yellow-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div className="flex-1">
                  <p className="font-medium">Budget Overrun Alert</p>
                  <p className="text-sm text-muted-foreground">
                    25 Hardy St Duplex is $100,000 over original budget ($2.95M vs $2.85M projected)
                  </p>
                </div>
                <Badge variant="secondary">Medium</Badge>
              </div>

              <div className="flex items-center gap-3 p-4 border border-orange-200 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <div className="flex-1">
                  <p className="font-medium">Funding Required</p>
                  <p className="text-sm text-muted-foreground">
                    $1M additional funding required to complete 25 Hardy St Duplex construction
                  </p>
                </div>
                <Badge variant="secondary">High</Badge>
              </div>

              <div className="flex items-center gap-3 p-4 border border-blue-200 bg-blue-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="font-medium">Construction Progress</p>
                  <p className="text-sm text-muted-foreground">
                    68% construction complete - on track for July 2027 completion
                  </p>
                </div>
                <Badge variant="outline">Info</Badge>
              </div>

              <div className="flex items-center gap-3 p-4 border border-green-200 bg-green-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <p className="font-medium">Market Performance</p>
                  <p className="text-sm text-muted-foreground">
                    South Yarra property values up 12.3% - favorable for duplex completion value
                  </p>
                </div>
                <Badge variant="outline">Positive</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
