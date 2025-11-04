"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { phase6SampleData } from "@/lib/phase6-sample-data"
import { 
  CreditCard,
  Building2,
  RefreshCw,
  Plus,
  ArrowUpRight,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Zap,
  Info,
  ArrowRight,
  Lock,
  Globe,
  ChevronDown
} from "lucide-react"

export function WalletTopupInterface() {
  const [selectedAmount, setSelectedAmount] = useState<number>(0)
  const [customAmount, setCustomAmount] = useState("")
  const [selectedFundingSource, setSelectedFundingSource] = useState("")
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const { wallets, fundingSources } = phase6SampleData
  const currentWallet = wallets[0] // Active user's wallet
  const userFundingSources = fundingSources.filter(fs => fs.userId === currentWallet.userId)

  const quickAmounts = [1000, 2500, 5000, 10000, 25000, 50000]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const calculateFees = (amount: number, fundingType: string) => {
    if (fundingType === 'BANK') {
      return { fee: 0, rate: 0, description: 'No fee for bank transfers' }
    } else if (fundingType === 'CARD') {
      const fee = amount * 0.025 // 2.5% for cards
      return { fee, rate: 2.5, description: '2.5% card processing fee' }
    } else if (fundingType === 'CHAIN') {
      return { fee: 15, rate: 0, description: 'Fixed network fee' }
    }
    return { fee: 0, rate: 0, description: 'No fee' }
  }

  const getAmountToAdd = () => {
    return selectedAmount > 0 ? selectedAmount : parseFloat(customAmount) || 0
  }

  const selectedFunding = userFundingSources.find(fs => fs.id === selectedFundingSource)
  const fees = selectedFunding ? calculateFees(getAmountToAdd(), selectedFunding.type) : { fee: 0, rate: 0, description: 'Select funding source' }
  const totalCost = getAmountToAdd() + fees.fee

  const handleTopup = async () => {
    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      setShowPaymentForm(false)
      setSelectedAmount(0)
      setCustomAmount("")
      setSelectedFundingSource("")
      console.log("Top-up completed:", { amount: getAmountToAdd(), source: selectedFundingSource })
    }, 3000)
  }

  const canProceed = () => {
    const amount = getAmountToAdd()
    return amount > 0 && 
           amount <= currentWallet.limits.per_transaction && 
           selectedFundingSource && 
           !isProcessing
  }

  const getEstimatedArrival = (fundingType: string) => {
    switch (fundingType) {
      case 'CARD': return 'Instant'
      case 'BANK': return '1-2 business days'
      case 'CHAIN': return '15-30 minutes'
      default: return 'Unknown'
    }
  }

  const getFundingIcon = (type: string) => {
    switch (type) {
      case 'CARD': return <CreditCard className="h-5 w-5 text-blue-500" />
      case 'BANK': return <Building2 className="h-5 w-5 text-green-500" />
      case 'CHAIN': return <RefreshCw className="h-5 w-5 text-purple-500" />
      default: return <DollarSign className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Top Up Wallet</h1>
          <p className="text-muted-foreground">
            Add funds to your wallet from various sources
          </p>
        </div>
      </div>

      {/* Current Balance */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Current Available Balance</p>
              <p className="text-3xl font-bold text-blue-900">
                {formatCurrency(currentWallet.balances.available)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-600">Daily Limit Remaining</p>
              <p className="text-lg font-semibold text-blue-800">
                {formatCurrency(currentWallet.limits.daily_topup)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Amount Selection */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Amount</CardTitle>
              <CardDescription>Choose how much you'd like to add</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Amount Buttons */}
              <div>
                <Label className="text-base mb-3 block">Quick Amounts</Label>
                <div className="grid grid-cols-3 gap-3">
                  {quickAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={selectedAmount === amount ? "default" : "outline"}
                      className="h-12"
                      onClick={() => {
                        setSelectedAmount(amount)
                        setCustomAmount("")
                      }}
                    >
                      {formatCurrency(amount)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <Label htmlFor="custom-amount" className="text-base">Custom Amount</Label>
                <div className="relative mt-2">
                  <span className="absolute left-3 top-3 text-muted-foreground">AUD</span>
                  <Input
                    id="custom-amount"
                    type="number"
                    placeholder="0.00"
                    className="pl-12 text-lg h-12"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setSelectedAmount(0)
                    }}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Minimum: {formatCurrency(100)} • Maximum: {formatCurrency(currentWallet.limits.per_transaction)}
                </p>
              </div>

              {/* Amount Validation */}
              {getAmountToAdd() > 0 && (
                <div className="space-y-2">
                  {getAmountToAdd() > currentWallet.limits.per_transaction && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Amount exceeds per-transaction limit of {formatCurrency(currentWallet.limits.per_transaction)}
                    </div>
                  )}
                  {getAmountToAdd() < 100 && (
                    <div className="flex items-center gap-2 text-yellow-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Minimum top-up amount is {formatCurrency(100)}
                    </div>
                  )}
                  {getAmountToAdd() >= 100 && getAmountToAdd() <= currentWallet.limits.per_transaction && (
                    <div className="flex items-center gap-2 text-green-600 text-sm">
                      <CheckCircle className="h-4 w-4" />
                      Amount is valid
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Funding Source Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Choose Funding Source</CardTitle>
              <CardDescription>Select your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {userFundingSources.map((source) => (
                <div
                  key={source.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedFundingSource === source.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedFundingSource(source.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getFundingIcon(source.type)}
                      <div>
                        <div className="font-medium">
                          {source.type === 'CARD' && `**** **** **** ${source.card_details?.last4}`}
                          {source.type === 'BANK' && `${source.bank_details?.bank_name} ****${source.bank_details?.last4}`}
                          {source.type === 'CHAIN' && `${source.chain_details?.asset} Wallet`}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {source.type === 'CARD' && `${source.card_details?.brand?.toUpperCase()} • Expires ${source.card_details?.exp_month}/${source.card_details?.exp_year}`}
                          {source.type === 'BANK' && `${source.bank_details?.account_type} • Verified`}
                          {source.type === 'CHAIN' && `${source.chain_details?.network} • ${source.chain_details?.address?.slice(0, 8)}...`}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {getEstimatedArrival(source.type)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {calculateFees(getAmountToAdd(), source.type).description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add New Payment Method
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Summary & Action */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">{formatCurrency(getAmountToAdd())}</span>
                </div>
                
                {fees.fee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fee ({fees.rate}%)</span>
                    <span className="font-medium">{formatCurrency(fees.fee)}</span>
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Total Cost</span>
                    <span className="font-bold text-lg">{formatCurrency(totalCost)}</span>
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">You'll receive</span>
                  <span className="font-medium text-green-600">{formatCurrency(getAmountToAdd())}</span>
                </div>
              </div>

              {selectedFunding && (
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated arrival</span>
                    <span className="font-medium">{getEstimatedArrival(selectedFunding.type)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing via</span>
                    <span className="font-medium">Stripe Connect</span>
                  </div>
                </div>
              )}

              <Dialog open={showPaymentForm} onOpenChange={setShowPaymentForm}>
                <DialogTrigger asChild>
                  <Button 
                    className="w-full" 
                    disabled={!canProceed()}
                    size="lg"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2" />
                    {getAmountToAdd() > 0 ? `Top Up ${formatCurrency(getAmountToAdd())}` : 'Enter Amount'}
                  </Button>
                </DialogTrigger>
                
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Confirm Top-up</DialogTitle>
                    <DialogDescription>
                      Review your transaction before proceeding
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span>Amount</span>
                        <span className="font-medium">{formatCurrency(getAmountToAdd())}</span>
                      </div>
                      {fees.fee > 0 && (
                        <div className="flex justify-between">
                          <span>Processing Fee</span>
                          <span className="font-medium">{formatCurrency(fees.fee)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-semibold border-t pt-2">
                        <span>Total</span>
                        <span>{formatCurrency(totalCost)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Shield className="h-4 w-4" />
                        <span>Secured by Stripe Connect</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Lock className="h-4 w-4" />
                        <span>Bank-level encryption</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Globe className="h-4 w-4" />
                        <span>PCI DSS compliant</span>
                      </div>
                    </div>

                    {isProcessing ? (
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Processing your payment...</p>
                        </div>
                        <Progress value={66} className="h-2" />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Button onClick={handleTopup} className="w-full" size="lg">
                          <Zap className="h-4 w-4 mr-2" />
                          Confirm & Pay {formatCurrency(totalCost)}
                        </Button>
                        <Button variant="outline" onClick={() => setShowPaymentForm(false)} className="w-full">
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-500 mt-0.5" />
                <div className="space-y-2 text-sm">
                  <p className="font-medium text-blue-900">Important Information</p>
                  <ul className="space-y-1 text-blue-700">
                    <li>• Funds are held securely in segregated accounts</li>
                    <li>• Bank transfers may take 1-2 business days</li>
                    <li>• Card transactions are processed instantly</li>
                    <li>• All payments are protected by Stripe Connect</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Top-ups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">Bank Transfer</div>
                    <div className="text-muted-foreground">Oct 7, 2024</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">+{formatCurrency(25000)}</div>
                    <Badge className="bg-green-100 text-green-800">Completed</Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">Card Top-up</div>
                    <div className="text-muted-foreground">Oct 1, 2024</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">+{formatCurrency(50000)}</div>
                    <Badge className="bg-green-100 text-green-800">Completed</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}