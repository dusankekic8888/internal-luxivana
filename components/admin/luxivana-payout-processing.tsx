"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Users, 
  DollarSign,
  Building2,
  Clock,
  Shield,
  Wallet,
  ArrowRight,
  Download
} from "lucide-react"

interface PayoutRequest {
  id: string
  projectId: string
  projectName: string
  developerName: string
  saleAmount: number
  saleDate: string
  payoutBreakdown: {
    totalSale: number
    sellingCosts: number
    luxivanaFees: number
    netProceeds: number
    investorDistribution: number
    developerProfit: number
  }
  investors: Array<{
    id: string
    name: string
    email: string
    investmentAmount: number
    returnAmount: number
    returnPercentage: number
  }>
  documents: {
    saleContract: boolean
    settlementStatement: boolean
    titleDocuments: boolean
    inspectionReports: boolean
  }
  status: "pending_review" | "approved" | "title_transfer" | "funds_distributed"
  submittedAt: string
}

interface LuxivanaPayoutProcessingProps {
  payoutRequest: PayoutRequest
  onApprove: (request: PayoutRequest) => void
  onReject: (request: PayoutRequest, reason: string) => void
  onInitiateTitleTransfer: (request: PayoutRequest) => void
  onDistributeFunds: (request: PayoutRequest) => void
}

export function LuxivanaPayoutProcessing({ 
  payoutRequest, 
  onApprove, 
  onReject,
  onInitiateTitleTransfer,
  onDistributeFunds
}: LuxivanaPayoutProcessingProps) {
  const [reviewNotes, setReviewNotes] = useState("")
  const [verificationChecks, setVerificationChecks] = useState({
    documentsVerified: false,
    legalReview: false,
    financialVerification: false,
    titleSearch: false,
    investorNotification: false
  })
  const [titleTransferStatus, setTitleTransferStatus] = useState("pending")
  const [distributionStatus, setDistributionStatus] = useState("pending")
  const [rejectReason, setRejectReason] = useState("")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending_review": return "bg-yellow-100 text-yellow-800"
      case "approved": return "bg-blue-100 text-blue-800"
      case "title_transfer": return "bg-purple-100 text-purple-800"
      case "funds_distributed": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const allChecksCompleted = () => {
    return Object.values(verificationChecks).every(Boolean)
  }

  const handleApprove = () => {
    if (!allChecksCompleted()) return
    onApprove(payoutRequest)
  }

  const handleReject = () => {
    if (!rejectReason.trim()) return
    onReject(payoutRequest, rejectReason)
  }

  const handleTitleTransfer = () => {
    setTitleTransferStatus("processing")
    onInitiateTitleTransfer(payoutRequest)
  }

  const handleDistributeFunds = () => {
    setDistributionStatus("processing")
    onDistributeFunds(payoutRequest)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Payout Processing</h1>
              <p className="text-lg text-gray-600 mt-2">{payoutRequest.projectName}</p>
            </div>
            <Badge className={getStatusColor(payoutRequest.status)}>
              {payoutRequest.status.replace("_", " ").toUpperCase()}
            </Badge>
          </div>
        </div>

        {/* Status Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Processing Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    payoutRequest.status !== "pending_review" ? "bg-green-500 text-white" : "bg-blue-500 text-white"
                  }`}>
                    {payoutRequest.status !== "pending_review" ? <CheckCircle className="w-4 h-4" /> : "1"}
                  </div>
                  <span className="text-sm font-medium">Review</span>
                </div>
                
                <ArrowRight className="w-4 h-4 text-gray-400" />
                
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    payoutRequest.status === "title_transfer" || payoutRequest.status === "funds_distributed" ? "bg-green-500 text-white" :
                    payoutRequest.status === "approved" ? "bg-blue-500 text-white" : "bg-gray-300 text-gray-600"
                  }`}>
                    {payoutRequest.status === "title_transfer" || payoutRequest.status === "funds_distributed" ? <CheckCircle className="w-4 h-4" /> : "2"}
                  </div>
                  <span className="text-sm font-medium">Title Transfer</span>
                </div>
                
                <ArrowRight className="w-4 h-4 text-gray-400" />
                
                <div className="flex items-center space-x-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    payoutRequest.status === "funds_distributed" ? "bg-green-500 text-white" : "bg-gray-300 text-gray-600"
                  }`}>
                    {payoutRequest.status === "funds_distributed" ? <CheckCircle className="w-4 h-4" /> : "3"}
                  </div>
                  <span className="text-sm font-medium">Fund Distribution</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="verification">Verification</TabsTrigger>
                <TabsTrigger value="investors">Investors</TabsTrigger>
                <TabsTrigger value="title">Title Transfer</TabsTrigger>
                <TabsTrigger value="distribution">Distribution</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sale Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Sale Amount</p>
                        <p className="text-2xl font-bold text-blue-600">{formatCurrency(payoutRequest.saleAmount)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Settlement Date</p>
                        <p className="font-medium">{formatDate(payoutRequest.saleDate)}</p>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold mb-3">Financial Breakdown</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Total Sale</span>
                          <span className="font-medium">{formatCurrency(payoutRequest.payoutBreakdown.totalSale)}</span>
                        </div>
                        <div className="flex justify-between text-red-600">
                          <span>Selling Costs</span>
                          <span>-{formatCurrency(payoutRequest.payoutBreakdown.sellingCosts)}</span>
                        </div>
                        <div className="flex justify-between text-red-600">
                          <span>Luxivana Fees</span>
                          <span>-{formatCurrency(payoutRequest.payoutBreakdown.luxivanaFees)}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-medium">
                          <span>Net Proceeds</span>
                          <span>{formatCurrency(payoutRequest.payoutBreakdown.netProceeds)}</span>
                        </div>
                        <div className="flex justify-between text-green-600 font-medium">
                          <span>Investor Distribution</span>
                          <span>{formatCurrency(payoutRequest.payoutBreakdown.investorDistribution)}</span>
                        </div>
                        <div className="flex justify-between text-blue-600 font-medium">
                          <span>Developer Profit</span>
                          <span>{formatCurrency(payoutRequest.payoutBreakdown.developerProfit)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="verification" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Verification Checklist</CardTitle>
                    <CardDescription>Complete all verification steps before approval</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries({
                      documentsVerified: "All documents reviewed and verified",
                      legalReview: "Legal team has reviewed sale contract",
                      financialVerification: "Financial details verified with settlement statement",
                      titleSearch: "Title search completed and clear",
                      investorNotification: "Investors notified of pending distribution"
                    }).map(([key, label]) => (
                      <div key={key} className="flex items-center space-x-3">
                        <Checkbox
                          checked={verificationChecks[key as keyof typeof verificationChecks]}
                          onCheckedChange={(checked) => 
                            setVerificationChecks(prev => ({ ...prev, [key]: checked as boolean }))
                          }
                        />
                        <label className="text-sm">{label}</label>
                      </div>
                    ))}

                    <div className="space-y-2 mt-6">
                      <Label htmlFor="review-notes">Review Notes</Label>
                      <Textarea
                        id="review-notes"
                        placeholder="Add any notes or observations from the review process..."
                        value={reviewNotes}
                        onChange={(e) => setReviewNotes(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>

                    <div className="flex space-x-3 mt-6">
                      <Button
                        onClick={handleApprove}
                        disabled={!allChecksCompleted()}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Payout
                      </Button>
                      
                      <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Request Changes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="investors" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Investor Distribution</CardTitle>
                    <CardDescription>
                      {payoutRequest.investors.length} investors will receive distributions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {payoutRequest.investors.map((investor) => (
                        <div key={investor.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{investor.name}</p>
                            <p className="text-sm text-gray-600">{investor.email}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-green-600">{formatCurrency(investor.returnAmount)}</p>
                            <p className="text-sm text-gray-600">
                              {investor.returnPercentage.toFixed(1)}% return
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                      <div className="flex justify-between font-medium">
                        <span>Total Distribution</span>
                        <span className="text-green-600">
                          {formatCurrency(payoutRequest.payoutBreakdown.investorDistribution)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="title" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Title Transfer Process</CardTitle>
                    <CardDescription>Initiate title transfer to complete sale</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {payoutRequest.status === "approved" && (
                      <div className="space-y-4">
                        <Alert>
                          <Shield className="h-4 w-4" />
                          <AlertTitle>Ready for Title Transfer</AlertTitle>
                          <AlertDescription>
                            All verifications complete. Ready to initiate title transfer process.
                          </AlertDescription>
                        </Alert>

                        <Button
                          onClick={handleTitleTransfer}
                          disabled={titleTransferStatus === "processing"}
                          className="w-full bg-purple-600 hover:bg-purple-700"
                        >
                          {titleTransferStatus === "processing" ? "Processing..." : "Initiate Title Transfer"}
                        </Button>
                      </div>
                    )}

                    {payoutRequest.status === "title_transfer" && (
                      <Alert className="border-purple-200 bg-purple-50">
                        <Clock className="h-4 w-4" />
                        <AlertTitle>Title Transfer in Progress</AlertTitle>
                        <AlertDescription>
                          Title transfer has been initiated. Waiting for completion from title office.
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="distribution" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Fund Distribution</CardTitle>
                    <CardDescription>Distribute funds to investor wallets</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {payoutRequest.status === "title_transfer" && (
                      <div className="space-y-4">
                        <Alert>
                          <Wallet className="h-4 w-4" />
                          <AlertTitle>Ready for Distribution</AlertTitle>
                          <AlertDescription>
                            Title transfer complete. Ready to distribute funds to investor wallets.
                          </AlertDescription>
                        </Alert>

                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-medium mb-2">Distribution Summary</h4>
                          <div className="space-y-1 text-sm">
                            <p>Total Amount: {formatCurrency(payoutRequest.payoutBreakdown.investorDistribution)}</p>
                            <p>Number of Investors: {payoutRequest.investors.length}</p>
                            <p>Average Distribution: {formatCurrency(payoutRequest.payoutBreakdown.investorDistribution / payoutRequest.investors.length)}</p>
                          </div>
                        </div>

                        <Button
                          onClick={handleDistributeFunds}
                          disabled={distributionStatus === "processing"}
                          className="w-full bg-green-600 hover:bg-green-700"
                        >
                          {distributionStatus === "processing" ? "Distributing..." : "Distribute Funds to Wallets"}
                        </Button>
                      </div>
                    )}

                    {payoutRequest.status === "funds_distributed" && (
                      <Alert className="border-green-200 bg-green-50">
                        <CheckCircle className="h-4 w-4" />
                        <AlertTitle>Distribution Complete</AlertTitle>
                        <AlertDescription>
                          All funds have been successfully distributed to investor wallets. Investors can now choose to cash out or reinvest.
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Summary Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Sale</span>
                  <span className="font-medium">{formatCurrency(payoutRequest.saleAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Investor Returns</span>
                  <span className="font-medium text-green-600">
                    {formatCurrency(payoutRequest.payoutBreakdown.investorDistribution)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Fees</span>
                  <span className="font-medium">{formatCurrency(payoutRequest.payoutBreakdown.luxivanaFees)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Investors</span>
                  <span className="font-medium">{payoutRequest.investors.length}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries({
                    saleContract: "Sale Contract",
                    settlementStatement: "Settlement Statement",
                    titleDocuments: "Title Documents",
                    inspectionReports: "Inspection Reports"
                  }).map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm">{label}</span>
                      <div className="flex items-center gap-2">
                        {payoutRequest.documents[key as keyof typeof payoutRequest.documents] ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}