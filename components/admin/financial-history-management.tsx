"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar, DollarSign, FileText, TrendingUp, TrendingDown, BarChart3, Download, Upload, Filter, Search } from 'lucide-react'
import { format, subDays, subMonths, subYears } from 'date-fns'
import { 
  FinancialHistoryRecord
} from '@/lib/admin-types'

interface FinancialHistoryManagementProps {
  records: FinancialHistoryRecord[]
  onGenerateReport: (projectId: string, reportType: string, dateRange: { from: Date; to: Date }) => void
  onExportData: (format: string, filters: any) => void
}

const mockRecords: FinancialHistoryRecord[] = [
  {
    id: "fin_001",
    projectId: "proj_001",
    recordType: "investment",
    transactionDate: new Date('2024-06-01'),
    description: "Initial investment funding for Luxe Apartments Melbourne",
    amount: 3000000,
    currency: "AUD",
    transactionType: "inflow",
    category: "Project Funding",
    subcategory: "Initial Investment",
    relatedRequestId: "inv_001",
    paymentMethod: "bank_transfer",
    paymentReference: "LUX-INV-001-20240601",
    approvedBy: "admin_001",
    approvedAt: new Date('2024-05-30'),
    isVerified: true,
    verifiedAt: new Date('2024-06-01'),
    verifiedBy: "finance_001",
    attachments: [],
    tags: ["initial", "funding"],
    notes: "Initial investor funding for project development",
    createdAt: new Date('2024-06-01'),
    updatedAt: new Date('2024-06-01'),
    metadata: {}
  },
  {
    id: "fin_002",
    projectId: "proj_001",
    recordType: "distribution",
    transactionDate: new Date('2025-03-15'),
    description: "Q1 quarterly distribution to investors",
    amount: 150000,
    currency: "AUD",
    transactionType: "outflow",
    category: "Investor Distribution",
    subcategory: "Quarterly Payment",
    paymentMethod: "bank_transfer",
    paymentReference: "LUX-DIST-001-20250315",
    approvedBy: "admin_001",
    approvedAt: new Date('2025-03-10'),
    isVerified: true,
    verifiedAt: new Date('2025-03-15'),
    verifiedBy: "finance_001",
    attachments: [],
    tags: ["distribution", "quarterly"],
    notes: "Quarterly distribution based on rental income",
    createdAt: new Date('2025-03-15'),
    updatedAt: new Date('2025-03-15'),
    metadata: {}
  },
  {
    id: "fin_003",
    projectId: "proj_001",
    recordType: "exit_settlement",
    transactionDate: new Date('2025-12-30'),
    description: "Final settlement payment from property sale",
    amount: 3650000,
    currency: "AUD",
    transactionType: "inflow",
    category: "Exit Settlement",
    subcategory: "Property Sale",
    relatedRequestId: "exit_001",
    paymentMethod: "bank_transfer",
    paymentReference: "LUX-EXIT-001-20251230",
    approvedBy: "admin_001",
    approvedAt: new Date('2025-12-28'),
    isVerified: true,
    verifiedAt: new Date('2025-12-30'),
    verifiedBy: "finance_001",
    attachments: [],
    tags: ["exit", "settlement", "sale"],
    notes: "Final settlement from property sale to investor community",
    createdAt: new Date('2025-12-30'),
    updatedAt: new Date('2025-12-30'),
    metadata: {}
  }
]

export default function FinancialHistoryManagement({
  records = mockRecords,
  onGenerateReport,
  onExportData
}: FinancialHistoryManagementProps) {
  const [selectedRecord, setSelectedRecord] = useState<FinancialHistoryRecord | null>(null)
  const [filterProject, setFilterProject] = useState<string>("all")
  const [filterRecordType, setFilterRecordType] = useState<string>("all")
  const [filterDateRange, setFilterDateRange] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState<string>("")

  const filteredRecords = records.filter(record => {
    const matchesProject = filterProject === "all" || record.projectId === filterProject
    const matchesType = filterRecordType === "all" || record.recordType === filterRecordType
    const matchesSearch = searchTerm === "" || 
      record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.category.toLowerCase().includes(searchTerm.toLowerCase())
    
    let matchesDate = true
    if (filterDateRange !== "all") {
      const now = new Date()
      let startDate: Date
      switch (filterDateRange) {
        case "7d":
          startDate = subDays(now, 7)
          break
        case "30d":
          startDate = subDays(now, 30)
          break
        case "3m":
          startDate = subMonths(now, 3)
          break
        case "1y":
          startDate = subYears(now, 1)
          break
        default:
          startDate = new Date(0)
      }
      matchesDate = record.transactionDate >= startDate
    }
    
    return matchesProject && matchesType && matchesSearch && matchesDate
  })

  const aggregateMetrics = {
    totalInflow: records.filter(r => r.transactionType === "inflow").reduce((sum, r) => sum + r.amount, 0),
    totalOutflow: records.filter(r => r.transactionType === "outflow").reduce((sum, r) => sum + r.amount, 0),
    netAmount: records.reduce((sum, r) => sum + (r.transactionType === "inflow" ? r.amount : -r.amount), 0),
    totalTransactions: records.length
  }

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case "investment_summary": return "default"
      case "distribution_record": return "secondary"
      case "performance_report": return "outline"
      case "exit_summary": return "destructive"
      default: return "secondary"
    }
  }

  const getExitMethodColor = (method?: string) => {
    switch (method) {
      case "sale": return "default"
      case "refinance": return "secondary"
      case "hold": return "outline"
      default: return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Financial History & Performance</h2>
        <p className="text-muted-foreground">Track investment performance, returns, and historical financial data</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inflows</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${aggregateMetrics.totalInflow.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Money received</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Outflows</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${aggregateMetrics.totalOutflow.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Money distributed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Amount</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">AUD ${aggregateMetrics.netAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Net position</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aggregateMetrics.totalTransactions}</div>
            <p className="text-xs text-muted-foreground">Financial transactions</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Project</Label>
              <Select value={filterProject} onValueChange={setFilterProject}>
                <SelectTrigger>
                  <SelectValue placeholder="All projects" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  <SelectItem value="proj_001">Luxe Apartments Melbourne</SelectItem>
                  <SelectItem value="proj_002">Premium Towers Sydney</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Record Type</Label>
              <Select value={filterRecordType} onValueChange={setFilterRecordType}>
                <SelectTrigger>
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="investment_summary">Investment Summary</SelectItem>
                  <SelectItem value="distribution_record">Distribution Record</SelectItem>
                  <SelectItem value="performance_report">Performance Report</SelectItem>
                  <SelectItem value="exit_summary">Exit Summary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Date Range</Label>
              <Select value={filterDateRange} onValueChange={setFilterDateRange}>
                <SelectTrigger>
                  <SelectValue placeholder="All time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="7d">Last 7 Days</SelectItem>
                  <SelectItem value="30d">Last 30 Days</SelectItem>
                  <SelectItem value="3m">Last 3 Months</SelectItem>
                  <SelectItem value="1y">Last Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Actions</Label>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => onExportData("csv", { filterProject, filterRecordType, filterDateRange })}>
                  <Download className="mr-1 h-3 w-3" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Upload className="mr-1 h-3 w-3" />
                  Import
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Records */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <div key={record.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{record.description}</h3>
                      <Badge variant={getRecordTypeColor(record.recordType)}>
                        {record.recordType.replace('_', ' ')}
                      </Badge>
                      <Badge variant={record.transactionType === "inflow" ? "default" : "secondary"}>
                        {record.transactionType}
                      </Badge>
                      {record.isVerified && (
                        <Badge variant="outline">verified</Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Amount:</span>
                        <div className="font-medium flex items-center">
                          {record.transactionType === "inflow" ? (
                            <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                          ) : (
                            <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                          )}
                          {record.currency} ${record.amount.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Category:</span>
                        <div className="font-medium">{record.category}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Project ID:</span>
                        <div className="font-mono text-xs">{record.projectId}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Payment Method:</span>
                        <div className="font-medium">{record.paymentMethod?.replace('_', ' ') || 'N/A'}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Reference:</span>
                        <div className="font-mono text-xs">{record.paymentReference || 'N/A'}</div>
                      </div>
                    </div>

                    {record.subcategory && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Subcategory:</span>
                        <Badge variant="outline" className="ml-2">{record.subcategory}</Badge>
                      </div>
                    )}

                    {record.tags && record.tags.length > 0 && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Tags:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {record.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="text-xs text-muted-foreground">
                      Transaction Date: {format(record.transactionDate, 'MMM dd, yyyy')}
                      {record.verifiedAt && (
                        <span> • Verified: {format(record.verifiedAt, 'MMM dd, yyyy')}</span>
                      )}
                      {record.approvedAt && (
                        <span> • Approved: {format(record.approvedAt, 'MMM dd, yyyy')}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedRecord(record)}>
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                        <FinancialRecordDetailsDialog 
                          record={record}
                          onGenerateReport={onGenerateReport}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            ))}

            {filteredRecords.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <BarChart3 className="mx-auto h-12 w-12 mb-4" />
                <p>No financial records found</p>
                <p className="text-sm">Records will appear here as projects complete their investment lifecycle</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FinancialRecordDetailsDialog({
  record,
  onGenerateReport
}: {
  record: FinancialHistoryRecord
  onGenerateReport: (projectId: string, reportType: string, dateRange: { from: Date; to: Date }) => void
}) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>{record.description}</DialogTitle>
        <DialogDescription>
          {record.recordType.replace('_', ' ')} • {format(record.transactionDate, 'MMM dd, yyyy')}
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-4">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Transaction Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Description:</span>
                  <span className="font-medium">{record.description}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="font-medium">{record.currency} ${record.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <Badge variant={record.transactionType === "inflow" ? "default" : "secondary"}>
                    {record.transactionType}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">{record.category}</span>
                </div>
                {record.subcategory && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subcategory:</span>
                    <span className="font-medium">{record.subcategory}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transaction Date:</span>
                  <span className="font-medium">{format(record.transactionDate, 'MMM dd, yyyy')}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method:</span>
                  <span className="font-medium">{record.paymentMethod?.replace('_', ' ') || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference:</span>
                  <span className="font-mono text-sm">{record.paymentReference || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Project ID:</span>
                  <span className="font-mono text-sm">{record.projectId}</span>
                </div>
                {record.relatedRequestId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Related Request:</span>
                    <span className="font-mono text-sm">{record.relatedRequestId}</span>
                  </div>
                )}
                {record.relatedMilestoneId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Related Milestone:</span>
                    <span className="font-mono text-sm">{record.relatedMilestoneId}</span>
                  </div>
                )}
                {record.relatedInvestorId && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Related Investor:</span>
                    <span className="font-mono text-sm">{record.relatedInvestorId}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {record.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{record.notes}</p>
              </CardContent>
            </Card>
          )}

          {record.tags && record.tags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {record.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="details" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Record Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Record ID:</Label>
                  <div className="font-mono">{record.id}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Record Type:</Label>
                  <div>{record.recordType.replace('_', ' ')}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Created:</Label>
                  <div>{format(record.createdAt, 'MMM dd, yyyy HH:mm')}</div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Updated:</Label>
                  <div>{format(record.updatedAt, 'MMM dd, yyyy HH:mm')}</div>
                </div>
              </div>

              {record.attachments && record.attachments.length > 0 && (
                <div>
                  <Label className="text-muted-foreground">Attachments:</Label>
                  <div className="mt-2 space-y-2">
                    {record.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{attachment}</span>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="mr-1 h-3 w-3" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Verification Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Verification Status:</Label>
                  <div className="mt-1">
                    <Badge variant={record.isVerified ? "default" : "secondary"}>
                      {record.isVerified ? "Verified" : "Pending Verification"}
                    </Badge>
                  </div>
                </div>
                {record.verifiedAt && (
                  <div>
                    <Label className="text-muted-foreground">Verified Date:</Label>
                    <div className="mt-1">{format(record.verifiedAt, 'MMM dd, yyyy HH:mm')}</div>
                  </div>
                )}
              </div>

              {record.verifiedBy && (
                <div>
                  <Label className="text-muted-foreground">Verified By:</Label>
                  <div className="mt-1 font-mono text-sm">{record.verifiedBy}</div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                {record.approvedBy && (
                  <div>
                    <Label className="text-muted-foreground">Approved By:</Label>
                    <div className="mt-1 font-mono text-sm">{record.approvedBy}</div>
                  </div>
                )}
                {record.approvedAt && (
                  <div>
                    <Label className="text-muted-foreground">Approved Date:</Label>
                    <div className="mt-1">{format(record.approvedAt, 'MMM dd, yyyy HH:mm')}</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <DialogFooter>
        <Button 
          variant="outline"
          onClick={() => onGenerateReport(record.projectId, "detailed", { 
            from: record.transactionDate, 
            to: record.transactionDate 
          })}
        >
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
        <Button onClick={() => onGenerateReport(record.projectId, "export", { 
          from: record.transactionDate, 
          to: record.transactionDate 
        })}>
          <Download className="mr-2 h-4 w-4" />
          Export Data
        </Button>
      </DialogFooter>
    </>
  )
}