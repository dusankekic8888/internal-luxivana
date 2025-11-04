"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { FeeConfigurationService } from "@/lib/fee-config"
import { 
  Building2, 
  DollarSign, 
  Users, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  Calculator,
  Wallet,
  TrendingUp,
  ArrowRight,
  Upload,
  Download
} from "lucide-react"

interface Project {
  id: string
  name: string
  totalInvestment: number
  currentInvestors: number
  totalInvestors: number
  status: "completed" | "in-progress" | "planning"
  salePrice: number
  expectedProfit: number
  completionDate: string
  titleStatus: "pending" | "ready" | "transferred"
}

interface DeveloperPayoutInitiationProps {
  project: Project
  onSubmit: (payoutData: any) => void
  onBack: () => void
}

export function DeveloperPayoutInitiation({ project, onSubmit, onBack }: DeveloperPayoutInitiationProps) {
  const router = useRouter()
  const [saleAmount, setSaleAmount] = useState(project.salePrice.toString())
  const [saleDate, setSaleDate] = useState("")
  const [buyerDetails, setBuyerDetails] = useState("")
  const [payoutBreakdown, setPayoutBreakdown] = useState({
    totalSale: project.salePrice,
    developmentCosts: 0,
    sellingCosts: 0,
    luxivanaFees: 0,
    netProceeds: 0,
    investorDistribution: 0,
    developerProfit: 0
  })
  const [documents, setDocuments] = useState({
    saleContract: false,
    settlementStatement: false,
    titleDocuments: false,
    inspectionReports: false
  })
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Calculate payout breakdown when sale amount changes using dynamic fee configuration
  const calculatePayout = (finalSalePrice: number) => {
    const developmentCosts = project.totalInvestment
    const actualCosts = 2950000 // Hardy St actual costs from project completion data
    
    // Calculate total profit
    const totalProfit = finalSalePrice - actualCosts
    
    // Use dynamic fee configuration for profit distribution
    const profitDistribution = FeeConfigurationService.calculateProfitDistribution(totalProfit)
    
    // Developer fee and admin fee from profit
    const developerFee = profitDistribution.developerAmount
    const adminFee = profitDistribution.luxivanaAmount
    const investorDistribution = profitDistribution.investorAmount
    
    // Developer must deposit the TOTAL PROFIT into escrow
    // They will receive their share back through distribution
    const depositRequired = totalProfit
    
    setPayoutBreakdown({
      totalSale: finalSalePrice,
      developmentCosts: actualCosts,
      sellingCosts: 0, // No separate selling costs in this model
      luxivanaFees: adminFee,
      netProceeds: depositRequired,
      investorDistribution,
      developerProfit: developerFee
    })
  }

  const handleSaleAmountChange = (value: string) => {
    setSaleAmount(value)
    const amount = Number(value)
    if (amount > 0) {
      calculatePayout(amount)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const isFormValid = () => {
    return (
      Number(saleAmount) > 0 &&
      saleDate &&
      buyerDetails.trim() &&
      Object.values(documents).every(Boolean) &&
      termsAccepted
    )
  }

  const handleSubmit = async () => {
    if (!isFormValid()) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const payoutData = {
      projectId: project.id,
      saleAmount: Number(saleAmount),
      saleDate,
      buyerDetails,
      payoutBreakdown,
      documents,
      submittedAt: new Date().toISOString(),
      status: "pending_review"
    }

    onSubmit(payoutData)
    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="outline" onClick={onBack} className="mb-6">
            ← Back to Projects
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Project Sale & Payout</h1>
              <p className="text-lg text-gray-600 mt-2">{project.name}</p>
            </div>
            <Badge className={
              project.status === "completed" ? "bg-green-100 text-green-800" :
              project.status === "in-progress" ? "bg-blue-100 text-blue-800" :
              "bg-gray-100 text-gray-800"
            }>
              {project.status.replace("-", " ").toUpperCase()}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="sale-details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="sale-details">Sale Details</TabsTrigger>
                <TabsTrigger value="breakdown">Payout Breakdown</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="review">Review & Submit</TabsTrigger>
              </TabsList>

              <TabsContent value="sale-details" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Property Sale Information</CardTitle>
                    <CardDescription>
                      Provide details about the completed property sale
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="sale-amount">Final Sale Price</Label>
                        <Input
                          id="sale-amount"
                          type="number"
                          placeholder="Enter sale amount"
                          value={saleAmount}
                          onChange={(e) => handleSaleAmountChange(e.target.value)}
                          min={0}
                          step={1000}
                        />
                        <p className="text-xs text-gray-500">
                          Expected: {formatCurrency(project.salePrice)}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sale-date">Settlement Date</Label>
                        <Input
                          id="sale-date"
                          type="date"
                          value={saleDate}
                          onChange={(e) => setSaleDate(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="buyer-details">Buyer Information</Label>
                      <Textarea
                        id="buyer-details"
                        placeholder="Enter buyer name, entity details, and any relevant information..."
                        value={buyerDetails}
                        onChange={(e) => setBuyerDetails(e.target.value)}
                        className="min-h-[100px]"
                      />
                    </div>

                    {Number(saleAmount) !== project.salePrice && Number(saleAmount) > 0 && (
                      <Alert className={Number(saleAmount) > project.salePrice ? "border-green-200 bg-green-50" : "border-orange-200 bg-orange-50"}>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Sale Price Variance</AlertTitle>
                        <AlertDescription>
                          Sale price is {formatCurrency(Math.abs(Number(saleAmount) - project.salePrice))} {Number(saleAmount) > project.salePrice ? "above" : "below"} expected.
                          {Number(saleAmount) < project.salePrice && " This may affect investor returns."}
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="breakdown" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Financial Breakdown</CardTitle>
                    <CardDescription>
                      Detailed breakdown of sale proceeds and distributions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <span className="font-medium">Total Sale Price</span>
                        <span className="font-bold text-blue-600">{formatCurrency(payoutBreakdown.totalSale)}</span>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">Profit Calculation</h4>
                        <div className="space-y-2 pl-4">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Final Sale Price</span>
                            <span className="text-green-600">{formatCurrency(payoutBreakdown.totalSale)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Less: Development Costs</span>
                            <span className="text-gray-600">-{formatCurrency(payoutBreakdown.developmentCosts)}</span>
                          </div>
                          <div className="flex justify-between font-medium border-t pt-2">
                            <span className="text-gray-900">Total Profit Generated</span>
                            <span className="text-green-600">{formatCurrency(payoutBreakdown.netProceeds)}</span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <span className="font-medium text-blue-800">Fund Deposit Required</span>
                        <span className="font-bold text-blue-600 text-xl">{formatCurrency(payoutBreakdown.netProceeds)}</span>
                      </div>

                      <Alert className="bg-yellow-50 border-yellow-200">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <AlertTitle className="text-yellow-800">Escrow Deposit Process</AlertTitle>
                        <AlertDescription className="text-yellow-700">
                          You must deposit <strong>{formatCurrency(payoutBreakdown.netProceeds)}</strong> (the total profit) into the Luxivana escrow account. After admin activates the title hold, distributions will begin and you will receive your developer fee of <strong>{formatCurrency(payoutBreakdown.developerProfit)}</strong> back as part of the distribution process.
                        </AlertDescription>
                      </Alert>

                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">Distribution Breakdown</h4>
                        <div className="space-y-2 pl-4">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Investor Distribution ({FeeConfigurationService.getCurrentConfig().investorShare}%)</span>
                            <span className="text-green-600">{formatCurrency(payoutBreakdown.investorDistribution)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Admin Fee ({FeeConfigurationService.getCurrentConfig().luxivanaAdminFee}%)</span>
                            <span className="text-orange-600">{formatCurrency(payoutBreakdown.luxivanaFees)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="font-medium text-green-800">Investor Returns</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700">Original Investment:</span>
                            <span className="text-green-700">{formatCurrency(payoutBreakdown.developmentCosts)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700">Profit Share ({FeeConfigurationService.getCurrentConfig().investorShare}%):</span>
                            <span className="text-green-700">{formatCurrency(payoutBreakdown.investorDistribution - payoutBreakdown.developmentCosts)}</span>
                          </div>
                          <div className="flex justify-between text-sm font-medium border-t pt-2">
                            <span className="text-green-800">Total Return:</span>
                            <span className="text-green-800">{formatCurrency(payoutBreakdown.investorDistribution)}</span>
                          </div>
                          <div className="flex justify-between text-sm font-medium">
                            <span className="text-green-800">ROI:</span>
                            <span className="text-green-800">
                              {payoutBreakdown.developmentCosts > 0 ? 
                                ((payoutBreakdown.investorDistribution / payoutBreakdown.developmentCosts - 1) * 100).toFixed(1) : 0}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Required Documentation</CardTitle>
                    <CardDescription>
                      Upload all required documents to process the payout
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      {Object.entries({
                        saleContract: "Sale Contract",
                        settlementStatement: "Settlement Statement",
                        titleDocuments: "Title Transfer Documents",
                        inspectionReports: "Final Inspection Reports"
                      }).map(([key, label]) => (
                        <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Checkbox
                              checked={documents[key as keyof typeof documents]}
                              onCheckedChange={(checked) => 
                                setDocuments(prev => ({ ...prev, [key]: checked as boolean }))
                              }
                            />
                            <div>
                              <p className="font-medium">{label}</p>
                              <p className="text-sm text-gray-500">Required for processing</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                          </Button>
                        </div>
                      ))}
                    </div>

                    <Alert>
                      <FileText className="h-4 w-4" />
                      <AlertTitle>Document Requirements</AlertTitle>
                      <AlertDescription>
                        All documents must be uploaded and verified before the payout can be processed. 
                        Ensure all documents are signed and include official stamps where required.
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="review" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Review & Submit</CardTitle>
                    <CardDescription>
                      Review all details before submitting for processing
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Sale Price</p>
                          <p className="font-medium">{formatCurrency(Number(saleAmount))}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Settlement Date</p>
                          <p className="font-medium">{saleDate}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600">Buyer Details</p>
                        <p className="font-medium">{buyerDetails}</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="font-medium mb-2">Investor Distribution</p>
                        <p className="text-2xl font-bold text-green-600">
                          {formatCurrency(payoutBreakdown.investorDistribution)}
                        </p>
                        <p className="text-sm text-gray-600">
                          To be distributed to {project.currentInvestors} investors
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        checked={termsAccepted}
                        onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                      />
                      <label className="text-sm leading-relaxed">
                        I confirm that all information provided is accurate and I authorize Luxivana to process 
                        this payout according to the investment agreements. I understand that once submitted, 
                        this request cannot be modified.
                      </label>
                    </div>

                    <Button
                      onClick={handleSubmit}
                      disabled={!isFormValid() || isSubmitting}
                      className="w-full bg-green-600 hover:bg-green-700"
                      size="lg"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Payout Request"}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Summary Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Investment</span>
                    <span className="font-medium">{formatCurrency(project.totalInvestment)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Investors</span>
                    <span className="font-medium">{project.currentInvestors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completion Date</span>
                    <span className="font-medium">{project.completionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Title Status</span>
                    <Badge variant={project.titleStatus === "ready" ? "default" : "secondary"}>
                      {project.titleStatus.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</div>
                    <span className="text-sm">Submit payout request</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm">2</div>
                    <span className="text-sm">Luxivana reviews & verifies</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm">3</div>
                    <span className="text-sm">Title transfer initiated</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm">4</div>
                    <span className="text-sm">Funds distributed to investors</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}