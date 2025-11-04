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
  ArrowDownLeft,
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
  ChevronDown,
  ExternalLink,
  Eye,
  Copy,
  Download
} from "lucide-react"

export function WalletWithdrawInterface() {
  const [selectedAmount, setSelectedAmount] = useState<number>(0)
  const [customAmount, setCustomAmount] = useState("")
  const [selectedWithdrawMethod, setSelectedWithdrawMethod] = useState("")
  const [showWithdrawForm, setShowWithdrawForm] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const { wallets, fundingSources } = phase6SampleData
  const currentWallet = wallets[0] // Active user's wallet
  const userWithdrawMethods = fundingSources.filter(fs => fs.userId === currentWallet.userId && fs.type !== 'CARD') // No card withdrawals

  const quickAmounts = [1000, 2500, 5000, 10000, 25000, 50000]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const calculateFees = (amount: number, withdrawType: string) => {
    if (withdrawType === 'BANK') {
      return { fee: 5, rate: 0, description: 'AUD $5 bank transfer fee' }
    } else if (withdrawType === 'CHAIN') {
      const networkFee = amount * 0.001 // 0.1% network fee
      return { fee: Math.max(networkFee, 10), rate: 0.1, description: 'Network fee (min $10)' }
    }
    return { fee: 0, rate: 0, description: 'No fee' }
  }

  const getAmountToWithdraw = () => {
    return selectedAmount > 0 ? selectedAmount : parseFloat(customAmount) || 0
  }

  const selectedMethod = userWithdrawMethods.find(fs => fs.id === selectedWithdrawMethod)
  const fees = selectedMethod ? calculateFees(getAmountToWithdraw(), selectedMethod.type) : { fee: 0, rate: 0, description: 'Select withdrawal method' }
  const netAmount = getAmountToWithdraw() - fees.fee

  const handleWithdraw = async () => {
    setIsProcessing(true)
    
    // Simulate withdrawal processing
    setTimeout(() => {
      setIsProcessing(false)
      setShowWithdrawForm(false)
      setSelectedAmount(0)
      setCustomAmount("")
      setSelectedWithdrawMethod("")
      console.log("Withdrawal initiated:", { amount: getAmountToWithdraw(), method: selectedWithdrawMethod })
    }, 3000)
  }

  const canProceed = () => {
    const amount = getAmountToWithdraw()
    return amount > 0 && 
           amount <= currentWallet.limits.per_transaction && 
           amount <= currentWallet.balances.available &&
           selectedWithdrawMethod && 
           !isProcessing
  }

  const getEstimatedArrival = (withdrawType: string) => {
    switch (withdrawType) {
      case 'BANK': return '1-3 business days'
      case 'CHAIN': return '15-30 minutes'
      default: return 'Unknown'
    }
  }

  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'BANK': return <Building2 className="h-5 w-5 text-green-500" />
      case 'CHAIN': return <RefreshCw className="h-5 w-5 text-purple-500" />
      default: return <DollarSign className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Withdraw Funds</h1>
          <p className="text-muted-foreground">
            Transfer funds from your wallet to your preferred destination
          </p>
        </div>
      </div>

      {/* Current Balance */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600">Available for Withdrawal</p>
              <p className="text-3xl font-bold text-green-900">
                {formatCurrency(currentWallet.balances.available)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-600">Daily Withdrawal Limit</p>
              <p className="text-lg font-semibold text-green-800">
                {formatCurrency(currentWallet.limits.daily_withdrawal)}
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
              <CardTitle>Withdrawal Amount</CardTitle>
              <CardDescription>Choose how much you'd like to withdraw</CardDescription>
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
                      disabled={amount > currentWallet.balances.available}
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
                  Minimum: {formatCurrency(100)} • Maximum: {formatCurrency(Math.min(currentWallet.limits.per_transaction, currentWallet.balances.available))}
                </p>
              </div>

              {/* Amount Validation */}
              {getAmountToWithdraw() > 0 && (
                <div className="space-y-2">
                  {getAmountToWithdraw() > currentWallet.balances.available && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Insufficient balance. Available: {formatCurrency(currentWallet.balances.available)}
                    </div>
                  )}
                  {getAmountToWithdraw() > currentWallet.limits.per_transaction && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Amount exceeds per-transaction limit of {formatCurrency(currentWallet.limits.per_transaction)}
                    </div>
                  )}
                  {getAmountToWithdraw() < 100 && (
                    <div className="flex items-center gap-2 text-yellow-600 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Minimum withdrawal amount is {formatCurrency(100)}
                    </div>
                  )}
                  {getAmountToWithdraw() >= 100 && 
                   getAmountToWithdraw() <= currentWallet.limits.per_transaction && 
                   getAmountToWithdraw() <= currentWallet.balances.available && (
                    <div className="flex items-center gap-2 text-green-600 text-sm">
                      <CheckCircle className="h-4 w-4" />
                      Amount is valid
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Withdrawal Method Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Choose Withdrawal Method</CardTitle>
              <CardDescription>Select where you'd like to receive your funds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {userWithdrawMethods.map((method) => (
                <div
                  key={method.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedWithdrawMethod === method.id 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedWithdrawMethod(method.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getMethodIcon(method.type)}
                      <div>
                        <div className="font-medium">
                          {method.type === 'BANK' && `${method.bank_details?.bank_name} ****${method.bank_details?.last4}`}
                          {method.type === 'CHAIN' && `${method.chain_details?.asset} Wallet`}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {method.type === 'BANK' && `${method.bank_details?.account_type} • Verified`}
                          {method.type === 'CHAIN' && `${method.chain_details?.network} • ${method.chain_details?.address?.slice(0, 12)}...${method.chain_details?.address?.slice(-6)}`}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {getEstimatedArrival(method.type)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {calculateFees(getAmountToWithdraw(), method.type).description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full">
                <Building2 className="h-4 w-4 mr-2" />
                Add New Withdrawal Method
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Summary & Action */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Withdrawal Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Withdrawal Amount</span>
                  <span className="font-medium">{formatCurrency(getAmountToWithdraw())}</span>
                </div>
                
                {fees.fee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Processing Fee</span>
                    <span className="font-medium text-red-600">-{formatCurrency(fees.fee)}</span>
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Net Amount</span>
                    <span className="font-bold text-lg text-green-600">{formatCurrency(netAmount)}</span>
                  </div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Remaining Balance</span>
                  <span className="font-medium">{formatCurrency(currentWallet.balances.available - getAmountToWithdraw())}</span>
                </div>
              </div>

              {selectedMethod && (
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Estimated arrival</span>
                    <span className="font-medium">{getEstimatedArrival(selectedMethod.type)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing via</span>
                    <span className="font-medium">Secure Transfer</span>
                  </div>
                </div>
              )}

              <Dialog open={showWithdrawForm} onOpenChange={setShowWithdrawForm}>
                <DialogTrigger asChild>
                  <Button 
                    className="w-full" 
                    disabled={!canProceed()}
                    size="lg"
                    variant="destructive"
                  >
                    <ArrowDownLeft className="h-4 w-4 mr-2" />
                    {getAmountToWithdraw() > 0 ? `Withdraw ${formatCurrency(getAmountToWithdraw())}` : 'Enter Amount'}
                  </Button>
                </DialogTrigger>
                
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Confirm Withdrawal</DialogTitle>
                    <DialogDescription>
                      Review your withdrawal before proceeding
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span>Withdrawal Amount</span>
                        <span className="font-medium">{formatCurrency(getAmountToWithdraw())}</span>
                      </div>
                      {fees.fee > 0 && (
                        <div className="flex justify-between">
                          <span>Processing Fee</span>
                          <span className="font-medium text-red-600">-{formatCurrency(fees.fee)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-semibold border-t pt-2">
                        <span>You'll Receive</span>
                        <span className="text-green-600">{formatCurrency(netAmount)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Shield className="h-4 w-4" />
                        <span>Secure bank-grade transfer</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Lock className="h-4 w-4" />
                        <span>End-to-end encryption</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Eye className="h-4 w-4" />
                        <span>Full transaction tracking</span>
                      </div>
                    </div>

                    {isProcessing ? (
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="animate-spin h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Processing your withdrawal...</p>
                        </div>
                        <Progress value={33} className="h-2" />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <Button onClick={handleWithdraw} className="w-full" size="lg" variant="destructive">
                          <ArrowDownLeft className="h-4 w-4 mr-2" />
                          Confirm Withdrawal
                        </Button>
                        <Button variant="outline" onClick={() => setShowWithdrawForm(false)} className="w-full">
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
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div className="space-y-2 text-sm">
                  <p className="font-medium text-yellow-900">Withdrawal Information</p>
                  <ul className="space-y-1 text-yellow-700">
                    <li>• Withdrawals are processed once daily at 3 PM AEST</li>
                    <li>• Bank transfers take 1-3 business days to clear</li>
                    <li>• Crypto withdrawals are processed within 30 minutes</li>
                    <li>• All withdrawals are subject to compliance checks</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Withdrawals */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Withdrawals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">Bank Transfer</div>
                    <div className="text-muted-foreground">Oct 5, 2024</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-red-600">-{formatCurrency(15000)}</div>
                    <Badge className="bg-green-100 text-green-800">Completed</Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">Crypto Withdrawal</div>
                    <div className="text-muted-foreground">Sep 28, 2024</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-red-600">-{formatCurrency(32000)}</div>
                    <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>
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