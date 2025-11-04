"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  TrendingUp, 
  DollarSign, 
  Building2, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye,
  Download,
  AlertCircle
} from "lucide-react"
import { 
  sampleInvestments,
  sampleCommitments, 
  sampleLedgerEntries
} from "@/lib/phase3-sample-data"
import type { 
  Investment,
  InvestorCommitment, 
  LedgerEntry
} from "@/lib/investment-types"

export function Phase3InvestorDashboard() {
  const [investments] = useState<Investment[]>(sampleInvestments)
  const [commitments] = useState<InvestorCommitment[]>(sampleCommitments)
  const [ledgerEntries] = useState<LedgerEntry[]>(sampleLedgerEntries)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-AU", {
      year: "numeric",
      month: "short",
      day: "numeric"
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "under_review": return "bg-yellow-100 text-yellow-800"
      case "pending": return "bg-blue-100 text-blue-800"
      case "funded": return "bg-purple-100 text-purple-800"
      case "refunded": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  // Portfolio calculations
  const totalInvested = commitments
    .filter(c => c.status === "approved" || c.status === "funded")
    .reduce((sum, c) => sum + c.amount, 0)
  
  const pendingInvestments = commitments.filter(c => 
    c.status === "pending" || c.status === "under_review"
  ).length

  const approvedInvestments = commitments.filter(c => c.status === "approved").length

  const activeInvestments = commitments.filter(c => 
    c.status === "approved" || c.status === "funded"
  )

  // Calculate portfolio performance (mock data)
  const portfolioValue = totalInvested * 1.08 // Assume 8% growth
  const totalReturns = portfolioValue - totalInvested

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Investment Portfolio</h1>
        <p className="text-muted-foreground">
          Track your Phase 3 investment commitments and performance
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalInvested)}</p>
                <p className="text-sm text-muted-foreground">Total Invested</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{formatCurrency(portfolioValue)}</p>
                <p className="text-sm text-muted-foreground">Portfolio Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-purple-500" />
              <div>
                <p className={`text-2xl font-bold ${totalReturns >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(totalReturns)}
                </p>
                <p className="text-sm text-muted-foreground">Unrealized Gains</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-2">
              <Building2 className="h-4 w-4 text-orange-500" />
              <div>
                <p className="text-2xl font-bold">{approvedInvestments}</p>
                <p className="text-sm text-muted-foreground">Active Investments</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="commitments" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="commitments">My Commitments</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="commitments" className="space-y-6">
          {/* Pending Commitments */}
          {pendingInvestments > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  Pending Commitments
                </CardTitle>
                <CardDescription>
                  Investment commitments awaiting approval
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {commitments
                    .filter(c => c.status === "pending" || c.status === "under_review")
                    .map((commitment) => {
                      const investment = investments.find(inv => inv.id === commitment.investmentId)
                      return (
                        <div key={commitment.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{investment?.title}</h3>
                                <Badge className={getStatusColor(commitment.status)}>
                                  {commitment.status.replace('_', ' ')}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-muted-foreground">Amount:</span>
                                  <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Type:</span>
                                  <span className="ml-2 font-medium capitalize">{commitment.type}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Committed:</span>
                                  <span className="ml-2 font-medium">{formatDate(commitment.commitmentDate)}</span>
                                </div>
                                {commitment.units && (
                                  <div>
                                    <span className="text-muted-foreground">Units:</span>
                                    <span className="ml-2 font-medium">{commitment.units}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Approved Commitments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Approved Investments
              </CardTitle>
              <CardDescription>
                Your active investment commitments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commitments
                  .filter(c => c.status === "approved" || c.status === "funded")
                  .map((commitment) => {
                    const investment = investments.find(inv => inv.id === commitment.investmentId)
                    return (
                      <div key={commitment.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{investment?.title}</h3>
                              <Badge className={getStatusColor(commitment.status)}>
                                {commitment.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Amount:</span>
                                <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Type:</span>
                                <span className="ml-2 font-medium capitalize">{commitment.type}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Approved:</span>
                                <span className="ml-2 font-medium">
                                  {commitment.approvalDate ? formatDate(commitment.approvalDate) : 'N/A'}
                                </span>
                              </div>
                              {commitment.units && (
                                <div>
                                  <span className="text-muted-foreground">Units:</span>
                                  <span className="ml-2 font-medium">{commitment.units}</span>
                                </div>
                              )}
                            </div>
                            {commitment.certificateNumber && (
                              <div className="text-sm">
                                <span className="text-muted-foreground">Certificate:</span>
                                <span className="ml-2 font-medium">{commitment.certificateNumber}</span>
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-1" />
                              Certificate
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>

          {/* Rejected Commitments */}
          {commitments.some(c => c.status === "rejected") && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  Rejected Commitments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {commitments
                    .filter(c => c.status === "rejected")
                    .map((commitment) => {
                      const investment = investments.find(inv => inv.id === commitment.investmentId)
                      return (
                        <div key={commitment.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                          <div className="flex justify-between items-start">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{investment?.title}</h3>
                                <Badge className="bg-red-100 text-red-800">Rejected</Badge>
                              </div>
                              <div className="text-sm">
                                <span className="text-muted-foreground">Amount:</span>
                                <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                              </div>
                              {commitment.rejectionReason && (
                                <div className="text-sm">
                                  <span className="text-muted-foreground">Reason:</span>
                                  <span className="ml-2">{commitment.rejectionReason}</span>
                                </div>
                              )}
                            </div>
                            <Button size="sm" variant="outline">
                              <AlertCircle className="h-4 w-4 mr-1" />
                              Details
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
              <CardDescription>
                Overview of your investment portfolio performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeInvestments.map((commitment) => {
                  const investment = investments.find(inv => inv.id === commitment.investmentId)
                  const currentValue = commitment.amount * 1.08 // Mock 8% growth
                  const unrealizedGain = currentValue - commitment.amount
                  const gainPercentage = ((currentValue - commitment.amount) / commitment.amount) * 100

                  return (
                    <Card key={commitment.id} className="border">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-lg">{investment?.title}</CardTitle>
                        <div className="flex gap-2">
                          <Badge variant="outline" className="capitalize">
                            {commitment.type}
                          </Badge>
                          <Badge className="bg-green-100 text-green-800">
                            Active
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Invested:</span>
                            <span className="ml-2 font-medium">{formatCurrency(commitment.amount)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Current Value:</span>
                            <span className="ml-2 font-medium">{formatCurrency(currentValue)}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Unrealized Gain:</span>
                            <span className={`ml-2 font-medium ${unrealizedGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {formatCurrency(unrealizedGain)} ({gainPercentage.toFixed(1)}%)
                            </span>
                          </div>
                          {commitment.units && (
                            <div>
                              <span className="text-muted-foreground">Units Owned:</span>
                              <span className="ml-2 font-medium">{commitment.units}</span>
                            </div>
                          )}
                        </div>
                        
                        {investment && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Project Progress</span>
                              <span>
                                {Math.round((investment.currentlyRaised / investment.totalTargetAmount) * 100)}%
                              </span>
                            </div>
                            <Progress value={(investment.currentlyRaised / investment.totalTargetAmount) * 100} />
                          </div>
                        )}
                        
                        <Button size="sm" variant="outline" className="w-full">
                          <Eye className="h-4 w-4 mr-2" />
                          View Investment Details
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>
                Complete history of your investment transactions and fees
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {ledgerEntries.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center p-3 border rounded">
                    <div className="flex items-center space-x-4">
                      <Badge variant="outline" className="min-w-0">
                        {entry.type.toUpperCase()}
                      </Badge>
                      <div>
                        <p className="font-medium">{entry.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(entry.timestamp)} • Ref: {entry.referenceId}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${entry.type === 'refund' ? 'text-green-600' : 'text-gray-900'}`}>
                        {entry.type === 'refund' ? '+' : ''}{formatCurrency(entry.amount)}
                      </p>
                      <p className="text-sm text-muted-foreground">{entry.currency}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Transactions
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Tax Summary
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Documents</CardTitle>
              <CardDescription>
                Download certificates, agreements, and other investment documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commitments
                  .filter(c => c.status === "approved" || c.status === "funded")
                  .map((commitment) => {
                    const investment = investments.find(inv => inv.id === commitment.investmentId)
                    return (
                      <div key={commitment.id} className="border rounded-lg p-4">
                        <h3 className="font-semibold mb-3">{investment?.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {commitment.certificateIssued && (
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Investment Certificate
                            </Button>
                          )}
                          {commitment.subscriptionAgreementSigned && (
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Subscription Agreement
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Transaction Receipt
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Tax Statement
                          </Button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}