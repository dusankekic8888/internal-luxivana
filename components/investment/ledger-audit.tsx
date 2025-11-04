"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Search,
  Filter,
  Download,
  FileText,
  DollarSign,
  Calendar,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Building,
  User,
  Receipt,
  Banknote,
  CreditCard,
  Target,
  Activity
} from "lucide-react"
import { 
  LedgerEntry,
  InvestmentRequest,
  InvestorProfile
} from "@/lib/admin-types"
import { format } from "date-fns"

interface LedgerAuditProps {
  ledgerEntries: LedgerEntry[]
  investmentRequests: InvestmentRequest[]
  investorProfiles: InvestorProfile[]
  onExportLedger: (filters?: any) => void
  onReconcileEntry: (entryId: string) => void
}

export function LedgerAudit({
  ledgerEntries,
  investmentRequests,
  investorProfiles,
  onExportLedger,
  onReconcileEntry
}: LedgerAuditProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateRange, setDateRange] = useState("all")
  const [selectedEntry, setSelectedEntry] = useState<LedgerEntry | null>(null)
  const [viewDetailsDialog, setViewDetailsDialog] = useState(false)

  // Filter ledger entries
  const filteredEntries = ledgerEntries.filter(entry => {
    const matchesSearch = 
      entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.investmentRequestId.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || entry.type === typeFilter
    const matchesStatus = statusFilter === "all" || entry.status === statusFilter

    // Date range filtering
    let matchesDate = true
    if (dateRange !== "all") {
      const entryDate = new Date(entry.createdAt)
      const now = new Date()
      switch (dateRange) {
        case "today":
          matchesDate = entryDate.toDateString() === now.toDateString()
          break
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          matchesDate = entryDate >= weekAgo
          break
        case "month":
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          matchesDate = entryDate >= monthAgo
          break
      }
    }

    return matchesSearch && matchesType && matchesStatus && matchesDate
  })

  // Calculate summary statistics
  const totalEntries = ledgerEntries.length
  const pendingEntries = ledgerEntries.filter(e => e.status === "pending").length
  const reconciledEntries = ledgerEntries.filter(e => e.status === "completed").length
  const totalValue = ledgerEntries
    .filter(e => e.type === "investment" && e.status === "completed")
    .reduce((sum, e) => sum + e.amount, 0)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "investment": return "bg-green-100 text-green-800"
      case "withdrawal": return "bg-red-100 text-red-800"
      case "fee": return "bg-yellow-100 text-yellow-800"
      case "dividend": return "bg-blue-100 text-blue-800"
      case "transfer": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "reconciled": return "bg-green-100 text-green-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "failed": return "bg-red-100 text-red-800"
      case "disputed": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "investment": return <TrendingUp className="h-4 w-4 text-green-600" />
      case "withdrawal": return <TrendingDown className="h-4 w-4 text-red-600" />
      case "fee": return <Receipt className="h-4 w-4 text-yellow-600" />
      case "dividend": return <DollarSign className="h-4 w-4 text-blue-600" />
      case "transfer": return <CreditCard className="h-4 w-4 text-purple-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getInvestorName = (investmentRequestId: string) => {
    const request = investmentRequests.find(r => r.id === investmentRequestId)
    return request?.investorName || investmentRequestId
  }

  // Identify potential discrepancies
  const flaggedEntries = ledgerEntries.filter(entry => {
    // Check for large amounts
    if (entry.amount > 100000) return true
    
    // Check for old pending entries
    const daysSincePending = (new Date().getTime() - new Date(entry.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    if (entry.status === "pending" && daysSincePending > 7) return true
    
    // Check for failed entries
    if (entry.status === "failed") return true
    
    return false
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Ledger Audit & Reconciliation
          </h3>
          <p className="text-sm text-muted-foreground">
            Monitor financial transactions, audit trails, and reconcile accounts
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onExportLedger()}>
            <Download className="h-4 w-4 mr-1" />
            Export Ledger
          </Button>
          <Button>
            <Target className="h-4 w-4 mr-1" />
            Reconcile All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalEntries}</div>
            <p className="text-xs text-muted-foreground">All transactions</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingEntries}</div>
            <p className="text-xs text-muted-foreground">Awaiting reconciliation</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Reconciled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{reconciledEntries}</div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ${totalValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Reconciled investments</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts for flagged entries */}
      {flaggedEntries.length > 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertTitle className="text-orange-800">Attention Required</AlertTitle>
          <AlertDescription className="text-orange-700">
            {flaggedEntries.length} entries require manual review or have been flagged for unusual activity.
          </AlertDescription>
        </Alert>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search by description, reference, or investor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="investment">Investment</SelectItem>
            <SelectItem value="withdrawal">Withdrawal</SelectItem>
            <SelectItem value="fee">Fee</SelectItem>
            <SelectItem value="dividend">Dividend</SelectItem>
            <SelectItem value="transfer">Transfer</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="reconciled">Reconciled</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="disputed">Disputed</SelectItem>
          </SelectContent>
        </Select>

        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="entries" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="entries">Ledger Entries ({filteredEntries.length})</TabsTrigger>
          <TabsTrigger value="reconciliation">Reconciliation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date/Time</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Investor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEntries.map((entry) => (
                    <TableRow key={entry.id} className={
                      flaggedEntries.includes(entry) ? "bg-orange-50 border-orange-200" : ""
                    }>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium">
                              {format(entry.createdAt, "MMM dd, yyyy")}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {format(entry.createdAt, "HH:mm:ss")}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(entry.type)}
                          <Badge className={getTypeColor(entry.type)}>
                            {entry.type}
                          </Badge>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium">
                              {getInvestorName(entry.investmentRequestId)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {entry.investmentRequestId}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <div className={`font-medium ${
                          entry.type === "withdrawal" || entry.type === "fee" 
                            ? "text-red-600" 
                            : "text-green-600"
                        }`}>
                          {entry.type === "withdrawal" || entry.type === "fee" ? "-" : "+"}
                          ${entry.amount.toLocaleString()}
                        </div>
                      </TableCell>
                      
                      <TableCell>
                        <Badge className={getStatusColor(entry.status)}>
                          {entry.status}
                        </Badge>
                      </TableCell>
                      
                      <TableCell>
                        <span className="font-mono text-sm">{entry.reference}</span>
                      </TableCell>
                      
                      <TableCell>
                        <span className="text-sm">{entry.description}</span>
                      </TableCell>
                      
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedEntry(entry)
                            setViewDetailsDialog(true)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reconciliation" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Reconciliation tools and batch processing
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Financial analytics and trend analysis
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Compliance reports and audit trails
          </div>
        </TabsContent>
      </Tabs>

      {/* Entry Details Dialog */}
      <Dialog open={viewDetailsDialog} onOpenChange={setViewDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ledger Entry Details</DialogTitle>
            <DialogDescription>
              Complete transaction information and audit trail
            </DialogDescription>
          </DialogHeader>
          {selectedEntry && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Transaction Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ID:</span>
                        <span className="font-mono">{selectedEntry.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <Badge className={getTypeColor(selectedEntry.type)}>
                          {selectedEntry.type}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <Badge className={getStatusColor(selectedEntry.status)}>
                          {selectedEntry.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount:</span>
                        <span className={`font-medium ${
                          selectedEntry.type === "withdrawal" || selectedEntry.type === "fee" 
                            ? "text-red-600" 
                            : "text-green-600"
                        }`}>
                          {selectedEntry.type === "withdrawal" || selectedEntry.type === "fee" ? "-" : "+"}
                          ${selectedEntry.amount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">References</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Reference ID:</span>
                        <span className="font-mono">{selectedEntry.reference}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Investor:</span>
                        <span>{getInvestorName(selectedEntry.investmentRequestId)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Project:</span>
                        <span>{selectedEntry.investmentRequestId || "N/A"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Timing</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timestamp:</span>
                        <span>{format(selectedEntry.createdAt, "MMM dd, yyyy HH:mm:ss")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Processed By:</span>
                        <span>{selectedEntry.processedBy || "System"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-sm bg-muted/50 p-3 rounded">
                  {selectedEntry.description}
                </p>
              </div>

              <div className="flex gap-2">
                {selectedEntry.status === "pending" && (
                  <Button onClick={() => onReconcileEntry(selectedEntry.id)}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Reconcile Entry
                  </Button>
                )}
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-1" />
                  View Audit Trail
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-1" />
                  Export Details
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}