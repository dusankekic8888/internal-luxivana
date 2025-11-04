"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { 
  Building2, 
  TrendingUp, 
  DollarSign, 
  CreditCard,
  Banknote,
  Calculator,
  Wallet,
  ArrowDownLeft,
  CheckCircle,
  AlertCircle,
  Info,
  RefreshCw,
  Users
} from "lucide-react"
import { INVESTMENT_SCENARIOS, type InvestorWalletBalance } from "@/lib/wallet-sample-data"

interface InvestmentWithWalletProps {
  projectName: string
  minimumInvestment: number
  maximumInvestment?: number
  targetIRR: number
  projectDuration: number
  onInvestmentComplete: (investment: any) => void
}

export function InvestmentWithWallet({ 
  projectName,
  minimumInvestment, 
  maximumInvestment,
  targetIRR,
  projectDuration,
  onInvestmentComplete 
}: InvestmentWithWalletProps) {
  const router = useRouter()
  const [selectedScenario, setSelectedScenario] = useState(INVESTMENT_SCENARIOS[1]) // Default to moderate balance
  const [investmentAmount, setInvestmentAmount] = useState("")
  const [walletAmount, setWalletAmount] = useState(0)
  const [additionalAmount, setAdditionalAmount] = useState(0)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"card" | "bank_transfer">("card")
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [riskAcknowledged, setRiskAcknowledged] = useState(false)
  const [useWalletFunds, setUseWalletFunds] = useState(false)

  const totalInvestmentAmount = Number(investmentAmount) || 0
  const availableWalletBalance = selectedScenario.walletBalance
  const maxWalletUsage = Math.min(totalInvestmentAmount, availableWalletBalance)

  // Calculate fees
  const platformFeeRate = 0.015 // 1.5%
  const paymentFeeRate = selectedPaymentMethod === "card" ? 0.029 : 0.005 // 2.9% card, 0.5% bank

  const walletPortion = useWalletFunds ? walletAmount : 0
  const additionalPortion = totalInvestmentAmount - walletPortion

  const platformFee = totalInvestmentAmount * platformFeeRate
  const paymentFee = additionalPortion * paymentFeeRate // Only on additional amount, not wallet funds
  const totalFees = platformFee + paymentFee
  const totalDue = totalInvestmentAmount + totalFees

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (rate: number) => {
    return `${(rate * 100).toFixed(1)}%`
  }

  // Update wallet usage when investment amount changes
  useEffect(() => {
    if (useWalletFunds && totalInvestmentAmount > 0) {
      const suggestedWalletUsage = Math.min(totalInvestmentAmount, availableWalletBalance)
      setWalletAmount(suggestedWalletUsage)
      setAdditionalAmount(Math.max(0, totalInvestmentAmount - suggestedWalletUsage))
    } else {
      setWalletAmount(0)
      setAdditionalAmount(totalInvestmentAmount)
    }
  }, [totalInvestmentAmount, useWalletFunds, availableWalletBalance])

  const isInvestmentValid = () => {
    return totalInvestmentAmount >= minimumInvestment && 
           (!maximumInvestment || totalInvestmentAmount <= maximumInvestment) &&
           termsAccepted && 
           riskAcknowledged &&
           (walletPortion + additionalPortion === totalInvestmentAmount)
  }

  const handleInvestmentSubmit = () => {
    if (!isInvestmentValid()) return

    const investmentData = {
      projectName,
      totalAmount: totalInvestmentAmount,
      walletAmount: walletPortion,
      additionalAmount: additionalPortion,
      paymentMethod: selectedPaymentMethod,
      fees: {
        platformFee,
        paymentFee,
        total: totalFees
      },
      totalDue,
      timestamp: new Date().toISOString()
    }

    console.log('Investment submission:', investmentData)
    onInvestmentComplete(investmentData)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Scenario Selection */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Investor Scenario Selection
          </CardTitle>
          <CardDescription>
            Choose different investor wallet balance scenarios to test the investment flow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="scenario-select">Select Investor Scenario</Label>
              <Select 
                value={selectedScenario.name} 
                onValueChange={(value) => {
                  const scenario = INVESTMENT_SCENARIOS.find(s => s.name === value) || INVESTMENT_SCENARIOS[0]
                  setSelectedScenario(scenario)
                  setInvestmentAmount(scenario.suggestedInvestment.toString())
                  setUseWalletFunds(false)
                  setWalletAmount(0)
                  setAdditionalAmount(0)
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INVESTMENT_SCENARIOS.map((scenario) => (
                    <SelectItem key={scenario.name} value={scenario.name}>
                      <div>
                        <div className="font-medium">{scenario.name}</div>
                        <div className="text-xs text-gray-500">
                          Wallet: {formatCurrency(scenario.walletBalance)} • Suggested: {formatCurrency(scenario.suggestedInvestment)}
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="p-3 bg-white rounded border-l-4 border-blue-500">
              <p className="text-sm font-medium text-blue-800">{selectedScenario.description}</p>
              <p className="text-xs text-blue-600 mt-1">{selectedScenario.scenario}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Wallet Balance Card */}
      <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500 rounded-lg">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Available Wallet Balance</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(availableWalletBalance)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge className={`${availableWalletBalance > 0 ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : 'bg-gray-100 text-gray-700 border-gray-300'}`}>
                  {availableWalletBalance > 0 ? 'Funds Available' : 'No Funds'}
                </Badge>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedScenario.name}
                </p>
              </div>
            </div>
            
            {/* Balance breakdown for scenarios with funds */}
            {availableWalletBalance > 0 && (
              <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Recent Distributions</p>
                  <p className="text-sm font-medium text-blue-600">
                    {formatCurrency(Math.floor(availableWalletBalance * 0.6))}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Deposits & Other</p>
                  <p className="text-sm font-medium text-purple-600">
                    {formatCurrency(Math.floor(availableWalletBalance * 0.4))}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Investment Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            Make Investment
          </CardTitle>
          <CardDescription>
            Invest in {projectName} - {formatPercentage(targetIRR/100)} target returns over {projectDuration} months
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Investment Amount */}
          <div className="space-y-2">
            <Label htmlFor="investment-amount">Total Investment Amount</Label>
            <Input
              id="investment-amount"
              type="number"
              placeholder={`Minimum ${formatCurrency(minimumInvestment)}`}
              value={investmentAmount}
              onChange={(e) => setInvestmentAmount(e.target.value)}
              min={minimumInvestment}
              max={maximumInvestment}
              step={1000}
            />
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>
                Min: {formatCurrency(minimumInvestment)}
                {maximumInvestment && ` • Max: ${formatCurrency(maximumInvestment)}`}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setInvestmentAmount(selectedScenario.suggestedInvestment.toString())}
                className="h-6 px-2 text-xs"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Use suggested: {formatCurrency(selectedScenario.suggestedInvestment)}
              </Button>
            </div>
          </div>

          {/* Wallet Integration */}
          {totalInvestmentAmount > 0 && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="use-wallet" 
                    checked={useWalletFunds}
                    onCheckedChange={(checked) => setUseWalletFunds(checked as boolean)}
                  />
                  <label htmlFor="use-wallet" className="text-sm font-medium">
                    Use funds from my wallet
                  </label>
                </div>
                {useWalletFunds && (
                  <Badge className="bg-blue-100 text-blue-700">
                    Save on fees
                  </Badge>
                )}
              </div>

              {useWalletFunds && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="wallet-amount">From Wallet</Label>
                      <Input
                        id="wallet-amount"
                        type="number"
                        value={walletAmount}
                        onChange={(e) => {
                          const amount = Math.min(Number(e.target.value) || 0, maxWalletUsage)
                          setWalletAmount(amount)
                          setAdditionalAmount(totalInvestmentAmount - amount)
                        }}
                        min={0}
                        max={maxWalletUsage}
                        step={1000}
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        Max: {formatCurrency(maxWalletUsage)}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="additional-amount">Additional Payment</Label>
                      <Input
                        id="additional-amount"
                        type="number"
                        value={additionalAmount}
                        onChange={(e) => {
                          const amount = Number(e.target.value) || 0
                          setAdditionalAmount(amount)
                          setWalletAmount(totalInvestmentAmount - amount)
                        }}
                        min={0}
                        step={1000}
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        Requires payment method
                      </div>
                    </div>
                  </div>

                  {/* Visual Breakdown */}
                  <div className="p-3 bg-white rounded border">
                    <div className="flex items-center gap-2 mb-2">
                      <Calculator className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium">Payment Breakdown</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="flex items-center gap-2">
                          <Wallet className="w-3 h-3 text-emerald-600" />
                          Wallet Funds
                        </span>
                        <span className="font-medium text-emerald-600">
                          {formatCurrency(walletPortion)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="flex items-center gap-2">
                          {selectedPaymentMethod === "card" ? (
                            <CreditCard className="w-3 h-3 text-blue-600" />
                          ) : (
                            <Banknote className="w-3 h-3 text-blue-600" />
                          )}
                          {selectedPaymentMethod === "card" ? "Card Payment" : "Bank Transfer"}
                        </span>
                        <span className="font-medium text-blue-600">
                          {formatCurrency(additionalPortion)}
                        </span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-bold">
                        <span>Total Investment</span>
                        <span>{formatCurrency(totalInvestmentAmount)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Savings indicator */}
                  {walletPortion > 0 && (
                    <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-medium text-green-800">
                          Payment Fee Savings: {formatCurrency(walletPortion * paymentFeeRate)}
                        </p>
                        <p className="text-green-700">
                          No payment fees charged on wallet funds
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Payment Method Selection (only if additional payment needed) */}
          {additionalAmount > 0 && (
            <div className="space-y-2">
              <Label>Payment Method for Additional Amount</Label>
              <Select 
                value={selectedPaymentMethod} 
                onValueChange={(value: "card" | "bank_transfer") => setSelectedPaymentMethod(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Credit/Debit Card (2.9% fee)
                    </div>
                  </SelectItem>
                  <SelectItem value="bank_transfer">
                    <div className="flex items-center gap-2">
                      <Banknote className="h-4 w-4" />
                      Bank Transfer (0.5% fee)
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Calculation Summary */}
          {totalInvestmentAmount > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <Calculator className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold text-blue-900">Investment Summary</span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Investment Amount</span>
                    <span className="font-medium">{formatCurrency(totalInvestmentAmount)}</span>
                  </div>
                  
                  {walletPortion > 0 && (
                    <div className="ml-4 space-y-1 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>• From Wallet</span>
                        <span>{formatCurrency(walletPortion)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>• Additional Payment</span>
                        <span>{formatCurrency(additionalPortion)}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span>Platform Fee (1.5%)</span>
                    <span className="font-medium">{formatCurrency(platformFee)}</span>
                  </div>
                  
                  {additionalAmount > 0 && (
                    <div className="flex justify-between">
                      <span>Payment Fee ({formatPercentage(paymentFeeRate)})</span>
                      <span className="font-medium">{formatCurrency(paymentFee)}</span>
                    </div>
                  )}
                  
                  <Separator />
                  <div className="flex justify-between text-base font-bold">
                    <span>Total Due</span>
                    <span>{formatCurrency(totalDue)}</span>
                  </div>

                  {walletPortion > 0 && (
                    <div className="mt-2 p-2 bg-white rounded border-l-4 border-green-500">
                      <div className="text-xs text-green-700 font-medium">
                        Wallet payment: {formatCurrency(walletPortion)} (no payment fees)
                      </div>
                      <div className="text-xs text-blue-700 font-medium">
                        {selectedPaymentMethod === "card" ? "Card" : "Bank"} payment: {formatCurrency(additionalPortion + paymentFee)}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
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

          {/* Action Button */}
          <Button 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" 
            size="lg"
            disabled={!isInvestmentValid()}
            onClick={handleInvestmentSubmit}
          >
            {additionalAmount > 0 
              ? (selectedPaymentMethod === "card" ? "Proceed to Payment" : "Submit Investment Intent")
              : "Complete Investment with Wallet Funds"
            }
          </Button>

          {!isInvestmentValid() && (
            <div className="text-xs text-red-600 space-y-1 p-3 bg-red-50 rounded border border-red-200">
              <div className="flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4" />
                Please complete the following:
              </div>
              {Number(investmentAmount) < minimumInvestment && (
                <div>• Minimum investment: {formatCurrency(minimumInvestment)}</div>
              )}
              {!termsAccepted && <div>• Accept terms and conditions</div>}
              {!riskAcknowledged && <div>• Acknowledge risk factors</div>}
              {walletPortion + additionalPortion !== totalInvestmentAmount && (
                <div>• Payment amounts must equal total investment</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}