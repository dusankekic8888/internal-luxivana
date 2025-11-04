"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Wallet, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  ArrowRight,
  CheckCircle,
  Info,
  Calculator,
  PiggyBank,
  Banknote,
  Star,
  Shield
} from "lucide-react"

interface InvestorPayout {
  id: string
  projectName: string
  originalInvestment: number
  returnAmount: number
  returnPercentage: number
  receivedAt: string
  status: "received" | "decision_pending"
}

interface AvailableInvestment {
  id: string
  title: string
  type: "equity" | "debt" | "mixed"
  minimumInvestment: number
  expectedReturn: number
  duration: string
  riskLevel: "low" | "medium" | "high"
  currentlyRaised: number
  targetAmount: number
  location: string
  featured: boolean
}

interface InvestorPayoutDecisionProps {
  payout: InvestorPayout
  walletBalance: number
  availableInvestments: AvailableInvestment[]
  onCashOut: (amount: number, method: string) => void
  onReinvest: (investments: Array<{ id: string, amount: number }>) => void
  onPartialDecision: (cashOut: number, reinvest: number, investments: Array<{ id: string, amount: number }>) => void
}

export function InvestorPayoutDecision({ 
  payout, 
  walletBalance,
  availableInvestments,
  onCashOut,
  onReinvest,
  onPartialDecision
}: InvestorPayoutDecisionProps) {
  const router = useRouter()
  const [decision, setDecision] = useState<"cashout" | "reinvest" | "partial" | null>(null)
  const [cashoutAmount, setCashoutAmount] = useState(payout.returnAmount)
  const [cashoutMethod, setCashoutMethod] = useState<"bank" | "paypal">("bank")
  const [selectedInvestments, setSelectedInvestments] = useState<Array<{ id: string, amount: number }>>([])
  const [partialCashout, setPartialCashout] = useState(0)
  const [partialReinvest, setPartialReinvest] = useState(payout.returnAmount)
  const [termsAccepted, setTermsAccepted] = useState(false)

  const totalWalletAfterPayout = walletBalance + payout.returnAmount

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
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

  const addToInvestment = (investmentId: string, amount: number) => {
    setSelectedInvestments(prev => {
      const existing = prev.find(inv => inv.id === investmentId)
      if (existing) {
        return prev.map(inv => 
          inv.id === investmentId 
            ? { ...inv, amount: inv.amount + amount }
            : inv
        )
      } else {
        return [...prev, { id: investmentId, amount }]
      }
    })
  }

  const removeFromInvestment = (investmentId: string) => {
    setSelectedInvestments(prev => prev.filter(inv => inv.id !== investmentId))
  }

  const getTotalSelectedAmount = () => {
    return selectedInvestments.reduce((total, inv) => total + inv.amount, 0)
  }

  const getRemainingAmount = () => {
    return decision === "partial" 
      ? partialReinvest - getTotalSelectedAmount()
      : payout.returnAmount - getTotalSelectedAmount()
  }

  const handlePartialChange = (type: "cashout" | "reinvest", value: number) => {
    if (type === "cashout") {
      setPartialCashout(value)
      setPartialReinvest(payout.returnAmount - value)
    } else {
      setPartialReinvest(value)
      setPartialCashout(payout.returnAmount - value)
    }
    // Clear selected investments if reinvest amount changes
    if (type === "reinvest") {
      setSelectedInvestments([])
    }
  }

  const handleFinalSubmit = () => {
    if (!termsAccepted) return

    switch (decision) {
      case "cashout":
        onCashOut(cashoutAmount, cashoutMethod)
        break
      case "reinvest":
        onReinvest(selectedInvestments)
        break
      case "partial":
        onPartialDecision(partialCashout, partialReinvest, selectedInvestments)
        break
    }
  }

  const isDecisionValid = () => {
    if (!decision || !termsAccepted) return false
    
    switch (decision) {
      case "cashout":
        return cashoutAmount > 0
      case "reinvest":
        return getTotalSelectedAmount() === payout.returnAmount
      case "partial":
        return partialCashout + partialReinvest === payout.returnAmount && 
               getTotalSelectedAmount() === partialReinvest
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Investment Returns Received</h1>
              <p className="text-lg text-gray-600 mt-2">Choose how to use your returns from {payout.projectName}</p>
            </div>
            <Badge className="bg-green-100 text-green-800">
              {formatPercentage(payout.returnPercentage)} Return
            </Badge>
          </div>
        </div>

        {/* Payout Summary */}
        <Card className="mb-8 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Investment Return Received
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-sm text-gray-600">Original Investment</div>
                <div className="text-xl font-bold">{formatCurrency(payout.originalInvestment)}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Total Return</div>
                <div className="text-xl font-bold text-green-600">{formatCurrency(payout.returnAmount)}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Profit</div>
                <div className="text-xl font-bold text-green-600">
                  {formatCurrency(payout.returnAmount - payout.originalInvestment)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600">Return %</div>
                <div className="text-xl font-bold text-green-600">{formatPercentage(payout.returnPercentage)}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Decision Options */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>What would you like to do with your returns?</CardTitle>
                <CardDescription>
                  Choose how to use your {formatCurrency(payout.returnAmount)} return
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card 
                    className={`cursor-pointer transition-all ${
                      decision === "cashout" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setDecision("cashout")}
                  >
                    <CardContent className="p-4 text-center">
                      <Banknote className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                      <h3 className="font-semibold mb-2">Cash Out</h3>
                      <p className="text-sm text-gray-600">Transfer to your bank account</p>
                    </CardContent>
                  </Card>

                  <Card 
                    className={`cursor-pointer transition-all ${
                      decision === "reinvest" ? "ring-2 ring-green-500 bg-green-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setDecision("reinvest")}
                  >
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="w-8 h-8 mx-auto mb-3 text-green-600" />
                      <h3 className="font-semibold mb-2">Reinvest All</h3>
                      <p className="text-sm text-gray-600">Invest in new opportunities</p>
                    </CardContent>
                  </Card>

                  <Card 
                    className={`cursor-pointer transition-all ${
                      decision === "partial" ? "ring-2 ring-purple-500 bg-purple-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setDecision("partial")}
                  >
                    <CardContent className="p-4 text-center">
                      <PiggyBank className="w-8 h-8 mx-auto mb-3 text-purple-600" />
                      <h3 className="font-semibold mb-2">Split</h3>
                      <p className="text-sm text-gray-600">Cash out some, reinvest some</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Decision-specific content */}
            {decision === "cashout" && (
              <Card>
                <CardHeader>
                  <CardTitle>Cash Out Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Amount to Cash Out</Label>
                    <Input
                      type="number"
                      value={cashoutAmount}
                      onChange={(e) => setCashoutAmount(Number(e.target.value))}
                      max={payout.returnAmount}
                      min={0}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Transfer Method</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <Card 
                        className={`cursor-pointer ${cashoutMethod === "bank" ? "ring-2 ring-blue-500" : ""}`}
                        onClick={() => setCashoutMethod("bank")}
                      >
                        <CardContent className="p-3 text-center">
                          <p className="font-medium">Bank Transfer</p>
                          <p className="text-xs text-gray-600">1-2 business days</p>
                        </CardContent>
                      </Card>
                      <Card 
                        className={`cursor-pointer ${cashoutMethod === "paypal" ? "ring-2 ring-blue-500" : ""}`}
                        onClick={() => setCashoutMethod("paypal")}
                      >
                        <CardContent className="p-3 text-center">
                          <p className="font-medium">PayPal</p>
                          <p className="text-xs text-gray-600">Instant transfer</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Tax Consideration</AlertTitle>
                    <AlertDescription>
                      Capital gains tax may apply to your profit of {formatCurrency(payout.returnAmount - payout.originalInvestment)}. 
                      Consider consulting a tax advisor.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}

            {decision === "partial" && (
              <Card>
                <CardHeader>
                  <CardTitle>Split Your Returns</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Cash Out Amount</Label>
                      <Input
                        type="number"
                        value={partialCashout}
                        onChange={(e) => handlePartialChange("cashout", Number(e.target.value))}
                        max={payout.returnAmount}
                        min={0}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Reinvest Amount</Label>
                      <Input
                        type="number"
                        value={partialReinvest}
                        onChange={(e) => handlePartialChange("reinvest", Number(e.target.value))}
                        max={payout.returnAmount}
                        min={0}
                      />
                    </div>
                  </div>
                  
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between text-sm">
                      <span>Total: {formatCurrency(partialCashout + partialReinvest)}</span>
                      <span>Available: {formatCurrency(payout.returnAmount)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {(decision === "reinvest" || decision === "partial") && (
              <Card>
                <CardHeader>
                  <CardTitle>Available Investment Opportunities</CardTitle>
                  <CardDescription>
                    Select investments for your {decision === "partial" ? formatCurrency(partialReinvest) : formatCurrency(payout.returnAmount)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {availableInvestments.map((investment) => (
                      <Card key={investment.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{investment.title}</h3>
                              {investment.featured && <Star className="w-4 h-4 text-yellow-500" />}
                              <Badge className={getTypeColor(investment.type)}>
                                {investment.type}
                              </Badge>
                              <Badge className={getRiskColor(investment.riskLevel)}>
                                {investment.riskLevel} risk
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{investment.location}</p>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <span className="text-gray-600">Min Investment:</span>
                                <p className="font-medium">{formatCurrency(investment.minimumInvestment)}</p>
                              </div>
                              <div>
                                <span className="text-gray-600">Expected Return:</span>
                                <p className="font-medium">{formatPercentage(investment.expectedReturn)}</p>
                              </div>
                              <div>
                                <span className="text-gray-600">Duration:</span>
                                <p className="font-medium">{investment.duration}</p>
                              </div>
                            </div>
                            <div className="mt-2">
                              <Progress 
                                value={(investment.currentlyRaised / investment.targetAmount) * 100} 
                                className="h-2" 
                              />
                              <p className="text-xs text-gray-600 mt-1">
                                {formatCurrency(investment.currentlyRaised)} of {formatCurrency(investment.targetAmount)} raised
                              </p>
                            </div>
                          </div>
                          
                          <div className="ml-4 space-y-2">
                            <Input
                              type="number"
                              placeholder="Amount"
                              min={investment.minimumInvestment}
                              step={1000}
                              className="w-32"
                              onChange={(e) => {
                                const amount = Number(e.target.value)
                                if (amount >= investment.minimumInvestment) {
                                  addToInvestment(investment.id, amount)
                                }
                              }}
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => addToInvestment(investment.id, investment.minimumInvestment)}
                              disabled={getRemainingAmount() < investment.minimumInvestment}
                            >
                              Quick Add
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {selectedInvestments.length > 0 && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-3">Selected Investments</h4>
                      <div className="space-y-2">
                        {selectedInvestments.map((inv) => {
                          const investment = availableInvestments.find(i => i.id === inv.id)
                          return (
                            <div key={inv.id} className="flex justify-between items-center">
                              <span className="text-sm">{investment?.title}</span>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{formatCurrency(inv.amount)}</span>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => removeFromInvestment(inv.id)}
                                >
                                  Remove
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <Separator className="my-3" />
                      <div className="flex justify-between font-medium">
                        <span>Total Selected:</span>
                        <span>{formatCurrency(getTotalSelectedAmount())}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Remaining:</span>
                        <span>{formatCurrency(getRemainingAmount())}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {decision && (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-2 mb-4">
                    <Checkbox
                      checked={termsAccepted}
                      onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                    />
                    <label className="text-sm leading-relaxed">
                      I understand the tax implications and confirm my decision to {decision === "cashout" ? "cash out" : decision === "reinvest" ? "reinvest" : "split"} my returns.
                    </label>
                  </div>

                  <Button
                    onClick={handleFinalSubmit}
                    disabled={!isDecisionValid()}
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                  >
                    Confirm {decision === "cashout" ? "Cash Out" : decision === "reinvest" ? "Reinvestment" : "Split Decision"}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Wallet Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="w-5 h-5" />
                  Wallet Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Balance</span>
                    <span className="font-medium">{formatCurrency(walletBalance)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Return</span>
                    <span className="font-medium text-green-600">+{formatCurrency(payout.returnAmount)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Available</span>
                    <span>{formatCurrency(totalWalletAfterPayout)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Benefits of Reinvesting</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Shield className="w-4 h-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Compound Growth</p>
                      <p className="text-xs text-gray-600">Grow your wealth faster with reinvested returns</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-4 h-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Diversification</p>
                      <p className="text-xs text-gray-600">Spread risk across multiple properties</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-4 h-4 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">No Transaction Fees</p>
                      <p className="text-xs text-gray-600">Reinvest without withdrawal fees</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {decision === "cashout" && (
              <Card>
                <CardHeader>
                  <CardTitle>Cash Out Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Amount</span>
                      <span className="font-medium">{formatCurrency(cashoutAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Method</span>
                      <span className="font-medium">{cashoutMethod === "bank" ? "Bank Transfer" : "PayPal"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processing Time</span>
                      <span className="text-sm">{cashoutMethod === "bank" ? "1-2 days" : "Instant"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}