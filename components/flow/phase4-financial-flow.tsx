"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Shield, 
  ArrowRight,
  CheckCircle,
  Clock,
  BarChart3,
  Calculator,
  MessageSquare,
  CreditCard,
  Target,
  Building2,
  Zap,
  Eye,
  Download,
  Settings
} from "lucide-react"

interface Phase4FlowStep {
  id: string
  title: string
  description: string
  status: "completed" | "in_progress" | "pending"
  duration: string
  stakeholders: string[]
  deliverables: string[]
  url?: string
}

export function Phase4FinancialFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)

  // Phase 4 complete workflow steps
  const phase4Steps: Phase4FlowStep[] = [
    {
      id: "investor-discovery",
      title: "1. Investor Discovery & Targeting",
      description: "Identify and target qualified investors through sophisticated investor profiling",
      status: "completed",
      duration: "5-7 days",
      stakeholders: ["Marketing Team", "Compliance Officers", "Sales Team"],
      deliverables: [
        "Investor database segmentation",
        "Targeted marketing campaigns",
        "Lead scoring algorithms",
        "Compliance-approved investor lists"
      ],
      url: "/marketplace"
    },
    {
      id: "investor-portal",
      title: "2. Investor Portal & Experience",
      description: "Provide comprehensive investment discovery and due diligence platform",
      status: "completed", 
      duration: "Ongoing",
      stakeholders: ["Investors", "UX Team", "Content Team"],
      deliverables: [
        "Project information memorandums",
        "Interactive due diligence materials",
        "Financial projections and models",
        "Risk assessment documents"
      ],
      url: "/investor-flow"
    },
    {
      id: "kyc-onboarding",
      title: "3. KYC & Investor Onboarding",
      description: "Comprehensive identity verification and qualification assessment",
      status: "completed",
      duration: "3-5 days per investor",
      stakeholders: ["Compliance Team", "Legal Team", "Investors"],
      deliverables: [
        "Identity verification completion",
        "Sophisticated investor certification",
        "AML/CTF compliance checks",
        "Investment capacity assessment"
      ],
      url: "/kyc"
    },
    {
      id: "investment-processing",
      title: "4. Investment Processing & Payment",
      description: "Secure transaction processing with automated fund management",
      status: "completed",
      duration: "1-2 days per transaction",
      stakeholders: ["Finance Team", "Payment Processors", "Investors"],
      deliverables: [
        "Payment gateway integration",
        "Fund custody and escrow",
        "Transaction confirmation",
        "Investment certificates"
      ],
      url: "/investments/process"
    },
    {
      id: "portfolio-management",
      title: "5. Portfolio Management & Tracking",
      description: "Real-time investment tracking and portfolio management tools",
      status: "completed",
      duration: "Ongoing",
      stakeholders: ["Investors", "Portfolio Managers", "Analytics Team"],
      deliverables: [
        "Investment portfolio dashboard",
        "Performance tracking metrics", 
        "Automated reporting system",
        "Risk assessment tools"
      ],
      url: "/investments/portfolio"
    },
    {
      id: "financial-reporting",
      title: "6. Financial Reporting & Compliance",
      description: "Automated financial reporting and regulatory compliance management",
      status: "in_progress",
      duration: "Ongoing",
      stakeholders: ["Finance Team", "Auditors", "Regulators"],
      deliverables: [
        "Monthly investor statements",
        "Quarterly performance reports",
        "Tax documentation",
        "Regulatory compliance reports"
      ],
      url: "/financial"
    },
    {
      id: "investor-communications",
      title: "7. Investor Communications & Updates",
      description: "Ongoing stakeholder communication and project updates",
      status: "completed",
      duration: "Ongoing",
      stakeholders: ["Communications Team", "Project Managers", "Investors"],
      deliverables: [
        "Regular project updates",
        "Financial performance reports",
        "Market analysis updates",
        "Event notifications"
      ],
      url: "/investor-communications"
    },
    {
      id: "capital-deployment",
      title: "8. Capital Deployment & Management",
      description: "Strategic fund deployment and milestone-based releases",
      status: "completed",
      duration: "Project lifecycle",
      stakeholders: ["Finance Team", "Project Managers", "Developers"],
      deliverables: [
        "Fund deployment schedule",
        "Milestone verification system",
        "Automated release mechanisms",
        "Capital efficiency tracking"
      ],
      url: "/funding"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "in_progress": return "bg-blue-100 text-blue-800"
      case "pending": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in_progress": return <Clock className="h-4 w-4 text-blue-600" />
      case "pending": return <Clock className="h-4 w-4 text-gray-600" />
      default: return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const openComponentLink = (url: string) => {
    if (url) {
      window.open(`http://localhost:3001${url}`, '_blank')
    }
  }

  const phase4Metrics = {
    totalCapitalTarget: 50000000,
    capitalRaised: 47500000,
    investorCount: 28,
    averageInvestment: 1696428,
    completionRate: 95,
    timeToClose: 22,
    complianceScore: 98
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            💰 Phase 4: Capital Raising & Financial Management
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete investor acquisition, capital raising, and financial management workflow with integrated systems and real-time tracking
          </p>
          <div className="mt-4">
            <Badge className="bg-blue-100 text-blue-800 text-lg px-4 py-2">
              Stage 2: Investment & Launch
            </Badge>
          </div>
        </div>

        {/* Key Metrics Dashboard */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Phase 4 Performance Metrics
            </CardTitle>
            <CardDescription>Real-time capital raising and investor acquisition metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(phase4Metrics.capitalRaised)}
                </div>
                <div className="text-sm text-green-700">Capital Raised</div>
                <div className="text-xs text-gray-500">
                  of {formatCurrency(phase4Metrics.totalCapitalTarget)} target
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{phase4Metrics.investorCount}</div>
                <div className="text-sm text-blue-700">Active Investors</div>
                <div className="text-xs text-gray-500">
                  Avg: {formatCurrency(phase4Metrics.averageInvestment)}
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{phase4Metrics.timeToClose}</div>
                <div className="text-sm text-purple-700">Days to Close</div>
                <div className="text-xs text-gray-500">8 days ahead of schedule</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600">{phase4Metrics.complianceScore}%</div>
                <div className="text-sm text-orange-700">Compliance Score</div>
                <div className="text-xs text-gray-500">Regulatory compliant</div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Capital Raising Progress</span>
                <span>{phase4Metrics.completionRate}% Complete</span>
              </div>
              <Progress value={phase4Metrics.completionRate} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Workflow Steps with Separate Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Phase 4 Complete Workflow
            </CardTitle>
            <CardDescription>
              Step-by-step capital raising and financial management process with dedicated system links
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {phase4Steps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`border rounded-lg p-6 transition-all cursor-pointer ${
                    selectedComponent === step.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedComponent(selectedComponent === step.id ? null : step.id)}
                >
                  {/* Step Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(step.status)}
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <Badge className={getStatusColor(step.status)}>
                          {step.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{step.description}</p>
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Duration:</span> {step.duration}
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    <div className="flex gap-2">
                      {step.url && (
                        <Button 
                          onClick={(e) => {
                            e.stopPropagation()
                            openComponentLink(step.url!)
                          }}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View System
                        </Button>
                      )}
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedComponent(selectedComponent === step.id ? null : step.id)
                        }}
                      >
                        {selectedComponent === step.id ? 'Collapse' : 'Details'}
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedComponent === step.id && (
                    <div className="border-t pt-4 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Stakeholders */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            Stakeholders
                          </h4>
                          <div className="space-y-1">
                            {step.stakeholders.map((stakeholder) => (
                              <div key={stakeholder} className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-sm text-gray-600">{stakeholder}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Key Deliverables
                          </h4>
                          <div className="space-y-1">
                            {step.deliverables.map((deliverable) => (
                              <div key={deliverable} className="flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-green-500" />
                                <span className="text-sm text-gray-600">{deliverable}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* System Integration */}
                      {step.url && (
                        <Alert className="bg-blue-50 border-blue-200">
                          <Zap className="h-4 w-4" />
                          <AlertDescription>
                            <strong>System Integration:</strong> This step is fully integrated with the platform. 
                            Click "View System" to access the dedicated interface at{" "}
                            <code className="bg-blue-100 px-2 py-1 rounded text-sm">
                              http://localhost:3001{step.url}
                            </code>
                          </AlertDescription>
                        </Alert>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Access Links */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Phase 4 System Links
            </CardTitle>
            <CardDescription>
              Direct access to all Phase 4 financial management systems
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  title: "Investor Portal", 
                  url: "/investor-flow", 
                  icon: Users,
                  description: "Complete investor journey and onboarding"
                },
                { 
                  title: "Marketplace", 
                  url: "/marketplace", 
                  icon: Building2,
                  description: "Investment opportunities and due diligence"
                },
                { 
                  title: "Financial Dashboard", 
                  url: "/financial", 
                  icon: BarChart3,
                  description: "Financial reporting and performance tracking"
                },
                { 
                  title: "Investment Processing", 
                  url: "/investments/process", 
                  icon: CreditCard,
                  description: "Secure payment and transaction processing"
                },
                { 
                  title: "Portfolio Management", 
                  url: "/investments/portfolio", 
                  icon: Target,
                  description: "Investment tracking and portfolio tools"
                },
                { 
                  title: "Funding Management", 
                  url: "/funding", 
                  icon: DollarSign,
                  description: "Capital deployment and milestone releases"
                },
                { 
                  title: "KYC Verification", 
                  url: "/kyc", 
                  icon: Shield,
                  description: "Identity verification and compliance"
                },
                { 
                  title: "Communications", 
                  url: "/investor-communications", 
                  icon: MessageSquare,
                  description: "Investor updates and stakeholder communication"
                }
              ].map((link) => (
                <Button
                  key={link.url}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-start gap-2 hover:bg-blue-50 hover:border-blue-300"
                  onClick={() => openComponentLink(link.url)}
                >
                  <div className="flex items-center gap-2 w-full">
                    <link.icon className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">{link.title}</span>
                  </div>
                  <span className="text-xs text-gray-600 text-left">{link.description}</span>
                  <div className="flex items-center gap-1 text-xs text-blue-600 mt-1">
                    <ArrowRight className="h-3 w-3" />
                    View System
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Integration Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Phase 4 Integration Summary</CardTitle>
            <CardDescription>How Phase 4 connects with other platform phases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">← From Phase 3</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Investment structure setup</li>
                  <li>• Compliance framework</li>
                  <li>• Legal documentation</li>
                  <li>• Regulatory approvals</li>
                </ul>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium mb-2 text-blue-800">Phase 4 Outputs</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Verified investor base</li>
                  <li>• Capital commitments</li>
                  <li>• Financial reporting system</li>
                  <li>• Portfolio management tools</li>
                </ul>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">To Phase 5 →</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Project funding available</li>
                  <li>• Investor communications active</li>
                  <li>• Milestone tracking enabled</li>
                  <li>• Financial oversight in place</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}