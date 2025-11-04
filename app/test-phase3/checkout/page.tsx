"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { 
  ShoppingCart, 
  CreditCard, 
  FileText, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  DollarSign,
  Calendar,
  Building,
  User,
  Clock,
  Lock,
  Download
} from "lucide-react"
import Link from "next/link"

// Mock checkout data
const checkoutData = {
  investment: {
    type: "Equity Investment",
    project: "Hardy Street Duplex",
    amount: 100000,
    fees: {
      platformFee: 2500,
      processingFee: 500,
      legalFee: 1000
    },
    documents: [
      { name: "Investment Agreement", status: "ready", required: true },
      { name: "Property Disclosure", status: "ready", required: true },
      { name: "Risk Statement", status: "ready", required: true },
      { name: "Tax Information", status: "pending", required: false }
    ]
  },
  investor: {
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+61 400 123 456",
    address: "123 Collins Street, Melbourne VIC 3000",
    kycStatus: "verified"
  }
}

// Payment methods
const paymentMethods = [
  {
    id: "bank-transfer",
    name: "Bank Transfer",
    description: "Direct transfer from your bank account",
    processingTime: "1-3 business days",
    fees: "No fees",
    icon: Building
  },
  {
    id: "credit-card",
    name: "Credit Card",
    description: "Visa, Mastercard, or American Express",
    processingTime: "Instant",
    fees: "2.9% + $0.30",
    icon: CreditCard
  },
  {
    id: "crypto",
    name: "Cryptocurrency",
    description: "Bitcoin, Ethereum, or stablecoins",
    processingTime: "10-30 minutes",
    fees: "1.5%",
    icon: DollarSign
  }
]

export default function CheckoutTest() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("bank-transfer")
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToRisk, setAgreedToRisk] = useState(false)
  const [testResults, setTestResults] = useState<any[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  // Calculate totals
  const { investment } = checkoutData
  const subtotal = investment.amount
  const totalFees = Object.values(investment.fees).reduce((sum, fee) => sum + fee, 0)
  const grandTotal = subtotal + totalFees

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const runValidationTest = (testName: string, condition: boolean, details: string) => {
    const result = {
      test: testName,
      status: condition ? "passed" : "failed",
      details,
      timestamp: new Date().toLocaleTimeString()
    }
    setTestResults(prev => [...prev, result])
    return result
  }

  const runAllTests = () => {
    setTestResults([])
    
    // Test investment amount validation
    runValidationTest(
      "Investment Amount Validation",
      investment.amount > 0 && investment.amount >= 25000,
      `Investment amount: ${formatCurrency(investment.amount)} (minimum $25,000)`
    )
    
    // Test fee calculation
    runValidationTest(
      "Fee Calculation",
      totalFees > 0 && totalFees < investment.amount,
      `Total fees: ${formatCurrency(totalFees)} (${((totalFees/investment.amount) * 100).toFixed(2)}% of investment)`
    )
    
    // Test KYC verification
    runValidationTest(
      "KYC Verification",
      checkoutData.investor.kycStatus === "verified",
      `KYC Status: ${checkoutData.investor.kycStatus}`
    )
    
    // Test document availability
    const requiredDocs = investment.documents.filter(d => d.required)
    const readyRequiredDocs = requiredDocs.filter(d => d.status === "ready")
    runValidationTest(
      "Required Documents",
      readyRequiredDocs.length === requiredDocs.length,
      `${readyRequiredDocs.length}/${requiredDocs.length} required documents ready`
    )
    
    // Test terms agreement
    runValidationTest(
      "Terms Agreement",
      agreedToTerms && agreedToRisk,
      `Terms: ${agreedToTerms ? 'Agreed' : 'Not agreed'}, Risk: ${agreedToRisk ? 'Agreed' : 'Not agreed'}`
    )
    
    // Test payment method selection
    runValidationTest(
      "Payment Method Selection",
      !!selectedPaymentMethod,
      `Selected payment method: ${paymentMethods.find(p => p.id === selectedPaymentMethod)?.name || 'None'}`
    )
  }

  const simulateCheckout = async () => {
    setIsProcessing(true)
    
    // Simulate checkout process
    const steps = [
      "Validating investment details...",
      "Checking document compliance...",
      "Processing payment method...",
      "Generating legal documents...",
      "Finalizing investment..."
    ]
    
    for (const step of steps) {
      runValidationTest("Checkout Process", true, step)
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    
    setIsProcessing(false)
    runValidationTest("Checkout Complete", true, "Investment successfully processed!")
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/test-phase3">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Test Suite
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-green-600" />
              Checkout Process Testing
            </h1>
            <p className="text-muted-foreground">
              Test investment checkout flow, validation, and payment processing
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={runAllTests} variant="outline">
            <CheckCircle className="w-4 h-4 mr-2" />
            Run All Tests
          </Button>
          <Button 
            onClick={simulateCheckout} 
            disabled={isProcessing}
            className="bg-green-600 hover:bg-green-700"
          >
            {isProcessing ? <Clock className="w-4 h-4 mr-2 animate-spin" /> : <Lock className="w-4 h-4 mr-2" />}
            {isProcessing ? "Processing..." : "Simulate Checkout"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="summary" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="summary">Order Summary</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="payment">Payment Method</TabsTrigger>
          <TabsTrigger value="agreements">Agreements</TabsTrigger>
          <TabsTrigger value="results">Test Results</TabsTrigger>
        </TabsList>

        {/* Order Summary Tab */}
        <TabsContent value="summary" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Investment Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Investment Details</CardTitle>
                  <CardDescription>Review your investment selection</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{investment.project}</h3>
                      <p className="text-sm text-muted-foreground">{investment.type}</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                  </div>
                  
                  <Separator />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Investment Amount</Label>
                      <p className="text-2xl font-bold text-green-600">
                        {formatCurrency(investment.amount)}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Investment Type</Label>
                      <p className="text-lg font-semibold">{investment.type}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Investor Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Investor Information</CardTitle>
                  <CardDescription>Verify your account details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Full Name</Label>
                      <p className="font-semibold">{checkoutData.investor.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">KYC Status</Label>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {checkoutData.investor.kycStatus}
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Email</Label>
                    <p className="font-semibold">{checkoutData.investor.email}</p>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Address</Label>
                    <p className="font-semibold">{checkoutData.investor.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Investment Amount</span>
                    <span className="font-semibold">{formatCurrency(subtotal)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Platform Fee (2.5%)</span>
                      <span>{formatCurrency(investment.fees.platformFee)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Processing Fee</span>
                      <span>{formatCurrency(investment.fees.processingFee)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Legal Fee</span>
                      <span>{formatCurrency(investment.fees.legalFee)}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span>{formatCurrency(grandTotal)}</span>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    * All fees are clearly disclosed and calculated transparently
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Processing Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-sm">Document Review</p>
                      <p className="text-xs text-muted-foreground">1-2 business days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-sm">Payment Processing</p>
                      <p className="text-xs text-muted-foreground">1-3 business days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-sm">Investment Confirmation</p>
                      <p className="text-xs text-muted-foreground">Same day</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Required Documents</CardTitle>
              <CardDescription>
                Review and download all investment documents before proceeding
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {investment.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <h4 className="font-semibold">{doc.name}</h4>
                        <div className="flex items-center gap-2">
                          <Badge 
                            className={doc.status === 'ready' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                          >
                            {doc.status}
                          </Badge>
                          {doc.required && (
                            <Badge variant="outline" className="text-red-600 border-red-200">
                              Required
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        disabled={doc.status !== 'ready'}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      {doc.required && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={doc.status !== 'ready'}
                        >
                          Review
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Document Security</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      All documents are encrypted and digitally signed. You will receive copies 
                      via secure email after investment completion.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Method Tab */}
        <TabsContent value="payment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Payment Method</CardTitle>
              <CardDescription>
                Choose how you would like to fund your investment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                <div className="space-y-4">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon
                    return (
                      <div key={method.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={method.id} id={method.id} />
                        <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                          <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                            <div className="flex items-center gap-4">
                              <Icon className="h-5 w-5 text-gray-600" />
                              <div>
                                <h4 className="font-semibold">{method.name}</h4>
                                <p className="text-sm text-muted-foreground">{method.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">{method.processingTime}</p>
                              <p className="text-xs text-muted-foreground">{method.fees}</p>
                            </div>
                          </div>
                        </Label>
                      </div>
                    )
                  })}
                </div>
              </RadioGroup>
              
              {selectedPaymentMethod === 'bank-transfer' && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Bank Transfer Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="font-medium">Account Name</Label>
                      <p>Luxi Property Investments Ltd</p>
                    </div>
                    <div>
                      <Label className="font-medium">BSB</Label>
                      <p>123-456</p>
                    </div>
                    <div>
                      <Label className="font-medium">Account Number</Label>
                      <p>12345678</p>
                    </div>
                    <div>
                      <Label className="font-medium">Reference</Label>
                      <p>INV-{Date.now().toString().slice(-6)}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {selectedPaymentMethod === 'credit-card' && (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                    </div>
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input id="cardName" placeholder="John Smith" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input id="postalCode" placeholder="3000" />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Agreements Tab */}
        <TabsContent value="agreements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Legal Agreements</CardTitle>
              <CardDescription>
                Please read and agree to the following terms before proceeding
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start space-x-3">
                <Checkbox 
                  id="terms" 
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                />
                <div className="space-y-1">
                  <Label htmlFor="terms" className="text-sm font-medium cursor-pointer">
                    I agree to the Terms and Conditions
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Including the Investment Agreement, Privacy Policy, and Platform Terms of Use.
                    <Link href="#" className="text-blue-600 hover:underline ml-1">
                      Read full terms
                    </Link>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Checkbox 
                  id="risk" 
                  checked={agreedToRisk}
                  onCheckedChange={(checked) => setAgreedToRisk(checked === true)}
                />
                <div className="space-y-1">
                  <Label htmlFor="risk" className="text-sm font-medium cursor-pointer">
                    I acknowledge the investment risks
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    I understand that property investments carry risks and returns are not guaranteed.
                    <Link href="#" className="text-blue-600 hover:underline ml-1">
                      View risk statement
                    </Link>
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-900">Important Notice</h4>
                    <p className="text-sm text-yellow-800 mt-1">
                      Property investments are illiquid and may not be suitable for all investors. 
                      Please ensure you have read and understood all documentation before proceeding.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button 
                  size="lg"
                  disabled={!agreedToTerms || !agreedToRisk}
                  className="bg-green-600 hover:bg-green-700"
                  onClick={simulateCheckout}
                >
                  <Lock className="h-4 w-4 mr-2" />
                  Complete Investment
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Test Results Tab */}
        <TabsContent value="results" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Checkout Test Results</CardTitle>
              <CardDescription>
                Validation results for the checkout process
              </CardDescription>
            </CardHeader>
            <CardContent>
              {testResults.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Tests Run Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Click "Run All Tests" to validate the checkout process
                  </p>
                  <Button onClick={runAllTests}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Run All Tests
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {testResults.map((result, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        result.status === 'passed' 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-red-50 border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold flex items-center gap-2">
                          {result.status === 'passed' ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          )}
                          {result.test}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Badge className={result.status === 'passed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {result.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {result.timestamp}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {result.details}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}