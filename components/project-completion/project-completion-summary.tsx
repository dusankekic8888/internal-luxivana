"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/contexts/auth-context"
import { 
  Building2, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Calendar, 
  Calculator,
  Receipt,
  CheckCircle,
  Clock,
  AlertTriangle,
  Shield,
  FileText,
  Wallet,
  ArrowRightLeft,
  CreditCard
} from "lucide-react"

interface ProjectCompletionSummaryProps {
  data: any
  userRole?: string
}

export function ProjectCompletionSummary({ data, userRole }: ProjectCompletionSummaryProps) {
  const { user } = useAuth()
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const totalInvestorReturns = data.investors.reduce((sum: number, inv: any) => sum + inv.expectedReturn, 0)
  const totalOriginalInvestment = data.investors.reduce((sum: number, inv: any) => sum + inv.investmentAmount, 0)
  const totalProfit = totalInvestorReturns - totalOriginalInvestment
  const averageROI = ((totalProfit / totalOriginalInvestment) * 100).toFixed(1)

  // Get current investor's data if viewing as investor
  const currentInvestor = userRole === 'investor' 
    ? data.investors.find((inv: any) => inv.email === user?.email)
    : null

  return (
    <div className="space-y-6">
      {/* Investor Cash Out Section */}
      {userRole === 'investor' && currentInvestor && (
        <Card className="border-2 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-green-600" />
              Your Investment Return - Ready to Cash Out
            </CardTitle>
            <CardDescription>
              Your returns from {data.project.name} are ready for distribution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Original Investment</p>
                <p className="text-xl font-bold text-blue-600">
                  {formatCurrency(currentInvestor.investmentAmount)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total Return</p>
                <p className="text-xl font-bold text-green-600">
                  {formatCurrency(currentInvestor.expectedReturn)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Your Profit</p>
                <p className="text-xl font-bold text-purple-600">
                  {formatCurrency(currentInvestor.expectedReturn - currentInvestor.investmentAmount)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">ROI</p>
                <p className="text-xl font-bold text-orange-600">
                  {(((currentInvestor.expectedReturn - currentInvestor.investmentAmount) / currentInvestor.investmentAmount) * 100).toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white border border-green-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-800">
                    {currentInvestor.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status === "COMPLETED" 
                      ? "Ready to Claim Payment" 
                      : currentInvestor.status === "PROCESSING"
                      ? "Payment Processing"
                      : currentInvestor.status === "COMPLETED"
                      ? "Payment Completed"
                      : "Awaiting Prerequisites"
                    }
                  </p>
                  <p className="text-sm text-green-700">
                    {currentInvestor.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status === "COMPLETED"
                      ? `${formatCurrency(currentInvestor.expectedReturn)} ready for transfer`
                      : currentInvestor.status === "PROCESSING"
                      ? "Your payment is being processed (1-3 business days)"
                      : currentInvestor.status === "COMPLETED"
                      ? "Payment successfully transferred to your account"
                      : "Waiting for developer deposit completion"
                    }
                  </p>
                </div>
              </div>
              
              {currentInvestor.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status === "COMPLETED" && (
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => {
                    // Navigate to My Distribution tab
                    const tabsList = document.querySelector('[role="tablist"]')
                    const distributionTab = Array.from(tabsList?.children || []).find(
                      tab => tab.textContent?.includes('My Distribution')
                    ) as HTMLElement
                    distributionTab?.click()
                  }}
                >
                  <ArrowRightLeft className="w-4 h-4 mr-2" />
                  Claim {formatCurrency(currentInvestor.expectedReturn)}
                </Button>
              )}

              {currentInvestor.status === "PROCESSING" && (
                <Badge className="bg-blue-100 text-blue-800">
                  <Clock className="w-4 h-4 mr-2" />
                  Processing
                </Badge>
              )}

              {currentInvestor.status === "COMPLETED" && (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Completed
                </Badge>
              )}

              {(currentInvestor.status === "AWAITING_DISTRIBUTION" && data.developerDeposit.status !== "COMPLETED") && (
                <Badge className="bg-yellow-100 text-yellow-800">
                  <Clock className="w-4 h-4 mr-2" />
                  Waiting
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}
      {/* Project Overview */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Project Completion Summary
          </CardTitle>
          <CardDescription>
            Complete financial overview of {data.project.name} project completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(data.project.finalValuation)}
              </p>
              <p className="text-sm text-muted-foreground">Final Sale Price</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(data.project.totalInvestment)}
              </p>
              <p className="text-sm text-muted-foreground">Total Investment</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Calculator className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(data.project.profit)}
              </p>
              <p className="text-sm text-muted-foreground">Total Profit</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-orange-600">
                {formatDate(data.project.completionDate)}
              </p>
              <p className="text-sm text-muted-foreground">Completion Date</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="w-5 h-5" />
              Financial Breakdown
            </CardTitle>
            <CardDescription>
              Detailed breakdown of project financials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-medium text-green-600">Final Sale Price</span>
                <span className="font-bold text-green-600">{formatCurrency(data.project.finalValuation)}</span>
              </div>
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>Original Investment Capital</span>
                  <span>-{formatCurrency(data.project.totalInvestment)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Developer Fee</span>
                  <span>-{formatCurrency(data.project.developerFee)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Administrative Fee</span>
                  <span>-{formatCurrency(data.project.adminFee)}</span>
                </div>
              </div>
              
              <Separator />
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Net Profit for Distribution</span>
                <span className="text-blue-600">{formatCurrency(data.project.netDistribution)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Investor Returns
            </CardTitle>
            <CardDescription>
              Summary of investor returns and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600">{data.investors.length}</p>
                  <p className="text-sm text-muted-foreground">Total Investors</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">{averageROI}%</p>
                  <p className="text-sm text-muted-foreground">Average ROI</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>Original Investments</span>
                  <span>{formatCurrency(totalOriginalInvestment)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Total Returns</span>
                  <span>{formatCurrency(totalInvestorReturns)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Total Investor Profit</span>
                  <span className="text-green-600">+{formatCurrency(totalProfit)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Process Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Completion Process Status
          </CardTitle>
          <CardDescription>
            Track the progress of project completion and fund distribution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Phase Progress */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Overall Completion Progress</span>
                <span className="text-sm text-muted-foreground">
                  {Math.round((data.distributionStatus.completedDistributions / data.distributionStatus.totalDistributions) * 100)}%
                </span>
              </div>
              <Progress 
                value={(data.distributionStatus.completedDistributions / data.distributionStatus.totalDistributions) * 100} 
                className="w-full" 
              />
            </div>

            {/* Status Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg bg-green-50 border-green-200">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="font-medium text-green-800">Project Complete</p>
                <p className="text-xs text-green-600">Property Sold</p>
              </div>
              
              <div className={`text-center p-4 border rounded-lg ${
                data.developerDeposit.status === "COMPLETED" 
                  ? "bg-green-50 border-green-200" 
                  : "bg-yellow-50 border-yellow-200"
              }`}>
                {data.developerDeposit.status === "COMPLETED" ? (
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                ) : (
                  <Clock className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                )}
                <p className={`font-medium ${
                  data.developerDeposit.status === "COMPLETED" ? "text-green-800" : "text-yellow-800"
                }`}>
                  Developer Deposit
                </p>
                <p className={`text-xs ${
                  data.developerDeposit.status === "COMPLETED" ? "text-green-600" : "text-yellow-600"
                }`}>
                  {data.developerDeposit.status === "COMPLETED" ? "Funds Secured" : "Pending"}
                </p>
              </div>
              
              <div className="text-center p-4 border rounded-lg bg-blue-50 border-blue-200">
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="font-medium text-blue-800">Title Hold</p>
                <p className="text-xs text-blue-600">Protection Active</p>
              </div>
              
              <div className={`text-center p-4 border rounded-lg ${
                data.distributionStatus.completedDistributions === data.distributionStatus.totalDistributions
                  ? "bg-green-50 border-green-200" 
                  : "bg-gray-50 border-gray-200"
              }`}>
                {data.distributionStatus.completedDistributions === data.distributionStatus.totalDistributions ? (
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                ) : (
                  <Clock className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                )}
                <p className={`font-medium ${
                  data.distributionStatus.completedDistributions === data.distributionStatus.totalDistributions 
                    ? "text-green-800" : "text-gray-800"
                }`}>
                  Distributions
                </p>
                <p className={`text-xs ${
                  data.distributionStatus.completedDistributions === data.distributionStatus.totalDistributions 
                    ? "text-green-600" : "text-gray-600"
                }`}>
                  {data.distributionStatus.completedDistributions}/{data.distributionStatus.totalDistributions} Complete
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Investor Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Investor Distribution Summary
          </CardTitle>
          <CardDescription>
            Individual investor returns and shareholdings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.investors.map((investor: any) => (
              <div key={investor.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-medium">{investor.name}</p>
                      <p className="text-sm text-muted-foreground">{investor.shareholding}% shareholding</p>
                    </div>
                    <Badge className={
                      investor.status === "COMPLETED" ? "bg-green-100 text-green-800" :
                      investor.status === "PROCESSING" ? "bg-blue-100 text-blue-800" :
                      "bg-yellow-100 text-yellow-800"
                    }>
                      {investor.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-medium text-green-600">{formatCurrency(investor.expectedReturn)}</p>
                  <p className="text-sm text-muted-foreground">
                    ROI: {(((investor.expectedReturn - investor.investmentAmount) / investor.investmentAmount) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex justify-between items-center font-bold">
            <span>Total Distribution Value</span>
            <span className="text-green-600">{formatCurrency(totalInvestorReturns)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Key Information */}
      <Card className="border-2 border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Important Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-orange-600 mt-1" />
              <div>
                <p className="font-medium">Title Hold Protection</p>
                <p className="text-sm text-muted-foreground">
                  Luxivana maintains a legal hold on the property title until all investor distributions are completed and verified.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-orange-600 mt-1" />
              <div>
                <p className="font-medium">Distribution Timeline</p>
                <p className="text-sm text-muted-foreground">
                  Distributions will be processed within 5-7 business days after developer deposit is confirmed.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-orange-600 mt-1" />
              <div>
                <p className="font-medium">Documentation</p>
                <p className="text-sm text-muted-foreground">
                  All transactions are documented and available for download. Tax documentation will be provided separately.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}