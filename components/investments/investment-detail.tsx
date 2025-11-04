"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { 
  Building2, 
  TrendingUp, 
  Shield, 
  Clock, 
  DollarSign, 
  Users, 
  FileText, 
  Download,
  CreditCard,
  Banknote,
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  Info,
  Calculator,
  Wallet
} from "lucide-react"
import type { Investment, InvestmentCalculation } from "@/lib/investment-types"
import { calculateInvestmentBreakdown } from "@/lib/phase3-sample-data"
import { getRandomWalletBalance } from "@/lib/wallet-sample-data"

interface InvestmentDetailProps {
  investment: Investment
  onBack: () => void
}

export function InvestmentDetail({ investment, onBack }: InvestmentDetailProps) {
  const router = useRouter()
  const [selectedType, setSelectedType] = useState<"equity" | "debt">("equity")
  const [investmentAmount, setInvestmentAmount] = useState("")
  const [calculation, setCalculation] = useState<InvestmentCalculation | null>(null)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [riskAcknowledged, setRiskAcknowledged] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"card" | "bank_transfer">("card")
  const [showCheckout, setShowCheckout] = useState(false)
  
  // Wallet integration state
  const [walletBalance] = useState(() => getRandomWalletBalance())
  const [useWalletFunds, setUseWalletFunds] = useState(false)
  const [walletAmount, setWalletAmount] = useState(0)

  // Available investment types based on the investment
  const availableTypes = investment.type === "mixed" ? ["equity", "debt"] : [investment.type]

  useEffect(() => {
    if (investmentAmount && Number(investmentAmount) >= investment.minimumInvestment) {
      const amount = Number(investmentAmount)
      const subtotal = amount
      const platformFee = (subtotal * investment.platformFee) / 100
      
      // Calculate payment fee only on non-wallet portion
      const walletPortion = useWalletFunds ? Math.min(walletAmount, amount) : 0
      const additionalPortion = amount - walletPortion
      const paymentFee = (additionalPortion * investment.paymentFee) / 100
      
      const taxes = 0
      const totalDue = subtotal + platformFee + paymentFee + taxes
      
      const calc: InvestmentCalculation = {
        investmentType: selectedType,
        amount: amount,
        units: investment.pricePerUnit ? amount / investment.pricePerUnit : undefined,
        pricePerUnit: investment.pricePerUnit || 1,
        platformFee: investment.platformFee,
        paymentFee: investment.paymentFee,
        taxes: 0,
        subtotal: subtotal,
        totalDue: totalDue,
        estimatedOwnership: investment.pricePerUnit ? (amount / investment.pricePerUnit / (investment.totalTargetAmount / investment.pricePerUnit)) * 100 : 0,
        lockupEndDate: new Date(Date.now() + investment.lockupMonths * 30 * 24 * 60 * 60 * 1000),
        expectedCouponSchedule: selectedType === "debt" && investment.interestRate ? [
          { date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), amount: amount * (investment.interestRate / 4 / 100), type: "interest" as const }
        ] : []
      }
      setCalculation(calc)
    } else {
      setCalculation(null)
    }
  }, [investmentAmount, selectedType, investment])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "bg-green-100 text-green-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "high": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "equity": return "bg-blue-100 text-blue-800"
      case "debt": return "bg-purple-100 text-purple-800"
      case "mixed": return "bg-indigo-100 text-indigo-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const isInvestmentValid = () => {
    const amount = Number(investmentAmount)
    return amount >= investment.minimumInvestment && 
           (!investment.maximumInvestment || amount <= investment.maximumInvestment) &&
           termsAccepted && 
           riskAcknowledged &&
           calculation
  }

  const handleInvestmentSubmit = () => {
    if (!isInvestmentValid()) return
    
    // In a real implementation, this would:
    // 1. Create InvestmentIntent
    // 2. Create Stripe PaymentIntent 
    // 3. Redirect to checkout
    setShowCheckout(true)
  }

  const progressPercentage = (investment.currentlyRaised / investment.totalTargetAmount) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={onBack}
            className="flex items-center gap-2 mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Investments
          </Button>
          
          <div className="flex items-start justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-gray-900">{investment.title}</h1>
                <div className="flex gap-2">
                  <Badge className={getTypeColor(investment.type)}>
                    {investment.type.charAt(0).toUpperCase() + investment.type.slice(1)}
                  </Badge>
                  <Badge className={getRiskColor(investment.riskLevel)}>
                    {investment.riskLevel.charAt(0).toUpperCase() + investment.riskLevel.slice(1)} Risk
                  </Badge>
                </div>
              </div>
              <p className="text-lg text-gray-600 max-w-4xl">{investment.description}</p>
              <div className="text-sm text-gray-500">
                📍 {investment.location.address}, {investment.location.city}, {investment.location.state}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Button
                onClick={() => router.push(`/projects/${investment.projectId}`)}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Building2 className="h-4 w-4" />
                View Full Project Details
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-7">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
                <TabsTrigger value="developer">Developer</TabsTrigger>
                <TabsTrigger value="market">Market</TabsTrigger>
                <TabsTrigger value="exits">Exit Strategies</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                {/* Project Overview */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Project Overview</CardTitle>
                      <Button
                        onClick={() => router.push(`/projects/${investment.projectId}`)}
                        variant="default"
                        size="sm"
                        className="flex items-center gap-2"
                      >
                        <Building2 className="h-4 w-4" />
                        Complete Project Details
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(investment.minimumInvestment)}
                        </div>
                        <div className="text-sm text-gray-600">Minimum Investment</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {investment.termMonths} months
                        </div>
                        <div className="text-sm text-gray-600">Investment Term</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {investment.lockupMonths} months
                        </div>
                        <div className="text-sm text-gray-600">Lock-up Period</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {formatPercentage(investment.platformFee)}
                        </div>
                        <div className="text-sm text-gray-600">Platform Fee</div>
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="border-t pt-6">
                      <h4 className="font-semibold mb-4">Property Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Property Type:</span>
                            <span className="font-medium">Luxury Duplex</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Bedrooms:</span>
                            <span className="font-medium">3 per unit (6 total)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Land Size:</span>
                            <span className="font-medium">650 sqm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Building Area:</span>
                            <span className="font-medium">420 sqm total</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Zoning:</span>
                            <span className="font-medium">Residential 1Z1</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Car Spaces:</span>
                            <span className="font-medium">4 (2 per unit)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Private Gardens:</span>
                            <span className="font-medium">Yes (both units)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Est. Completion:</span>
                            <span className="font-medium">May 2027</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Investment Structure */}
                    <div className="border-t pt-6">
                      <h4 className="font-semibold mb-4">Investment Structure</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">42%</div>
                            <div className="text-sm text-gray-600">Developer Equity</div>
                            <div className="text-xs text-gray-500">{formatCurrency(investment.developerEquity)}</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600">58%</div>
                            <div className="text-sm text-gray-600">External Capital</div>
                            <div className="text-xs text-gray-500">{formatCurrency(investment.totalTargetAmount)}</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-lg font-bold text-purple-600">0%</div>
                            <div className="text-sm text-gray-600">Bank Financing</div>
                            <div className="text-xs text-gray-500">Self-funded</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Full Project Details Notice */}
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Info className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-blue-900 mb-2">Want to See More Project Details?</h4>
                        <p className="text-blue-800 text-sm mb-4">
                          Get comprehensive project information including detailed milestones, construction progress, 
                          budget breakdowns, event timelines, team information, and real-time project updates.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-blue-700 mb-4">
                          <div>✓ Milestone Tracking</div>
                          <div>✓ Budget Analytics</div>
                          <div>✓ Progress Reports</div>
                          <div>✓ Team Contacts</div>
                          <div>✓ Event History</div>
                          <div>✓ Document Library</div>
                          <div>✓ Financial Details</div>
                          <div>✓ Investment Analytics</div>
                        </div>
                        <Button
                          onClick={() => router.push(`/projects/${investment.projectId}`)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                          size="sm"
                        >
                          <Building2 className="h-4 w-4 mr-2" />
                          View Complete Project Dashboard
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      Risk Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">Low</div>
                          <div className="text-sm text-gray-600">Market Risk</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 rounded-lg">
                          <div className="text-lg font-bold text-yellow-600">Medium</div>
                          <div className="text-sm text-gray-600">Construction Risk</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">Low</div>
                          <div className="text-sm text-gray-600">Liquidity Risk</div>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {investment.riskFactors.map((risk, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-gray-700">{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Project Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                        <span>Project Start</span>
                        <span className="font-semibold">{formatDate(investment.expectedStartDate)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                        <span>Construction Completion</span>
                        <span className="font-semibold">March 2027</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span>Expected Sale/Exit</span>
                        <span className="font-semibold">{formatDate(investment.expectedExitDate)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <span>Lock-up Period Ends</span>
                        <span className="font-semibold">
                          {formatDate(new Date(investment.expectedStartDate.getTime() + investment.lockupMonths * 30 * 24 * 60 * 60 * 1000))}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="financials" className="space-y-6">
                {/* Financial Projections */}
                <Card>
                  <CardHeader>
                    <CardTitle>Financial Projections</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Project Costs */}
                      <div>
                        <h4 className="font-semibold mb-3">Project Costs Breakdown</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                            <span>Land Acquisition</span>
                            <span className="font-semibold">{formatCurrency(1500000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                            <span>Construction Costs</span>
                            <span className="font-semibold">{formatCurrency(1300000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                            <span>Contingency & Professional Fees</span>
                            <span className="font-semibold">{formatCurrency(150000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded border-t-2 border-blue-200">
                            <span className="font-semibold">Total Project Cost</span>
                            <span className="font-bold text-blue-600">{formatCurrency(2850000)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Revenue Projections */}
                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Revenue Projections</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                            <span>Duplex Unit 1 Sale</span>
                            <span className="font-semibold text-green-600">{formatCurrency(2350000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                            <span>Duplex Unit 2 Sale</span>
                            <span className="font-semibold text-green-600">{formatCurrency(2350000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-green-100 rounded border-t-2 border-green-200">
                            <span className="font-semibold">Total Gross Revenue</span>
                            <span className="font-bold text-green-600">{formatCurrency(4700000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                            <span>Less: Sales & Marketing Costs</span>
                            <span className="font-semibold text-red-600">-{formatCurrency(250000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-purple-50 rounded border-t-2 border-purple-200">
                            <span className="font-semibold">Net Profit Available</span>
                            <span className="font-bold text-purple-600">{formatCurrency(1500000)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Return Distribution */}
                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Return Distribution</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                            <span>Investor Share (80%)</span>
                            <span className="font-semibold text-blue-600">{formatCurrency(1200000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                            <span>Developer Share (15%)</span>
                            <span className="font-semibold">{formatCurrency(225000)}</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                            <span>Platform Fee (5%)</span>
                            <span className="font-semibold text-orange-600">{formatCurrency(75000)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Investment Returns */}
                {(investment.type === "equity" || investment.type === "mixed") && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Investment Returns Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">
                            {formatPercentage(investment.projectedIRR || 0)}
                          </div>
                          <div className="text-sm text-gray-600">Projected IRR</div>
                          <div className="text-xs text-gray-500 mt-1">Internal Rate of Return</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">
                            {investment.projectedMOIC?.toFixed(2)}x
                          </div>
                          <div className="text-sm text-gray-600">MOIC</div>
                          <div className="text-xs text-gray-500 mt-1">Multiple of Invested Capital</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">
                            {formatPercentage(investment.projectedCapitalAppreciation || 0)}
                          </div>
                          <div className="text-sm text-gray-600">Capital Appreciation</div>
                          <div className="text-xs text-gray-500 mt-1">Expected price growth</div>
                        </div>
                      </div>

                      {/* Sample Investment Scenarios */}
                      <div className="mt-6 border-t pt-6">
                        <h4 className="font-semibold mb-4">Sample Investment Scenarios</h4>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-4 border rounded-lg">
                              <div className="font-semibold text-blue-600 mb-2">{formatCurrency(75000)} Investment</div>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Ownership:</span>
                                  <span>2.63%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Profit Share:</span>
                                  <span className="text-green-600">{formatCurrency(31600)}</span>
                                </div>
                                <div className="flex justify-between font-medium border-t pt-1">
                                  <span>Total Return:</span>
                                  <span className="text-green-600">{formatCurrency(106600)}</span>
                                </div>
                              </div>
                            </div>
                            <div className="p-4 border rounded-lg bg-blue-50">
                              <div className="font-semibold text-blue-600 mb-2">{formatCurrency(150000)} Investment</div>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Ownership:</span>
                                  <span>5.26%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Profit Share:</span>
                                  <span className="text-green-600">{formatCurrency(63200)}</span>
                                </div>
                                <div className="flex justify-between font-medium border-t pt-1">
                                  <span>Total Return:</span>
                                  <span className="text-green-600">{formatCurrency(213200)}</span>
                                </div>
                              </div>
                            </div>
                            <div className="p-4 border rounded-lg">
                              <div className="font-semibold text-blue-600 mb-2">{formatCurrency(300000)} Investment</div>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Ownership:</span>
                                  <span>10.53%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Profit Share:</span>
                                  <span className="text-green-600">{formatCurrency(126400)}</span>
                                </div>
                                <div className="flex justify-between font-medium border-t pt-1">
                                  <span>Total Return:</span>
                                  <span className="text-green-600">{formatCurrency(426400)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Debt Terms if applicable */}
                {(investment.type === "debt" || investment.type === "mixed") && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Debt Investment Terms</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600">
                            {formatPercentage(investment.interestRate || 0)}
                          </div>
                          <div className="text-sm text-gray-600">Interest Rate p.a.</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <div className="text-lg font-bold text-blue-600 capitalize">
                            {investment.repaymentSchedule?.replace('_', ' ')}
                          </div>
                          <div className="text-sm text-gray-600">Payment Schedule</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-lg font-bold text-green-600">First Lien</div>
                          <div className="text-sm text-gray-600">Security Position</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="progress" className="space-y-6">
                {/* Construction Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle>Construction Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold">Overall Progress</span>
                        <span className="text-2xl font-bold text-blue-600">68%</span>
                      </div>
                      <Progress value={68} className="h-4" />
                      
                      {/* Milestone Progress */}
                      <div className="space-y-4">
                        <h4 className="font-semibold">Key Milestones</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span>Site Preparation & Demolition</span>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Completed</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span>Foundation & Structural Work</span>
                            </div>
                            <Badge className="bg-green-100 text-green-800">Completed</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-blue-600" />
                              <span>Framing & Roofing</span>
                            </div>
                            <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-gray-400" />
                              <span>Electrical & Plumbing</span>
                            </div>
                            <Badge variant="outline">Upcoming</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-gray-400" />
                              <span>Interior Fit-out</span>
                            </div>
                            <Badge variant="outline">Upcoming</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-gray-300">
                            <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-gray-400" />
                              <span>Final Inspections & Handover</span>
                            </div>
                            <Badge variant="outline">Upcoming</Badge>
                          </div>
                        </div>
                      </div>

                      {/* Recent Updates */}
                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-4">Recent Project Updates</h4>
                        <div className="space-y-4">
                          <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-medium">Framing Progress Ahead of Schedule</span>
                              <span className="text-sm text-gray-500">2 days ago</span>
                            </div>
                            <p className="text-sm text-gray-600">Structural framing for both duplex units is progressing well, currently 2 weeks ahead of the original timeline. Weather conditions have been favorable.</p>
                          </div>
                          <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-medium">Premium Fixture Selection Completed</span>
                              <span className="text-sm text-gray-500">1 week ago</span>
                            </div>
                            <p className="text-sm text-gray-600">Final selection of premium fixtures and finishes has been completed. All materials are on order with delivery scheduled for Q1 2025.</p>
                          </div>
                          <div className="p-4 border rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-medium">Council Approvals Received</span>
                              <span className="text-sm text-gray-500">3 weeks ago</span>
                            </div>
                            <p className="text-sm text-gray-600">All remaining council approvals and permits have been received. Construction is proceeding without any regulatory delays.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="developer" className="space-y-6">
                {/* Developer Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Developer Profile</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                          <Building2 className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold">Hardy Builders Pty Ltd</h3>
                          <p className="text-gray-600 mb-2">Premium Residential Developer</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              15+ years experience
                            </span>
                            <span className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                              28 projects completed
                            </span>
                            <span className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              4.5/5 rating
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Company Overview</h4>
                        <p className="text-gray-700 mb-4">
                          Hardy Builders is a boutique residential development company specializing in luxury duplex and townhouse projects throughout Melbourne's premium suburbs. 
                          With over 15 years of experience in South Yarra and surrounding areas, we focus on creating high-quality homes that maximize both aesthetic appeal and investment returns.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="font-medium mb-2">Track Record</h5>
                            <ul className="space-y-1 text-sm text-gray-600">
                              <li>• 28 projects completed successfully</li>
                              <li>• 26 successful investor exits</li>
                              <li>• Average project IRR: 18.2%</li>
                              <li>• Zero project failures or defaults</li>
                              <li>• 95% on-time completion rate</li>
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-medium mb-2">Credentials</h5>
                            <ul className="space-y-1 text-sm text-gray-600">
                              <li>• VIC Building License #123456</li>
                              <li>• Master Builders Association Member</li>
                              <li>• Green Building Council Member</li>
                              <li>• ASIC Registered Company</li>
                              <li>• $2M Professional Indemnity Insurance</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Recent Projects</h4>
                        <div className="space-y-3">
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">Richmond Terrace Duplex</span>
                                <p className="text-sm text-gray-600">Completed 2023 • 24.5% IRR</p>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Successful Exit</Badge>
                            </div>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">Prahran Premium Townhouses</span>
                                <p className="text-sm text-gray-600">Completed 2022 • 21.8% IRR</p>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Successful Exit</Badge>
                            </div>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">Toorak Garden Villas</span>
                                <p className="text-sm text-gray-600">Completed 2021 • 19.2% IRR</p>
                              </div>
                              <Badge className="bg-green-100 text-green-800">Successful Exit</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="market" className="space-y-6">
                {/* Market Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle>Market Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3">South Yarra Property Market</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">12.3%</div>
                            <div className="text-sm text-gray-600">Annual Growth</div>
                            <div className="text-xs text-gray-500">Last 3 years avg</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">$1.8M</div>
                            <div className="text-sm text-gray-600">Median House Price</div>
                            <div className="text-xs text-gray-500">3BR houses</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">98%</div>
                            <div className="text-sm text-gray-600">Occupancy Rate</div>
                            <div className="text-xs text-gray-500">Rental market</div>
                          </div>
                        </div>
                        <p className="text-gray-700">
                          South Yarra remains one of Melbourne's most sought-after suburbs, characterized by strong capital growth, 
                          excellent rental yields, and proximity to the CBD. The area attracts young professionals, downsizers, 
                          and investors seeking premium lifestyle properties.
                        </p>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Location Advantages</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <h5 className="font-medium">Transport & Accessibility</h5>
                            <ul className="space-y-1 text-sm text-gray-600">
                              <li>• 200m to South Yarra Station</li>
                              <li>• Direct train to CBD (8 minutes)</li>
                              <li>• Tram network connectivity</li>
                              <li>• Easy freeway access</li>
                              <li>• Walking distance to Chapel St</li>
                            </ul>
                          </div>
                          <div className="space-y-3">
                            <h5 className="font-medium">Lifestyle & Amenities</h5>
                            <ul className="space-y-1 text-sm text-gray-600">
                              <li>• Royal Botanic Gardens nearby</li>
                              <li>• Premium shopping precincts</li>
                              <li>• Fine dining restaurants</li>
                              <li>• Quality schools and universities</li>
                              <li>• Cultural attractions</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Comparable Sales</h4>
                        <div className="space-y-3">
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">23 Hardy Street</span>
                                <p className="text-sm text-gray-600">3BR duplex • Sold March 2024</p>
                              </div>
                              <span className="font-bold text-green-600">$2.1M</span>
                            </div>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">18 Park Street</span>
                                <p className="text-sm text-gray-600">3BR duplex • Sold January 2024</p>
                              </div>
                              <span className="font-bold text-green-600">$2.3M</span>
                            </div>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-medium">31 Claremont Street</span>
                                <p className="text-sm text-gray-600">3BR duplex • Sold November 2023</p>
                              </div>
                              <span className="font-bold text-green-600">$2.0M</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <h4 className="font-semibold mb-3">Rental Market</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <h5 className="font-medium mb-2">Expected Rental Yield</h5>
                            <div className="text-2xl font-bold text-blue-600 mb-1">4.2%</div>
                            <p className="text-sm text-gray-600">Based on $750-800/week rental estimate</p>
                          </div>
                          <div className="p-4 bg-green-50 rounded-lg">
                            <h5 className="font-medium mb-2">Rental Demand</h5>
                            <div className="text-2xl font-bold text-green-600 mb-1">High</div>
                            <p className="text-sm text-gray-600">Low vacancy rates, strong tenant demand</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="exits" className="space-y-6">
                {/* Exit Strategy Overview */}
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                      Investment Exit Options
                    </CardTitle>
                    <CardDescription>
                      Multiple pathways to realize returns on your 25 Hardy St Duplex investment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-3xl font-bold text-green-600">$13.0M</div>
                        <div className="text-sm text-gray-600">Projected Sale Value</div>
                        <div className="text-xs text-gray-500">Target completion June 2025</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-3xl font-bold text-blue-600">26.1%</div>
                        <div className="text-sm text-gray-600">Projected ROI</div>
                        <div className="text-xs text-gray-500">Total return on investment</div>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg">
                        <div className="text-3xl font-bold text-purple-600">18 Months</div>
                        <div className="text-sm text-gray-600">Hold Period</div>
                        <div className="text-xs text-gray-500">From initial investment</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Exit Options */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      Your Investment Exit Options
                    </CardTitle>
                    <CardDescription>
                      Choose from multiple exit strategies to realize your investment returns
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Option 1: Project Completion Sale */}
                    <div className="border rounded-lg p-4 bg-blue-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-blue-800">1. Project Completion Sale</h4>
                        <Badge className="bg-blue-100 text-blue-800">Recommended</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Timeline:</span>
                          <span className="font-medium">June 2025 (Project completion)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Expected Returns:</span>
                          <span className="font-medium text-green-600">26.1% ROI</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Your Share:</span>
                          <span className="font-medium">Based on your investment amount</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax Treatment:</span>
                          <span className="font-medium">Capital gains (50% discount eligible)</span>
                        </div>
                      </div>
                      <div className="mt-3 p-2 bg-white rounded text-xs">
                        <strong>Process:</strong> Automatic distribution after property sale completion, closing costs deducted, net proceeds distributed to investors within 30 days.
                      </div>
                    </div>

                    {/* Option 2: Secondary Market Sale */}
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">2. Secondary Market Sale</h4>
                        <Badge variant="outline">Available Now</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Current Valuation:</span>
                          <span className="font-medium">Market rate - 15%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Liquidity Premium:</span>
                          <span className="font-medium text-orange-600">15% discount for immediate exit</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Minimum Sale:</span>
                          <span className="font-medium">$50,000 units</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Settlement:</span>
                          <span className="font-medium">T+5 business days</span>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3" variant="outline">
                        List Your Investment
                      </Button>
                    </div>

                    {/* Option 3: Partial Withdrawal */}
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">3. Partial Withdrawal</h4>
                        <Badge variant="outline">Coming Q1 2025</Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Available Amount:</span>
                          <span className="font-medium">Up to 50% of investment</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Early Exit Fee:</span>
                          <span className="font-medium text-red-600">5% processing fee</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Remaining Position:</span>
                          <span className="font-medium">Continues until completion</span>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3" variant="outline" disabled>
                        Register Interest
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Exit Process Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-orange-600" />
                      Exit Process Timeline
                    </CardTitle>
                    <CardDescription>
                      Step-by-step process for exiting your investment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="relative">
                        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                        
                        <div className="relative flex items-start space-x-3 pb-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-semibold text-sm">1</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">Project Completion (June 2025)</h4>
                            <p className="text-sm text-gray-600">Final inspections, certificates, final accounting</p>
                          </div>
                        </div>
                        
                        <div className="relative flex items-start space-x-3 pb-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-green-600 font-semibold text-sm">2</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">Sale Process (30-60 days)</h4>
                            <p className="text-sm text-gray-600">Property marketing, due diligence, negotiations</p>
                          </div>
                        </div>
                        
                        <div className="relative flex items-start space-x-3 pb-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                            <span className="text-orange-600 font-semibold text-sm">3</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">Settlement (14 days)</h4>
                            <p className="text-sm text-gray-600">Contract execution, final inspections</p>
                          </div>
                        </div>
                        
                        <div className="relative flex items-start space-x-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <span className="text-purple-600 font-semibold text-sm">4</span>
                          </div>
                          <div>
                            <h4 className="font-semibold">Distribution (30 days)</h4>
                            <p className="text-sm text-gray-600">Final accounting, profit distribution</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t">
                        <Button className="bg-green-600 hover:bg-green-700">
                          <DollarSign className="w-4 h-4 mr-2" />
                          Request Exit Information
                        </Button>
                        <Button variant="outline">
                          <FileText className="w-4 h-4 mr-2" />
                          Download Exit Guide
                        </Button>
                        <Button variant="outline">
                          <Calculator className="w-4 h-4 mr-2" />
                          Calculate Returns
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Important Considerations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      Important Considerations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <strong>Tax Implications:</strong> Capital gains tax may apply. Consider holding period for 50% CGT discount eligibility (12+ months).
                      </div>
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                        <strong>Market Conditions:</strong> Property values subject to market fluctuations. Current projections based on October 2025 market conditions.
                      </div>
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                        <strong>Early Exit Costs:</strong> Secondary market sales typically incur 15-20% liquidity discount plus transaction fees.
                      </div>
                      <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                        <strong>Professional Advice:</strong> Consult with tax advisor and financial planner before making exit decisions.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                {/* Key Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle>Key Investment Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(investment.minimumInvestment)}
                        </div>
                        <div className="text-sm text-gray-600">Minimum Investment</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {investment.termMonths} months
                        </div>
                        <div className="text-sm text-gray-600">Investment Term</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {investment.lockupMonths} months
                        </div>
                        <div className="text-sm text-gray-600">Lock-up Period</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">
                          {formatPercentage(investment.platformFee)}
                        </div>
                        <div className="text-sm text-gray-600">Platform Fee</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Factors */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      Risk Factors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {investment.riskFactors.map((risk, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Investment Timeline
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                        <span>Project Start</span>
                        <span className="font-semibold">{formatDate(investment.expectedStartDate)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span>Expected Exit</span>
                        <span className="font-semibold">{formatDate(investment.expectedExitDate)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <span>Lock-up Period Ends</span>
                        <span className="font-semibold">
                          {formatDate(new Date(investment.expectedStartDate.getTime() + investment.lockupMonths * 30 * 24 * 60 * 60 * 1000))}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="equity" className="space-y-6">
                {investment.type === "equity" || investment.type === "mixed" ? (
                  <>
                    {/* Equity Terms */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Equity Investment Terms</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-2xl font-bold text-blue-600">
                              {formatPercentage(investment.projectedIRR || 0)}
                            </div>
                            <div className="text-sm text-gray-600">Projected IRR</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-2xl font-bold text-green-600">
                              {formatPercentage(investment.projectedCapitalAppreciation || 0)}
                            </div>
                            <div className="text-sm text-gray-600">Capital Appreciation</div>
                          </div>
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">
                              {investment.projectedMOIC?.toFixed(2)}x
                            </div>
                            <div className="text-sm text-gray-600">MOIC</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Profit Sharing */}
                    {investment.profitSharingStructure && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Profit Sharing Structure</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                              <span>Investor Share</span>
                              <span className="font-semibold text-green-600">
                                {investment.profitSharingStructure.investorShare}%
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                              <span>Developer Share</span>
                              <span className="font-semibold">
                                {investment.profitSharingStructure.developerShare}%
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                              <span>Platform Fee</span>
                              <span className="font-semibold">
                                {investment.profitSharingStructure.luxivanaFee}%
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <Info className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Equity Not Available</h3>
                      <p className="text-gray-600">This investment opportunity does not include equity participation.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="debt" className="space-y-6">
                {investment.type === "debt" || investment.type === "mixed" ? (
                  <>
                    {/* Debt Terms */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Debt Investment Terms</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="text-center p-4 bg-purple-50 rounded-lg">
                            <div className="text-2xl font-bold text-purple-600">
                              {formatPercentage(investment.interestRate || 0)}
                            </div>
                            <div className="text-sm text-gray-600">Interest Rate p.a.</div>
                          </div>
                          <div className="text-center p-4 bg-blue-50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600 capitalize">
                              {investment.repaymentSchedule?.replace('_', ' ')}
                            </div>
                            <div className="text-sm text-gray-600">Payment Schedule</div>
                          </div>
                          <div className="text-center p-4 bg-green-50 rounded-lg">
                            <div className="text-lg font-bold text-green-600 capitalize">
                              {investment.securityType?.replace('_', ' ')}
                            </div>
                            <div className="text-sm text-gray-600">Security Type</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Debt Security Details */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Shield className="h-5 w-5" />
                          Security & Position
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                            <span>Capital Stack Position</span>
                            <Badge variant="outline" className="capitalize">
                              {investment.capitalStackPosition?.replace('_', ' ')}
                            </Badge>
                          </div>
                          {investment.loanToValue && (
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                              <span>Loan to Value (LTV)</span>
                              <span className="font-semibold">{investment.loanToValue}%</span>
                            </div>
                          )}
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-semibold mb-2">Security Details</h4>
                            <p className="text-sm text-gray-700">
                              This debt investment is secured by a {investment.securityType?.replace('_', ' ')} 
                              on the underlying property. In the event of default, debt holders have priority 
                              over equity investors in asset recovery.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card>
                    <CardContent className="text-center py-12">
                      <Info className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Debt Not Available</h3>
                      <p className="text-gray-600">This investment opportunity does not include debt participation.</p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                {/* Legal Documents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Legal Documents & Disclosures
                    </CardTitle>
                    <CardDescription>
                      Download and review all investment documents before committing
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {investment.documents.ppm && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">Private Placement Memorandum (PPM)</h4>
                            <p className="text-sm text-gray-600">Complete investment overview and terms • 45 pages</p>
                            <p className="text-xs text-gray-500">Last updated: October 1, 2024</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      )}
                      
                      {investment.documents.termSheet && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">Investment Term Sheet</h4>
                            <p className="text-sm text-gray-600">Key investment terms and conditions • 8 pages</p>
                            <p className="text-xs text-gray-500">Last updated: October 1, 2024</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      )}
                      
                      {investment.documents.subscriptionAgreement && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">Subscription Agreement</h4>
                            <p className="text-sm text-gray-600">Legal agreement for investment participation • 12 pages</p>
                            <p className="text-xs text-gray-500">Must be signed before investment</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      )}
                      
                      {investment.documents.riskDisclosure && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">Risk Disclosure Statement</h4>
                            <p className="text-sm text-gray-600">Important risk factors and disclosures • 6 pages</p>
                            <p className="text-xs text-gray-500">Required reading before investment</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      )}
                      
                      {investment.documents.faq && (
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">Frequently Asked Questions</h4>
                            <p className="text-sm text-gray-600">Common questions and answers • 4 pages</p>
                            <p className="text-xs text-gray-500">Updated weekly</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Project Documents */}
                <Card>
                  <CardHeader>
                    <CardTitle>Project Documentation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Architectural Plans & Renders</h4>
                          <p className="text-sm text-gray-600">Complete architectural drawings and 3D renders</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          View Gallery
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Council Permits & Approvals</h4>
                          <p className="text-sm text-gray-600">Building permits and planning approvals</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Market Valuation Report</h4>
                          <p className="text-sm text-gray-600">Independent valuation by certified appraiser</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Construction Contract</h4>
                          <p className="text-sm text-gray-600">Fixed-price construction agreement</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Title Documents</h4>
                          <p className="text-sm text-gray-600">Certificate of title and property information</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Compliance Documents */}
                <Card>
                  <CardHeader>
                    <CardTitle>Compliance & Regulatory</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">ASIC Compliance Certificate</h4>
                          <p className="text-sm text-gray-600">Australian Securities compliance documentation</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">AML/CTF Compliance</h4>
                          <p className="text-sm text-gray-600">Anti-money laundering compliance documentation</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">Tax Structure Summary</h4>
                          <p className="text-sm text-gray-600">Tax implications and structure overview</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Investment Panel */}
          <div className="space-y-6">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Make Investment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Funding Progress */}
                <div className="space-y-3">
                  <div className="items-center">
                    <h3 className="font-bold text-gray-700 mb-3">Funding Progress</h3>
                    <span className="text-lg font-bold text-green-600">
                      {formatCurrency(investment.currentlyRaised)} / {formatCurrency(investment.totalTargetAmount)}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{formatPercentage(progressPercentage)} funded</span>
                    <span>{investment.currentInvestorCount} investors</span>
                  </div>
                </div>
                {/* Investment Type Selection */}
                {availableTypes.length > 1 && (
                  <div className="space-y-2">
                    <Label>Investment Type</Label>
                    <Select value={selectedType} onValueChange={(value: "equity" | "debt") => setSelectedType(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availableTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Investment Amount */}
                <div className="space-y-2">
                  <Label>Investment Amount</Label>
                  <Input
                    type="number"
                    placeholder={`Minimum ${formatCurrency(investment.minimumInvestment)}`}
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    min={investment.minimumInvestment}
                    max={investment.maximumInvestment}
                    step={investment.stepSize || 1000}
                  />
                  <div className="text-xs text-gray-500">
                    Min: {formatCurrency(investment.minimumInvestment)}
                    {investment.maximumInvestment && ` • Max: ${formatCurrency(investment.maximumInvestment)}`}
                  </div>
                </div>

                {/* Calculation Preview */}
                {calculation && (
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="pt-4 space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Calculator className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold text-blue-900">Investment Breakdown</span>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Investment Amount</span>
                          <span className="font-medium">{formatCurrency(calculation.subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Platform Fee ({formatPercentage(investment.platformFee)})</span>
                          <span className="font-medium">{formatCurrency(calculation.platformFee)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Payment Fee ({formatPercentage(investment.paymentFee)})</span>
                          <span className="font-medium">{formatCurrency(calculation.paymentFee)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-base font-bold">
                          <span>Total Due</span>
                          <span>{formatCurrency(calculation.totalDue)}</span>
                        </div>
                        
                        {selectedType === "equity" && calculation.estimatedOwnership && (
                          <div className="mt-3 p-2 bg-white rounded border">
                            <div className="text-xs text-gray-600">Estimated Ownership</div>
                            <div className="font-bold text-blue-600">
                              {formatPercentage(calculation.estimatedOwnership)}
                            </div>
                          </div>
                        )}
                        
                        {selectedType === "debt" && calculation.expectedCouponSchedule && calculation.expectedCouponSchedule.length > 0 && (
                          <div className="mt-3 p-2 bg-white rounded border">
                            <div className="text-xs text-gray-600">Quarterly Interest Payment</div>
                            <div className="font-bold text-purple-600">
                              {formatCurrency(calculation.expectedCouponSchedule[0].amount)}
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Wallet Balance Section */}
                {Number(investmentAmount) > 0 && (
                  <div className="space-y-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500 rounded-lg">
                          <Wallet className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-emerald-800">Available Wallet Balance</p>
                          <p className="text-lg font-bold text-emerald-600">
                            {formatCurrency(walletBalance.availableBalance)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-emerald-100 text-emerald-700 border-emerald-300">
                          {walletBalance.userName}
                        </Badge>
                        <p className="text-xs text-emerald-600 mt-1">
                          {walletBalance.accountType} account
                        </p>
                      </div>
                    </div>

                    {walletBalance.availableBalance > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="use-wallet" 
                            checked={useWalletFunds}
                            onCheckedChange={(checked) => {
                              setUseWalletFunds(checked as boolean)
                              if (checked) {
                                const maxWalletUsage = Math.min(Number(investmentAmount), walletBalance.availableBalance)
                                setWalletAmount(maxWalletUsage)
                              } else {
                                setWalletAmount(0)
                              }
                            }}
                          />
                          <label htmlFor="use-wallet" className="text-sm font-medium">
                            Use funds from my wallet
                          </label>
                          {useWalletFunds && (
                            <Badge className="bg-blue-100 text-blue-700 text-xs">
                              Save on fees
                            </Badge>
                          )}
                        </div>

                        {useWalletFunds && (
                          <div className="space-y-3">
                            <div>
                              <Label htmlFor="wallet-amount">Amount from Wallet</Label>
                              <Input
                                id="wallet-amount"
                                type="number"
                                value={walletAmount}
                                onChange={(e) => {
                                  const amount = Math.min(
                                    Number(e.target.value) || 0, 
                                    Math.min(Number(investmentAmount), walletBalance.availableBalance)
                                  )
                                  setWalletAmount(amount)
                                }}
                                min={0}
                                max={Math.min(Number(investmentAmount), walletBalance.availableBalance)}
                                step={1000}
                              />
                              <div className="text-xs text-emerald-600 mt-1">
                                Max: {formatCurrency(Math.min(Number(investmentAmount), walletBalance.availableBalance))}
                              </div>
                            </div>

                            {/* Wallet Payment Breakdown */}
                            <div className="p-3 bg-white rounded border">
                              <div className="flex items-center gap-2 mb-2">
                                <Calculator className="w-3 h-3 text-blue-600" />
                                <span className="text-sm font-medium">Payment Breakdown</span>
                              </div>
                              <div className="space-y-1 text-xs">
                                <div className="flex justify-between">
                                  <span className="flex items-center gap-1">
                                    <Wallet className="w-3 h-3 text-emerald-600" />
                                    Wallet Funds
                                  </span>
                                  <span className="font-medium text-emerald-600">
                                    {formatCurrency(walletAmount)}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="flex items-center gap-1">
                                    <CreditCard className="w-3 h-3 text-blue-600" />
                                    Additional Payment
                                  </span>
                                  <span className="font-medium text-blue-600">
                                    {formatCurrency(Number(investmentAmount) - walletAmount)}
                                  </span>
                                </div>
                                <Separator className="my-1" />
                                <div className="flex justify-between font-bold">
                                  <span>Total Investment</span>
                                  <span>{formatCurrency(Number(investmentAmount))}</span>
                                </div>
                              </div>
                            </div>

                            {/* Fee Education Section */}
                            <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                              <div className="flex items-center gap-2 mb-2">
                                <Info className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-medium text-blue-800">Understanding Our Fees</span>
                              </div>
                              <div className="space-y-1 text-xs text-blue-700">
                                <div className="flex justify-between">
                                  <span>Platform Fee:</span>
                                  <span className="font-medium">{formatPercentage(investment.platformFee)} of investment</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Payment Processing:</span>
                                  <span className="font-medium">{formatPercentage(investment.paymentFee)} of payment</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Management Fee:</span>
                                  <span className="font-medium">1.0% annually</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Performance Fee:</span>
                                  <span className="font-medium">15% of profits above 8%</span>
                                </div>
                              </div>
                              <p className="text-xs text-blue-600 mt-2">
                                💡 <strong>What this means:</strong> Our fees are transparent and competitive. Platform and payment fees are one-time charges. Management fees are paid annually only while funds are invested. Performance fees align our success with yours.
                              </p>
                            </div>

                            {/* Fee Savings Indicator */}
                            {walletAmount > 0 && (
                              <div className="flex items-start gap-2 p-2 bg-green-50 border border-green-200 rounded text-xs">
                                <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="font-medium text-green-800">
                                    Fee Savings: {formatCurrency(walletAmount * (investment.paymentFee / 100))}
                                  </p>
                                  <p className="text-green-700">
                                    No payment fees on wallet funds
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Recent Transactions Preview */}
                    {walletBalance.recentTransactions.length > 0 && (
                      <div className="border-t pt-3">
                        <p className="text-xs font-medium text-gray-600 mb-2">Recent Wallet Activity</p>
                        <div className="space-y-1">
                          {walletBalance.recentTransactions.slice(0, 2).map((tx) => (
                            <div key={tx.id} className="flex justify-between items-center text-xs">
                              <span className="text-gray-600 truncate">
                                {tx.description}
                              </span>
                              <span className={`font-medium ${
                                tx.amount > 0 ? 'text-green-600' : 'text-gray-600'
                              }`}>
                                {tx.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Payment Method */}
                {(!useWalletFunds || (Number(investmentAmount) - walletAmount > 0)) && (
                  <div className="space-y-2">
                    <Label>Payment Method {useWalletFunds ? 'for Additional Amount' : ''}</Label>
                  <Select value={selectedPaymentMethod} onValueChange={(value: "card" | "bank_transfer") => setSelectedPaymentMethod(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4" />
                          Credit/Debit Card
                        </div>
                      </SelectItem>
                      <SelectItem value="bank_transfer">
                        <div className="flex items-center gap-2">
                          <Banknote className="h-4 w-4" />
                          Bank Transfer
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  </div>
                )}

                {/* Terms and Conditions */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="terms" 
                      checked={termsAccepted}
                      onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                    />
                    <label htmlFor="terms" className="text-sm leading-relaxed">
                      I have read and agree to the <span className="text-blue-600 underline cursor-pointer">Terms & Conditions</span> and <span className="text-blue-600 underline cursor-pointer">Subscription Agreement</span>
                    </label>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="risk" 
                      checked={riskAcknowledged}
                      onCheckedChange={(checked) => setRiskAcknowledged(checked as boolean)}
                    />
                    <label htmlFor="risk" className="text-sm leading-relaxed">
                      I acknowledge that I have read and understand the risk factors associated with this investment
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
                    size="lg"
                    disabled={!isInvestmentValid()}
                    onClick={handleInvestmentSubmit}
                  >
                    {selectedPaymentMethod === "card" ? "Proceed to Payment" : "Submit Investment Intent"}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => router.push('/marketplace')}
                    className="w-full border-gray-300 hover:bg-gray-50"
                  >
                    Trade on Marketplace
                  </Button>
                </div>

                {!isInvestmentValid() && (
                  <div className="text-xs text-gray-500 space-y-1">
                    {Number(investmentAmount) < investment.minimumInvestment && (
                      <div>• Minimum investment: {formatCurrency(investment.minimumInvestment)}</div>
                    )}
                    {!termsAccepted && <div>• Please accept terms and conditions</div>}
                    {!riskAcknowledged && <div>• Please acknowledge risk factors</div>}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
