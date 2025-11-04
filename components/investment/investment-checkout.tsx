"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Calculator,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  CreditCard,
  FileText,
  Shield,
  TrendingUp,
  Receipt,
  Clock,
  Info,
  Mail
} from "lucide-react"
import { 
  InvestmentOpportunity,
  InvestmentCalculation,
  InvestorProfile,
  PaymentDetails
} from "@/lib/admin-types"
import { format, addMonths } from "date-fns"

interface InvestmentCheckoutProps {
  opportunity: InvestmentOpportunity
  investorProfile: InvestorProfile
  onCalculateTerms: (amount: number) => Promise<InvestmentCalculation>
  onProcessPayment: (amount: number, paymentMethod: string) => Promise<PaymentDetails>
  onSubmitInvestment: (calculationId: string, paymentId: string) => Promise<void>
}

export function InvestmentCheckout({
  opportunity,
  investorProfile,
  onCalculateTerms,
  onProcessPayment,
  onSubmitInvestment
}: InvestmentCheckoutProps) {
  const [investmentAmount, setInvestmentAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [calculation, setCalculation] = useState<InvestmentCalculation | null>(null)
  const [payment, setPayment] = useState<PaymentDetails | null>(null)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<"amount" | "terms" | "payment" | "confirmation">("amount")
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [acceptedRisks, setAcceptedRisks] = useState(false)

  const [formErrors, setFormErrors] = useState<string[]>([])

  const validateAmount = (amount: string) => {
    const errors: string[] = []
    const numAmount = parseFloat(amount)

    if (!amount || isNaN(numAmount)) {
      errors.push("Please enter a valid investment amount")
    } else {
      if (numAmount < opportunity.minimumInvestment) {
        errors.push(`Minimum investment is $${opportunity.minimumInvestment.toLocaleString()}`)
      }
      if (opportunity.maximumInvestment && numAmount > opportunity.maximumInvestment) {
        errors.push(`Maximum investment is $${opportunity.maximumInvestment.toLocaleString()}`)
      }
      if (numAmount > investorProfile.investmentCapacity) {
        errors.push(`Amount exceeds your investment capacity of $${investorProfile.investmentCapacity.toLocaleString()}`)
      }
    }

    return errors
  }

  const handleCalculateTerms = async () => {
    const errors = validateAmount(investmentAmount)
    setFormErrors(errors)

    if (errors.length > 0) return

    setLoading(true)
    try {
      const calc = await onCalculateTerms(parseFloat(investmentAmount))
      setCalculation(calc)
      setStep("terms")
    } catch (error) {
      setFormErrors(["Failed to calculate investment terms. Please try again."])
    } finally {
      setLoading(false)
    }
  }

  const handleProceedToPayment = () => {
    if (!acceptedTerms || !acceptedRisks) {
      setFormErrors(["Please accept all terms and conditions before proceeding"])
      return
    }
    setFormErrors([])
    setStep("payment")
  }

  const handleProcessPayment = async () => {
    if (!paymentMethod) {
      setFormErrors(["Please select a payment method"])
      return
    }

    if (!calculation) {
      setFormErrors(["Investment calculation not available"])
      return
    }

    setLoading(true)
    try {
      const paymentDetails = await onProcessPayment(calculation.calculatedTerms.finalInvestmentAmount, paymentMethod)
      setPayment(paymentDetails)
      setStep("confirmation")
    } catch (error) {
      setFormErrors(["Payment processing failed. Please try again."])
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmInvestment = async () => {
    if (!calculation || !payment) return

    setLoading(true)
    try {
      await onSubmitInvestment(calculation.id, payment.id)
      // Redirect to success page or show success message
    } catch (error) {
      setFormErrors(["Failed to submit investment. Please contact support."])
    } finally {
      setLoading(false)
    }
  }

  const getSuitabilityColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-600"
      case "medium": return "text-yellow-600"
      case "high": return "text-red-600"
      default: return "text-gray-600"
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {opportunity.type === "equity" ? (
              <TrendingUp className="h-5 w-5" />
            ) : (
              <Receipt className="h-5 w-5" />
            )}
            {opportunity.projectName}
          </CardTitle>
          <CardDescription>
            {opportunity.type === "equity" ? "Equity Investment" : "Debt Investment"} •
            {opportunity.type === "equity" ? `${opportunity.equityPercentage}% equity available` : `${opportunity.interestRate}% interest rate`} •
            <Badge variant="outline" className={getRiskColor(opportunity.riskRating)}>
              {opportunity.riskRating} risk
            </Badge>
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4">
        {[
          { key: "amount", label: "Amount", icon: DollarSign },
          { key: "terms", label: "Terms", icon: FileText },
          { key: "payment", label: "Payment", icon: CreditCard },
          { key: "confirmation", label: "Confirm", icon: CheckCircle }
        ].map((stepItem, index) => {
          const Icon = stepItem.icon
          const isActive = step === stepItem.key
          const isCompleted = ["amount", "terms", "payment", "confirmation"].indexOf(step) > index

          return (
            <div key={stepItem.key} className="flex items-center">
              <div className={`
                flex items-center justify-center w-10 h-10 rounded-full border-2
                ${isActive ? "border-blue-500 bg-blue-50 text-blue-600" : 
                  isCompleted ? "border-green-500 bg-green-50 text-green-600" : 
                  "border-gray-300 bg-gray-50 text-gray-400"}
              `}>
                <Icon className="h-5 w-5" />
              </div>
              <span className={`ml-2 text-sm font-medium ${isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-gray-400"}`}>
                {stepItem.label}
              </span>
              {index < 3 && <div className="w-12 h-0.5 bg-gray-300 ml-4" />}
            </div>
          )
        })}
      </div>

      {/* Error Display */}
      {formErrors.length > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">Please fix the following issues:</AlertTitle>
          <AlertDescription className="text-red-700">
            <ul className="list-disc list-inside space-y-1">
              {formErrors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Step 1: Investment Amount */}
      {step === "amount" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Investment Amount
            </CardTitle>
            <CardDescription>
              Enter the amount you wish to invest in this opportunity
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="investment-amount">Investment Amount (AUD)</Label>
                <Input
                  id="investment-amount"
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(e.target.value)}
                  placeholder={opportunity.minimumInvestment.toString()}
                  className="text-lg font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium">Minimum Investment:</span>
                  <div>${opportunity.minimumInvestment.toLocaleString()}</div>
                </div>
                {opportunity.maximumInvestment && (
                  <div>
                    <span className="font-medium">Maximum Investment:</span>
                    <div>${opportunity.maximumInvestment.toLocaleString()}</div>
                  </div>
                )}
                <div>
                  <span className="font-medium">Your Investment Capacity:</span>
                  <div>${investorProfile.investmentCapacity.toLocaleString()}</div>
                </div>
                <div>
                  <span className="font-medium">Target Amount:</span>
                  <div>${opportunity.targetAmount.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div className="space-y-2">
              <Label>Quick Select</Label>
              <div className="flex gap-2">
                {[
                  opportunity.minimumInvestment,
                  opportunity.minimumInvestment * 2,
                  opportunity.minimumInvestment * 5,
                  opportunity.minimumInvestment * 10
                ].filter(amount => amount <= (opportunity.maximumInvestment || Infinity))
                 .filter(amount => amount <= investorProfile.investmentCapacity)
                 .map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    size="sm"
                    onClick={() => setInvestmentAmount(amount.toString())}
                  >
                    ${amount.toLocaleString()}
                  </Button>
                ))}
              </div>
            </div>

            <Button 
              onClick={handleCalculateTerms}
              disabled={loading || !investmentAmount}
              className="w-full"
            >
              {loading ? (
                <>
                  <Calculator className="h-4 w-4 mr-2 animate-spin" />
                  Calculating Terms...
                </>
              ) : (
                <>
                  <Calculator className="h-4 w-4 mr-2" />
                  Calculate Investment Terms
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Terms Review */}
      {step === "terms" && calculation && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Investment Terms
              </CardTitle>
              <CardDescription>
                Review your investment terms and projected returns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Investment Summary */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Investment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Requested Amount:</span>
                      <span className="font-medium">${calculation.requestedAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Entry Fee:</span>
                      <span className="font-medium">${calculation.fees.entryFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Management Fee (Annual):</span>
                      <span className="font-medium">${calculation.fees.managementFee.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Final Investment Amount:</span>
                      <span>${calculation.calculatedTerms.finalInvestmentAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Investment Terms</h4>
                  <div className="space-y-2 text-sm">
                    {calculation.calculatedTerms.equityPercentage && (
                      <div className="flex justify-between">
                        <span>Equity Share:</span>
                        <span className="font-medium">{calculation.calculatedTerms.equityPercentage}%</span>
                      </div>
                    )}
                    {calculation.calculatedTerms.interestRate && (
                      <div className="flex justify-between">
                        <span>Interest Rate:</span>
                        <span className="font-medium">{calculation.calculatedTerms.interestRate}%</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Minimum Holding Period:</span>
                      <span className="font-medium">{calculation.calculatedTerms.minimumHoldingPeriod} months</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Expected First Return:</span>
                      <span className="font-medium">{format(calculation.calculatedTerms.expectedFirstReturn, "MMM yyyy")}</span>
                    </div>
                    {calculation.calculatedTerms.maturityDate && (
                      <div className="flex justify-between">
                        <span>Maturity Date:</span>
                        <span className="font-medium">{format(calculation.calculatedTerms.maturityDate, "MMM dd, yyyy")}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Projected Returns */}
              <div className="space-y-4">
                <h4 className="font-semibold">Projected Returns</h4>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { scenario: "Conservative", data: calculation.projectedReturns.conservativeScenario, color: "text-red-600" },
                    { scenario: "Base Case", data: calculation.projectedReturns.baseScenario, color: "text-blue-600" },
                    { scenario: "Optimistic", data: calculation.projectedReturns.optimisticScenario, color: "text-green-600" }
                  ].map(({ scenario, data, color }) => (
                    <Card key={scenario} className="p-4">
                      <h5 className={`font-medium ${color}`}>{scenario}</h5>
                      <div className="text-sm space-y-1 mt-2">
                        <div>Total Return: <span className="font-medium">${data.totalReturn.toLocaleString()}</span></div>
                        <div>Annual Return: <span className="font-medium">{data.annualizedReturn.toFixed(1)}%</span></div>
                        <div>Probability: <span className="font-medium">{data.probabilityOfAchievement}%</span></div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="space-y-4">
                <h4 className="font-semibold">Risk Assessment</h4>
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span>Suitability Score:</span>
                    <span className={`font-semibold text-lg ${getSuitabilityColor(calculation.riskAssessment.suitabilityScore)}`}>
                      {calculation.riskAssessment.suitabilityScore}/100
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <div>Overall Risk: <span className={`font-medium ${getRiskColor(calculation.riskAssessment.overallRisk)}`}>
                      {calculation.riskAssessment.overallRisk.toUpperCase()}
                    </span></div>
                    <div>Recommended Portfolio Allocation: {calculation.riskAssessment.recommendedAllocation}%</div>
                  </div>
                </div>
              </div>

              {/* Terms Acceptance */}
              <div className="space-y-4">
                <h4 className="font-semibold">Terms and Conditions</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="accept-terms"
                      checked={acceptedTerms}
                      onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                    />
                    <Label htmlFor="accept-terms" className="text-sm">
                      I have read and accept the investment terms, conditions, and product disclosure statement
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="accept-risks"
                      checked={acceptedRisks}
                      onCheckedChange={(checked) => setAcceptedRisks(checked as boolean)}
                    />
                    <Label htmlFor="accept-risks" className="text-sm">
                      I understand the risks associated with this investment and acknowledge that I may lose some or all of my investment
                    </Label>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep("amount")}>
                  Back to Amount
                </Button>
                <Button 
                  onClick={handleProceedToPayment}
                  disabled={!acceptedTerms || !acceptedRisks}
                  className="flex-1"
                >
                  Proceed to Payment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === "payment" && calculation && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Method
            </CardTitle>
            <CardDescription>
              Choose your preferred payment method for this investment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 text-blue-800 mb-2">
                <Info className="h-4 w-4" />
                <span className="font-medium">Payment Summary</span>
              </div>
              <div className="text-sm text-blue-700">
                Total Amount: <span className="font-semibold text-lg">${calculation.calculatedTerms.finalInvestmentAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Select Payment Method</Label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { value: "bank_transfer", label: "Bank Transfer", description: "Direct transfer from your bank account", fee: "No fees" },
                  { value: "bpay", label: "BPAY", description: "Pay using your internet banking", fee: "No fees" },
                  { value: "credit_card", label: "Credit Card", description: "Visa, Mastercard, or Amex", fee: "2.5% processing fee" },
                  { value: "direct_debit", label: "Direct Debit", description: "Automatic withdrawal from your account", fee: "No fees" }
                ].map((method) => (
                  <Card 
                    key={method.value}
                    className={`p-4 cursor-pointer border-2 ${paymentMethod === method.value ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}
                    onClick={() => setPaymentMethod(method.value)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${paymentMethod === method.value ? "border-blue-500 bg-blue-500" : "border-gray-300"}`}>
                        {paymentMethod === method.value && <div className="w-2 h-2 bg-white rounded-full m-0.5" />}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{method.label}</div>
                        <div className="text-sm text-muted-foreground">{method.description}</div>
                      </div>
                      <div className="text-sm font-medium">{method.fee}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertTitle>Secure Payment</AlertTitle>
              <AlertDescription>
                All payments are processed securely through our PCI-compliant payment gateway. 
                Your financial information is encrypted and protected.
              </AlertDescription>
            </Alert>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep("terms")}>
                Back to Terms
              </Button>
              <Button 
                onClick={handleProcessPayment}
                disabled={loading || !paymentMethod}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <CreditCard className="h-4 w-4 mr-2 animate-pulse" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Process Payment
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Confirmation */}
      {step === "confirmation" && calculation && payment && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Confirm Investment
            </CardTitle>
            <CardDescription>
              Review your investment details before final submission
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-800 mb-2">
                <CheckCircle className="h-4 w-4" />
                <span className="font-medium">Payment Successful</span>
              </div>
              <div className="text-sm text-green-700">
                Payment ID: {payment.transactionId}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-3">Investment Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Project:</span>
                    <span className="font-medium">{opportunity.projectName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investment Type:</span>
                    <span className="font-medium capitalize">{opportunity.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Investment Amount:</span>
                    <span className="font-medium">${calculation.calculatedTerms.finalInvestmentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Method:</span>
                    <span className="font-medium">{payment.paymentMethod.replace("_", " ")}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Next Steps</h4>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    <span>Investment processing: 1-2 business days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-3 w-3" />
                    <span>Confirmation email will be sent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-3 w-3" />
                    <span>Investment certificate will be issued</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-3 w-3" />
                    <span>Regular updates on project progress</span>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              onClick={handleConfirmInvestment}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <CheckCircle className="h-4 w-4 mr-2 animate-pulse" />
                  Confirming Investment...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirm Investment
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}