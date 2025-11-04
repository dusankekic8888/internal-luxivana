"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Upload,
  FileText,
  Eye,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Building,
  BarChart3,
  AlertTriangle,
  Target,
  Percent,
  Calculator
} from "lucide-react"
import { FinancialStatement } from "@/lib/admin-types"
import { format } from "date-fns"

interface FinancialReportingManagementProps {
  financialStatements: FinancialStatement[]
  onUploadStatement: (statement: Partial<FinancialStatement>) => void
  onReviewStatement: (id: string, status: string, notes?: string) => void
}

export function FinancialReportingManagement({
  financialStatements,
  onUploadStatement,
  onReviewStatement
}: FinancialReportingManagementProps) {
  const [uploadDialog, setUploadDialog] = useState(false)
  const [viewStatementDialog, setViewStatementDialog] = useState(false)
  const [selectedStatement, setSelectedStatement] = useState<FinancialStatement | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [filterPeriod, setFilterPeriod] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [uploadForm, setUploadForm] = useState({
    projectId: "",
    projectName: "",
    statementType: "income_statement" as const,
    reportingPeriod: {
      startDate: "",
      endDate: "",
      type: "monthly" as const
    },
    file: null as File | null
  })

  // Filter statements
  const filteredStatements = financialStatements.filter(statement => {
    const matchesSearch = 
      statement.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      statement.fileName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || statement.status === filterStatus
    const matchesType = filterType === "all" || statement.statementType === filterType
    const matchesPeriod = filterPeriod === "all" || statement.reportingPeriod.type === filterPeriod
    
    return matchesSearch && matchesStatus && matchesType && matchesPeriod
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800"
      case "under_review": return "bg-blue-100 text-blue-800"
      case "submitted": return "bg-yellow-100 text-yellow-800"
      case "rejected": return "bg-red-100 text-red-800"
      case "draft": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "income_statement": return "bg-green-100 text-green-800"
      case "balance_sheet": return "bg-blue-100 text-blue-800"
      case "cash_flow": return "bg-purple-100 text-purple-800"
      case "rental_report": return "bg-orange-100 text-orange-800"
      case "expense_report": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "income_statement": return <TrendingUp className="h-4 w-4" />
      case "balance_sheet": return <BarChart3 className="h-4 w-4" />
      case "cash_flow": return <DollarSign className="h-4 w-4" />
      case "rental_report": return <Building className="h-4 w-4" />
      case "expense_report": return <TrendingDown className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const handleUploadStatement = () => {
    if (!uploadForm.projectName || !uploadForm.file) return

    const newStatement: Partial<FinancialStatement> = {
      projectName: uploadForm.projectName,
      statementType: uploadForm.statementType,
      reportingPeriod: {
        startDate: new Date(uploadForm.reportingPeriod.startDate),
        endDate: new Date(uploadForm.reportingPeriod.endDate),
        type: uploadForm.reportingPeriod.type
      },
      status: "submitted",
      fileName: uploadForm.file.name,
      fileSize: uploadForm.file.size
    }

    onUploadStatement(newStatement)
    setUploadDialog(false)
    setUploadForm({
      projectId: "",
      projectName: "",
      statementType: "income_statement",
      reportingPeriod: {
        startDate: "",
        endDate: "",
        type: "monthly"
      },
      file: null
    })
  }

  // Calculate summary statistics
  const totalStatements = financialStatements.length
  const pendingReview = financialStatements.filter(s => s.status === "submitted" || s.status === "under_review").length
  const approvedStatements = financialStatements.filter(s => s.status === "approved").length
  const avgPerformance = financialStatements
    .filter(s => s.actualVsProjected)
    .reduce((sum, s) => sum + (s.actualVsProjected?.netIncomeVariancePercent || 0), 0) / 
    Math.max(1, financialStatements.filter(s => s.actualVsProjected).length)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Financial Reporting Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Upload, review, and analyze monthly/quarterly financial statements
          </p>
        </div>
        <Dialog open={uploadDialog} onOpenChange={setUploadDialog}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="h-4 w-4 mr-1" />
              Upload Statement
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload Financial Statement</DialogTitle>
              <DialogDescription>
                Upload monthly or quarterly financial reports for review
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="statement-project">Project Name</Label>
                  <Input
                    id="statement-project"
                    value={uploadForm.projectName}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, projectName: e.target.value }))}
                    placeholder="Project name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="statement-type">Statement Type</Label>
                  <Select 
                    value={uploadForm.statementType} 
                    onValueChange={(value: any) => setUploadForm(prev => ({ ...prev, statementType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income_statement">Income Statement</SelectItem>
                      <SelectItem value="balance_sheet">Balance Sheet</SelectItem>
                      <SelectItem value="cash_flow">Cash Flow Statement</SelectItem>
                      <SelectItem value="rental_report">Rental Report</SelectItem>
                      <SelectItem value="expense_report">Expense Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="period-type">Reporting Period</Label>
                  <Select 
                    value={uploadForm.reportingPeriod.type} 
                    onValueChange={(value: any) => setUploadForm(prev => ({ 
                      ...prev, 
                      reportingPeriod: { ...prev.reportingPeriod, type: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start-date">Start Date</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={uploadForm.reportingPeriod.startDate}
                    onChange={(e) => setUploadForm(prev => ({ 
                      ...prev, 
                      reportingPeriod: { ...prev.reportingPeriod, startDate: e.target.value }
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date">End Date</Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={uploadForm.reportingPeriod.endDate}
                    onChange={(e) => setUploadForm(prev => ({ 
                      ...prev, 
                      reportingPeriod: { ...prev.reportingPeriod, endDate: e.target.value }
                    }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="statement-file">Financial Statement File</Label>
                <Input
                  id="statement-file"
                  type="file"
                  accept=".pdf,.xlsx,.xls,.csv"
                  onChange={(e) => setUploadForm(prev => ({ ...prev, file: e.target.files?.[0] || null }))}
                />
                <p className="text-xs text-muted-foreground">
                  Accepted formats: PDF, Excel (XLSX, XLS), CSV. Max size: 10MB
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setUploadDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleUploadStatement}
                disabled={!uploadForm.projectName || !uploadForm.file}
              >
                <Upload className="h-4 w-4 mr-1" />
                Upload Statement
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Statements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalStatements}</div>
            <p className="text-xs text-muted-foreground">All financial reports</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingReview}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedStatements}</div>
            <p className="text-xs text-muted-foreground">Ready for distribution</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${avgPerformance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {avgPerformance >= 0 ? '+' : ''}{avgPerformance.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">vs projections</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <Input
            placeholder="Search statements..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="under_review">Under Review</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="income_statement">Income Statement</SelectItem>
            <SelectItem value="balance_sheet">Balance Sheet</SelectItem>
            <SelectItem value="cash_flow">Cash Flow</SelectItem>
            <SelectItem value="rental_report">Rental Report</SelectItem>
            <SelectItem value="expense_report">Expense Report</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterPeriod} onValueChange={setFilterPeriod}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Periods</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
            <SelectItem value="annual">Annual</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="statements" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="statements">Financial Statements</TabsTrigger>
          <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Status</TabsTrigger>
        </TabsList>

        <TabsContent value="statements" className="space-y-4">
          <div className="grid gap-4">
            {filteredStatements.map((statement) => (
              <Card key={statement.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {getTypeIcon(statement.statementType)}
                        {statement.projectName}
                      </CardTitle>
                      <CardDescription>
                        {statement.statementType.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())} • 
                        {format(statement.reportingPeriod.startDate, "MMM yyyy")} - 
                        {format(statement.reportingPeriod.endDate, "MMM yyyy")} • 
                        Uploaded {format(statement.uploadedAt, "MMM dd, yyyy")}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getTypeColor(statement.statementType)}>
                        {statement.statementType.replace("_", " ")}
                      </Badge>
                      <Badge className={getStatusColor(statement.status)}>
                        {statement.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">File Size</div>
                      <div className="font-medium">{(statement.fileSize / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Period Type</div>
                      <div className="font-medium capitalize">{statement.reportingPeriod.type}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Uploaded By</div>
                      <div className="font-medium">{statement.uploadedBy}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Investors Access</div>
                      <div className="font-medium">{statement.investorAccess.length} investors</div>
                    </div>
                  </div>

                  {statement.actualVsProjected && (
                    <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Revenue Variance</div>
                        <div className={`text-lg font-bold ${
                          statement.actualVsProjected.revenueVariancePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {statement.actualVsProjected.revenueVariancePercent >= 0 ? '+' : ''}
                          {statement.actualVsProjected.revenueVariancePercent.toFixed(1)}%
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Expense Variance</div>
                        <div className={`text-lg font-bold ${
                          statement.actualVsProjected.expenseVariancePercent <= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {statement.actualVsProjected.expenseVariancePercent >= 0 ? '+' : ''}
                          {statement.actualVsProjected.expenseVariancePercent.toFixed(1)}%
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-muted-foreground">Net Income Variance</div>
                        <div className={`text-lg font-bold ${
                          statement.actualVsProjected.netIncomeVariancePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {statement.actualVsProjected.netIncomeVariancePercent >= 0 ? '+' : ''}
                          {statement.actualVsProjected.netIncomeVariancePercent.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {statement.reportingPeriod.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        {statement.fileName}
                      </span>
                      {statement.isDistributed && (
                        <span className="flex items-center gap-1 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          Distributed to investors
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedStatement(statement)
                          setViewStatementDialog(true)
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      {statement.status === "submitted" && (
                        <>
                          <Button 
                            size="sm"
                            onClick={() => onReviewStatement(statement.id, "approved")}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => onReviewStatement(statement.id, "rejected")}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredStatements.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No financial statements found matching your criteria
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Performance analysis and comparison charts
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Financial compliance checks and regulatory requirements
          </div>
        </TabsContent>
      </Tabs>

      {/* View Statement Dialog */}
      <Dialog open={viewStatementDialog} onOpenChange={setViewStatementDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Financial Statement Details</DialogTitle>
          </DialogHeader>
          {selectedStatement && (
            <div className="space-y-6">
              <div className="text-center py-8 text-muted-foreground">
                Detailed financial statement analysis, performance metrics, and compliance status
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}