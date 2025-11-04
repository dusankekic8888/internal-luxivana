"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Shield,
  Plus,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Calendar,
  User,
  Building,
  Eye,
  Edit,
  Upload,
  Download,
  Target,
  Activity,
  XCircle,
  Bell
} from "lucide-react"
import { ComplianceMonitoring } from "@/lib/admin-types"
import { format, isAfter, isBefore, addDays } from "date-fns"

interface ComplianceManagementDashboardProps {
  complianceItems: ComplianceMonitoring[]
  onCreateItem: (item: Partial<ComplianceMonitoring>) => void
  onUpdateStatus: (id: string, status: string, notes?: string) => void
}

export function ComplianceManagementDashboard({
  complianceItems,
  onCreateItem,
  onUpdateStatus
}: ComplianceManagementDashboardProps) {
  const [createItemDialog, setCreateItemDialog] = useState(false)
  const [viewItemDialog, setViewItemDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState<ComplianceMonitoring | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [filterRisk, setFilterRisk] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [itemForm, setItemForm] = useState({
    projectId: "",
    projectName: "",
    complianceType: "regulatory" as const,
    requirement: "",
    description: "",
    priority: "medium" as const,
    dueDate: "",
    responsibleParty: "",
    mitigationStrategy: ""
  })

  // Filter compliance items
  const filteredItems = complianceItems.filter(item => {
    const matchesSearch = 
      item.requirement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || item.status === filterStatus
    const matchesType = filterType === "all" || item.complianceType === filterType
    const matchesRisk = filterRisk === "all" || item.riskLevel === filterRisk
    
    return matchesSearch && matchesStatus && matchesType && matchesRisk
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "compliant": return "bg-green-100 text-green-800"
      case "non_compliant": return "bg-red-100 text-red-800"
      case "pending_review": return "bg-yellow-100 text-yellow-800"
      case "remediation_required": return "bg-orange-100 text-orange-800"
      case "exemption_granted": return "bg-blue-100 text-blue-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "regulatory": return "bg-red-100 text-red-800"
      case "contractual": return "bg-blue-100 text-blue-800"
      case "financial": return "bg-green-100 text-green-800"
      case "environmental": return "bg-emerald-100 text-emerald-800"
      case "safety": return "bg-orange-100 text-orange-800"
      case "insurance": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "critical": return "bg-red-100 text-red-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "compliant": return <CheckCircle className="h-4 w-4 text-green-600" />
      case "non_compliant": return <XCircle className="h-4 w-4 text-red-600" />
      case "pending_review": return <Clock className="h-4 w-4 text-yellow-600" />
      case "remediation_required": return <AlertTriangle className="h-4 w-4 text-orange-600" />
      case "exemption_granted": return <Shield className="h-4 w-4 text-blue-600" />
      default: return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const isOverdue = (item: ComplianceMonitoring) => {
    return item.dueDate && isAfter(new Date(), item.dueDate) && item.status !== "compliant"
  }

  const isDueSoon = (item: ComplianceMonitoring) => {
    return item.dueDate && 
           isAfter(item.dueDate, new Date()) && 
           isBefore(item.dueDate, addDays(new Date(), 7)) &&
           item.status !== "compliant"
  }

  const handleCreateItem = () => {
    if (!itemForm.requirement || !itemForm.projectName) return

    const newItem: Partial<ComplianceMonitoring> = {
      projectName: itemForm.projectName,
      complianceType: itemForm.complianceType,
      requirement: itemForm.requirement,
      description: itemForm.description,
      priority: itemForm.priority,
      dueDate: itemForm.dueDate ? new Date(itemForm.dueDate) : undefined,
      status: "pending_review",
      riskLevel: itemForm.priority === "critical" ? "critical" as const : "medium" as const,
      mitigationStrategy: itemForm.mitigationStrategy,
      responsibleParties: itemForm.responsibleParty ? [itemForm.responsibleParty] : [],
      evidenceDocuments: [],
      findings: [],
      remedialActions: [],
      notificationsSent: [],
      auditTrail: []
    }

    onCreateItem(newItem)
    setCreateItemDialog(false)
    setItemForm({
      projectId: "",
      projectName: "",
      complianceType: "regulatory",
      requirement: "",
      description: "",
      priority: "medium",
      dueDate: "",
      responsibleParty: "",
      mitigationStrategy: ""
    })
  }

  // Calculate summary statistics
  const totalItems = complianceItems.length
  const compliantItems = complianceItems.filter(i => i.status === "compliant").length
  const nonCompliantItems = complianceItems.filter(i => i.status === "non_compliant" || i.status === "remediation_required").length
  const overdueItems = complianceItems.filter(item => isOverdue(item)).length
  const dueSoonItems = complianceItems.filter(item => isDueSoon(item)).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Compliance Management Dashboard
          </h3>
          <p className="text-sm text-muted-foreground">
            Monitor regulatory, contractual, and operational compliance requirements
          </p>
        </div>
        <Dialog open={createItemDialog} onOpenChange={setCreateItemDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1" />
              Add Compliance Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Compliance Item</DialogTitle>
              <DialogDescription>
                Add a new compliance requirement for monitoring
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="compliance-project">Project Name</Label>
                  <Input
                    id="compliance-project"
                    value={itemForm.projectName}
                    onChange={(e) => setItemForm(prev => ({ ...prev, projectName: e.target.value }))}
                    placeholder="Project name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="compliance-type">Compliance Type</Label>
                  <Select 
                    value={itemForm.complianceType} 
                    onValueChange={(value: any) => setItemForm(prev => ({ ...prev, complianceType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regulatory">Regulatory</SelectItem>
                      <SelectItem value="contractual">Contractual</SelectItem>
                      <SelectItem value="financial">Financial</SelectItem>
                      <SelectItem value="environmental">Environmental</SelectItem>
                      <SelectItem value="safety">Safety</SelectItem>
                      <SelectItem value="insurance">Insurance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="compliance-requirement">Requirement</Label>
                <Input
                  id="compliance-requirement"
                  value={itemForm.requirement}
                  onChange={(e) => setItemForm(prev => ({ ...prev, requirement: e.target.value }))}
                  placeholder="Brief description of the compliance requirement"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="compliance-description">Description</Label>
                <Textarea
                  id="compliance-description"
                  value={itemForm.description}
                  onChange={(e) => setItemForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of what needs to be complied with"
                  className="min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="compliance-priority">Priority</Label>
                  <Select 
                    value={itemForm.priority} 
                    onValueChange={(value: any) => setItemForm(prev => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="compliance-due">Due Date</Label>
                  <Input
                    id="compliance-due"
                    type="date"
                    value={itemForm.dueDate}
                    onChange={(e) => setItemForm(prev => ({ ...prev, dueDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="responsible-party">Responsible Party</Label>
                  <Input
                    id="responsible-party"
                    value={itemForm.responsibleParty}
                    onChange={(e) => setItemForm(prev => ({ ...prev, responsibleParty: e.target.value }))}
                    placeholder="Person/team responsible"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mitigation-strategy">Mitigation Strategy</Label>
                <Textarea
                  id="mitigation-strategy"
                  value={itemForm.mitigationStrategy}
                  onChange={(e) => setItemForm(prev => ({ ...prev, mitigationStrategy: e.target.value }))}
                  placeholder="How to mitigate risks and ensure compliance"
                  className="min-h-[60px]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateItemDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateItem}
                disabled={!itemForm.requirement || !itemForm.projectName}
              >
                Create Item
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalItems}</div>
            <p className="text-xs text-muted-foreground">Being monitored</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Compliant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{compliantItems}</div>
            <p className="text-xs text-muted-foreground">Up to date</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Non-Compliant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{nonCompliantItems}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueItems}</div>
            <p className="text-xs text-muted-foreground">Past due date</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Due Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{dueSoonItems}</div>
            <p className="text-xs text-muted-foreground">Next 7 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts for overdue and due soon items */}
      {(overdueItems > 0 || dueSoonItems > 0) && (
        <div className="space-y-2">
          {overdueItems > 0 && (
            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertTitle className="text-red-800">Overdue Compliance Items</AlertTitle>
              <AlertDescription className="text-red-700">
                {overdueItems} compliance items are past their due date and require immediate attention.
              </AlertDescription>
            </Alert>
          )}
          {dueSoonItems > 0 && (
            <Alert className="border-yellow-200 bg-yellow-50">
              <Clock className="h-4 w-4 text-yellow-600" />
              <AlertTitle className="text-yellow-800">Items Due Soon</AlertTitle>
              <AlertDescription className="text-yellow-700">
                {dueSoonItems} compliance items are due within the next 7 days.
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <Input
            placeholder="Search compliance items..."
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
            <SelectItem value="compliant">Compliant</SelectItem>
            <SelectItem value="non_compliant">Non-Compliant</SelectItem>
            <SelectItem value="pending_review">Pending Review</SelectItem>
            <SelectItem value="remediation_required">Remediation Required</SelectItem>
            <SelectItem value="exemption_granted">Exemption Granted</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="regulatory">Regulatory</SelectItem>
            <SelectItem value="contractual">Contractual</SelectItem>
            <SelectItem value="financial">Financial</SelectItem>
            <SelectItem value="environmental">Environmental</SelectItem>
            <SelectItem value="safety">Safety</SelectItem>
            <SelectItem value="insurance">Insurance</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterRisk} onValueChange={setFilterRisk}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Risk Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk Levels</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="findings">Findings</TabsTrigger>
          <TabsTrigger value="remedial">Remedial Actions</TabsTrigger>
          <TabsTrigger value="reporting">Reporting</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className={`overflow-hidden ${
                isOverdue(item) ? 'border-red-200 bg-red-50' : 
                isDueSoon(item) ? 'border-yellow-200 bg-yellow-50' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(item.status)}
                        <CardTitle className="text-lg">{item.requirement}</CardTitle>
                        <Badge className={getTypeColor(item.complianceType)}>
                          {item.complianceType}
                        </Badge>
                        <Badge className={getPriorityColor(item.priority)}>
                          {item.priority}
                        </Badge>
                        {isOverdue(item) && (
                          <Badge className="bg-red-100 text-red-800">
                            Overdue
                          </Badge>
                        )}
                        {isDueSoon(item) && (
                          <Badge className="bg-yellow-100 text-yellow-800">
                            Due Soon
                          </Badge>
                        )}
                      </div>
                      <CardDescription>
                        {item.projectName} • Last checked {format(item.lastChecked, "MMM dd, yyyy")} •
                        Next review {format(item.nextReviewDate, "MMM dd, yyyy")}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(item.status)}>
                        {item.status.replace("_", " ")}
                      </Badge>
                      <Badge className={getRiskColor(item.riskLevel)}>
                        {item.riskLevel} risk
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{item.description}</p>
                  
                  {item.dueDate && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        Due: {format(item.dueDate, "MMM dd, yyyy")}
                      </span>
                    </div>
                  )}

                  {item.responsibleParties.length > 0 && (
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        Responsible: {item.responsibleParties.join(", ")}
                      </span>
                    </div>
                  )}

                  {item.findings.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Recent Findings:</div>
                      {item.findings.slice(0, 2).map((finding) => (
                        <div key={finding.id} className="text-sm p-2 bg-muted/50 rounded">
                          <div className="flex items-center justify-between">
                            <span>{finding.finding}</span>
                            <Badge className={getStatusColor(finding.status)}>
                              {finding.severity}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        {item.evidenceDocuments.length} documents
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {item.remedialActions.length} actions
                      </span>
                      <span className="flex items-center gap-1">
                        <Bell className="h-4 w-4" />
                        {item.notificationsSent.length} notifications
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedItem(item)
                          setViewItemDialog(true)
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      {item.status !== "compliant" && (
                        <Button 
                          size="sm"
                          onClick={() => onUpdateStatus(item.id, "compliant")}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Mark Compliant
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredItems.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No compliance items found matching your criteria
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="findings" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Compliance findings and audit results
          </div>
        </TabsContent>

        <TabsContent value="remedial" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Remedial actions and corrective measures
          </div>
        </TabsContent>

        <TabsContent value="reporting" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Compliance reporting and regulatory submissions
          </div>
        </TabsContent>
      </Tabs>

      {/* View Item Dialog */}
      <Dialog open={viewItemDialog} onOpenChange={setViewItemDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Compliance Item Details</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-6">
              <div className="text-center py-8 text-muted-foreground">
                Detailed compliance item view with findings, remedial actions, and audit trail
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}