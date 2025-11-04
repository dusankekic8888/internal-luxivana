"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useAuth } from "@/contexts/auth-context"
import { 
  Users, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  CreditCard,
  Receipt,
  Download,
  ArrowRightLeft,
  Wallet,
  TrendingUp,
  Calendar,
  FileText
} from "lucide-react"

interface InvestorDistributionProps {
  data: any
  userRole?: string
}

export function InvestorDistribution({ data, userRole }: InvestorDistributionProps) {
  const { user } = useAuth()
  const [selectedInvestor, setSelectedInvestor] = useState(null)
  const [isProcessingDistribution, setIsProcessingDistribution] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const calculateROI = (investment: number, expectedReturn: number) => {
    return (((expectedReturn - investment) / investment) * 100).toFixed(1)
  }

  const processDistribution = async (investorId: string) => {
    setIsProcessingDistribution(true)
    try {
      // Find the investor
      const investor = data.investors.find((inv: any) => inv.id === investorId)
      if (!investor) {
        alert("Investor not found")
        return
      }
      
      // Simulate API call for payment processing
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Success feedback based on user role
      if (userRole === 'investor') {
        alert(`🎉 Payment Request Submitted Successfully!\n\nYour distribution payment has been initiated:\n\n💰 Amount: ${formatCurrency(investor.expectedReturn)}\n📊 ROI: ${calculateROI(investor.investmentAmount, investor.expectedReturn)}%\n⏱️ Processing Time: 1-3 business days\n\nYou'll receive email confirmation shortly with tracking details.\n\nThank you for investing with Luxivana!`)
      } else {
        alert(`✅ Distribution payment processed successfully!\n\nInvestor: ${investor.name}\nAmount: ${formatCurrency(investor.expectedReturn)}\nStatus: Payment completed and verified\n\nThe investor will receive confirmation via email.`)
      }
      
      console.log("Distribution processed for:", investor.name, formatCurrency(investor.expectedReturn))
    } catch (error) {
      if (userRole === 'investor') {
        alert("❌ Sorry, we couldn't process your payment request right now. Please try again in a few minutes or contact support if the issue persists.")
      } else {
        alert("❌ Failed to process distribution payment. Please try again.")
      }
      console.error("Distribution processing error:", error)
    } finally {
      setIsProcessingDistribution(false)
    }
  }

  // Filter investors for current user if investor role
  const displayInvestors = userRole === 'investor' 
    ? data.investors.filter((inv: any) => inv.email === user?.email)
    : data.investors

  const totalDistributionValue = data.investors.reduce((sum: number, inv: any) => sum + inv.expectedReturn, 0)
  const completedDistributions = data.investors.filter((inv: any) => inv.status === "COMPLETED").length

  if (userRole === 'investor') {
    const myInvestment = displayInvestors[0]
    if (!myInvestment) {
      return (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-semibold mb-2">No Investment Found</h3>
              <p className="text-muted-foreground">You don't appear to have an investment in this project.</p>
            </div>
          </CardContent>
        </Card>
      )
    }

    return (
      <div className="space-y-6">
        {/* My Distribution Overview */}
        <Card className="border-2 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-green-600" />
              Your Distribution Details
            </CardTitle>
            <CardDescription>
              Expected returns from your investment in {data.project.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Original Investment</p>
                <p className="text-2xl font-bold text-blue-600">
                  {formatCurrency(myInvestment.investmentAmount)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Expected Return</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(myInvestment.expectedReturn)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Profit</p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrency(myInvestment.expectedReturn - myInvestment.investmentAmount)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">ROI</p>
                <p className="text-2xl font-bold text-orange-600">
                  {calculateROI(myInvestment.investmentAmount, myInvestment.expectedReturn)}%
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Distribution Status</p>
                  <p className="text-sm text-muted-foreground">
                    Your shareholding: {myInvestment.shareholding}%
                  </p>
                </div>
                <Badge className={
                  myInvestment.status === "COMPLETED" ? "bg-green-100 text-green-800" :
                  myInvestment.status === "PROCESSING" ? "bg-blue-100 text-blue-800" :
                  "bg-yellow-100 text-yellow-800"
                }>
                  {myInvestment.status.replace('_', ' ')}
                </Badge>
              </div>

              {/* Cash Out Action */}
              {myInvestment.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status === "COMPLETED" && (
                <div className="mt-4 pt-4 border-t border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-green-800">Ready for Distribution</p>
                      <p className="text-sm text-green-700">Your payment is ready to be processed</p>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-green-600 hover:bg-green-700">
                          <ArrowRightLeft className="w-4 h-4 mr-2" />
                          Claim Payment
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Claim Your Distribution Payment</DialogTitle>
                          <DialogDescription>
                            Request your distribution payment from {data.project.name}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                            <h4 className="font-medium text-green-800 mb-2">Payment Summary</h4>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Original Investment</p>
                                <p className="font-bold">{formatCurrency(myInvestment.investmentAmount)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Total Return</p>
                                <p className="font-bold text-green-600">{formatCurrency(myInvestment.expectedReturn)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Profit</p>
                                <p className="font-bold text-purple-600">
                                  {formatCurrency(myInvestment.expectedReturn - myInvestment.investmentAmount)}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">ROI</p>
                                <p className="font-bold text-orange-600">
                                  {calculateROI(myInvestment.investmentAmount, myInvestment.expectedReturn)}%
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                            <div className="flex items-center gap-2 mb-2">
                              <CreditCard className="w-5 h-5 text-blue-600" />
                              <p className="font-medium text-blue-800">Payment Method</p>
                            </div>
                            <p className="text-sm text-blue-700">
                              Payment will be processed via bank transfer to your registered account ending in ****{Math.floor(Math.random() * 9000) + 1000}.
                            </p>
                            <p className="text-xs text-blue-600 mt-1">
                              Processing time: 1-3 business days
                            </p>
                          </div>

                          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="w-5 h-5 text-yellow-600" />
                              <p className="font-medium text-yellow-800">Important Notice</p>
                            </div>
                            <ul className="text-sm text-yellow-700 space-y-1">
                              <li>• This action will initiate your distribution payment</li>
                              <li>• Once processed, you will receive email confirmation</li>
                              <li>• Tax documentation will be provided for reporting purposes</li>
                              <li>• Contact support if you have questions about your payment</li>
                            </ul>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button 
                            variant="outline"
                            onClick={() => {
                              // Close dialog without action
                            }}
                          >
                            Cancel
                          </Button>
                          <Button 
                            onClick={() => {
                              processDistribution(myInvestment.id)
                            }}
                            disabled={isProcessingDistribution}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            {isProcessingDistribution ? (
                              <>
                                <Clock className="w-4 h-4 mr-2 animate-spin" />
                                Processing...
                              </>
                            ) : (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Confirm Payment Request
                              </>
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              )}

              {/* Processing or Completed Status */}
              {myInvestment.status === "PROCESSING" && (
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600 animate-spin" />
                    <div>
                      <p className="font-medium text-blue-800">Payment Processing</p>
                      <p className="text-sm text-blue-700">Your distribution is being processed. You'll receive confirmation shortly.</p>
                    </div>
                  </div>
                </div>
              )}

              {myInvestment.status === "COMPLETED" && (
                <div className="mt-4 pt-4 border-t border-green-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-800">Payment Completed</p>
                      <p className="text-sm text-green-700">
                        {formatCurrency(myInvestment.expectedReturn)} has been transferred to your account.
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download Receipt
                    </Button>
                  </div>
                </div>
              )}

              {/* Awaiting Conditions */}
              {myInvestment.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status !== "COMPLETED" && (
                <div className="mt-4 pt-4 border-t border-yellow-200">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-yellow-600" />
                    <div>
                      <p className="font-medium text-yellow-800">Awaiting Developer Deposit</p>
                      <p className="text-sm text-yellow-700">
                        Payments will be available once developer deposits sale proceeds.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Payment Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Payment Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">✓</div>
                <div>
                  <p className="font-medium">Project Completed</p>
                  <p className="text-sm text-muted-foreground">Property sold on {new Date(data.project.completionDate).toLocaleDateString('en-AU')}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</div>
                <div>
                  <p className="font-medium">Developer Deposit</p>
                  <p className="text-sm text-muted-foreground">
                    {data.developerDeposit.status === "COMPLETED" ? "Funds deposited into escrow" : "Awaiting developer deposit"}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</div>
                <div>
                  <p className="font-medium">Title Hold Active</p>
                  <p className="text-sm text-muted-foreground">Admin protection for distribution process</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-gray-400 text-white rounded-full flex items-center justify-center text-xs font-bold">4</div>
                <div>
                  <p className="font-medium">Distribution Processing</p>
                  <p className="text-sm text-muted-foreground">
                    {myInvestment.status === "COMPLETED" ? "Payment completed" : "Payment pending"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Distribution Overview */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Investor Distribution Management
          </CardTitle>
          <CardDescription>
            Manage and process investor returns from project completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total Investors</p>
              <p className="text-2xl font-bold text-blue-600">{data.investors.length}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Total Distribution</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(totalDistributionValue)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-purple-600">
                {completedDistributions}/{data.investors.length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Progress</p>
              <p className="text-2xl font-bold text-orange-600">
                {Math.round((completedDistributions / data.investors.length) * 100)}%
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Distribution Progress</span>
              <span className="text-sm text-muted-foreground">
                {completedDistributions}/{data.investors.length} completed
              </span>
            </div>
            <Progress value={(completedDistributions / data.investors.length) * 100} className="w-full" />
          </div>
        </CardContent>
      </Card>

      {/* Investor List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5" />
            Individual Distributions
          </CardTitle>
          <CardDescription>
            Process distributions to individual investors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.investors.map((investor: any) => (
              <div key={investor.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="font-medium">{investor.name}</p>
                        <p className="text-sm text-muted-foreground">{investor.email}</p>
                      </div>
                      <Badge className={
                        investor.status === "COMPLETED" ? "bg-green-100 text-green-800" :
                        investor.status === "PROCESSING" ? "bg-blue-100 text-blue-800" :
                        "bg-yellow-100 text-yellow-800"
                      }>
                        {investor.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Investment</p>
                        <p className="font-medium">{formatCurrency(investor.investmentAmount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Shareholding</p>
                        <p className="font-medium">{investor.shareholding}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Expected Return</p>
                        <p className="font-medium text-green-600">{formatCurrency(investor.expectedReturn)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">ROI</p>
                        <p className="font-medium text-purple-600">
                          {calculateROI(investor.investmentAmount, investor.expectedReturn)}%
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {investor.status === "AWAITING_DISTRIBUTION" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" disabled={data.developerDeposit.status !== "COMPLETED"}>
                            <ArrowRightLeft className="w-4 h-4 mr-2" />
                            Process Payment
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Process Distribution Payment</DialogTitle>
                            <DialogDescription>
                              Confirm payment to {investor.name} for their project return.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-muted-foreground">Investor</p>
                                  <p className="font-medium">{investor.name}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Payment Amount</p>
                                  <p className="font-medium text-green-600">{formatCurrency(investor.expectedReturn)}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">Shareholding</p>
                                  <p className="font-medium">{investor.shareholding}%</p>
                                </div>
                                <div>
                                  <p className="text-sm text-muted-foreground">ROI</p>
                                  <p className="font-medium">{calculateROI(investor.investmentAmount, investor.expectedReturn)}%</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                              <div className="flex items-center gap-2">
                                <FileText className="w-5 h-5 text-blue-600" />
                                <p className="font-medium text-blue-800">Payment Method</p>
                              </div>
                              <p className="text-sm text-blue-700 mt-1">
                                Payment will be processed via bank transfer to investor's registered account.
                              </p>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button 
                              onClick={() => processDistribution(investor.id)}
                              disabled={isProcessingDistribution}
                            >
                              {isProcessingDistribution ? "Processing..." : "Confirm Payment"}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}
                    
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Statement
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {data.developerDeposit.status !== "COMPLETED" && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <p className="font-medium text-yellow-800">Awaiting Developer Deposit</p>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                Distributions cannot be processed until the developer deposits the required funds into escrow.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {userRole !== 'investor' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Bulk Distribution Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button 
                className="flex-1"
                disabled={data.developerDeposit.status !== "COMPLETED"}
              >
                <Users className="w-4 h-4 mr-2" />
                Process All Distributions
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Export Distribution Report
              </Button>
              <Button variant="outline" className="flex-1">
                <Receipt className="w-4 h-4 mr-2" />
                Generate Statements
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}