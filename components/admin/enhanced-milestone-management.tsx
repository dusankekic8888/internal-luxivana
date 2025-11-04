"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { 
  Calendar,
  Clock,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Plus,
  ArrowRight,
  FileText,
  Users,
  TrendingUp,
  TrendingDown,
  Snowflake,
  Timer
} from "lucide-react"
import { 
  EnhancedMilestone, 
  MilestoneExtension, 
  ProjectTimeline, 
  OrderFreeze,
  DistributionEvent 
} from "@/lib/admin-types"
import { format, addDays, differenceInDays } from "date-fns"

interface EnhancedMilestoneManagementProps {
  milestones: EnhancedMilestone[]
  projectTimelines: ProjectTimeline[]
  orderFreezes: OrderFreeze[]
  distributionEvents: DistributionEvent[]
  onApproveMilestone: (milestoneId: string, notes?: string) => void
  onRequestExtension: (milestoneId: string, extension: Partial<MilestoneExtension>) => void
  onApproveExtension: (extensionId: string, approved: boolean, reason?: string) => void
  onReleaseFunds: (milestoneId: string, amount: number) => void
  onFreezeOrders: (projectId: string, freeze: Partial<OrderFreeze>) => void
  onDistributeFunds: (distributionEvent: Partial<DistributionEvent>) => void
}

export function EnhancedMilestoneManagement({
  milestones,
  projectTimelines,
  orderFreezes,
  distributionEvents,
  onApproveMilestone,
  onRequestExtension,
  onApproveExtension,
  onReleaseFunds,
  onFreezeOrders,
  onDistributeFunds
}: EnhancedMilestoneManagementProps) {
  const [selectedMilestone, setSelectedMilestone] = useState<EnhancedMilestone | null>(null)
  const [extensionDialog, setExtensionDialog] = useState(false)
  const [freezeDialog, setFreezeDialog] = useState(false)
  const [distributionDialog, setDistributionDialog] = useState(false)
  
  const [extensionForm, setExtensionForm] = useState({
    reason: "",
    additionalTime: "",
    additionalFunding: "",
    newInterestRate: ""
  })
  
  const [freezeForm, setFreezeForm] = useState({
    projectId: "",
    freezeType: "all_orders" as const,
    reason: "",
    duration: "7"
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "approved": return "bg-green-100 text-green-800"
      case "submitted": return "bg-blue-100 text-blue-800"
      case "in_progress": return "bg-yellow-100 text-yellow-800"
      case "overdue": return "bg-red-100 text-red-800"
      case "extended": return "bg-purple-100 text-purple-800"
      case "pending": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getMilestoneProgress = (milestone: EnhancedMilestone) => {
    const approvedDeliverables = milestone.deliverables.filter(d => d.status === "approved").length
    const totalDeliverables = milestone.deliverables.length
    return totalDeliverables > 0 ? (approvedDeliverables / totalDeliverables) * 100 : 0
  }

  const getDaysOverdue = (milestone: EnhancedMilestone) => {
    const today = new Date()
    const dueDate = milestone.currentDate
    return differenceInDays(today, dueDate)
  }

  const getProjectImpact = (projectId: string) => {
    const timeline = projectTimelines.find(t => t.projectId === projectId)
    return timeline?.investorImpact || { affectedInvestors: 0, totalInvestment: 0, proposedSolution: "" }
  }

  const handleExtensionRequest = () => {
    if (!selectedMilestone || !extensionForm.reason || !extensionForm.additionalTime) return

    const impact = getProjectImpact(selectedMilestone.projectId)
    const impactAnalysis = {
      affectedInvestors: impact.affectedInvestors,
      totalImpact: impact.totalInvestment,
      riskAssessment: impact.proposedSolution || "Standard timeline extension request"
    }
    
    onRequestExtension(selectedMilestone.id, {
      reason: extensionForm.reason,
      additionalTime: parseInt(extensionForm.additionalTime),
      additionalFunding: extensionForm.additionalFunding ? parseFloat(extensionForm.additionalFunding) : undefined,
      newInterestRate: extensionForm.newInterestRate ? parseFloat(extensionForm.newInterestRate) : undefined,
      impactAnalysis
    })

    setExtensionDialog(false)
    setExtensionForm({ reason: "", additionalTime: "", additionalFunding: "", newInterestRate: "" })
    setSelectedMilestone(null)
  }

  const handleOrderFreeze = () => {
    if (!freezeForm.projectId || !freezeForm.reason || !freezeForm.duration) return

    const startDate = new Date()
    const endDate = addDays(startDate, parseInt(freezeForm.duration))

    onFreezeOrders(freezeForm.projectId, {
      freezeType: freezeForm.freezeType,
      reason: freezeForm.reason,
      startDate,
      endDate
    })

    setFreezeDialog(false)
    setFreezeForm({ projectId: "", freezeType: "all_orders", reason: "", duration: "7" })
  }

  // Filter milestones by status
  const pendingMilestones = milestones.filter(m => m.status === "submitted")
  const overdueMilestones = milestones.filter(m => m.status === "overdue")
  const extensionRequests = milestones.flatMap(m => 
    m.extensionRequests.filter(e => e.status === "pending")
  )
  const activeOrderFreezes = orderFreezes.filter(f => f.status === "active")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Enhanced Milestone & Timeline Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage project timelines, milestone extensions, and fund distributions
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={freezeDialog} onOpenChange={setFreezeDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Snowflake className="h-4 w-4 mr-1" />
                Freeze Orders
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Freeze Trading Orders</DialogTitle>
                <DialogDescription>
                  Temporarily suspend trading for a specific project
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="freeze-project">Project</Label>
                  <Select value={freezeForm.projectId} onValueChange={(value) => 
                    setFreezeForm(prev => ({ ...prev, projectId: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectTimelines.map(timeline => (
                        <SelectItem key={timeline.projectId} value={timeline.projectId}>
                          Project {timeline.projectId}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="freeze-type">Freeze Type</Label>
                    <Select value={freezeForm.freezeType} onValueChange={(value: any) => 
                      setFreezeForm(prev => ({ ...prev, freezeType: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all_orders">All Orders</SelectItem>
                        <SelectItem value="sell_orders">Sell Orders Only</SelectItem>
                        <SelectItem value="buy_orders">Buy Orders Only</SelectItem>
                        <SelectItem value="new_investments">New Investments</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="freeze-duration">Duration (Days)</Label>
                    <Select value={freezeForm.duration} onValueChange={(value) => 
                      setFreezeForm(prev => ({ ...prev, duration: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Day</SelectItem>
                        <SelectItem value="3">3 Days</SelectItem>
                        <SelectItem value="7">1 Week</SelectItem>
                        <SelectItem value="14">2 Weeks</SelectItem>
                        <SelectItem value="30">1 Month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="freeze-reason">Reason for Freeze</Label>
                  <Textarea
                    id="freeze-reason"
                    value={freezeForm.reason}
                    onChange={(e) => setFreezeForm(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="Explain why trading should be frozen..."
                    className="min-h-[80px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setFreezeDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleOrderFreeze}
                  disabled={!freezeForm.projectId || !freezeForm.reason}
                  variant="destructive"
                >
                  Freeze Orders
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={distributionDialog} onOpenChange={setDistributionDialog}>
            <DialogTrigger asChild>
              <Button>
                <DollarSign className="h-4 w-4 mr-1" />
                Distribute Funds
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Distribution Event</DialogTitle>
                <DialogDescription>
                  Distribute funds to investors based on project completion or sale
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="text-center py-8 text-muted-foreground">
                  Distribution event creation form would be implemented here
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Critical Alerts */}
      {(overdueMilestones.length > 0 || extensionRequests.length > 0) && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">Critical Milestone Issues</AlertTitle>
          <AlertDescription className="text-red-700">
            {overdueMilestones.length > 0 && `${overdueMilestones.length} overdue milestone(s) requiring immediate attention. `}
            {extensionRequests.length > 0 && `${extensionRequests.length} extension request(s) pending approval.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Active Order Freezes */}
      {activeOrderFreezes.length > 0 && (
        <Alert className="border-blue-200 bg-blue-50">
          <Snowflake className="h-4 w-4 text-blue-600" />
          <AlertTitle className="text-blue-800">Active Trading Freezes</AlertTitle>
          <AlertDescription className="text-blue-700">
            {activeOrderFreezes.length} project{activeOrderFreezes.length > 1 ? "s have" : " has"} active trading restrictions.
            <div className="mt-2 space-y-1">
              {activeOrderFreezes.map(freeze => (
                <div key={freeze.id} className="text-sm">
                  <strong>{freeze.projectName}</strong>: {freeze.reason} 
                  (Until {format(freeze.endDate, "MMM dd, yyyy")})
                </div>
              ))}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {pendingMilestones.length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {overdueMilestones.length}
            </div>
            <p className="text-xs text-muted-foreground">Require immediate action</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Extension Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {extensionRequests.length}
            </div>
            <p className="text-xs text-muted-foreground">Pending approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Funds Ready</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${milestones
                .filter(m => m.status === "approved" && !m.paymentReleased)
                .reduce((sum, m) => sum + m.paymentAmount, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Ready for release</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="milestones" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="milestones">Milestones ({pendingMilestones.length})</TabsTrigger>
          <TabsTrigger value="overdue">Overdue ({overdueMilestones.length})</TabsTrigger>
          <TabsTrigger value="extensions">Extensions ({extensionRequests.length})</TabsTrigger>
          <TabsTrigger value="timelines">Project Timelines</TabsTrigger>
          <TabsTrigger value="distributions">Distributions</TabsTrigger>
        </TabsList>

        <TabsContent value="milestones" className="space-y-4">
          {pendingMilestones.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No pending milestones
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {pendingMilestones.map((milestone) => {
                const progress = getMilestoneProgress(milestone)
                const impact = getProjectImpact(milestone.projectId)
                
                return (
                  <Card key={milestone.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{milestone.name}</CardTitle>
                          <CardDescription>
                            Project: {milestone.projectId} • 
                            Due: {format(milestone.currentDate, "MMM dd, yyyy")} •
                            Payment: ${milestone.paymentAmount.toLocaleString()}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(milestone.status)}>
                            {milestone.status.replace("_", " ")}
                          </Badge>
                          {!milestone.isOriginal && (
                            <Badge variant="outline">Extended</Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Completion Progress</span>
                          <span className="text-sm">{progress.toFixed(0)}%</span>
                        </div>
                        <Progress value={progress} className="w-full" />
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Deliverables:</span>
                          <div className="font-medium">
                            {milestone.deliverables.filter(d => d.status === "approved").length}/
                            {milestone.deliverables.length} Approved
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Affected Investors:</span>
                          <div className="font-medium">{impact.affectedInvestors}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Investment Impact:</span>
                          <div className="font-medium">${impact.totalInvestment.toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => onApproveMilestone(milestone.id)}
                          disabled={progress < 100}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve Milestone
                        </Button>
                        
                        <Dialog open={extensionDialog && selectedMilestone?.id === milestone.id} onOpenChange={(open) => {
                          setExtensionDialog(open)
                          if (open) setSelectedMilestone(milestone)
                          else setSelectedMilestone(null)
                        }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedMilestone(milestone)}>
                              <Timer className="h-4 w-4 mr-1" />
                              Request Extension
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Request Milestone Extension</DialogTitle>
                              <DialogDescription>
                                Request additional time and/or funding for {milestone.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="p-3 bg-muted/50 rounded">
                                <div className="text-sm space-y-1">
                                  <div className="flex justify-between">
                                    <span>Original Due Date:</span>
                                    <span className="font-medium">{format(milestone.originalDate, "MMM dd, yyyy")}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Current Due Date:</span>
                                    <span className="font-medium">{format(milestone.currentDate, "MMM dd, yyyy")}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Affected Investors:</span>
                                    <span className="font-medium">{impact.affectedInvestors}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="extension-reason">Reason for Extension</Label>
                                <Textarea
                                  id="extension-reason"
                                  value={extensionForm.reason}
                                  onChange={(e) => setExtensionForm(prev => ({ ...prev, reason: e.target.value }))}
                                  placeholder="Explain why additional time is needed..."
                                  className="min-h-[100px]"
                                />
                              </div>

                              <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="additional-time">Additional Time (Days)</Label>
                                  <Input
                                    id="additional-time"
                                    type="number"
                                    value={extensionForm.additionalTime}
                                    onChange={(e) => setExtensionForm(prev => ({ ...prev, additionalTime: e.target.value }))}
                                    placeholder="30"
                                    min="1"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="additional-funding">Additional Funding (AUD)</Label>
                                  <Input
                                    id="additional-funding"
                                    type="number"
                                    value={extensionForm.additionalFunding}
                                    onChange={(e) => setExtensionForm(prev => ({ ...prev, additionalFunding: e.target.value }))}
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="new-interest-rate">New Interest Rate (%)</Label>
                                  <Input
                                    id="new-interest-rate"
                                    type="number"
                                    value={extensionForm.newInterestRate}
                                    onChange={(e) => setExtensionForm(prev => ({ ...prev, newInterestRate: e.target.value }))}
                                    placeholder="8.5"
                                    min="0"
                                    max="20"
                                    step="0.1"
                                  />
                                </div>
                              </div>

                              {extensionForm.additionalTime && (
                                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                                  <div className="text-sm text-orange-800">
                                    <strong>Impact Analysis:</strong>
                                    <div className="mt-1">
                                      • New completion date: {format(addDays(milestone.currentDate, parseInt(extensionForm.additionalTime || "0")), "MMM dd, yyyy")}
                                      <br />
                                      • {impact.affectedInvestors} investors will be notified
                                      <br />
                                      • Total investment affected: ${impact.totalInvestment.toLocaleString()}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setExtensionDialog(false)}>
                                Cancel
                              </Button>
                              <Button 
                                onClick={handleExtensionRequest}
                                disabled={!extensionForm.reason || !extensionForm.additionalTime}
                              >
                                Request Extension
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        
                        <Button 
                          variant="secondary" 
                          size="sm"
                          onClick={() => onReleaseFunds(milestone.id, milestone.paymentAmount)}
                          disabled={!milestone.paymentReleased && progress < 100}
                        >
                          <DollarSign className="h-4 w-4 mr-1" />
                          Release Funds
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="overdue" className="space-y-4">
          {overdueMilestones.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No overdue milestones
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {overdueMilestones.map((milestone) => {
                const daysOverdue = getDaysOverdue(milestone)
                const progress = getMilestoneProgress(milestone)
                
                return (
                  <Card key={milestone.id} className="border-red-200">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg text-red-800">{milestone.name}</CardTitle>
                          <CardDescription className="text-red-600">
                            {daysOverdue} days overdue • Due: {format(milestone.currentDate, "MMM dd, yyyy")}
                          </CardDescription>
                        </div>
                        <Badge variant="destructive">
                          {daysOverdue} days overdue
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Completion Progress</span>
                          <span className="text-sm">{progress.toFixed(0)}%</span>
                        </div>
                        <Progress value={progress} className="w-full" />
                      </div>

                      <Alert className="border-red-200 bg-red-50">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertTitle className="text-red-800">Immediate Action Required</AlertTitle>
                        <AlertDescription className="text-red-700">
                          This milestone is {daysOverdue} days overdue and may impact investor confidence and project timeline.
                        </AlertDescription>
                      </Alert>

                      <div className="flex gap-2">
                        <Button variant="destructive" size="sm">
                          <XCircle className="h-4 w-4 mr-1" />
                          Escalate Issue
                        </Button>
                        <Button variant="outline" size="sm">
                          <Timer className="h-4 w-4 mr-1" />
                          Force Extension
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="h-4 w-4 mr-1" />
                          Notify Investors
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="extensions" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Extension requests management interface
          </div>
        </TabsContent>

        <TabsContent value="timelines" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Project timeline overview and management
          </div>
        </TabsContent>

        <TabsContent value="distributions" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Fund distribution events and management
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}