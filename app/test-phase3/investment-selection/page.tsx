"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Target,
  BarChart3,
  Percent,
  Clock
} from "lucide-react"
import Link from "next/link"

// Investment types configuration
const investmentTypes = [
  {
    id: "equity",
    name: "Equity Investment",
    description: "Direct ownership stake in the property with voting rights",
    minAmount: 50000,
    expectedROI: 18.5,
    riskLevel: "Medium-High",
    features: ["Voting rights", "Capital appreciation", "Rental income share", "Exit flexibility"],
    color: "bg-blue-100 text-blue-800"
  },
  {
    id: "debt",
    name: "Debt Investment", 
    description: "Fixed return investment with priority repayment",
    minAmount: 25000,
    expectedROI: 12.0,
    riskLevel: "Low-Medium",
    features: ["Fixed returns", "Priority repayment", "Quarterly payments", "Lower risk"],
    color: "bg-green-100 text-green-800"
  },
  {
    id: "hybrid",
    name: "Hybrid Investment",
    description: "Combined equity and debt features for balanced returns",
    minAmount: 75000,
    expectedROI: 15.5,
    riskLevel: "Medium",
    features: ["Balanced risk/return", "Partial voting rights", "Fixed + variable returns", "Flexible terms"],
    color: "bg-purple-100 text-purple-800"
  }
]

// Available projects for testing
const availableProjects = [
  {
    id: "hardy-st-duplex",
    name: "Hardy Street Duplex",
    type: "residential",
    location: "South Yarra, VIC",
    totalValue: 2850000,
    expectedROI: 22.5,
    duration: "24 months",
    riskLevel: "Medium",
    availability: 75
  },
  {
    id: "collins-st-commercial", 
    name: "Collins Street Commercial",
    type: "commercial",
    location: "Melbourne CBD, VIC",
    totalValue: 8500000,
    expectedROI: 19.8,
    duration: "36 months", 
    riskLevel: "Medium-High",
    availability: 45
  },
  {
    id: "richmond-apartments",
    name: "Richmond Apartments",
    type: "residential",
    location: "Richmond, VIC",
    totalValue: 5200000,
    expectedROI: 16.2,
    duration: "30 months",
    riskLevel: "Low-Medium", 
    availability: 90
  }
]

export default function InvestmentSelectionTest() {
  const [selectedType, setSelectedType] = useState("equity")
  const [investmentAmount, setInvestmentAmount] = useState(100000)
  const [riskTolerance, setRiskTolerance] = useState([50])
  const [selectedProject, setSelectedProject] = useState("hardy-st-duplex")
  const [testResults, setTestResults] = useState<any[]>([])

  // Calculate investment metrics
  const selectedInvestmentType = investmentTypes.find(t => t.id === selectedType)
  const selectedProjectData = availableProjects.find(p => p.id === selectedProject)
  
  const calculateROI = () => {
    if (!selectedInvestmentType || !selectedProjectData) return 0
    
    const baseROI = selectedInvestmentType.expectedROI
    const projectROI = selectedProjectData.expectedROI
    const riskAdjustment = (riskTolerance[0] - 50) * 0.1
    
    return Math.round((baseROI + projectROI) / 2 + riskAdjustment * 100) / 100
  }

  const calculateMonthlyReturn = () => {
    const roi = calculateROI()
    return Math.round((investmentAmount * (roi / 100) / 12) * 100) / 100
  }

  const calculateTotalReturn = () => {
    const roi = calculateROI()
    return Math.round((investmentAmount * (1 + roi / 100)) * 100) / 100
  }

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
    
    // Test minimum investment validation
    runValidationTest(
      "Minimum Investment Validation",
      investmentAmount >= (selectedInvestmentType?.minAmount || 0),
      `Investment amount $${investmentAmount.toLocaleString()} vs minimum $${selectedInvestmentType?.minAmount.toLocaleString()}`
    )
    
    // Test ROI calculation
    const roi = calculateROI()
    runValidationTest(
      "ROI Calculation",
      roi > 0 && roi < 100,
      `Calculated ROI: ${roi}% (should be between 0-100%)`
    )
    
    // Test risk assessment
    runValidationTest(
      "Risk Assessment",
      riskTolerance[0] >= 0 && riskTolerance[0] <= 100,
      `Risk tolerance: ${riskTolerance[0]}% (should be 0-100%)`
    )
    
    // Test project availability
    runValidationTest(
      "Project Availability",
      (selectedProjectData?.availability || 0) > 0,
      `Project availability: ${selectedProjectData?.availability}% (should be > 0%)`
    )
    
    // Test investment type compatibility
    const typeCompatible = selectedInvestmentType && selectedProjectData
    runValidationTest(
      "Type Compatibility",
      !!typeCompatible,
      `Investment type "${selectedType}" compatible with project "${selectedProject}"`
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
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
              <Calculator className="w-8 h-8 text-blue-600" />
              Investment Selection Testing
            </h1>
            <p className="text-muted-foreground">
              Test investment type selection, calculators, and risk assessment
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={runAllTests} variant="outline">
            <CheckCircle className="w-4 h-4 mr-2" />
            Run All Tests
          </Button>
          <Button variant="outline">
            Export Results
          </Button>
        </div>
      </div>

      <Tabs defaultValue="selection" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="selection">Investment Selection</TabsTrigger>
          <TabsTrigger value="calculator">ROI Calculator</TabsTrigger>
          <TabsTrigger value="risk">Risk Assessment</TabsTrigger>
          <TabsTrigger value="results">Test Results</TabsTrigger>
        </TabsList>

        {/* Investment Selection Tab */}
        <TabsContent value="selection" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Type Selection</CardTitle>
              <CardDescription>
                Choose your preferred investment structure and test the selection logic
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {investmentTypes.map((type) => (
                  <Card 
                    key={type.id} 
                    className={`cursor-pointer transition-all ${
                      selectedType === type.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedType(type.id)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{type.name}</CardTitle>
                        <Badge className={type.color}>{type.riskLevel}</Badge>
                      </div>
                      <CardDescription>{type.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Min Investment:</span>
                          <span className="font-semibold">{formatCurrency(type.minAmount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Expected ROI:</span>
                          <span className="font-semibold text-green-600">{type.expectedROI}%</span>
                        </div>
                        <div className="space-y-2">
                          <span className="text-sm font-medium">Features:</span>
                          <ul className="text-xs space-y-1">
                            {type.features.map((feature, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Project Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Available Projects</CardTitle>
              <CardDescription>
                Select a project to invest in and test project matching logic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {availableProjects.map((project) => (
                  <Card 
                    key={project.id}
                    className={`cursor-pointer transition-all ${
                      selectedProject === project.id ? 'ring-2 ring-green-500 bg-green-50' : ''
                    }`}
                    onClick={() => setSelectedProject(project.id)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <CardDescription>{project.location}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Total Value:</span>
                          <span className="font-semibold">{formatCurrency(project.totalValue)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Expected ROI:</span>
                          <span className="font-semibold text-green-600">{project.expectedROI}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Duration:</span>
                          <span className="font-semibold">{project.duration}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm">Availability:</span>
                            <span className="font-semibold">{project.availability}%</span>
                          </div>
                          <Progress value={project.availability} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ROI Calculator Tab */}
        <TabsContent value="calculator" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Investment Calculator</CardTitle>
                <CardDescription>
                  Test real-time ROI calculations and investment metrics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="amount">Investment Amount</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="amount"
                      type="number"
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                      className="flex-1"
                    />
                    <Button variant="outline" onClick={() => setInvestmentAmount(50000)}>
                      Min
                    </Button>
                    <Button variant="outline" onClick={() => setInvestmentAmount(100000)}>
                      100K
                    </Button>
                    <Button variant="outline" onClick={() => setInvestmentAmount(500000)}>
                      500K
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Investment Type</Label>
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{selectedInvestmentType?.name}</span>
                      <Badge className={selectedInvestmentType?.color}>
                        {selectedInvestmentType?.riskLevel}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Selected Project</Label>
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{selectedProjectData?.name}</span>
                      <span className="text-sm text-muted-foreground">{selectedProjectData?.location}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Calculated Returns</CardTitle>
                <CardDescription>
                  Real-time calculation results and projections
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Percent className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium">Expected ROI</span>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">
                      {calculateROI()}%
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Monthly Return</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(calculateMonthlyReturn())}
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium">Total Return</span>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(calculateTotalReturn())}
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-orange-600" />
                      <span className="text-sm font-medium">Profit</span>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">
                      {formatCurrency(calculateTotalReturn() - investmentAmount)}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Investment Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Initial Investment:</span>
                      <span className="font-medium">{formatCurrency(investmentAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Project Duration:</span>
                      <span className="font-medium">{selectedProjectData?.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Risk Level:</span>
                      <span className="font-medium">{selectedProjectData?.riskLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Investment Type:</span>
                      <span className="font-medium">{selectedInvestmentType?.name}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Risk Assessment Tab */}
        <TabsContent value="risk" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
              <CardDescription>
                Test risk tolerance evaluation and project matching
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Risk Tolerance Level: {riskTolerance[0]}%</Label>
                <div className="mt-4">
                  <Slider
                    value={riskTolerance}
                    onValueChange={setRiskTolerance}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>Conservative (0%)</span>
                    <span>Moderate (50%)</span>
                    <span>Aggressive (100%)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-red-600" />
                    <span className="font-medium">Low Risk (0-30%)</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Debt investments preferred</li>
                    <li>• Fixed returns focus</li>
                    <li>• Shorter project durations</li>
                    <li>• Established markets</li>
                  </ul>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">Medium Risk (30-70%)</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Hybrid investments suitable</li>
                    <li>• Balanced risk/return</li>
                    <li>• Medium-term projects</li>
                    <li>• Mixed portfolios</li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium">High Risk (70-100%)</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Equity investments preferred</li>
                    <li>• Higher return potential</li>
                    <li>• Longer-term projects</li>
                    <li>• Growth markets</li>
                  </ul>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Risk Assessment Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Your Risk Profile:</span>
                      <Badge variant="outline">
                        {riskTolerance[0] <= 30 ? 'Conservative' : 
                         riskTolerance[0] <= 70 ? 'Moderate' : 'Aggressive'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Recommended Investment Type:</span>
                      <Badge className={selectedInvestmentType?.color}>
                        {riskTolerance[0] <= 30 ? 'Debt Investment' : 
                         riskTolerance[0] <= 70 ? 'Hybrid Investment' : 'Equity Investment'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Project Suitability:</span>
                      <Badge className="bg-green-100 text-green-800">
                        {selectedProjectData?.riskLevel === 'Low' && riskTolerance[0] <= 30 ? 'Perfect Match' :
                         selectedProjectData?.riskLevel === 'Medium' && riskTolerance[0] > 30 && riskTolerance[0] <= 70 ? 'Perfect Match' :
                         selectedProjectData?.riskLevel === 'High' && riskTolerance[0] > 70 ? 'Perfect Match' : 'Good Match'}
                      </Badge>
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
              <CardTitle>Test Results</CardTitle>
              <CardDescription>
                Validation results and test coverage metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              {testResults.length === 0 ? (
                <div className="text-center py-8">
                  <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Tests Run Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Click "Run All Tests" to start the validation testing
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
                  
                  {/* Test Summary */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">Test Summary:</span>
                        <div className="flex gap-4">
                          <span className="text-green-600">
                            ✓ {testResults.filter(r => r.status === 'passed').length} Passed
                          </span>
                          <span className="text-red-600">
                            ✗ {testResults.filter(r => r.status === 'failed').length} Failed
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}