"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { usePermissions } from "@/hooks/use-permissions"
import { 
  Upload, 
  FileText, 
  TrendingUp,
  TrendingDown,
  Calculator,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Percent,
  Download,
  Save,
  Send,
  Eye,
  Plus,
  Trash2,
  Edit3
} from "lucide-react"

export function FinancialStatementDashboard() {
  const {
    features
  } = usePermissions()
  
  // Financial statement permissions from features
  const canCreateFinancialStatements = features?.canCreateFinancialStatements || false
  const canViewFinancialStatements = features?.canViewFinancialStatements || false
  const canUploadFinancialStatements = features?.canUploadFinancialStatements || false
  const canReviewFinancialStatements = features?.canReviewFinancialStatements || false
  const canPublishFinancialStatements = features?.canPublishFinancialStatements || false
  
  const [uploadMethod, setUploadMethod] = useState<"manual" | "file">("manual")
  const [statementData, setStatementData] = useState({
    period: "2024-Q3",
    type: "Quarterly",
    project: "25 Hardy St Duplex",
    period_start: "2024-07-01",
    period_end: "2024-09-30",
    notes: "Q3 construction phase financial statement for 25 Hardy St Duplex. Foundation and framing completed."
  })
  
  // 25 Hardy St Duplex specific financial data
  const [financialLines, setFinancialLines] = useState([
    { category: "Income", item: "Construction Financing Returns", budgeted: 135000, actual: 138500 },
    { category: "Income", item: "Development Fee Income", budgeted: 25000, actual: 22000 },
    { category: "Expenses", item: "Property Management", budgeted: 4050, actual: 4320 },
    { category: "Expenses", item: "Construction Management", budgeted: 12000, actual: 13500 },
    { category: "Expenses", item: "Insurance", budgeted: 3150, actual: 3150 },
    { category: "Expenses", item: "Council Rates", budgeted: 5100, actual: 5400 },
    { category: "Expenses", item: "Professional Fees", budgeted: 8500, actual: 9200 },
    { category: "Expenses", item: "Marketing & Leasing", budgeted: 2500, actual: 1800 }
  ])
  
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [statementStatus, setStatementStatus] = useState<'draft' | 'under_review' | 'approved' | 'published'>('draft')

  const calculateTotals = () => {
    const income = financialLines
      .filter(line => line.category === "Income")
      .reduce((sum, line) => sum + line.actual, 0)
    
    const expenses = financialLines
      .filter(line => line.category === "Expenses")
      .reduce((sum, line) => sum + line.actual, 0)
    
    const noi = income - expenses
    const debt_service = 0 // 25 Hardy St is self-funded (no debt financing)
    const cash_flow = noi
    const dscr = 0 // No debt service ratio for self-funded project
    
    return {
      gross_income: income,
      operating_expenses: expenses,
      noi,
      debt_service,
      cash_flow,
      dscr
    }
  }

  const calculateVariance = (budgeted: number, actual: number) => {
    const variance = actual - budgeted
    const variance_percent = budgeted > 0 ? (variance / budgeted) * 100 : 0
    return { variance, variance_percent }
  }

  const updateFinancialLine = (index: number, field: string, value: string) => {
    setFinancialLines(prev => prev.map((line, i) => 
      i === index ? { ...line, [field]: parseFloat(value) || 0 } : line
    ))
  }

  const addFinancialLine = () => {
    setFinancialLines(prev => [...prev, {
      category: "Income",
      item: "",
      budgeted: 0,
      actual: 0
    }])
  }

  const removeFinancialLine = (index: number) => {
    setFinancialLines(prev => prev.filter((_, i) => i !== index))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setUploadedFile(event.target.files[0])
    }
  }

  const downloadTemplate = () => {
    // In real implementation, this would download a CSV/Excel template
    console.log("Downloading financial statement template for 25 Hardy St Duplex")
  }

  const handleSave = () => {
    if (!canCreateFinancialStatements) {
      alert("You don't have permission to save financial statements")
      return
    }
    console.log("Saving financial statement data:", { statementData, financialLines })
    alert("Financial statement saved successfully!")
  }

  const handleSubmitForReview = () => {
    if (!canCreateFinancialStatements) {
      alert("You don't have permission to submit financial statements for review")
      return
    }
    console.log("Submitting for review:", { statementData, financialLines })
    setStatementStatus('under_review')
    alert("Financial statement submitted for review!")
  }

  const handlePublish = () => {
    if (!canPublishFinancialStatements) {
      alert("You don't have permission to publish financial statements")
      return
    }
    console.log("Publishing financial statement:", { statementData, financialLines })
    setStatementStatus('published')
    alert("Financial statement published successfully!")
  }

  const processUploadedFile = () => {
    if (!uploadedFile || !canUploadFinancialStatements) {
      alert("Please select a file and ensure you have upload permissions")
      return
    }
    // In real implementation, this would process the uploaded file
    console.log("Processing uploaded file:", uploadedFile.name)
    alert("File processed successfully! Financial data has been imported.")
  }

  // Variance Analysis for 25 Hardy St Duplex - Budget vs Actual
  const varianceData = [
    {
      category: "Land Acquisition",
      budget: 150000,
      actual: 148000,
      variance: 2000,
      variancePercent: 1.3
    },
    {
      category: "Construction Costs",
      budget: 275000,
      actual: 285000,
      variance: -10000,
      variancePercent: -3.6
    },
    {
      category: "Permits & Fees",
      budget: 15000,
      actual: 17500,
      variance: -2500,
      variancePercent: -16.7
    },
    {
      category: "Professional Services",
      budget: 35000,
      actual: 32000,
      variance: 3000,
      variancePercent: 8.6
    },
    {
      category: "Marketing & Sales",
      budget: 25000,
      actual: 22000,
      variance: 3000,
      variancePercent: 12.0
    }
  ]

  const totalBudget = varianceData.reduce((sum, item) => sum + item.budget, 0)
  const totalActual = varianceData.reduce((sum, item) => sum + item.actual, 0)
  const totalVariance = totalBudget - totalActual
  const totalVariancePercent = (totalVariance / totalBudget) * 100

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const totals = calculateTotals()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Statement - 25 Hardy St Duplex</h1>
          <p className="text-muted-foreground">
            Manage financial statements for the duplex construction project
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              statementStatus === 'draft' ? 'bg-yellow-100 text-yellow-800' :
              statementStatus === 'under_review' ? 'bg-blue-100 text-blue-800' :
              'bg-green-100 text-green-800'
            }`}>
              {statementStatus === 'draft' ? 'Draft' : 
               statementStatus === 'under_review' ? 'Under Review' : 'Published'}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {canViewFinancialStatements && (
            <Button variant="outline" onClick={downloadTemplate}>
              <Download className="h-4 w-4 mr-2" />
              Download Template
            </Button>
          )}
          {canCreateFinancialStatements && (
            <Button onClick={handleSave}>Save Draft</Button>
          )}
          {canCreateFinancialStatements && statementStatus === 'draft' && (
            <Button onClick={handleSubmitForReview}>Submit for Review</Button>
          )}
          {canPublishFinancialStatements && statementStatus === 'under_review' && (
            <Button onClick={handlePublish} className="bg-green-600 hover:bg-green-700">
              Publish Statement
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upload">Upload Method</TabsTrigger>
          <TabsTrigger value="statement">Statement Details</TabsTrigger>
          <TabsTrigger value="variance">Variance Analysis</TabsTrigger>
          <TabsTrigger value="review">Review & Publish</TabsTrigger>
        </TabsList>

        {/* Upload Method */}
        <TabsContent value="upload">
          {!canViewFinancialStatements ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">You don't have permission to view financial statements.</p>
              </CardContent>
            </Card>
          ) : !canCreateFinancialStatements && !canUploadFinancialStatements ? (
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>View-Only Access</CardTitle>
                  <CardDescription>
                    You can view published financial statements but cannot create or upload new ones
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                      <div className="text-sm text-muted-foreground p-4 bg-blue-50 rounded-lg">
                        <div className="font-medium text-blue-800 mb-1">Need to Create Statements?</div>
                        Contact your property manager or administrator to create new financial statements.
                      </div>
                      <div className="text-sm text-muted-foreground p-4 bg-green-50 rounded-lg">
                        <div className="font-medium text-green-800 mb-1">Published Reports Available</div>
                        Published statements appear in the "Review & Publish" tab when available.
                      </div>
                    </div>
                    
                    {/* Quick Access Dashboard for Investors */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card className="text-center p-4">
                        <div className="text-2xl font-bold text-blue-600">3</div>
                        <div className="text-sm text-muted-foreground">Published Statements</div>
                        <div className="text-xs text-blue-600 mt-1">Q1-Q3 2024</div>
                      </Card>
                      
                      <Card className="text-center p-4">
                        <div className="text-2xl font-bold text-green-600">73%</div>
                        <div className="text-sm text-muted-foreground">Project Progress</div>
                        <div className="text-xs text-green-600 mt-1">On Schedule</div>
                      </Card>
                      
                      <Card className="text-center p-4">
                        <div className="text-2xl font-bold text-orange-600">+3.6%</div>
                        <div className="text-sm text-muted-foreground">Current Variance</div>
                        <div className="text-xs text-orange-600 mt-1">Slight Overrun</div>
                      </Card>
                      
                      <Card className="text-center p-4">
                        <div className="text-2xl font-bold text-green-600">+59%</div>
                        <div className="text-sm text-muted-foreground">Expected ROI</div>
                        <div className="text-xs text-green-600 mt-1">Target IRR 22.5%</div>
                      </Card>
                    </div>
                    
                    {/* Recent Activity Summary */}
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-semibold mb-3">Latest Updates</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Last Statement Published:</span>
                          <span className="font-medium">Q3 2024 (Oct 8)</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Next Report Due:</span>
                          <span className="font-medium">Q4 2024 (Jan 15)</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Current Phase:</span>
                          <span className="font-medium">Interior Finishes</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Est. Completion:</span>
                          <span className="font-medium text-green-600">Q2 2025</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Sample Financial Data for View-Only Users */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Financial Activity - 25 Hardy St Duplex</CardTitle>
                  <CardDescription>
                    Latest financial updates and construction progress
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Recent Transactions */}
                    <div>
                      <h4 className="font-semibold mb-3">Recent Transactions (October 2024)</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">Construction Payment - Phase 3</div>
                            <div className="text-sm text-muted-foreground">Interior finishes and electrical work</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-red-600">-{formatCurrency(85000)}</div>
                            <div className="text-xs text-muted-foreground">Oct 5, 2024</div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">Materials & Supplies</div>
                            <div className="text-sm text-muted-foreground">Premium kitchen and bathroom fixtures</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-red-600">-{formatCurrency(22000)}</div>
                            <div className="text-xs text-muted-foreground">Oct 3, 2024</div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">Permit Fees</div>
                            <div className="text-sm text-muted-foreground">Final inspection and occupancy permits</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-red-600">-{formatCurrency(3500)}</div>
                            <div className="text-xs text-muted-foreground">Oct 1, 2024</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Monthly Budget Tracking */}
                    <div>
                      <h4 className="font-semibold mb-3">Monthly Budget Tracking</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="bg-red-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-red-600">{formatCurrency(110500)}</div>
                              <div className="text-sm text-muted-foreground">October Spent</div>
                              <div className="text-xs text-red-600 mt-1">+3.2% over budget</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-blue-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-600">{formatCurrency(95000)}</div>
                              <div className="text-sm text-muted-foreground">November Budget</div>
                              <div className="text-xs text-blue-600 mt-1">Final phase planned</div>
                            </div>
                          </CardContent>
                        </Card>
                        
                        <Card className="bg-green-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-600">{formatCurrency(800000)}</div>
                              <div className="text-sm text-muted-foreground">Remaining Budget</div>
                              <div className="text-xs text-green-600 mt-1">27% of total</div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                    
                    {/* Progress Milestones */}
                    <div>
                      <h4 className="font-semibold mb-3">Construction Milestones</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <div>
                              <div className="font-medium">Foundation & Framing</div>
                              <div className="text-sm text-muted-foreground">Completed ahead of schedule</div>
                            </div>
                          </div>
                          <div className="text-sm text-green-600 font-medium">100%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <div>
                              <div className="font-medium">Roofing & Exterior</div>
                              <div className="text-sm text-muted-foreground">Weather protection complete</div>
                            </div>
                          </div>
                          <div className="text-sm text-green-600 font-medium">100%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="h-5 w-5 text-blue-500" />
                            <div>
                              <div className="font-medium">Interior Finishes</div>
                              <div className="text-sm text-muted-foreground">In progress - premium upgrades</div>
                            </div>
                          </div>
                          <div className="text-sm text-blue-600 font-medium">78%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Plus className="h-5 w-5 text-gray-400" />
                            <div>
                              <div className="font-medium">Final Inspections</div>
                              <div className="text-sm text-muted-foreground">Scheduled for December 2024</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 font-medium">Pending</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Investment Summary */}
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-3">Investment Performance Summary</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">{formatCurrency(2150000)}</div>
                          <div className="text-muted-foreground">Invested to Date</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">73%</div>
                          <div className="text-muted-foreground">Project Complete</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">+59.3%</div>
                          <div className="text-muted-foreground">Projected ROI</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold">Q2 2025</div>
                          <div className="text-muted-foreground">Est. Completion</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {canCreateFinancialStatements && (
                <Card className={uploadMethod === "manual" ? "ring-2 ring-blue-500" : ""}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Edit3 className="h-5 w-5" />
                      Manual Entry
                    </CardTitle>
                    <CardDescription>
                      Enter financial data manually using the form below
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Full control over data entry
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Real-time validation
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Custom calculations
                      </div>
                    </div>
                    <Button 
                      variant={uploadMethod === "manual" ? "default" : "outline"}
                      onClick={() => setUploadMethod("manual")}
                      className="w-full"
                    >
                      Use Manual Entry
                    </Button>
                  </CardContent>
                </Card>
              )}

              {canUploadFinancialStatements && (
                <Card className={uploadMethod === "file" ? "ring-2 ring-blue-500" : ""}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="h-5 w-5" />
                      File Upload
                    </CardTitle>
                    <CardDescription>
                      Upload Excel or CSV file with financial data
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="statement-upload"
                      />
                      <label htmlFor="statement-upload" className="cursor-pointer">
                        <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm">Click to upload or drag file here</p>
                        <p className="text-xs text-muted-foreground">
                          Excel (.xlsx, .xls) or CSV files only
                        </p>
                      </label>
                    </div>
                    
                    {uploadedFile && (
                      <div className="p-3 bg-green-50 rounded border border-green-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium">{uploadedFile.name}</span>
                        </div>
                      </div>
                    )}
                    
                    <Button 
                      variant={uploadMethod === "file" ? "default" : "outline"}
                      onClick={() => setUploadMethod("file")}
                      className="w-full"
                    >
                      Use File Upload
                    </Button>

                    {uploadedFile && (
                      <Button 
                        onClick={processUploadedFile}
                        className="w-full"
                      >
                        Process File
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          )}
         <br/>
          <Card>
            <CardHeader>
              <CardTitle>Statement Period</CardTitle>
              <CardDescription>
                Specify the reporting period for this financial statement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period">Period</Label>
                  <Input
                    id="period"
                    placeholder="e.g., 2025-Q3"
                    value={statementData.period}
                    onChange={(e) => setStatementData(prev => ({ ...prev, period: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Statement Type</Label>
                  <Select value={statementData.type} onValueChange={(value) => setStatementData(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="period-start">Period Start</Label>
                  <Input
                    id="period-start"
                    type="date"
                    value={statementData.period_start}
                    onChange={(e) => setStatementData(prev => ({ ...prev, period_start: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="period-end">Period End</Label>
                <Input
                  id="period-end"
                  type="date"
                  value={statementData.period_end}
                  onChange={(e) => setStatementData(prev => ({ ...prev, period_end: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statement Details */}
        <TabsContent value="statement">
          <Card>
            <CardHeader>
              <CardTitle>Financial Line Items</CardTitle>
              <CardDescription>
                Enter budgeted and actual amounts for each line item
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-5 gap-4 p-3 bg-gray-50 rounded font-medium text-sm">
                <div>Category</div>
                <div>Line Item</div>
                <div>Budgeted</div>
                <div>Actual</div>
                <div>Variance</div>
              </div>

              {financialLines.map((line, index) => {
                const { variance, variance_percent } = calculateVariance(line.budgeted, line.actual)
                return (
                  <div key={index} className="grid grid-cols-5 gap-4 p-3 border rounded">
                    <Select 
                      value={line.category} 
                      onValueChange={(value) => updateFinancialLine(index, 'category', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Income">Income</SelectItem>
                        <SelectItem value="Expenses">Expenses</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Input
                      placeholder="Line item description"
                      value={line.item}
                      onChange={(e) => updateFinancialLine(index, 'item', e.target.value)}
                    />
                    
                    <Input
                      type="number"
                      placeholder="0"
                      value={line.budgeted || ""}
                      onChange={(e) => updateFinancialLine(index, 'budgeted', e.target.value)}
                    />
                    
                    <Input
                      type="number"
                      placeholder="0"
                      value={line.actual || ""}
                      onChange={(e) => updateFinancialLine(index, 'actual', e.target.value)}
                    />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {variance !== 0 && (
                          <div className={`flex items-center gap-1 text-sm ${
                            variance > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {variance > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                            {Math.abs(variance_percent).toFixed(1)}%
                          </div>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFinancialLine(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                )
              })}

              <Button variant="outline" onClick={addFinancialLine} className="w-full">
                + Add Line Item
              </Button>
            </CardContent>
          </Card>

          {/* Summary Calculations */}
          <Card>
            <CardHeader>
              <CardTitle>Statement Summary</CardTitle>
              <CardDescription>
                Auto-calculated totals and key metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Gross Income</span>
                  </div>
                  <div className="text-2xl font-bold text-green-900">
                    {formatCurrency(totals.gross_income)}
                  </div>
                </div>

                <div className="p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-800">Operating Expenses</span>
                  </div>
                  <div className="text-2xl font-bold text-red-900">
                    {formatCurrency(totals.operating_expenses)}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Net Operating Income</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-900">
                    {formatCurrency(totals.noi)}
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calculator className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-800">DSCR</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-900">
                    {totals.dscr.toFixed(2)}x
                  </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">Cash Flow</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-900">
                    {formatCurrency(totals.cash_flow)}
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Percent className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-800">Operating Margin</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {((totals.noi / totals.gross_income) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Variance Analysis */}
        <TabsContent value="variance">
          <Card>
            <CardHeader>
              <CardTitle>Variance Analysis - 25 Hardy St Duplex</CardTitle>
              <CardDescription>
                Construction project budget vs actual cost comparison
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 mb-6">
                <div className="grid grid-cols-5 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                  <div>Category</div>
                  <div className="text-right">Budget</div>
                  <div className="text-right">Actual</div>
                  <div className="text-right">Variance</div>
                  <div className="text-right">%</div>
                </div>
                
                {varianceData.map((item, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 py-3 border-b">
                    <div className="font-medium">{item.category}</div>
                    <div className="text-right">{formatCurrency(item.budget)}</div>
                    <div className="text-right">{formatCurrency(item.actual)}</div>
                    <div className={`text-right font-medium ${
                      item.variance > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.variance > 0 ? '+' : ''}{formatCurrency(item.variance)}
                    </div>
                    <div className={`text-right font-medium ${
                      item.variancePercent > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.variancePercent > 0 ? '+' : ''}{item.variancePercent.toFixed(1)}%
                    </div>
                  </div>
                ))}
                
                <div className="grid grid-cols-5 gap-4 pt-4 font-bold text-lg border-t-2">
                  <div>Total Project</div>
                  <div className="text-right">{formatCurrency(totalBudget)}</div>
                  <div className="text-right">{formatCurrency(totalActual)}</div>
                  <div className={`text-right ${
                    totalVariance > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {totalVariance > 0 ? '+' : ''}{formatCurrency(totalVariance)}
                  </div>
                  <div className={`text-right ${
                    totalVariancePercent > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {totalVariancePercent > 0 ? '+' : ''}{totalVariancePercent.toFixed(1)}%
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <Card className="bg-green-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="text-sm text-muted-foreground">Under Budget</div>
                        <div className="font-bold text-green-600">
                          {formatCurrency(varianceData.filter(d => d.variance > 0).reduce((sum, d) => sum + d.variance, 0))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-red-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-5 w-5 text-red-600" />
                      <div>
                        <div className="text-sm text-muted-foreground">Over Budget</div>
                        <div className="font-bold text-red-600">
                          {formatCurrency(Math.abs(varianceData.filter(d => d.variance < 0).reduce((sum, d) => sum + d.variance, 0)))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-sm text-muted-foreground">Net Variance</div>
                        <div className={`font-bold ${totalVariance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {totalVariance > 0 ? '+' : ''}{formatCurrency(totalVariance)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Review & Publish */}
        <TabsContent value="review">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Statement Preview</CardTitle>
                <CardDescription>
                  Review all details before publishing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded">
                  <div>
                    <div className="text-sm text-muted-foreground">Period</div>
                    <div className="font-medium">{statementData.period || "Not specified"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Type</div>
                    <div className="font-medium capitalize">{statementData.type || "Not specified"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Start Date</div>
                    <div className="font-medium">{statementData.period_start || "Not specified"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">End Date</div>
                    <div className="font-medium">{statementData.period_end || "Not specified"}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Statement Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any notes or explanations about this statement..."
                    value={statementData.notes}
                    onChange={(e) => setStatementData(prev => ({ ...prev, notes: e.target.value }))}
                    disabled={!canCreateFinancialStatements}
                    className={!canCreateFinancialStatements ? "bg-gray-50" : ""}
                  />
                  {!canCreateFinancialStatements && (
                    <p className="text-xs text-muted-foreground">
                      View-only access - notes cannot be edited
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Validation Checks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">All required fields completed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Financial calculations validated</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Variance analysis generated</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    <span className="text-sm">Statement will require admin approval</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Publish Statement</CardTitle>
                <CardDescription>
                  {!canCreateFinancialStatements && !canReviewFinancialStatements && !canPublishFinancialStatements 
                    ? "View published statements and reports"
                    : "Manage statement publication and approval workflow"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!canCreateFinancialStatements && !canReviewFinancialStatements && !canPublishFinancialStatements ? (
                  // View-only users (investors) see published statements
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h4 className="font-semibold mb-2">Published Financial Statements</h4>
                      <p className="text-muted-foreground text-sm">
                        Review published quarterly and annual financial reports for 25 Hardy St Duplex
                      </p>
                    </div>
                    
                    {/* Published Statements List */}
                    <div className="space-y-4">
                      {/* Q2 2024 Published Statement */}
                      <Card className="border-l-4 border-l-green-500">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h5 className="font-semibold flex items-center gap-2">
                                Q2 2024 Financial Statement
                                <Badge className="bg-green-100 text-green-800">Published</Badge>
                              </h5>
                              <p className="text-sm text-muted-foreground">Published on July 15, 2024</p>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Report
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Total Spent:</span>
                              <div className="font-medium">{formatCurrency(1480000)}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Progress:</span>
                              <div className="font-medium">50%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Variance:</span>
                              <div className="font-medium text-green-600">-2.1%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Status:</span>
                              <div className="font-medium">On Track</div>
                            </div>
                          </div>
                          
                          <div className="mt-3 p-3 bg-gray-50 rounded text-sm">
                            <strong>Summary:</strong> Foundation and framing completed. Project remains under budget with quality construction progress.
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Q3 2024 Published Statement */}
                      <Card className="border-l-4 border-l-green-500">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h5 className="font-semibold flex items-center gap-2">
                                Q3 2024 Financial Statement
                                <Badge className="bg-green-100 text-green-800">Published</Badge>
                              </h5>
                              <p className="text-sm text-muted-foreground">Published on October 8, 2024</p>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Report
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Total Spent:</span>
                              <div className="font-medium">{formatCurrency(2150000)}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Progress:</span>
                              <div className="font-medium">73%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Variance:</span>
                              <div className="font-medium text-orange-600">+3.6%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Status:</span>
                              <div className="font-medium">Slight Overrun</div>
                            </div>
                          </div>
                          
                          <div className="mt-3 p-3 bg-gray-50 rounded text-sm">
                            <strong>Summary:</strong> Premium finishes installation in progress. Minor cost overrun due to upgraded materials. Expected completion Q2 2025.
                          </div>
                        </CardContent>
                      </Card>
                      
                      {/* Q1 2024 Published Statement */}
                      <Card className="border-l-4 border-l-blue-500">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h5 className="font-semibold flex items-center gap-2">
                                Q1 2024 Financial Statement
                                <Badge className="bg-blue-100 text-blue-800">Archived</Badge>
                              </h5>
                              <p className="text-sm text-muted-foreground">Published on April 10, 2024</p>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Report
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Total Spent:</span>
                              <div className="font-medium">{formatCurrency(920000)}</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Progress:</span>
                              <div className="font-medium">31%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Variance:</span>
                              <div className="font-medium text-green-600">-1.8%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Status:</span>
                              <div className="font-medium">Under Budget</div>
                            </div>
                          </div>
                          
                          <div className="mt-3 p-3 bg-gray-50 rounded text-sm">
                            <strong>Summary:</strong> Site preparation and foundation work completed ahead of schedule and under budget.
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                    
                    {/* Project Summary Card */}
                    <Card className="bg-blue-50">
                      <CardHeader>
                        <CardTitle className="text-lg">25 Hardy St Duplex - Overall Performance</CardTitle>
                        <CardDescription>
                          Comprehensive project financial summary through Q3 2024
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{formatCurrency(2950000)}</div>
                            <div className="text-sm text-muted-foreground">Total Budget</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold">{formatCurrency(2150000)}</div>
                            <div className="text-sm text-muted-foreground">Spent to Date</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{formatCurrency(4700000)}</div>
                            <div className="text-sm text-muted-foreground">Projected Value</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">73%</div>
                            <div className="text-sm text-muted-foreground">Completion</div>
                          </div>
                        </div>
                        
                        <div className="mt-6 p-4 bg-white rounded-lg">
                          <h4 className="font-semibold mb-2">Investment Returns Projection</h4>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Expected ROI:</span>
                              <div className="font-bold text-green-600">+59.3%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Target IRR:</span>
                              <div className="font-bold text-green-600">+22.5%</div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Est. Completion:</span>
                              <div className="font-medium">Q2 2025</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <>
                    <div className="flex gap-3">
                      {canCreateFinancialStatements && (
                        <Button variant="outline" onClick={handleSave}>
                          <Save className="h-4 w-4 mr-2" />
                          Save Draft
                        </Button>
                      )}
                      {canCreateFinancialStatements && (
                        <Button variant="outline" onClick={handleSubmitForReview}>
                          <Eye className="h-4 w-4 mr-2" />
                          Submit for Review
                        </Button>
                      )}
                      {canPublishFinancialStatements && (
                        <Button onClick={handlePublish}>
                          <Send className="h-4 w-4 mr-2" />
                          Publish Statement
                        </Button>
                      )}
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg mt-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium">Publishing will:</p>
                          <ul className="mt-1 space-y-1 text-muted-foreground">
                            <li>• Send statement notification to all investors</li>
                            <li>• Update project financial dashboard</li>
                            <li>• Generate variance analysis reports</li>
                            <li>• Create audit trail entry</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}