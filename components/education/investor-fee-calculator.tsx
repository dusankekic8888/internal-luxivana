"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { 
  Calculator,
  DollarSign,
  TrendingUp,
  Info,
  AlertCircle,
  CheckCircle,
  PieChart,
  BarChart3,
  FileText,
  Shield
} from "lucide-react"

interface FeeCalculation {
  investmentAmount: number
  platformFee: number
  paymentProcessingFee: number
  accreditedDiscount: number
  bulkDiscount: number
  totalUpfrontFees: number
  annualManagementFee: number
  expectedReturn: number
  performanceFee: number
  administrativeFee: number
  netReturn: number
  totalNetReturn: number
  effectiveIRR: number
}

export function InvestorEducationFeeCalculator() {
  const [investmentAmount, setInvestmentAmount] = useState(100000)
  const [investorType, setInvestorType] = useState<"standard" | "accredited">("standard")
  const [projectDuration, setProjectDuration] = useState(24)
  const [expectedGrossReturn, setExpectedGrossReturn] = useState(25)
  const [calculation, setCalculation] = useState<FeeCalculation | null>(null)
  const [comparisonMode, setComparisonMode] = useState(false)
  const [selectedComparison, setSelectedComparison] = useState("traditional-reit")

  // Luxivana fee structure (from fee-config.ts)
  const luxivanaFees = {
    platformFeeRate: 1.5,
    paymentProcessingRate: 2.9,
    managementFeeRate: 1.0,
    performanceFeeRate: 15.0,
    administrativeFeeRate: 5.0,
    accreditedDiscount: 0.5,
    bulkDiscountThreshold: 500000,
    bulkDiscount: 1.0,
    minimumFee: 100,
    maximumFee: 50000
  }

  // Industry comparison data
  const industryComparisons = {
    "traditional-reit": {
      name: "Traditional REIT",
      managementFeeRate: 2.0,
      performanceFeeRate: 0,
      otherFeesRate: 0.5,
      expectedReturn: 8,
      liquidity: "Daily trading",
      minimumInvestment: 5000
    },
    "private-equity": {
      name: "Private Equity Fund",
      managementFeeRate: 2.5,
      performanceFeeRate: 20,
      otherFeesRate: 1.0,
      expectedReturn: 20,
      liquidity: "5-10 years",
      minimumInvestment: 100000
    },
    "direct-property": {
      name: "Direct Property Investment",
      managementFeeRate: 1.0,
      performanceFeeRate: 0,
      otherFeesRate: 4.0,
      expectedReturn: 12,
      liquidity: "Poor (months/years)",
      minimumInvestment: 500000
    }
  }

  useEffect(() => {
    calculateFees()
  }, [investmentAmount, investorType, projectDuration, expectedGrossReturn])

  const calculateFees = () => {
    // Platform fee calculation
    let platformFee = investmentAmount * luxivanaFees.platformFeeRate / 100
    
    // Apply accredited investor discount
    let discount = 0
    if (investorType === "accredited") {
      discount += luxivanaFees.accreditedDiscount
    }
    
    // Apply bulk investment discount
    if (investmentAmount >= luxivanaFees.bulkDiscountThreshold) {
      discount += luxivanaFees.bulkDiscount
    }

    platformFee = Math.max(
      Math.min(platformFee * (1 - discount / 100), luxivanaFees.maximumFee),
      luxivanaFees.minimumFee
    )

    const paymentProcessingFee = investmentAmount * luxivanaFees.paymentProcessingRate / 100
    const totalUpfrontFees = platformFee + paymentProcessingFee

    const annualManagementFee = investmentAmount * luxivanaFees.managementFeeRate / 100
    const totalManagementFees = annualManagementFee * (projectDuration / 12)

    // Return calculations
    const grossProfit = investmentAmount * expectedGrossReturn / 100
    const performanceFee = grossProfit * luxivanaFees.performanceFeeRate / 100
    const administrativeFee = grossProfit * luxivanaFees.administrativeFeeRate / 100
    
    const netReturn = grossProfit - performanceFee - administrativeFee
    const totalNetReturn = investmentAmount + netReturn - totalUpfrontFees - totalManagementFees
    
    // Calculate effective IRR
    const totalInvested = investmentAmount + totalUpfrontFees
    const effectiveIRR = ((totalNetReturn / totalInvested) ** (12 / projectDuration) - 1) * 100

    setCalculation({
      investmentAmount,
      platformFee,
      paymentProcessingFee,
      accreditedDiscount: discount,
      bulkDiscount: investmentAmount >= luxivanaFees.bulkDiscountThreshold ? luxivanaFees.bulkDiscount : 0,
      totalUpfrontFees,
      annualManagementFee: totalManagementFees,
      expectedReturn: grossProfit,
      performanceFee,
      administrativeFee,
      netReturn,
      totalNetReturn,
      effectiveIRR
    })
  }

  const calculateIndustryComparison = (type: string) => {
    const industry = industryComparisons[type as keyof typeof industryComparisons]
    if (!industry) return null

    const grossReturn = investmentAmount * industry.expectedReturn / 100
    const managementFees = investmentAmount * industry.managementFeeRate / 100 * (projectDuration / 12)
    const performanceFees = grossReturn * industry.performanceFeeRate / 100
    const otherFees = investmentAmount * industry.otherFeesRate / 100

    const totalFees = managementFees + performanceFees + otherFees
    const netReturn = grossReturn - totalFees
    const totalNetReturn = investmentAmount + netReturn
    const effectiveIRR = ((totalNetReturn / investmentAmount) ** (12 / projectDuration) - 1) * 100

    return {
      name: industry.name,
      grossReturn,
      totalFees,
      netReturn,
      totalNetReturn,
      effectiveIRR,
      liquidity: industry.liquidity,
      minimumInvestment: industry.minimumInvestment
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Investment Fee Calculator</h1>
        <p className="text-muted-foreground">
          Understand exactly what you'll pay and earn with transparent fee calculations
        </p>
      </div>

      <Tabs defaultValue="calculator" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="calculator">Fee Calculator</TabsTrigger>
          <TabsTrigger value="comparison">Industry Comparison</TabsTrigger>
          <TabsTrigger value="education">Fee Education</TabsTrigger>
        </TabsList>

        {/* Main Calculator Tab */}
        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Investment Parameters
                </CardTitle>
                <CardDescription>
                  Adjust your investment details to see fee calculations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="investment-amount">Investment Amount</Label>
                  <Input
                    id="investment-amount"
                    type="number"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value) || 0)}
                    min="10000"
                    step="5000"
                  />
                  <div className="flex gap-2 mt-2">
                    {[50000, 100000, 250000, 500000, 1000000].map(amount => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setInvestmentAmount(amount)}
                        className={investmentAmount === amount ? "bg-blue-100" : ""}
                      >
                        {formatCurrency(amount)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Investor Type</Label>
                  <Select value={investorType} onValueChange={(value: "standard" | "accredited") => setInvestorType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Investor</SelectItem>
                      <SelectItem value="accredited">Accredited Investor (-0.5% fee discount)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Project Duration: {projectDuration} months</Label>
                  <Slider
                    value={[projectDuration]}
                    onValueChange={(value) => setProjectDuration(value[0])}
                    min={12}
                    max={60}
                    step={6}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>12 months</span>
                    <span>60 months</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Expected Gross Return: {formatPercentage(expectedGrossReturn)}</Label>
                  <Slider
                    value={[expectedGrossReturn]}
                    onValueChange={(value) => setExpectedGrossReturn(value[0])}
                    min={10}
                    max={40}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>10%</span>
                    <span>40%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {calculation && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Fee Calculation Results
                  </CardTitle>
                  <CardDescription>
                    Complete breakdown of all fees and expected returns
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Upfront Fees */}
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="font-semibold text-red-800 mb-3">Upfront Fees</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Platform Fee (1.5%)</span>
                        <span className="font-medium">{formatCurrency(calculation.platformFee)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payment Processing (2.9%)</span>
                        <span className="font-medium">{formatCurrency(calculation.paymentProcessingFee)}</span>
                      </div>
                      {calculation.accreditedDiscount > 0 && (
                        <div className="flex justify-between text-green-700">
                          <span>Discount Applied</span>
                          <span className="font-medium">-{formatPercentage(calculation.accreditedDiscount)}</span>
                        </div>
                      )}
                      <div className="border-t border-red-300 pt-2 mt-2">
                        <div className="flex justify-between font-semibold text-red-800">
                          <span>Total Upfront Fees</span>
                          <span>{formatCurrency(calculation.totalUpfrontFees)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ongoing Fees */}
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-semibold text-orange-800 mb-3">Ongoing Fees</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Management Fee (1.0% annually)</span>
                        <span className="font-medium">{formatCurrency(calculation.annualManagementFee)}</span>
                      </div>
                      <div className="text-xs text-orange-600">
                        Total over {projectDuration} months
                      </div>
                    </div>
                  </div>

                  {/* Performance Fees */}
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-3">Performance Fees (on profits)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Performance Fee (15%)</span>
                        <span className="font-medium">{formatCurrency(calculation.performanceFee)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Administrative Fee (5%)</span>
                        <span className="font-medium">{formatCurrency(calculation.administrativeFee)}</span>
                      </div>
                      <div className="text-xs text-yellow-600">
                        Only charged on actual profits earned
                      </div>
                    </div>
                  </div>

                  {/* Net Returns */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-3">Your Net Returns</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Gross Profit Expected</span>
                        <span className="font-medium">{formatCurrency(calculation.expectedReturn)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Your Profit Share (80%)</span>
                        <span className="font-medium">{formatCurrency(calculation.netReturn)}</span>
                      </div>
                      <div className="border-t border-green-300 pt-2 mt-2">
                        <div className="flex justify-between font-semibold text-green-800">
                          <span>Total Return</span>
                          <span>{formatCurrency(calculation.totalNetReturn)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-green-800 text-lg">
                          <span>Effective IRR</span>
                          <span>{formatPercentage(calculation.effectiveIRR)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-800">
                        {formatPercentage((calculation.totalUpfrontFees + calculation.annualManagementFee + calculation.performanceFee + calculation.administrativeFee) / calculation.expectedReturn * 100)}
                      </div>
                      <div className="text-xs text-gray-600">Total Fees on Profits</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {formatPercentage(calculation.effectiveIRR)}
                      </div>
                      <div className="text-xs text-gray-600">Your Net IRR</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Industry Comparison Tab */}
        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Industry Fee Comparison
              </CardTitle>
              <CardDescription>
                Compare Luxivana's fees with traditional investment options
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Luxivana Column */}
                {calculation && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-3">Luxivana Platform</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total Fees</span>
                        <span className="font-medium">
                          {formatCurrency(calculation.totalUpfrontFees + calculation.annualManagementFee + calculation.performanceFee + calculation.administrativeFee)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Net Return</span>
                        <span className="font-medium">{formatCurrency(calculation.totalNetReturn)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Effective IRR</span>
                        <span className="font-semibold text-blue-600">{formatPercentage(calculation.effectiveIRR)}</span>
                      </div>
                      <div className="pt-2 border-t border-blue-300">
                        <div className="flex items-center gap-1 text-xs text-blue-600">
                          <CheckCircle className="w-3 h-3" />
                          <span>Secondary market trading</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-blue-600">
                          <CheckCircle className="w-3 h-3" />
                          <span>Real-time monitoring</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-blue-600">
                          <CheckCircle className="w-3 h-3" />
                          <span>Milestone protection</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Industry Options */}
                {Object.entries(industryComparisons).map(([key, industry]) => {
                  const comparison = calculateIndustryComparison(key)
                  if (!comparison) return null

                  return (
                    <div key={key} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <h4 className="font-semibold text-gray-800 mb-3">{industry.name}</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Total Fees</span>
                          <span className="font-medium">{formatCurrency(comparison.totalFees)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Net Return</span>
                          <span className="font-medium">{formatCurrency(comparison.totalNetReturn)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Effective IRR</span>
                          <span className="font-semibold">{formatPercentage(comparison.effectiveIRR)}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-300">
                          <div className="text-xs text-gray-600">
                            <div>Liquidity: {comparison.liquidity}</div>
                            <div>Min: {formatCurrency(industry.minimumInvestment)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Education Tab */}
        <TabsContent value="education" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Understanding Investment Fees
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h5 className="font-semibold text-blue-800">Platform Fees (1.5%)</h5>
                    <p className="text-sm text-blue-700">
                      One-time fee covering technology, compliance, legal documentation, and ongoing platform access.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <h5 className="font-semibold text-orange-800">Management Fees (1.0% annually)</h5>
                    <p className="text-sm text-orange-700">
                      Annual fee for ongoing project oversight, reporting, compliance monitoring, and investor relations.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h5 className="font-semibold text-green-800">Performance Fees (15% of profits)</h5>
                    <p className="text-sm text-green-700">
                      Only charged on actual profits earned. Aligns platform success with investor returns.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h5 className="font-semibold text-purple-800">Administrative Fees (5% of profits)</h5>
                    <p className="text-sm text-purple-700">
                      Platform share of project profits, covering operational costs and platform development.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Investor Protections
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">Milestone-Based Releases</h5>
                      <p className="text-sm text-muted-foreground">
                        Funds only released as project milestones are achieved and verified.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">Regulated Escrow</h5>
                      <p className="text-sm text-muted-foreground">
                        All investor funds held in regulated escrow accounts until project milestones met.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">Secondary Market Liquidity</h5>
                      <p className="text-sm text-muted-foreground">
                        Trade investment units before project completion for early liquidity.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">Complete Transparency</h5>
                      <p className="text-sm text-muted-foreground">
                        Real-time project monitoring, financial reporting, and fee disclosure.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h5 className="font-semibold">Regulatory Compliance</h5>
                      <p className="text-sm text-muted-foreground">
                        Full ASIC registration, AFSL compliance, and SMSF compatibility.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Key Questions to Ask Any Fund Manager</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h5 className="font-semibold text-red-600">Red Flags to Avoid</h5>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      Hidden fees or vague cost structures
                    </li>
                    <li className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      Management fees above 3% annually
                    </li>
                    <li className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      No milestone-based fund releases
                    </li>
                    <li className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      Limited investor communication
                    </li>
                    <li className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      Unclear exit strategies
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h5 className="font-semibold text-green-600">Must-Have Features</h5>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Complete fee disclosure upfront
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Performance-aligned fees
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Regular reporting and transparency
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Regulatory compliance and licensing
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Clear liquidity options
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}