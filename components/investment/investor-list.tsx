"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  Search,
  Filter,
  Download,
  Mail,
  UserCheck,
  UserX,
  Eye,
  Edit,
  MoreHorizontal,
  DollarSign,
  TrendingUp,
  Calendar,
  MapPin,
  Building,
  Phone,
  FileText,
  Star,
  AlertTriangle
} from "lucide-react"
import { 
  InvestorProfile,
  InvestmentRequest
} from "@/lib/admin-types"
import { User } from "@/lib/types"
import { format } from "date-fns"

// Combined interface for display purposes
interface InvestorWithProfile extends User {
  investorProfile?: InvestorProfile
  status: "active" | "pending" | "suspended"
  company?: string
  phoneNumber?: string
  address?: string
  profilePicture?: string
  minInvestment?: number
  maxInvestment?: number
  accreditationStatus?: "verified" | "pending" | "not_applicable"
  lastLoginAt?: Date
  investorType?: "accredited" | "institutional" | "retail"
}

interface InvestorListProps {
  investors: InvestorWithProfile[]
  investmentRequests: InvestmentRequest[]
  onInviteInvestor: (email: string, message?: string) => void
  onUpdateInvestorStatus: (investorId: string, status: "active" | "suspended" | "pending") => void
  onExportInvestors: (filters?: any) => void
}

export function InvestorList({
  investors,
  investmentRequests,
  onInviteInvestor,
  onUpdateInvestorStatus,
  onExportInvestors
}: InvestorListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedInvestors, setSelectedInvestors] = useState<string[]>([])
  const [inviteDialog, setInviteDialog] = useState(false)
  const [viewDetailsDialog, setViewDetailsDialog] = useState(false)
  const [selectedInvestor, setSelectedInvestor] = useState<InvestorWithProfile | null>(null)

  const [inviteForm, setInviteForm] = useState({
    email: "",
    message: ""
  })

  // Filter investors based on search and filters
  const filteredInvestors = investors.filter(investor => {
    const matchesSearch = 
      investor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investor.company?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || investor.status === statusFilter
    const matchesType = typeFilter === "all" || investor.investorType === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  // Calculate investor statistics
  const getInvestorStats = (investorId: string) => {
    const requests = investmentRequests.filter(req => req.investorId === investorId)
    const totalInvested = requests
      .filter(req => req.status === "approved")
      .reduce((sum, req) => sum + req.requestedAmount, 0)
    const activeInvestments = requests.filter(req => req.status === "approved").length

    return {
      totalInvested,
      activeInvestments,
      totalRequests: requests.length
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800"
      case "suspended": return "bg-red-100 text-red-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "accredited": return "bg-blue-100 text-blue-800"
      case "institutional": return "bg-purple-100 text-purple-800"
      case "retail": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskToleranceColor = (level: string) => {
    switch (level) {
      case "high": return "text-red-600"
      case "medium": return "text-yellow-600"
      case "low": return "text-green-600"
      default: return "text-gray-600"
    }
  }

  const handleInviteInvestor = () => {
    if (!inviteForm.email) return

    onInviteInvestor(inviteForm.email, inviteForm.message)
    setInviteDialog(false)
    setInviteForm({ email: "", message: "" })
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedInvestors(filteredInvestors.map(inv => inv.id))
    } else {
      setSelectedInvestors([])
    }
  }

  const handleSelectInvestor = (investorId: string, checked: boolean) => {
    if (checked) {
      setSelectedInvestors(prev => [...prev, investorId])
    } else {
      setSelectedInvestors(prev => prev.filter(id => id !== investorId))
    }
  }

  const handleBulkAction = (action: string) => {
    switch (action) {
      case "export":
        onExportInvestors({ investorIds: selectedInvestors })
        break
      case "activate":
        selectedInvestors.forEach(id => onUpdateInvestorStatus(id, "active"))
        break
      case "suspend":
        selectedInvestors.forEach(id => onUpdateInvestorStatus(id, "suspended"))
        break
    }
    setSelectedInvestors([])
  }

  // Summary statistics
  const totalInvestors = investors.length
  const activeInvestors = investors.filter(inv => inv.status === "active").length
  const pendingInvestors = investors.filter(inv => inv.status === "pending").length
  const totalInvested = investors.reduce((sum, inv) => {
    const stats = getInvestorStats(inv.id)
    return sum + stats.totalInvested
  }, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Building className="h-5 w-5" />
            Investor Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage investor profiles, track investments, and maintain relationships
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={inviteDialog} onOpenChange={setInviteDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Mail className="h-4 w-4 mr-1" />
                Invite Investor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite New Investor</DialogTitle>
                <DialogDescription>
                  Send an invitation to a potential investor
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="invite-email" className="text-sm font-medium">Email Address</label>
                  <Input
                    id="invite-email"
                    type="email"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="investor@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="invite-message" className="text-sm font-medium">Personal Message (Optional)</label>
                  <Input
                    id="invite-message"
                    value={inviteForm.message}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="We'd love to have you join our investor community..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInviteInvestor} disabled={!inviteForm.email}>
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button>
            <Download className="h-4 w-4 mr-1" />
            Export All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Investors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalInvestors}</div>
            <p className="text-xs text-muted-foreground">Registered users</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Investors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeInvestors}</div>
            <p className="text-xs text-muted-foreground">Currently investing</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingInvestors}</div>
            <p className="text-xs text-muted-foreground">Awaiting verification</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ${totalInvested.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">All-time volume</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search investors by name, email, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="accredited">Accredited</SelectItem>
            <SelectItem value="institutional">Institutional</SelectItem>
            <SelectItem value="retail">Retail</SelectItem>
          </SelectContent>
        </Select>

        {selectedInvestors.length > 0 && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleBulkAction("export")}>
              Export Selected
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkAction("activate")}>
              Activate
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkAction("suspend")}>
              Suspend
            </Button>
          </div>
        )}
      </div>

      {/* Investor Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedInvestors.length === filteredInvestors.length && filteredInvestors.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Investor</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Investments</TableHead>
                <TableHead>Total Invested</TableHead>
                <TableHead>Risk Tolerance</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvestors.map((investor) => {
                const stats = getInvestorStats(investor.id)
                const isSelected = selectedInvestors.includes(investor.id)
                
                return (
                  <TableRow key={investor.id} className={isSelected ? "bg-muted/50" : ""}>
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) => handleSelectInvestor(investor.id, checked as boolean)}
                      />
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={investor.profilePicture} />
                          <AvatarFallback>
                            {investor.firstName[0]}{investor.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {investor.firstName} {investor.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {investor.email}
                          </div>
                          {investor.company && (
                            <div className="text-xs text-muted-foreground">
                              {investor.company}
                            </div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <Badge className={getTypeColor(investor.investorType || "retail")}>
                        {investor.investorType || "retail"}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <Badge className={getStatusColor(investor.status)}>
                        {investor.status}
                      </Badge>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        {stats.activeInvestments}
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        ${stats.totalInvested.toLocaleString()}
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <span className={getRiskToleranceColor(investor.riskTolerance || "medium")}>
                        {investor.riskTolerance || "medium"}
                      </span>
                    </TableCell>
                    
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {format(investor.lastLoginAt || investor.createdAt, "MMM dd")}
                      </div>
                    </TableCell>
                    
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedInvestor(investor)
                          setViewDetailsDialog(true)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Investor Details Dialog */}
      <Dialog open={viewDetailsDialog} onOpenChange={setViewDetailsDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Investor Details</DialogTitle>
            <DialogDescription>
              Complete profile and investment history
            </DialogDescription>
          </DialogHeader>
          {selectedInvestor && (
            <Tabs defaultValue="profile" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="investments">Investments</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={selectedInvestor.profilePicture} />
                        <AvatarFallback className="text-lg">
                          {selectedInvestor.firstName[0]}{selectedInvestor.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-semibold">
                          {selectedInvestor.firstName} {selectedInvestor.lastName}
                        </h3>
                        <p className="text-muted-foreground">{selectedInvestor.email}</p>
                        <div className="flex gap-2 mt-1">
                          <Badge className={getStatusColor(selectedInvestor.status)}>
                            {selectedInvestor.status}
                          </Badge>
                          <Badge className={getTypeColor(selectedInvestor.investorType || "retail")}>
                            {selectedInvestor.investorType || "retail"}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium">Contact Information</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          {selectedInvestor.phoneNumber || "Not provided"}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {selectedInvestor.address || "Not provided"}
                        </div>
                        {selectedInvestor.company && (
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-muted-foreground" />
                            {selectedInvestor.company}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Investment Profile</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Risk Tolerance:</span>
                          <div className={`font-medium ${getRiskToleranceColor(selectedInvestor.riskTolerance || "medium")}`}>
                            {selectedInvestor.riskTolerance || "medium"}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Investment Range:</span>
                          <div className="font-medium">
                            ${selectedInvestor.minInvestment?.toLocaleString()} - 
                            ${selectedInvestor.maxInvestment?.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">KYC Status:</span>
                          <div className="font-medium">
                            {selectedInvestor.kycStatus === "approved" ? (
                              <span className="text-green-600">Verified</span>
                            ) : (
                              <span className="text-yellow-600">Pending</span>
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Accreditation:</span>
                          <div className="font-medium">
                            {selectedInvestor.accreditationStatus === "verified" ? (
                              <span className="text-green-600">Verified</span>
                            ) : (
                              <span className="text-gray-600">Not verified</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Investment Statistics</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {(() => {
                          const stats = getInvestorStats(selectedInvestor.id)
                          return (
                            <>
                              <Card>
                                <CardContent className="p-3">
                                  <div className="text-lg font-bold text-blue-600">
                                    {stats.activeInvestments}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    Active Investments
                                  </div>
                                </CardContent>
                              </Card>
                              <Card>
                                <CardContent className="p-3">
                                  <div className="text-lg font-bold text-green-600">
                                    ${stats.totalInvested.toLocaleString()}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    Total Invested
                                  </div>
                                </CardContent>
                              </Card>
                            </>
                          )
                        })()}
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="investments">
                <div className="space-y-4">
                  <h4 className="font-medium">Investment History</h4>
                  <div className="space-y-2">
                    {investmentRequests
                      .filter(req => req.investorId === selectedInvestor.id)
                      .map(request => (
                        <Card key={request.id}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium">{request.opportunityId}</div>
                                <div className="text-sm text-muted-foreground">
                                  ${request.requestedAmount.toLocaleString()} • 
                                  {format(request.submittedAt || new Date(), "MMM dd, yyyy")}
                                </div>
                              </div>
                              <Badge className={getStatusColor(request.status)}>
                                {request.status}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    }
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="documents">
                <div className="text-center py-8 text-muted-foreground">
                  Document management interface
                </div>
              </TabsContent>

              <TabsContent value="activity">
                <div className="text-center py-8 text-muted-foreground">
                  Activity timeline and audit log
                </div>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}