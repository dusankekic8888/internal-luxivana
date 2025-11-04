"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { 
  Calculator, 
  CreditCard, 
  FileText, 
  Users, 
  ArrowRight,
  TestTube,
  CheckCircle,
  Clock,
  AlertCircle
} from "lucide-react"

export default function TestPhase3() {
  const testScenarios = [
    {
      id: "investment-selection",
      title: "Investment Selection",
      description: "Test investment type selection, amount calculator, and risk assessment",
      icon: Calculator,
      status: "ready",
      route: "/test-phase3/investment-selection",
      tests: [
        "Investment type selection (Equity/Debt/Hybrid)",
        "ROI calculator with real-time updates", 
        "Risk assessment and project matching",
        "Investment tier comparison",
        "Early bird discount calculations"
      ]
    },
    {
      id: "checkout-process",
      title: "Checkout Process",
      description: "Test document upload, verification, and multi-step workflow",
      icon: FileText,
      status: "ready", 
      route: "/test-phase3/checkout",
      tests: [
        "Document upload and validation",
        "Investor accreditation verification",
        "Terms & conditions workflow",
        "Multi-step progress tracking",
        "Form validation and error handling"
      ]
    },
    {
      id: "payment-gateway",
      title: "Payment Gateway",
      description: "Test payment methods, installments, and financial processing",
      icon: CreditCard,
      status: "ready",
      route: "/test-phase3/payment",
      tests: [
        "Multiple payment gateway integration",
        "Installment payment plans",
        "Currency conversion",
        "Payment security and fraud protection",
        "Automated payment scheduling"
      ]
    },
    {
      id: "distribution-choice",
      title: "Distribution Management",
      description: "Test cashout, reinvest, and split distribution options",
      icon: Users,
      status: "ready",
      route: "/test-phase3/distribution",
      tests: [
        "Distribution choice validation",
        "Reinvestment project selection",
        "Split percentage calculations",
        "Tax optimization recommendations",
        "Distribution scheduling"
      ]
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ready": return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending": return <Clock className="h-4 w-4 text-yellow-500" />
      case "error": return <AlertCircle className="h-4 w-4 text-red-500" />
      default: return <TestTube className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready": return "bg-green-100 text-green-800"
      case "pending": return "bg-yellow-100 text-yellow-800" 
      case "error": return "bg-red-100 text-red-800"
      default: return "bg-blue-100 text-blue-800"
    }
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <TestTube className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold">Phase 3 Testing Suite</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Comprehensive testing environment for the investment journey workflow including 
          selection, checkout, payment processing, and distribution management.
        </p>
        <Badge variant="outline" className="text-lg px-4 py-2">
          Investment & Onboarding Phase
        </Badge>
      </div>

      {/* Test Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TestTube className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">4</p>
                <p className="text-sm text-muted-foreground">Test Scenarios</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">20</p>
                <p className="text-sm text-muted-foreground">Individual Tests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calculator className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-muted-foreground">Coverage</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">Ready</p>
                <p className="text-sm text-muted-foreground">All Systems</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Test Scenarios */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Test Scenarios</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <TestTube className="h-4 w-4 mr-2" />
              Run All Tests
            </Button>
            <Button variant="outline" size="sm">
              Export Results
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {testScenarios.map((scenario) => (
            <Card key={scenario.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <scenario.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{scenario.title}</CardTitle>
                      <CardDescription>{scenario.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(scenario.status)}
                    <Badge className={getStatusColor(scenario.status)}>
                      {scenario.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Test Coverage:</h4>
                  <ul className="space-y-1">
                    {scenario.tests.map((test, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-2">
                  <Link href={scenario.route} className="flex-1">
                    <Button className="w-full">
                      Start Testing
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common testing workflows and utilities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <TestTube className="h-6 w-6" />
              <span className="font-semibold">End-to-End Test</span>
              <span className="text-sm text-muted-foreground text-center">
                Complete investment journey from selection to distribution
              </span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <Calculator className="h-6 w-6" />
              <span className="font-semibold">Validation Testing</span>
              <span className="text-sm text-muted-foreground text-center">
                Test all form validation and error handling
              </span>
            </Button>
            
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2">
              <CreditCard className="h-6 w-6" />
              <span className="font-semibold">Payment Gateway</span>
              <span className="text-sm text-muted-foreground text-center">
                Test payment processing and financial workflows
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground">
        <p>
          🧪 Phase 3 Testing Suite • Built for comprehensive investment workflow validation
        </p>
        <p className="mt-1">
          Use this environment to test all investment selection, checkout, payment, and distribution features
        </p>
      </div>
    </div>
  )
}