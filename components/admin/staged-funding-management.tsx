"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  Lock,
  Unlock,
  Eye,
  Settings,
  Search,
  Filter,
  Building,
  Calendar,
  FileText,
  Banknote,
  Shield
} from "lucide-react"
import { StagedFunding, FundingTranche, MilestoneCompletionRequest } from "@/lib/admin-types"
import { format } from "date-fns"

interface StagedFundingManagementProps {
  stagedFunding: StagedFunding[]
  milestoneRequests: MilestoneCompletionRequest[]
  onReleaseFunding: (requestId: string, trancheId: string) => void
  onUpdateFunding: (id: string, updates: Partial<StagedFunding>) => void
}

export function StagedFundingManagement({
  stagedFunding,
  milestoneRequests,
  onReleaseFunding,
  onUpdateFunding
}: StagedFundingManagementProps) {
  const [selectedFunding, setSelectedFunding] = useState<StagedFunding | null>(null)
  const [releaseDialog, setReleaseDialog] = useState(false)
  const [selectedTranche, setSelectedTranche] = useState<FundingTranche | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  // Filter funding
  const filteredFunding = stagedFunding.filter(funding => {
    const matchesSearch = 
      funding.projectName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || funding.complianceStatus === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "ready_for_release": return "bg-green-100 text-green-800"
      case "released": return "bg-blue-100 text-blue-800"
      case "withheld": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />
      case "ready_for_release": return <Unlock className="h-4 w-4" />
      case "released": return <CheckCircle className="h-4 w-4" />
      case "withheld": return <Lock className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getComplianceColor = (status: string) => {
    switch (status) {
      case "compliant": return "bg-green-100 text-green-800"
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "non_compliant": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleReleaseFunding = () => {
    if (!selectedFunding || !selectedTranche) return

    // Find the milestone request associated with this tranche
    const relatedRequest = milestoneRequests.find(request => 
      request.projectId === selectedFunding.projectId &&
      request.status === "approved" &&
      selectedTranche.linkedMilestones.includes(request.milestoneId)
    )

    if (relatedRequest) {
      onReleaseFunding(relatedRequest.id, selectedTranche.id)
    }

    setReleaseDialog(false)
    setSelectedTranche(null)
  }

  // Calculate summary statistics
  const totalFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalFunding, 0)
  const releasedFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalReleased, 0)
  const pendingFunding = stagedFunding.reduce((sum, funding) => sum + funding.totalPending, 0)
  const readyForRelease = stagedFunding.reduce((sum, funding) => {
    return sum + funding.tranches
      .filter(t => t.status === "ready_for_release")
      .reduce((trancheSum, t) => trancheSum + t.amount, 0)
  }, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Staged Funding Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage milestone-based funding releases and escrow accounts
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={releaseDialog} onOpenChange={setReleaseDialog}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                disabled={!selectedTranche || selectedTranche.status !== "ready_for_release"}
              >
                <Unlock className="h-4 w-4 mr-1" />
                Release Funding
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Release Funding Tranche</DialogTitle>
                <DialogDescription>
                  {selectedTranche && selectedFunding && 
                    `Release ${selectedTranche.amount.toLocaleString()} AUD from ${selectedFunding.projectName}`
                  }
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                {selectedTranche && (
                  <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Tranche Amount:</span>
                      <span className="text-sm">${selectedTranche.amount.toLocaleString()} AUD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Tranche Number:</span>
                      <span className="text-sm">{selectedTranche.trancheNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Description:</span>
                      <span className="text-sm">{selectedTranche.description}</span>
                    </div>
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-2">Requirements Met:</div>
                      <div className="space-y-1">
                        {selectedTranche.milestoneRequirements.map((req, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-green-600" />
                            {req}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-yellow-800 mb-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="font-medium">Confirmation Required</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    This action will immediately release the funding to the project developer. 
                    Ensure all milestone requirements have been verified before proceeding.
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setReleaseDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleReleaseFunding} className="bg-green-600 hover:bg-green-700">
                  <Unlock className="h-4 w-4 mr-1" />
                  Confirm Release
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              ${(totalFunding / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Released</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${(releasedFunding / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">
              {((releasedFunding / totalFunding) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Ready for Release</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              ${(readyForRelease / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              ${(pendingFunding / 1000000).toFixed(1)}M
            </div>
            <p className="text-xs text-muted-foreground">Future tranches</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Compliance Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="compliant">Compliant</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="non_compliant">Non-Compliant</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Funding Projects */}
      <div className="grid gap-6">
        {filteredFunding.map((funding) => (
          <Card key={funding.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    {funding.projectName}
                  </CardTitle>
                  <CardDescription>
                    Total Funding: ${funding.totalFunding.toLocaleString()} {funding.currency} • 
                    {funding.tranches.length} Tranches • 
                    {funding.releaseSchedule.replace("_", " ")} Release
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getComplianceColor(funding.complianceStatus)}>
                    {funding.complianceStatus.replace("_", " ")}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Funding Progress */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Funding Progress</span>
                  <span>{((funding.totalReleased / funding.totalFunding) * 100).toFixed(1)}% Released</span>
                </div>
                <Progress value={(funding.totalReleased / funding.totalFunding) * 100} className="h-2" />
                <div className="grid grid-cols-3 gap-4 text-center text-sm">
                  <div>
                    <div className="font-semibold text-green-600">
                      ${(funding.totalReleased / 1000).toFixed(0)}K
                    </div>
                    <div className="text-muted-foreground">Released</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-600">
                      ${(funding.totalPending / 1000).toFixed(0)}K
                    </div>
                    <div className="text-muted-foreground">Pending</div>
                  </div>
                  <div>
                    <div className="font-semibold text-blue-600">
                      ${(funding.totalRemaining / 1000).toFixed(0)}K
                    </div>
                    <div className="text-muted-foreground">Remaining</div>
                  </div>
                </div>
              </div>

              {/* Current Tranche */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-blue-800 mb-2">
                  <Banknote className="h-4 w-4" />
                  <span className="font-medium">Current Tranche: {funding.currentTranche}</span>
                </div>
                <div className="text-sm text-blue-700">
                  Next release depends on milestone completion and compliance verification
                </div>
              </div>

              {/* Tranches */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Funding Tranches</h4>
                  <span className="text-sm text-muted-foreground">
                    {funding.tranches.length} tranches total
                  </span>
                </div>
                
                <div className="grid gap-3">
                  {funding.tranches.map((tranche) => (
                    <div 
                      key={tranche.id} 
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedTranche?.id === tranche.id ? 'ring-2 ring-blue-500' : ''
                      } ${
                        tranche.status === 'ready_for_release' ? 'border-green-200 bg-green-50' : ''
                      }`}
                      onClick={() => setSelectedTranche(tranche)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {getStatusIcon(tranche.status)}
                            <span className="font-medium">
                              Tranche {tranche.trancheNumber}: ${tranche.amount.toLocaleString()}
                            </span>
                            <Badge className={getStatusColor(tranche.status)}>
                              {tranche.status.replace("_", " ")}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {tranche.description}
                          </p>
                          
                          {tranche.releaseDate && (
                            <p className="text-xs text-muted-foreground">
                              Released: {format(tranche.releaseDate, "MMM dd, yyyy")}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          {tranche.status === "ready_for_release" && (
                            <Button 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedTranche(tranche)
                                setSelectedFunding(funding)
                                setReleaseDialog(true)
                              }}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Unlock className="h-3 w-3 mr-1" />
                              Release
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            Details
                          </Button>
                        </div>
                      </div>
                      
                      {/* Requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t">
                        <div>
                          <div className="text-xs font-medium text-muted-foreground mb-1">
                            Milestone Requirements ({tranche.milestoneRequirements.length})
                          </div>
                          <div className="space-y-1">
                            {tranche.milestoneRequirements.slice(0, 2).map((req, index) => (
                              <div key={index} className="text-xs text-muted-foreground">
                                • {req}
                              </div>
                            ))}
                            {tranche.milestoneRequirements.length > 2 && (
                              <div className="text-xs text-muted-foreground">
                                +{tranche.milestoneRequirements.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-xs font-medium text-muted-foreground mb-1">
                            Document Requirements ({tranche.documentRequirements.length})
                          </div>
                          <div className="space-y-1">
                            {tranche.documentRequirements.slice(0, 2).map((req, index) => (
                              <div key={index} className="text-xs text-muted-foreground">
                                • {req}
                              </div>
                            ))}
                            {tranche.documentRequirements.length > 2 && (
                              <div className="text-xs text-muted-foreground">
                                +{tranche.documentRequirements.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-xs font-medium text-muted-foreground mb-1">
                            Compliance Requirements ({tranche.complianceRequirements.length})
                          </div>
                          <div className="space-y-1">
                            {tranche.complianceRequirements.slice(0, 2).map((req, index) => (
                              <div key={index} className="text-xs text-muted-foreground">
                                • {req}
                              </div>
                            ))}
                            {tranche.complianceRequirements.length > 2 && (
                              <div className="text-xs text-muted-foreground">
                                +{tranche.complianceRequirements.length - 2} more
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trustee Information */}
              {funding.trusteeDetails && (
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Shield className="h-4 w-4" />
                    <span className="font-medium">Trustee Information</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">{funding.trusteeDetails.name}</div>
                      <div className="text-muted-foreground">License: {funding.trusteeDetails.licenseNumber}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Escrow Account</div>
                      <div className="font-medium">{funding.escrowAccount}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Funding Conditions */}
              {funding.fundingConditions.length > 0 && (
                <div className="space-y-2">
                  <div className="font-medium text-sm">Funding Conditions</div>
                  <div className="space-y-2">
                    {funding.fundingConditions.map((condition) => (
                      <div key={condition.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div className="flex-1">
                          <div className="text-sm">{condition.condition}</div>
                          <div className="text-xs text-muted-foreground">
                            Type: {condition.type} • 
                            {condition.dueDate && ` Due: ${format(condition.dueDate, "MMM dd, yyyy")}`}
                          </div>
                        </div>
                        <Badge className={getStatusColor(condition.status)}>
                          {condition.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Created {format(funding.createdAt, "MMM dd, yyyy")}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    Contingency: ${funding.contingencyAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Settings className="h-4 w-4 mr-1" />
                    Settings
                  </Button>
                  <Button size="sm" variant="outline">
                    <FileText className="h-4 w-4 mr-1" />
                    Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredFunding.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No staged funding projects found matching your criteria
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}