"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FeeConfigurationService } from "@/lib/fee-config"
import { 
  CreditCard, 
  Building2, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Calculator,
  Receipt,
  ArrowRightLeft,
  Shield,
  FileText,
  Users,
  Bell,
  Mail,
  RefreshCw
} from "lucide-react"

interface DeveloperFundsDepositProps {
  data: any
}

export function DeveloperFundsDeposit({ data }: DeveloperFundsDepositProps) {
  const [depositAmount, setDepositAmount] = useState("")
  const [depositMethod, setDepositMethod] = useState("bank_transfer")
  const [isProcessing, setIsProcessing] = useState(false)
  const [depositComplete, setDepositComplete] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const handleDeposit = async () => {
    setIsProcessing(true)
    
    // Simulate API call for deposit processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setIsProcessing(false)
    setDepositComplete(true)
    setShowConfirmation(true)
    
    // In real app, this would update the project status
    // and trigger notifications to admin and investors
  }

  const remainingAmount = data.developerDeposit.required - data.developerDeposit.deposited

  // Calculate dynamic fees and deposit amount
  const finalSalePrice = data.project.finalValuation
  const actualCosts = 2950000 // Hardy St actual costs
  const totalProfit = finalSalePrice - actualCosts
  
  // Use dynamic fee configuration
  const profitDistribution = FeeConfigurationService.calculateProfitDistribution(totalProfit)
  const correctDepositAmount = totalProfit // Developer deposits total profit

  // Set initial deposit amount if not already set
  if (!depositAmount && correctDepositAmount > 0) {
    setDepositAmount(correctDepositAmount.toString())
  }

  return (
    <div className="space-y-6">
      {/* Deposit Overview */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            Fund Deposit Required
          </CardTitle>
          <CardDescription>
            As the developer, you must deposit the sale proceeds into the Luxivana escrow account before investor distributions can begin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total Required</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(data.developerDeposit.required)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Already Deposited</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(data.developerDeposit.deposited)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Remaining</p>
              <p className="text-2xl font-bold text-orange-600">
                {formatCurrency(remainingAmount)}
              </p>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              <p className="font-medium text-yellow-800">Due Date: {new Date(data.developerDeposit.dueDate).toLocaleDateString('en-AU')}</p>
            </div>
            <p className="text-sm text-yellow-700 mt-1">
              Late deposits may incur additional fees and delay investor distributions.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            Deposit Breakdown
          </CardTitle>
          <CardDescription>
            Detailed breakdown of the funds required for deposit
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Final Sale Price</span>
              <span className="font-bold text-green-600">{formatCurrency(finalSalePrice)}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center text-sm">
              <span>Less: Development Costs</span>
              <span>{formatCurrency(actualCosts)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Less: Developer Fee (Retained)</span>
              <span>{formatCurrency(profitDistribution.developerAmount)}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Less: Admin Fee</span>
              <span>{formatCurrency(profitDistribution.luxivanaAmount)}</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center font-bold text-lg">
              <span>Net Proceeds to Deposit</span>
              <span className="text-blue-600">{formatCurrency(correctDepositAmount)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deposit Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5" />
              Make Deposit
            </CardTitle>
            <CardDescription>
              Transfer funds to the Luxivana escrow account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="deposit-amount">Deposit Amount (AUD)</Label>
              <Input
                id="deposit-amount"
                type="number"
                placeholder={correctDepositAmount.toString()}
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="text-lg"
              />
            </div>

            <div>
              <Label htmlFor="deposit-method">Deposit Method</Label>
              <select 
                id="deposit-method"
                value={depositMethod}
                onChange={(e) => setDepositMethod(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="bank_transfer">Bank Transfer</option>
                <option value="wire_transfer">Wire Transfer</option>
                <option value="certified_cheque">Certified Cheque</option>
              </select>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Luxivana Escrow Account Details</h4>
              <div className="text-sm space-y-1">
                <p><strong>Account Name:</strong> Luxivana Property Holdings Pty Ltd</p>
                <p><strong>BSB:</strong> 082-401</p>
                <p><strong>Account Number:</strong> 123-456-789</p>
                <p><strong>Reference:</strong> HARDY-ST-COMPLETION-{data.project.id}</p>
              </div>
            </div>

            <Button 
              onClick={handleDeposit}
              disabled={!depositAmount || isProcessing}
              className="w-full"
              size="lg"
            >
              {isProcessing ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Confirm Deposit
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Process & Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Process & Controls
            </CardTitle>
            <CardDescription>
              How the deposit and distribution process works
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
                <div>
                  <p className="font-medium">Developer Deposits Funds</p>
                  <p className="text-sm text-muted-foreground">You transfer sale proceeds to Luxivana escrow account</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                <div>
                  <p className="font-medium">Admin Activates Title Hold</p>
                  <p className="text-sm text-muted-foreground">Luxivana places legal hold on property title as security</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                <div>
                  <p className="font-medium">Investor Distributions Begin</p>
                  <p className="text-sm text-muted-foreground">Funds distributed to investors according to shareholding</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-gray-400 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                <div>
                  <p className="font-medium">Title Hold Released</p>
                  <p className="text-sm text-muted-foreground">After all distributions, title hold is removed</p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <p className="font-medium text-red-800">Important Note</p>
              </div>
              <p className="text-sm text-red-700 mt-1">
                The title hold ensures investor protection. You cannot transfer property ownership until all distributions are verified and complete.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Deposit History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.developerDeposit.deposited === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Deposits Yet</h3>
              <p>Your deposit transactions will appear here once you make your first deposit.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Transaction history would go here */}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Success Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-600" />
              Deposit Confirmed Successfully!
            </DialogTitle>
            <DialogDescription>
              Your deposit has been processed and the next phase of project completion will begin automatically.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Confirmation Details */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Deposit Amount</p>
                  <p className="text-xl font-bold text-green-600">
                    {formatCurrency(parseInt(depositAmount) || data.developerDeposit.required)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Transaction ID</p>
                  <p className="text-sm font-mono bg-white px-2 py-1 rounded border">
                    TXN-{Date.now()}-HDY
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Method</p>
                  <p className="font-medium capitalize">{depositMethod.replace('_', ' ')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                What Happens Next
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">✓</div>
                  <div>
                    <p className="font-medium">Deposit Verified</p>
                    <p className="text-sm text-muted-foreground">Your {formatCurrency(parseInt(depositAmount) || data.developerDeposit.required)} deposit has been confirmed</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <div>
                    <p className="font-medium">Admin Title Hold Activation</p>
                    <p className="text-sm text-muted-foreground">Luxivana will automatically place a legal hold on the property title (typically within 1-2 hours)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                  <div>
                    <p className="font-medium">Investor Distribution Process Begins</p>
                    <p className="text-sm text-muted-foreground">Individual investor payments will be processed according to their shareholding percentages</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gray-400 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                  <div>
                    <p className="font-medium">Title Hold Release</p>
                    <p className="text-sm text-muted-foreground">After all distributions are verified and complete, the title hold will be released</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications Sent */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                Notifications Sent
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Admin team notified to activate title hold</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>All investors notified that distributions will begin</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Property manager notified of completion status</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>Deposit confirmation email sent to you</span>
                </div>
              </div>
            </div>

            {/* Expected Timeline */}
            <div>
              <h4 className="font-medium mb-3">Expected Timeline</h4>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-blue-600">1-2 Hours</p>
                    <p className="text-sm text-muted-foreground">Title Hold Placed</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-purple-600">3-5 Days</p>
                    <p className="text-sm text-muted-foreground">All Distributions Complete</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-600">5-7 Days</p>
                    <p className="text-sm text-muted-foreground">Title Hold Released</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Reminders */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
                <div>
                  <p className="font-medium text-orange-800">Important Reminders</p>
                  <ul className="text-sm text-orange-700 mt-1 space-y-1">
                    <li>• You cannot transfer property ownership until the title hold is released</li>
                    <li>• All investor distributions must be verified before title release</li>
                    <li>• You'll receive regular updates on the distribution progress</li>
                    <li>• Contact support if you have any questions about the process</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowConfirmation(false)
                // In real app, might redirect to project overview
              }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              View Project Status
            </Button>
            <Button 
              onClick={() => {
                setShowConfirmation(false)
                // In real app, might redirect to dashboard
              }}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Continue to Dashboard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}