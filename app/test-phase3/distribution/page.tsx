"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { 
  PiggyBank, 
  TrendingUp, 
  DollarSign, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Calculator,
  Target,
  Percent,
  ArrowRightLeft,
  Banknote,
  Building,
  Clock
} from "lucide-react"
import Link from "next/link"

// Mock investment data
const investmentData = {
  projectName: "Hardy Street Duplex",
  originalInvestment: 100000,
  currentValue: 125000,
  totalReturns: 25000,
  projectDuration: "24 months",
  completionDate: "2024-03-15",
  roi: 25.0,
  annualizedROI: 12.5
}

// Distribution options
const distributionOptions = [
  {
    id: "cashout",
    name: "Cash Out",
    description: "Receive your full returns in cash",
    icon: DollarSign,
    minAmount: 0,
    maxAmount: 100,
    benefits: [
      "Immediate liquidity",
      "No reinvestment risk",
      "Flexible use of funds",
      "Tax benefits may apply"
    ],
    considerations: [
      "No future appreciation",
      "Need to find new investments",
      "Potential tax implications"
    ]
  },
  {
    id: "reinvest",
    name: "Reinvest",
    description: "Invest your returns in new projects",
    icon: RefreshCw,
    minAmount: 0,
    maxAmount: 100,
    benefits: [
      "Compound growth potential",
      "Diversification opportunities",
      "Priority access to new projects",
      "Lower transaction costs"
    ],
    considerations: [
      "Market risk exposure",
      "Illiquidity period",
      "Project selection dependency"
    ]
  },
  {
    id: "split",
    name: "Split Returns",
    description: "Partially cash out and reinvest the remainder",
    icon: ArrowRightLeft,
    minAmount: 10,
    maxAmount: 90,
    benefits: [
      "Balanced approach",
      "Risk mitigation",
      "Partial liquidity",
      "Continued growth potential"
    ],
    considerations: [
      "Complex management",
      "Partial exposure to both risks",
      "May have minimum thresholds"
    ]
  }
]

// Available reinvestment projects
const reinvestmentProjects = [
  {
    id: "collins-st-commercial",
    name: "Collins Street Commercial",
    type: "Commercial",
    location: "Melbourne CBD, VIC",
    expectedROI: 19.8,
    duration: "36 months",
    minInvestment: 50000,
    availability: 45,
    riskLevel: "Medium-High"
  },
  {
    id: "richmond-apartments",
    name: "Richmond Apartments", 
    type: "Residential",
    location: "Richmond, VIC",
    expectedROI: 16.2,
    duration: "30 months",
    minInvestment: 25000,
    availability: 90,
    riskLevel: "Low-Medium"
  },
  {
    id: "southbank-tower",
    name: "Southbank Tower",
    type: "Mixed Use",
    location: "Southbank, VIC",
    expectedROI: 22.1,
    duration: "42 months", 
    minInvestment: 100000,
    availability: 25,
    riskLevel: "High"
  }
]

export default function DistributionChoiceTest() {
  const [selectedOption, setSelectedOption] = useState("split")
  const [cashoutPercentage, setCashoutPercentage] = useState([50])
  const [selectedReinvestmentProject, setSelectedReinvestmentProject] = useState("richmond-apartments")
  const [testResults, setTestResults] = useState<any[]>([])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  // Calculate distribution amounts
  const calculateDistribution = () => {
    const totalReturns = investmentData.totalReturns
    
    switch (selectedOption) {
      case "cashout":
        return {
          cashAmount: totalReturns,
          reinvestAmount: 0,
          cashPercentage: 100,
          reinvestPercentage: 0
        }
      case "reinvest":
        return {
          cashAmount: 0,
          reinvestAmount: totalReturns,
          cashPercentage: 0,
          reinvestPercentage: 100
        }
      case "split":
        const cashAmount = Math.round((totalReturns * cashoutPercentage[0]) / 100)
        const reinvestAmount = totalReturns - cashAmount
        return {
          cashAmount,
          reinvestAmount,
          cashPercentage: cashoutPercentage[0],
          reinvestPercentage: 100 - cashoutPercentage[0]
        }
      default:
        return {
          cashAmount: 0,
          reinvestAmount: 0,
          cashPercentage: 0,
          reinvestPercentage: 0
        }
    }
  }

  const distribution = calculateDistribution()

  const runValidationTest = (testName: string, condition: boolean, details: string) => {
    const result = {
      test: testName,
      status: condition ? "passed" : "failed",
      details,
      timestamp: new Date().toLocaleTimeString()
    }
    setTestResults(prev => [...prev, result])
    return result
  }

  const runAllTests = () => {
    setTestResults([])
    
    // Test distribution option selection
    const selectedOptionData = distributionOptions.find(o => o.id === selectedOption)
    runValidationTest(
      "Distribution Option Selection",
      !!selectedOption && !!selectedOptionData,
      `Selected option: ${selectedOptionData?.name || 'None'}`
    )
    
    // Test percentage calculation
    runValidationTest(
      "Percentage Calculation",
      distribution.cashPercentage + distribution.reinvestPercentage === 100,
      `Cash: ${distribution.cashPercentage}%, Reinvest: ${distribution.reinvestPercentage}%`
    )
    
    // Test amount calculation
    runValidationTest(
      "Amount Calculation", 
      distribution.cashAmount + distribution.reinvestAmount === investmentData.totalReturns,
      `Cash: ${formatCurrency(distribution.cashAmount)}, Reinvest: ${formatCurrency(distribution.reinvestAmount)}, Total: ${formatCurrency(investmentData.totalReturns)}`
    )
    
    // Test minimum reinvestment amount
    const selectedProject = reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)
    if (distribution.reinvestAmount > 0) {
      runValidationTest(
        "Minimum Reinvestment Amount",
        distribution.reinvestAmount >= (selectedProject?.minInvestment || 0),
        `Reinvest amount: ${formatCurrency(distribution.reinvestAmount)}, Minimum: ${formatCurrency(selectedProject?.minInvestment || 0)}`
      )
    }
    
    // Test project availability
    if (selectedProject && distribution.reinvestAmount > 0) {
      runValidationTest(
        "Project Availability",
        selectedProject.availability > 0,
        `Project: ${selectedProject.name}, Availability: ${selectedProject.availability}%`
      )
    }
    
    // Test split option constraints
    if (selectedOption === "split") {
      runValidationTest(
        "Split Option Constraints",
        cashoutPercentage[0] >= 10 && cashoutPercentage[0] <= 90,
        `Split percentage: ${cashoutPercentage[0]}% (should be 10-90%)`
      )
    }
  }

  const simulateDistribution = () => {
    const steps = [
      "Validating distribution choice...",
      "Calculating amounts...",
      "Processing cash distribution...",
      "Setting up reinvestment...",
      "Completing distribution..."
    ]
    
    steps.forEach((step, index) => {
      setTimeout(() => {
        runValidationTest("Distribution Process", true, step)
      }, index * 1000)
    })
    
    setTimeout(() => {
      runValidationTest("Distribution Complete", true, `Successfully distributed ${formatCurrency(investmentData.totalReturns)}`)
    }, steps.length * 1000)
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/test-phase3">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Test Suite
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <PiggyBank className="w-8 h-8 text-orange-600" />
              Distribution Choice Testing
            </h1>
            <p className="text-muted-foreground">
              Test return distribution options: cashout, reinvest, or split
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={runAllTests} variant="outline">
            <CheckCircle className="w-4 h-4 mr-2" />
            Run All Tests
          </Button>
          <Button 
            onClick={simulateDistribution}
            className="bg-orange-600 hover:bg-orange-700"
          >
            <Target className="w-4 h-4 mr-2" />
            Simulate Distribution
          </Button>
        </div>
      </div>

      <Tabs defaultValue="options" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="options">Distribution Options</TabsTrigger>
          <TabsTrigger value="calculator">Calculator</TabsTrigger>
          <TabsTrigger value="reinvestment">Reinvestment Projects</TabsTrigger>
          <TabsTrigger value="summary">Distribution Summary</TabsTrigger>
          <TabsTrigger value="results">Test Results</TabsTrigger>
        </TabsList>

        {/* Distribution Options Tab */}
        <TabsContent value="options" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Completion</CardTitle>
              <CardDescription>
                Your Hardy Street Duplex investment has completed successfully
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Original Investment</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {formatCurrency(investmentData.originalInvestment)}
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Current Value</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {formatCurrency(investmentData.currentValue)}
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">Total Returns</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-600">
                    {formatCurrency(investmentData.totalReturns)}
                  </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Percent className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium">ROI</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">
                    {investmentData.roi}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Choose Your Distribution Option</CardTitle>
              <CardDescription>
                Decide how you would like to receive your investment returns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
                <div className="space-y-4">
                  {distributionOptions.map((option) => {
                    const Icon = option.icon
                    return (
                      <div key={option.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                          <Card className={`transition-all ${selectedOption === option.id ? 'ring-2 ring-orange-500 bg-orange-50' : ''}`}>
                            <CardHeader>
                              <div className="flex items-center gap-4">
                                <Icon className="h-6 w-6 text-orange-600" />
                                <div>
                                  <CardTitle className="text-lg">{option.name}</CardTitle>
                                  <CardDescription>{option.description}</CardDescription>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold text-green-700 mb-2">Benefits:</h4>
                                  <ul className="text-sm space-y-1">
                                    {option.benefits.map((benefit, index) => (
                                      <li key={index} className="flex items-center gap-2">
                                        <CheckCircle className="h-3 w-3 text-green-500" />
                                        {benefit}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-orange-700 mb-2">Considerations:</h4>
                                  <ul className="text-sm space-y-1">
                                    {option.considerations.map((consideration, index) => (
                                      <li key={index} className="flex items-center gap-2">
                                        <AlertTriangle className="h-3 w-3 text-orange-500" />
                                        {consideration}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Label>
                      </div>
                    )
                  })}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Calculator Tab */}
        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribution Calculator</CardTitle>
                <CardDescription>
                  Adjust your distribution preferences and see real-time calculations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedOption === "split" && (
                  <div>
                    <Label>Cash Out Percentage: {cashoutPercentage[0]}%</Label>
                    <div className="mt-4">
                      <Slider
                        value={cashoutPercentage}
                        onValueChange={setCashoutPercentage}
                        min={10}
                        max={90}
                        step={5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>10% Cash</span>
                        <span>50/50 Split</span>
                        <span>90% Cash</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <Label className="font-medium">Selected Option</Label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {selectedOption === "cashout" && <DollarSign className="h-5 w-5 text-green-600" />}
                        {selectedOption === "reinvest" && <RefreshCw className="h-5 w-5 text-blue-600" />}
                        {selectedOption === "split" && <ArrowRightLeft className="h-5 w-5 text-orange-600" />}
                        <span className="font-semibold">
                          {distributionOptions.find(o => o.id === selectedOption)?.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="font-medium">Total Returns Available</Label>
                    <div className="mt-1 p-3 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {formatCurrency(investmentData.totalReturns)}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribution Breakdown</CardTitle>
                <CardDescription>
                  Your returns will be distributed as follows
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Banknote className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Cash Out</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(distribution.cashAmount)}
                    </div>
                    <div className="text-sm text-green-700">
                      {distribution.cashPercentage}% of returns
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <RefreshCw className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Reinvest</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(distribution.reinvestAmount)}
                    </div>
                    <div className="text-sm text-blue-700">
                      {distribution.reinvestPercentage}% of returns
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Distribution Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Original Investment:</span>
                      <span className="font-medium">{formatCurrency(investmentData.originalInvestment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Returns:</span>
                      <span className="font-medium">{formatCurrency(investmentData.totalReturns)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cash Distribution:</span>
                      <span className="font-medium text-green-600">{formatCurrency(distribution.cashAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Reinvestment:</span>
                      <span className="font-medium text-blue-600">{formatCurrency(distribution.reinvestAmount)}</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between font-semibold">
                      <span>Total Distributed:</span>
                      <span>{formatCurrency(distribution.cashAmount + distribution.reinvestAmount)}</span>
                    </div>
                  </div>
                </div>

                {distribution.reinvestAmount > 0 && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Reinvestment Benefits</span>
                    </div>
                    <ul className="text-sm space-y-1">
                      <li>• Compound growth potential</li>
                      <li>• Priority project access</li>
                      <li>• Reduced transaction fees</li>
                      <li>• Portfolio diversification</li>
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Reinvestment Projects Tab */}
        <TabsContent value="reinvestment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Available Reinvestment Projects</CardTitle>
              <CardDescription>
                Choose where to reinvest your returns (applicable if reinvesting any amount)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reinvestmentProjects.map((project) => (
                  <Card 
                    key={project.id}
                    className={`cursor-pointer transition-all ${
                      selectedReinvestmentProject === project.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                    } ${distribution.reinvestAmount < project.minInvestment ? 'opacity-50' : ''}`}
                    onClick={() => distribution.reinvestAmount >= project.minInvestment && setSelectedReinvestmentProject(project.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{project.name}</CardTitle>
                        <Badge className={
                          project.riskLevel === 'High' ? 'bg-red-100 text-red-800' :
                          project.riskLevel === 'Medium-High' ? 'bg-orange-100 text-orange-800' :
                          project.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }>
                          {project.riskLevel}
                        </Badge>
                      </div>
                      <CardDescription>{project.location}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Type:</span>
                          <span className="font-semibold">{project.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Expected ROI:</span>
                          <span className="font-semibold text-green-600">{project.expectedROI}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Duration:</span>
                          <span className="font-semibold">{project.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Min Investment:</span>
                          <span className="font-semibold">{formatCurrency(project.minInvestment)}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Availability:</span>
                            <span className="font-semibold">{project.availability}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${project.availability}%` }}
                            ></div>
                          </div>
                        </div>
                        {distribution.reinvestAmount < project.minInvestment && (
                          <div className="text-xs text-red-600">
                            Insufficient reinvestment amount (min: {formatCurrency(project.minInvestment)})
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {distribution.reinvestAmount > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Reinvestment Details</CardTitle>
                <CardDescription>
                  Summary of your selected reinvestment project
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="font-medium">Selected Project</Label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                        <div className="font-semibold">
                          {reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.location}
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="font-medium">Reinvestment Amount</Label>
                      <div className="mt-1 p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {formatCurrency(distribution.reinvestAmount)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="font-medium">Projected Returns</span>
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {formatCurrency(distribution.reinvestAmount * (reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.expectedROI || 0) / 100)}
                      </div>
                      <div className="text-sm text-green-700">
                        Based on {reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.expectedROI}% ROI
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-purple-600" />
                        <span className="font-medium">Investment Period</span>
                      </div>
                      <div className="text-2xl font-bold text-purple-600">
                        {reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.duration}
                      </div>
                      <div className="text-sm text-purple-700">
                        Expected completion timeline
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Distribution Summary Tab */}
        <TabsContent value="summary" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Final Distribution Summary</CardTitle>
              <CardDescription>
                Review your distribution choices before confirming
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Investment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Project:</span>
                      <span className="font-medium">{investmentData.projectName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{investmentData.projectDuration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Completion:</span>
                      <span className="font-medium">{investmentData.completionDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ROI Achieved:</span>
                      <span className="font-medium text-green-600">{investmentData.roi}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Cash Distribution</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-medium">{formatCurrency(distribution.cashAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Percentage:</span>
                      <span className="font-medium">{distribution.cashPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payment Method:</span>
                      <span className="font-medium">Bank Transfer</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Timeline:</span>
                      <span className="font-medium">2-3 business days</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Reinvestment</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Amount:</span>
                      <span className="font-medium">{formatCurrency(distribution.reinvestAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Percentage:</span>
                      <span className="font-medium">{distribution.reinvestPercentage}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Project:</span>
                      <span className="font-medium text-xs">
                        {distribution.reinvestAmount > 0 
                          ? reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.name 
                          : 'None'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Expected ROI:</span>
                      <span className="font-medium text-green-600">
                        {distribution.reinvestAmount > 0 
                          ? `${reinvestmentProjects.find(p => p.id === selectedReinvestmentProject)?.expectedROI}%`
                          : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Distribution Confirmation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-orange-900">Important Notice</h4>
                          <p className="text-sm text-orange-800 mt-1">
                            Distribution choices are final once confirmed. Please review all details carefully 
                            before proceeding. Cash distributions are subject to applicable taxes.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Confirm Distribution Choice
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Test Results Tab */}
        <TabsContent value="results" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Distribution Test Results</CardTitle>
              <CardDescription>
                Validation results for distribution choice testing
              </CardDescription>
            </CardHeader>
            <CardContent>
              {testResults.length === 0 ? (
                <div className="text-center py-8">
                  <PiggyBank className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Tests Run Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Click "Run All Tests" to validate the distribution system
                  </p>
                  <Button onClick={runAllTests}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Run All Tests
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {testResults.map((result, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        result.status === 'passed' 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-red-50 border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold flex items-center gap-2">
                          {result.status === 'passed' ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                          )}
                          {result.test}
                        </h4>
                        <div className="flex items-center gap-2">
                          <Badge className={result.status === 'passed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {result.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {result.timestamp}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {result.details}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}