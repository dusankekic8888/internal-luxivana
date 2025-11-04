"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  Building2, 
  Users, 
  Shield, 
  Wallet,
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  RefreshCw,
  TrendingUp,
  FileText
} from "lucide-react"

// Import our components
import { DeveloperPayoutInitiation } from "@/components/developer/developer-payout-initiation"
import { LuxivanaPayoutProcessing } from "@/components/admin/luxivana-payout-processing"
import { InvestorPayoutDecision } from "@/components/investor/investor-payout-decision"
import { WalletManagement } from "@/components/wallet/wallet-management"

interface PayoutFlowOrchestratorProps {
  role: "developer" | "admin" | "investor"
  projectId?: string
}

export function PayoutFlowOrchestrator({ role, projectId }: PayoutFlowOrchestratorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [flowData, setFlowData] = useState<any>(null)

  // Sample data for demonstration
  const sampleProject = {
    id: "proj-004",
    name: "25 Hardy St Duplex",
    totalInvestment: 2850000,
    currentInvestors: 12,
    totalInvestors: 12,
    status: "completed" as const,
    salePrice: 3600000,
    expectedProfit: 750000,
    completionDate: "March 2025",
    titleStatus: "ready" as const
  }

  const samplePayoutRequest = {
    id: "payout-001",
    projectId: "proj-004",
    projectName: "25 Hardy St Duplex",
    developerName: "Hardy Builders Pty Ltd",
    saleAmount: 3600000,
    saleDate: "2025-03-15",
    payoutBreakdown: {
      totalSale: 3600000,
      sellingCosts: 108000,
      luxivanaFees: 54000,
      netProceeds: 3438000,
      investorDistribution: 3375000,
      developerProfit: 63000
    },
    investors: [
      {
        id: "inv-001",
        name: "John Smith",
        email: "john@example.com",
        investmentAmount: 250000,
        returnAmount: 296250,
        returnPercentage: 18.5
      },
      {
        id: "inv-002", 
        name: "Sarah Johnson",
        email: "sarah@example.com",
        investmentAmount: 500000,
        returnAmount: 592500,
        returnPercentage: 18.5
      }
    ],
    documents: {
      saleContract: true,
      settlementStatement: true,
      titleDocuments: true,
      inspectionReports: true
    },
    status: "pending_review" as const,
    submittedAt: "2025-03-15T10:00:00Z"
  }

  const sampleInvestorPayout = {
    id: "payout-inv-001",
    projectName: "25 Hardy St Duplex",
    originalInvestment: 250000,
    returnAmount: 296250,
    returnPercentage: 18.5,
    receivedAt: "2025-03-20T14:00:00Z",
    status: "received" as const
  }

  const sampleWalletBalance = {
    total: 350000,
    available: 296250,
    pending: 0,
    invested: 53750
  }

  const sampleTransactions = [
    {
      id: "tx-001",
      type: "return" as const,
      amount: 296250,
      description: "Investment return - 25 Hardy St Duplex",
      projectName: "25 Hardy St Duplex",
      status: "completed" as const,
      date: "2025-03-20"
    },
    {
      id: "tx-002",
      type: "investment" as const,
      amount: 250000,
      description: "Initial investment - 25 Hardy St Duplex",
      projectName: "25 Hardy St Duplex", 
      status: "completed" as const,
      date: "2023-04-01"
    }
  ]

  const sampleAvailableInvestments = [
    {
      id: "inv-new-001",
      title: "Collins Street Commercial Development",
      type: "equity" as const,
      minimumInvestment: 50000,
      expectedReturn: 22.5,
      duration: "24 months",
      riskLevel: "medium" as const,
      currentlyRaised: 2500000,
      targetAmount: 5000000,
      location: "Melbourne CBD, VIC",
      featured: true
    },
    {
      id: "inv-new-002",
      title: "Brighton Beach Luxury Apartments",
      type: "mixed" as const,
      minimumInvestment: 100000,
      expectedReturn: 18.0,
      duration: "18 months", 
      riskLevel: "low" as const,
      currentlyRaised: 1800000,
      targetAmount: 3200000,
      location: "Brighton, VIC",
      featured: false
    }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const handleDeveloperSubmit = (payoutData: any) => {
    setFlowData(payoutData)
    setCurrentStep(2)
  }

  const handleLuxivanaApprove = (request: any) => {
    setCurrentStep(3)
  }

  const handleTitleTransfer = (request: any) => {
    setCurrentStep(4)
  }

  const handleDistributeFunds = (request: any) => {
    setCurrentStep(5)
  }

  const handleInvestorDecision = (decision: any) => {
    setCurrentStep(6)
  }

  // Flow visualization component
  const FlowVisualization = () => (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Payout & Reinvestment Flow</CardTitle>
        <CardDescription>Complete end-to-end process from project sale to investor decisions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          {[
            { step: 1, title: "Developer Submits", icon: Building2, desc: "Sale completion & payout request" },
            { step: 2, title: "Luxivana Reviews", icon: Shield, desc: "Verification & approval" },
            { step: 3, title: "Title Transfer", icon: FileText, desc: "Legal transfer process" },
            { step: 4, title: "Fund Distribution", icon: DollarSign, desc: "Distribute to wallets" },
            { step: 5, title: "Investor Choice", icon: Users, desc: "Cashout or reinvest" },
            { step: 6, title: "Wallet Management", icon: Wallet, desc: "Ongoing fund management" }
          ].map((item, index) => (
            <div key={item.step} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  currentStep >= item.step 
                    ? "bg-green-500 text-white" 
                    : currentStep === item.step 
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-600"
                }`}>
                  {currentStep > item.step ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <item.icon className="w-6 h-6" />
                  )}
                </div>
                <div className="text-center mt-2 max-w-[120px]">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              </div>
              {index < 5 && (
                <ArrowRight className={`w-6 h-6 mx-4 ${
                  currentStep > item.step ? "text-green-500" : "text-gray-300"
                }`} />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-6">
          <Progress value={(currentStep / 6) * 100} className="h-2" />
          <p className="text-sm text-gray-600 mt-2">
            Step {currentStep} of 6 - {
              currentStep === 1 ? "Developer initiates payout" :
              currentStep === 2 ? "Luxivana processes request" :
              currentStep === 3 ? "Title transfer in progress" :
              currentStep === 4 ? "Distributing funds to investors" :
              currentStep === 5 ? "Investors making decisions" :
              "Ongoing wallet management"
            }
          </p>
        </div>
      </CardContent>
    </Card>
  )

  // Role-based content rendering
  const renderContent = () => {
    switch (role) {
      case "developer":
        if (currentStep === 1) {
          return (
            <DeveloperPayoutInitiation
              project={sampleProject}
              onSubmit={handleDeveloperSubmit}
              onBack={() => {}}
            />
          )
        }
        break

      case "admin":
        if (currentStep >= 2 && currentStep <= 4) {
          return (
            <LuxivanaPayoutProcessing
              payoutRequest={samplePayoutRequest}
              onApprove={handleLuxivanaApprove}
              onReject={() => {}}
              onInitiateTitleTransfer={handleTitleTransfer}
              onDistributeFunds={handleDistributeFunds}
            />
          )
        }
        break

      case "investor":
        if (currentStep === 5) {
          return (
            <InvestorPayoutDecision
              payout={sampleInvestorPayout}
              walletBalance={sampleWalletBalance.available - sampleInvestorPayout.returnAmount}
              availableInvestments={sampleAvailableInvestments}
              onCashOut={() => handleInvestorDecision("cashout")}
              onReinvest={() => handleInvestorDecision("reinvest")}
              onPartialDecision={() => handleInvestorDecision("partial")}
            />
          )
        }
        if (currentStep === 6) {
          return (
            <WalletManagement
              userId="user-001"
              balance={sampleWalletBalance}
              transactions={sampleTransactions}
              onDeposit={() => {}}
              onWithdraw={() => {}}
              onReinvest={() => {}}
            />
          )
        }
        break
    }

    // Default overview content
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Flow Overview</CardTitle>
            <CardDescription>
              Complete process for developer payouts and investor reinvestment decisions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="w-6 h-6 text-blue-600" />
                  <h3 className="font-semibold">Developer Flow</h3>
                </div>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>• Submit sale completion</li>
                  <li>• Upload required documents</li>
                  <li>• Request payout processing</li>
                  <li>• Track approval status</li>
                </ul>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold">Luxivana Processing</h3>
                </div>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>• Review & verify documents</li>
                  <li>• Approve payout request</li>
                  <li>• Initiate title transfer</li>
                  <li>• Distribute funds to wallets</li>
                </ul>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-6 h-6 text-purple-600" />
                  <h3 className="font-semibold">Investor Options</h3>
                </div>
                <ul className="text-sm space-y-1 text-gray-600">
                  <li>• Receive returns in wallet</li>
                  <li>• Choose: cash out or reinvest</li>
                  <li>• Select new investments</li>
                  <li>• Manage portfolio</li>
                </ul>
              </Card>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="font-semibold">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Seamless Wallet Integration</p>
                    <p className="text-sm text-gray-600">
                      All returns go directly to investor wallets for immediate use
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Compound Growth</p>
                    <p className="text-sm text-gray-600">
                      Easy reinvestment options to maximize returns
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Secure Processing</p>
                    <p className="text-sm text-gray-600">
                      Full verification and approval workflow
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium">Flexible Options</p>
                    <p className="text-sm text-gray-600">
                      Cash out, reinvest, or split returns as needed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Alert>
              <Clock className="h-4 w-4" />
              <AlertTitle>Sample Data Active</AlertTitle>
              <AlertDescription>
                This demonstration uses sample data. In production, this would integrate with 
                real project data, user wallets, and payment processing systems.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demo Navigation</CardTitle>
            <CardDescription>
              Navigate through different parts of the flow based on your role
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                onClick={() => setCurrentStep(1)}
                variant={role === "developer" ? "default" : "outline"}
                className="h-auto p-4 flex flex-col items-center gap-2"
              >
                <Building2 className="w-6 h-6" />
                <span>Developer View</span>
                <span className="text-xs opacity-70">Submit payout request</span>
              </Button>
              
              <Button 
                onClick={() => setCurrentStep(2)}
                variant={role === "admin" ? "default" : "outline"}
                className="h-auto p-4 flex flex-col items-center gap-2"
              >
                <Shield className="w-6 h-6" />
                <span>Admin View</span>
                <span className="text-xs opacity-70">Process & approve</span>
              </Button>
              
              <Button 
                onClick={() => setCurrentStep(5)}
                variant={role === "investor" ? "default" : "outline"}
                className="h-auto p-4 flex flex-col items-center gap-2"
              >
                <Users className="w-6 h-6" />
                <span>Investor View</span>
                <span className="text-xs opacity-70">Make decisions</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FlowVisualization />
        {renderContent()}
      </div>
    </div>
  )
}

export default PayoutFlowOrchestrator