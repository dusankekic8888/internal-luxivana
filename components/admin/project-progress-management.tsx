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
  Plus,
  Edit,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Building,
  Calendar,
  DollarSign,
  FileText,
  Upload,
  MessageSquare,
  Tag,
  Users,
  Paperclip
} from "lucide-react"
import { ProjectProgressUpdate } from "@/lib/admin-types"
import { format } from "date-fns"

interface ProjectProgressManagementProps {
  progressUpdates: ProjectProgressUpdate[]
  onCreateUpdate: (update: Partial<ProjectProgressUpdate>) => void
  onUpdateProgress: (id: string, updates: Partial<ProjectProgressUpdate>) => void
  onApproveUpdate: (id: string) => void
}

export function ProjectProgressManagement({
  progressUpdates,
  onCreateUpdate,
  onUpdateProgress,
  onApproveUpdate
}: ProjectProgressManagementProps) {
  const [createUpdateDialog, setCreateUpdateDialog] = useState(false)
  const [selectedUpdate, setSelectedUpdate] = useState<ProjectProgressUpdate | null>(null)
  const [viewUpdateDialog, setViewUpdateDialog] = useState(false)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [updateForm, setUpdateForm] = useState({
    projectId: "",
    projectName: "",
    updateType: "construction_milestone" as const,
    title: "",
    description: "",
    milestone: "",
    completionPercentage: 0,
    priority: "medium" as const,
    visibility: "all_investors" as const,
    tags: "",
    financialAmount: "",
    financialType: "income" as const,
    financialDescription: ""
  })

  // Filter updates
  const filteredUpdates = progressUpdates.filter(update => {
    const matchesSearch = 
      update.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      update.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      update.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || update.status === filterStatus
    const matchesType = filterType === "all" || update.updateType === filterType
    
    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800"
      case "in_progress": return "bg-blue-100 text-blue-800"
      case "delayed": return "bg-yellow-100 text-yellow-800"
      case "cancelled": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "construction_milestone": return "bg-blue-100 text-blue-800"
      case "rental_income": return "bg-green-100 text-green-800"
      case "refinancing": return "bg-purple-100 text-purple-800"
      case "sale_progress": return "bg-orange-100 text-orange-800"
      case "maintenance": return "bg-yellow-100 text-yellow-800"
      case "vacancy": return "bg-red-100 text-red-800"
      case "insurance_claim": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "low": return "bg-green-100 text-green-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "construction_milestone": return <Building className="h-4 w-4" />
      case "rental_income": return <DollarSign className="h-4 w-4" />
      case "refinancing": return <TrendingUp className="h-4 w-4" />
      case "sale_progress": return <FileText className="h-4 w-4" />
      case "maintenance": return <AlertTriangle className="h-4 w-4" />
      case "vacancy": return <Users className="h-4 w-4" />
      case "insurance_claim": return <FileText className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const handleCreateUpdate = () => {
    if (!updateForm.title || !updateForm.projectName) return

    const newUpdate: Partial<ProjectProgressUpdate> = {
      projectName: updateForm.projectName,
      updateType: updateForm.updateType,
      title: updateForm.title,
      description: updateForm.description,
      milestone: updateForm.milestone || undefined,
      completionPercentage: updateForm.completionPercentage || undefined,
      priority: updateForm.priority,
      visibility: updateForm.visibility,
      tags: updateForm.tags ? updateForm.tags.split(",").map(t => t.trim()) : [],
      status: "in_progress",
      approvalStatus: "pending"
    }

    if (updateForm.financialAmount) {
      newUpdate.financialImpact = {
        amount: parseFloat(updateForm.financialAmount),
        type: updateForm.financialType,
        description: updateForm.financialDescription
      }
    }

    onCreateUpdate(newUpdate)
    setCreateUpdateDialog(false)
    setUpdateForm({
      projectId: "",
      projectName: "",
      updateType: "construction_milestone",
      title: "",
      description: "",
      milestone: "",
      completionPercentage: 0,
      priority: "medium",
      visibility: "all_investors",
      tags: "",
      financialAmount: "",
      financialType: "income",
      financialDescription: ""
    })
  }

  // Calculate summary statistics
  const totalUpdates = progressUpdates.length
  const completedUpdates = progressUpdates.filter(u => u.status === "completed").length
  const inProgressUpdates = progressUpdates.filter(u => u.status === "in_progress").length
  const pendingApproval = progressUpdates.filter(u => u.approvalStatus === "pending").length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Project Progress Updates
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage construction milestones, rental income, and project developments
          </p>
        </div>
        <Dialog open={createUpdateDialog} onOpenChange={setCreateUpdateDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-1" />
              Create Update
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Progress Update</DialogTitle>
              <DialogDescription>
                Post a new project update for investors
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="project-name">Project Name</Label>
                  <Input
                    id="project-name"
                    value={updateForm.projectName}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, projectName: e.target.value }))}
                    placeholder="Project name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="update-type">Update Type</Label>
                  <Select 
                    value={updateForm.updateType} 
                    onValueChange={(value: any) => setUpdateForm(prev => ({ ...prev, updateType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="construction_milestone">Construction Milestone</SelectItem>
                      <SelectItem value="rental_income">Rental Income</SelectItem>
                      <SelectItem value="refinancing">Refinancing</SelectItem>
                      <SelectItem value="sale_progress">Sale Progress</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="vacancy">Vacancy</SelectItem>
                      <SelectItem value="insurance_claim">Insurance Claim</SelectItem>
                      <SelectItem value="general">General Update</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="update-title">Update Title</Label>
                <Input
                  id="update-title"
                  value={updateForm.title}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Brief description of the update"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="update-description">Description</Label>
                <Textarea
                  id="update-description"
                  value={updateForm.description}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of the progress update"
                  className="min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="milestone">Milestone (Optional)</Label>
                  <Input
                    id="milestone"
                    value={updateForm.milestone}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, milestone: e.target.value }))}
                    placeholder="e.g., Foundation Complete"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="completion">Completion %</Label>
                  <Input
                    id="completion"
                    type="number"
                    min="0"
                    max="100"
                    value={updateForm.completionPercentage}
                    onChange={(e) => setUpdateForm(prev => ({ ...prev, completionPercentage: parseInt(e.target.value) || 0 }))}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select 
                    value={updateForm.priority} 
                    onValueChange={(value: any) => setUpdateForm(prev => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visibility">Visibility</Label>
                  <Select 
                    value={updateForm.visibility} 
                    onValueChange={(value: any) => setUpdateForm(prev => ({ ...prev, visibility: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all_investors">All Investors</SelectItem>
                      <SelectItem value="specific_investors">Specific Investors</SelectItem>
                      <SelectItem value="admin_only">Admin Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Financial Impact Section */}
              <div className="space-y-4 p-4 border rounded-lg">
                <Label className="text-base font-medium">Financial Impact (Optional)</Label>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="financial-amount">Amount ($)</Label>
                    <Input
                      id="financial-amount"
                      type="number"
                      value={updateForm.financialAmount}
                      onChange={(e) => setUpdateForm(prev => ({ ...prev, financialAmount: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="financial-type">Type</Label>
                    <Select 
                      value={updateForm.financialType} 
                      onValueChange={(value: any) => setUpdateForm(prev => ({ ...prev, financialType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="income">Income</SelectItem>
                        <SelectItem value="expense">Expense</SelectItem>
                        <SelectItem value="asset_value_change">Asset Value Change</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="financial-description">Description</Label>
                    <Input
                      id="financial-description"
                      value={updateForm.financialDescription}
                      onChange={(e) => setUpdateForm(prev => ({ ...prev, financialDescription: e.target.value }))}
                      placeholder="Brief explanation"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={updateForm.tags}
                  onChange={(e) => setUpdateForm(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="construction, milestone, plumbing"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateUpdateDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateUpdate}
                disabled={!updateForm.title || !updateForm.projectName}
              >
                Create Update
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalUpdates}</div>
            <p className="text-xs text-muted-foreground">All progress updates</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedUpdates}</div>
            <p className="text-xs text-muted-foreground">Finished milestones</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{inProgressUpdates}</div>
            <p className="text-xs text-muted-foreground">Active updates</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingApproval}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <Input
            placeholder="Search updates..."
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
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="delayed">Delayed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="construction_milestone">Construction</SelectItem>
            <SelectItem value="rental_income">Rental Income</SelectItem>
            <SelectItem value="refinancing">Refinancing</SelectItem>
            <SelectItem value="sale_progress">Sale Progress</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="vacancy">Vacancy</SelectItem>
            <SelectItem value="insurance_claim">Insurance Claim</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Updates List */}
      <div className="grid gap-4">
        {filteredUpdates.map((update) => (
          <Card key={update.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getTypeIcon(update.updateType)}
                    <CardTitle className="text-lg">{update.title}</CardTitle>
                    <Badge className={getTypeColor(update.updateType)}>
                      {update.updateType.replace("_", " ")}
                    </Badge>
                    <Badge className={getPriorityColor(update.priority)}>
                      {update.priority}
                    </Badge>
                  </div>
                  <CardDescription>
                    {update.projectName} • {format(update.createdAt, "MMM dd, yyyy")} • 
                    Created by {update.createdBy}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(update.status)}>
                    {update.status.replace("_", " ")}
                  </Badge>
                  {update.approvalStatus === "pending" && (
                    <Button 
                      size="sm" 
                      onClick={() => onApproveUpdate(update.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      setSelectedUpdate(update)
                      setViewUpdateDialog(true)
                    }}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{update.description}</p>
              
              {update.milestone && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Milestone:</span>
                  <span className="text-sm">{update.milestone}</span>
                </div>
              )}

              {update.completionPercentage !== undefined && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Completion</span>
                    <span className="text-sm">{update.completionPercentage}%</span>
                  </div>
                  <Progress value={update.completionPercentage} className="h-2" />
                </div>
              )}

              {update.financialImpact && (
                <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <div>
                    <div className="font-medium">
                      {update.financialImpact.type === "expense" ? "-" : "+"}
                      ${update.financialImpact.amount.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {update.financialImpact.description}
                    </div>
                  </div>
                </div>
              )}

              {update.tags.length > 0 && (
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <div className="flex flex-wrap gap-1">
                    {update.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {update.visibility.replace("_", " ")}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    {update.investorComments.length} comments
                  </span>
                  <span className="flex items-center gap-1">
                    <Paperclip className="h-4 w-4" />
                    {update.attachments.length} attachments
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredUpdates.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No progress updates found matching your criteria
            </CardContent>
          </Card>
        )}
      </div>

      {/* View Update Dialog */}
      <Dialog open={viewUpdateDialog} onOpenChange={setViewUpdateDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Progress Update Details</DialogTitle>
          </DialogHeader>
          {selectedUpdate && (
            <div className="space-y-6">
              {/* Update details would go here */}
              <div className="text-center py-8 text-muted-foreground">
                Detailed update view with comments, attachments, and approval workflow
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}