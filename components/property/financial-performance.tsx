"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  DollarSign, 
  Plus, 
  TrendingUp,
  TrendingDown,
  Calculator,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Calendar,
  Building,
  Users,
  Percent,
  ArrowUp,
  ArrowDown,
  Minus,
  RefreshCw,
  Save,
  Send,
  Eye,
  Download,
  FileText,
  CheckCircle
} from "lucide-react"
import type { 
  RentalIncome, 
  PropertyExpense, 
  FinancialPerformanceMetrics,
  RentalYieldCalculation
} from "@/lib/property-types"

interface FinancialPerformanceProps {
  propertyId: string
  propertyName: string
  propertyValue: number
  totalUnits: number
}

export function FinancialPerformance({ 
  propertyId, 
  propertyName, 
  propertyValue,
  totalUnits 
}: FinancialPerformanceProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedPeriod, setSelectedPeriod] = useState("current_month")
  const [showUpdateDialog, setShowUpdateDialog] = useState(false)
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [updatingMetric, setUpdatingMetric] = useState<string | null>(null)

  // Mock financial data - replace with actual API calls
  const currentMetrics: FinancialPerformanceMetrics = {
    propertyId,
    period: "2024-02",
    metrics: {
      grossRentalIncome: 48000, // Monthly
      netOperatingIncome: 36000, // After operating expenses
      cashFlow: 28000, // After debt service
      occupancyRate: 95.8,
      averageRent: 2400,
      expenseRatio: 25.0,
      capRate: 6.8,
      returnOnInvestment: 12.4
    },
    trends: {
      incomeGrowth: 3.2, // % change from previous period
      expenseGrowth: 1.8,
      occupancyTrend: 2.1
    }
  }

  const previousMetrics: FinancialPerformanceMetrics = {
    propertyId,
    period: "2024-01",
    metrics: {
      grossRentalIncome: 46500,
      netOperatingIncome: 35100,
      cashFlow: 27100,
      occupancyRate: 93.7,
      averageRent: 2350,
      expenseRatio: 24.5,
      capRate: 6.5,
      returnOnInvestment: 11.8
    },
    trends: {
      incomeGrowth: 2.8,
      expenseGrowth: 2.1,
      occupancyTrend: 1.5
    }
  }

  const rentalYield: RentalYieldCalculation = {
    propertyId,
    calculationDate: new Date(),
    grossRentalYield: 8.64, // (Annual rent / Property value) * 100
    netRentalYield: 6.48, // After expenses
    totalAnnualRent: 576000,
    propertyValue: propertyValue,
    annualExpenses: 144000,
    occupancyAdjustedYield: 8.28 // Adjusted for vacancy
  }

  // Mock expense breakdown
  const expenseBreakdown = [
    { category: "Maintenance", amount: 8400, percentage: 17.5 },
    { category: "Property Management", amount: 2400, percentage: 5.0 },
    { category: "Insurance", amount: 1200, percentage: 2.5 },
    { category: "Property Taxes", amount: 7200, percentage: 15.0 },
    { category: "Utilities", amount: 3600, percentage: 7.5 },
    { category: "Legal & Professional", amount: 1200, percentage: 2.5 }
  ]

  // Calculate performance indicators
  const performanceIndicators = useMemo(() => {
    const currentCashFlow = currentMetrics.metrics.cashFlow
    const previousCashFlow = previousMetrics.metrics.cashFlow
    const cashFlowChange = ((currentCashFlow - previousCashFlow) / previousCashFlow) * 100

    const currentNOI = currentMetrics.metrics.netOperatingIncome
    const previousNOI = previousMetrics.metrics.netOperatingIncome
    const noiChange = ((currentNOI - previousNOI) / previousNOI) * 100

    const currentOccupancy = currentMetrics.metrics.occupancyRate
    const previousOccupancy = previousMetrics.metrics.occupancyRate
    const occupancyChange = currentOccupancy - previousOccupancy

    return {
      cashFlowChange,
      noiChange,
      occupancyChange,
      isPerformingWell: cashFlowChange > 0 && noiChange > 0 && occupancyChange > 0
    }
  }, [currentMetrics, previousMetrics])

  const getTrendIcon = (value: number) => {
    if (value > 0) return <ArrowUp className="h-4 w-4 text-green-500" />
    if (value < 0) return <ArrowDown className="h-4 w-4 text-red-500" />
    return <Minus className="h-4 w-4 text-gray-500" />
  }

  const getTrendColor = (value: number) => {
    if (value > 0) return "text-green-600"
    if (value < 0) return "text-red-600"
    return "text-gray-600"
  }

  const updateMetric = (metric: string) => {
    setUpdatingMetric(metric)
    setShowUpdateDialog(true)
  }

  const generatePerformanceReport = () => {
    setShowReportDialog(true)
  }

  const sendToInvestors = () => {
    // Implementation for sending reports to investors
    console.log("Sending performance report to investors...")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Financial Performance</h1>
          <p className="text-muted-foreground">{propertyName}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generatePerformanceReport}>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button onClick={sendToInvestors}>
            <Send className="h-4 w-4 mr-2" />
            Send to Investors
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Performance Overview</TabsTrigger>
          <TabsTrigger value="cashflow">Cash Flow Analysis</TabsTrigger>
          <TabsTrigger value="yields">Rental Yields</TabsTrigger>
          <TabsTrigger value="expenses">Operating Costs</TabsTrigger>
          <TabsTrigger value="trends">Trends & Forecasting</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Performance Summary Cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => updateMetric('cash_flow')}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">Monthly Cash Flow</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${currentMetrics.metrics.cashFlow.toLocaleString()}</div>
                <div className={`flex items-center gap-1 text-xs ${getTrendColor(performanceIndicators.cashFlowChange)}`}>
                  {getTrendIcon(performanceIndicators.cashFlowChange)}
                  {Math.abs(performanceIndicators.cashFlowChange).toFixed(1)}% from last month
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => updateMetric('noi')}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">Net Operating Income</CardTitle>
                  <Calculator className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${currentMetrics.metrics.netOperatingIncome.toLocaleString()}</div>
                <div className={`flex items-center gap-1 text-xs ${getTrendColor(performanceIndicators.noiChange)}`}>
                  {getTrendIcon(performanceIndicators.noiChange)}
                  {Math.abs(performanceIndicators.noiChange).toFixed(1)}% from last month
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => updateMetric('occupancy')}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
                  <Building className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentMetrics.metrics.occupancyRate}%</div>
                <div className={`flex items-center gap-1 text-xs ${getTrendColor(performanceIndicators.occupancyChange)}`}>
                  {getTrendIcon(performanceIndicators.occupancyChange)}
                  {Math.abs(performanceIndicators.occupancyChange).toFixed(1)}% from last month
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => updateMetric('cap_rate')}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">Cap Rate</CardTitle>
                  <Percent className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentMetrics.metrics.capRate}%</div>
                <div className="text-xs text-muted-foreground">
                  Target: 7.0%
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Alert */}
          <Card className={`border-l-4 ${performanceIndicators.isPerformingWell ? 'border-l-green-500' : 'border-l-yellow-500'}`}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                {performanceIndicators.isPerformingWell ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <Activity className="h-5 w-5 text-yellow-500" />
                )}
                <div>
                  <h4 className="font-semibold">
                    {performanceIndicators.isPerformingWell 
                      ? "Strong Performance" 
                      : "Performance Alert"
                    }
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {performanceIndicators.isPerformingWell
                      ? "Property is performing above expectations with positive trends in cash flow and occupancy."
                      : "Some metrics require attention. Consider reviewing expense management and occupancy strategies."
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue & Income Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Gross Rental Income</span>
                  <span className="font-bold">${currentMetrics.metrics.grossRentalIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Average Rent per Unit</span>
                  <span className="font-bold">${currentMetrics.metrics.averageRent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Revenue per Sq Ft</span>
                  <span className="font-bold">$24.50</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Total Units</span>
                  <span className="font-medium">{totalUnits}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Occupied Units</span>
                  <span className="font-medium">{Math.round(totalUnits * (currentMetrics.metrics.occupancyRate / 100))}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Return Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Return on Investment</span>
                  <span className="font-bold text-green-600">{currentMetrics.metrics.returnOnInvestment}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Gross Rental Yield</span>
                  <span className="font-bold">{rentalYield.grossRentalYield}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Net Rental Yield</span>
                  <span className="font-bold">{rentalYield.netRentalYield}%</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Expense Ratio</span>
                  <span className="font-medium">{currentMetrics.metrics.expenseRatio}%</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Based on property value of ${propertyValue.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>12-Month Performance Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Interactive chart showing cash flow, NOI, and occupancy trends</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cashflow" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Cash Flow Breakdown</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Current Month</Badge>
                  <Button variant="ghost" size="sm" onClick={() => updateMetric('cash_flow_details')}>
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-green-800">Gross Rental Income</span>
                    <span className="font-bold text-green-800">+${currentMetrics.metrics.grossRentalIncome.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium text-red-800">Operating Expenses</span>
                    <span className="font-bold text-red-800">-${(currentMetrics.metrics.grossRentalIncome - currentMetrics.metrics.netOperatingIncome).toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium text-blue-800">Net Operating Income</span>
                    <span className="font-bold text-blue-800">${currentMetrics.metrics.netOperatingIncome.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium text-red-800">Debt Service</span>
                    <span className="font-bold text-red-800">-${(currentMetrics.metrics.netOperatingIncome - currentMetrics.metrics.cashFlow).toLocaleString()}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <span className="text-lg font-semibold">Net Cash Flow</span>
                    <span className="text-xl font-bold text-green-600">${currentMetrics.metrics.cashFlow.toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Cash Flow Margin</span>
                    <span className="text-sm font-bold">{((currentMetrics.metrics.cashFlow / currentMetrics.metrics.grossRentalIncome) * 100).toFixed(1)}%</span>
                  </div>
                  <Progress 
                    value={(currentMetrics.metrics.cashFlow / currentMetrics.metrics.grossRentalIncome) * 100} 
                    className="h-2" 
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cash Flow Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{((currentMetrics.metrics.cashFlow / propertyValue) * 100).toFixed(2)}%</div>
                    <div className="text-xs text-muted-foreground">Cash-on-Cash Return</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{(currentMetrics.metrics.cashFlow * 12).toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Annual Cash Flow</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">1.8x</div>
                    <div className="text-xs text-muted-foreground">DSCR</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Performance Benchmarks</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Market Average Cash Flow</span>
                      <span className="text-sm font-medium">$22,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Your Performance</span>
                      <Badge className="bg-green-100 text-green-800">
                        +27% Above Market
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Optimization Opportunities</h5>
                  <div className="text-sm space-y-1">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Increase rent by 2% could add $960/month</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <span>Reduce vacancy to &lt;3% adds $1,200/month</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Historical Cash Flow Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Cash Flow Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">12-month cash flow trend chart with projections</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="yields" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Rental Yield Calculator</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => updateMetric('yield_calculation')}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Recalculate
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="property-value">Property Value</Label>
                    <Input 
                      id="property-value" 
                      value={propertyValue.toLocaleString()}
                      readOnly
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="annual-rent">Annual Rental Income</Label>
                    <Input 
                      id="annual-rent" 
                      value={rentalYield.totalAnnualRent.toLocaleString()}
                      readOnly
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Gross Rental Yield</span>
                    <span className="font-bold text-blue-600">{rentalYield.grossRentalYield}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Net Rental Yield</span>
                    <span className="font-bold text-green-600">{rentalYield.netRentalYield}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <span className="font-medium">Occupancy Adjusted</span>
                    <span className="font-bold text-purple-600">{rentalYield.occupancyAdjustedYield}%</span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Annual Operating Expenses</span>
                    <span>${rentalYield.annualExpenses.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Net Annual Income</span>
                    <span>${(rentalYield.totalAnnualRent - rentalYield.annualExpenses).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Yield Comparison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Market Average Yield</span>
                    <span className="font-medium">5.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Your Gross Yield</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-green-600">{rentalYield.grossRentalYield}%</span>
                      <Badge className="bg-green-100 text-green-800">
                        +{(rentalYield.grossRentalYield - 5.8).toFixed(1)}%
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Your Net Yield</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-600">{rentalYield.netRentalYield}%</span>
                      <Badge className="bg-blue-100 text-blue-800">
                        +{(rentalYield.netRentalYield - 4.2).toFixed(1)}%
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Yield Optimization</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <ArrowUp className="h-4 w-4 text-green-500" />
                      <span>Above market performance</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Target yield: 9.0% gross</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded">
                      <Activity className="h-4 w-4 text-yellow-500" />
                      <span>Monitor for market changes</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Yield Factors */}
          <Card>
            <CardHeader>
              <CardTitle>Factors Affecting Rental Yield</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-3">
                  <h5 className="font-medium text-green-600">Positive Factors</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>High occupancy rate (95.8%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Above-market rents</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Controlled expense growth</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h5 className="font-medium text-yellow-600">Watch Areas</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-yellow-500" />
                      <span>Maintenance cost increases</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-yellow-500" />
                      <span>Property tax reassessment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-yellow-500" />
                      <span>Market rent fluctuations</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h5 className="font-medium text-blue-600">Opportunities</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Unit renovations for premium</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Additional income streams</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      <span>Energy efficiency improvements</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Operating Expense Breakdown</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => updateMetric('expense_breakdown')}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Update
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {expenseBreakdown.map((expense, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{expense.category}</span>
                        <div className="text-right">
                          <div className="font-bold">${expense.amount.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">{expense.percentage}%</div>
                        </div>
                      </div>
                      <Progress value={expense.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-semibold">Total Operating Expenses</span>
                  <span className="font-bold">${expenseBreakdown.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Expense Efficiency</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{currentMetrics.metrics.expenseRatio}%</div>
                    <div className="text-xs text-muted-foreground">Expense Ratio</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">$1.25</div>
                    <div className="text-xs text-muted-foreground">Cost per Sq Ft</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Expense Benchmarks</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span>Industry Average</span>
                      <span>28%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Your Expense Ratio</span>
                      <Badge className="bg-green-100 text-green-800">
                        {currentMetrics.metrics.expenseRatio}% (Better)
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Cost Control Alerts</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-yellow-600">
                      <Activity className="h-4 w-4" />
                      <span>Maintenance costs up 15% YoY</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Utility efficiency program working</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Expense Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Expense Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Expense category breakdown and 12-month trend analysis</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Growth Trends</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <span className="font-medium">Income Growth</span>
                      <p className="text-xs text-muted-foreground">Month over month</p>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${getTrendColor(currentMetrics.trends.incomeGrowth)}`}>
                        {currentMetrics.trends.incomeGrowth > 0 ? '+' : ''}{currentMetrics.trends.incomeGrowth}%
                      </div>
                      {getTrendIcon(currentMetrics.trends.incomeGrowth)}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <span className="font-medium">Expense Growth</span>
                      <p className="text-xs text-muted-foreground">Month over month</p>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${getTrendColor(-currentMetrics.trends.expenseGrowth)}`}>
                        {currentMetrics.trends.expenseGrowth > 0 ? '+' : ''}{currentMetrics.trends.expenseGrowth}%
                      </div>
                      {getTrendIcon(-currentMetrics.trends.expenseGrowth)}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <span className="font-medium">Occupancy Trend</span>
                      <p className="text-xs text-muted-foreground">Month over month</p>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${getTrendColor(currentMetrics.trends.occupancyTrend)}`}>
                        {currentMetrics.trends.occupancyTrend > 0 ? '+' : ''}{currentMetrics.trends.occupancyTrend}%
                      </div>
                      {getTrendIcon(currentMetrics.trends.occupancyTrend)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Forecasting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h5 className="font-medium">Next 6 Months Projection</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Projected Cash Flow</span>
                      <span className="font-bold text-green-600">$29,500/month</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Expected Occupancy</span>
                      <span className="font-bold">96.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated NOI Growth</span>
                      <span className="font-bold text-blue-600">+4.2%</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h5 className="font-medium">Key Risks & Opportunities</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>Market rent increases expected (+3%)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Activity className="h-4 w-4 text-yellow-500 mt-0.5" />
                      <span>Insurance renewal due (potential +8%)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingDown className="h-4 w-4 text-red-500 mt-0.5" />
                      <span>Major maintenance scheduled Q3</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Historical Performance & Projections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">24-month historical trends with 6-month projections</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Update Metric Dialog */}
      <Dialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Financial Metric</DialogTitle>
            <DialogDescription>
              Update {updatingMetric?.replace('_', ' ')} with the latest data
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-value">New Value</Label>
              <Input id="new-value" type="number" placeholder="Enter new value" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="update-notes">Notes (Optional)</Label>
              <Textarea id="update-notes" placeholder="Reason for update, data source, etc." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowUpdateDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowUpdateDialog(false)}>
                <Save className="h-4 w-4 mr-2" />
                Update Metric
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Performance Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Generate Performance Report</DialogTitle>
            <DialogDescription>
              Create a comprehensive financial performance report
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="report-period">Report Period</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current_month">Current Month</SelectItem>
                    <SelectItem value="last_month">Last Month</SelectItem>
                    <SelectItem value="quarter">Current Quarter</SelectItem>
                    <SelectItem value="ytd">Year to Date</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summary">Executive Summary</SelectItem>
                    <SelectItem value="detailed">Detailed Analysis</SelectItem>
                    <SelectItem value="investor">Investor Report</SelectItem>
                    <SelectItem value="performance">Performance Review</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Include Sections</Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Cash Flow Analysis",
                  "Rental Yield Calculations", 
                  "Expense Breakdown",
                  "Performance Trends",
                  "Market Comparison",
                  "Recommendations"
                ].map((section) => (
                  <div key={section} className="flex items-center space-x-2">
                    <input type="checkbox" id={section} defaultChecked />
                    <Label htmlFor={section} className="text-sm">{section}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="send-investors" />
              <Label htmlFor="send-investors" className="text-sm">
                Send report to investors automatically
              </Label>
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowReportDialog(false)}>
                Cancel
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}