"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle,
  Clock,
  DollarSign,
  Edit,
  Eye,
  FileText,
  Filter,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Target,
  TrendingUp,
  Upload,
  Users,
  XCircle,
  Zap,
} from "lucide-react"
import { Milestone, MilestoneStatus, MilestoneEvidence, MilestoneApproval } from "@/lib/milestone-types"
import { Project } from "@/lib/project-types"
import { cn } from "@/lib/utils"

interface ProjectMilestoneManagerProps {
  project: Project
  onProjectUpdate?: (project: Project) => void
}

// Sample milestone data for demonstration
const sampleMilestones: Milestone[] = [
  {
    id: "m1",
    projectId: "25-hardy-st-duplex",
    title: "Site Preparation & Foundation",
    description: "Complete site clearing, excavation, and foundation work including all necessary permits and utility connections.",
    plannedDate: "2024-06-30",
    dueDate: "2024-07-15",
    actualCompletionDate: "2024-07-10",
    status: "completed",
    progress: 100,
    priority: "high",
    assignedTo: ["contractor-1", "engineer-1"],
    dependencies: [],
    evidence: [
      {
        id: "e1",
        type: "image",
        url: "/placeholder.jpg",
        title: "Foundation Completion Photos",
        description: "Completed foundation with reinforcement inspection",
        uploadedAt: "2024-07-10",
        uploadedBy: "contractor-1"
      }
    ],
    budget: {
      allocated: 500000,
      spent: 485000,
      remaining: 15000
    },
    approvals: [
      {
        id: "a1",
        milestoneId: "m1",
        reviewerId: "eng-1",
        reviewerName: "Sarah Johnson",
        reviewerRole: "Structural Engineer",
        action: "approve",
        reason: "Foundation meets all structural requirements",
        comments: "Excellent quality work, ahead of schedule",
        reviewedAt: "2024-07-10"
      }
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-07-10",
    createdBy: "project-manager-1"
  },
  {
    id: "m2",
    projectId: "25-hardy-st-duplex",
    title: "Structural Framework",
    description: "Complete structural steel and concrete work for both duplex units including floor slabs and roof structure.",
    plannedDate: "2024-09-30",
    dueDate: "2024-10-15",
    status: "under_review",
    progress: 85,
    priority: "high",
    assignedTo: ["contractor-1", "engineer-1", "steel-contractor"],
    dependencies: [
      {
        id: "d1",
        dependsOnMilestoneId: "m1",
        dependencyType: "finish_to_start",
        lagDays: 0
      }
    ],
    evidence: [
      {
        id: "e2",
        type: "image",
        url: "/placeholder.jpg",
        title: "Structural Progress Photos",
        description: "Steel framework 85% complete",
        uploadedAt: "2024-10-08",
        uploadedBy: "contractor-1"
      },
      {
        id: "e3",
        type: "document",
        url: "/placeholder.pdf",
        title: "Structural Engineer Report",
        description: "Progress inspection report",
        uploadedAt: "2024-10-08",
        uploadedBy: "engineer-1"
      }
    ],
    budget: {
      allocated: 800000,
      spent: 680000,
      remaining: 120000
    },
    approvals: [
      {
        id: "a2",
        milestoneId: "m2",
        reviewerId: "eng-1",
        reviewerName: "Sarah Johnson",
        reviewerRole: "Structural Engineer",
        action: "request_changes",
        reason: "Minor adjustments needed for unit 2 roof connections",
        comments: "Overall progress excellent, minor modifications required for compliance",
        reviewedAt: "2024-10-08",
        requiredChanges: [
          "Adjust roof beam connections for unit 2",
          "Update structural drawings",
          "Re-inspect modified connections"
        ]
      }
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-10-08",
    createdBy: "project-manager-1"
  },
  {
    id: "m3",
    projectId: "25-hardy-st-duplex",
    title: "External Envelope & Roofing",
    description: "Complete external walls, windows, doors, and roofing for weather protection of both duplex units.",
    plannedDate: "2024-12-15",
    dueDate: "2024-12-31",
    status: "submitted",
    progress: 45,
    priority: "medium",
    assignedTo: ["contractor-1", "roofing-contractor"],
    dependencies: [
      {
        id: "d2",
        dependsOnMilestoneId: "m2",
        dependencyType: "finish_to_start",
        lagDays: 7
      }
    ],
    evidence: [
      {
        id: "e4",
        type: "image",
        url: "/placeholder.jpg",
        title: "Roofing Progress",
        description: "Roofing 45% complete, unit 1 weather sealed",
        uploadedAt: "2024-10-08",
        uploadedBy: "roofing-contractor"
      }
    ],
    budget: {
      allocated: 600000,
      spent: 270000,
      remaining: 330000
    },
    approvals: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-10-08",
    createdBy: "project-manager-1"
  },
  {
    id: "m4",
    projectId: "25-hardy-st-duplex",
    title: "MEP Services Installation",
    description: "Complete mechanical, electrical, and plumbing rough-in for both units including HVAC, electrical panels, and plumbing infrastructure.",
    plannedDate: "2025-02-28",
    dueDate: "2025-03-15",
    status: "draft",
    progress: 15,
    priority: "medium",
    assignedTo: ["electrical-contractor", "plumbing-contractor", "hvac-contractor"],
    dependencies: [
      {
        id: "d3",
        dependsOnMilestoneId: "m3",
        dependencyType: "finish_to_start",
        lagDays: 14
      }
    ],
    evidence: [],
    budget: {
      allocated: 450000,
      spent: 67500,
      remaining: 382500
    },
    approvals: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-10-08",
    createdBy: "project-manager-1"
  },
  {
    id: "m5",
    projectId: "25-hardy-st-duplex",
    title: "Interior Fit-out & Finishes",
    description: "Complete interior finishes including flooring, painting, kitchen and bathroom installation, and final fixtures for both units.",
    plannedDate: "2025-06-30",
    dueDate: "2025-07-15",
    status: "draft",
    progress: 0,
    priority: "medium",
    assignedTo: ["interior-contractor", "kitchen-contractor"],
    dependencies: [
      {
        id: "d4",
        dependsOnMilestoneId: "m4",
        dependencyType: "finish_to_start",
        lagDays: 21
      }
    ],
    evidence: [],
    budget: {
      allocated: 750000,
      spent: 0,
      remaining: 750000
    },
    approvals: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-10-08",
    createdBy: "project-manager-1"
  },
  {
    id: "m6",
    projectId: "25-hardy-st-duplex",
    title: "Final Inspections & Handover",
    description: "Complete all final inspections, obtain occupancy certificates, and prepare units for rental or sale including landscaping and final cleaning.",
    plannedDate: "2025-08-31",
    dueDate: "2025-09-15",
    status: "draft",
    progress: 0,
    priority: "critical",
    assignedTo: ["project-manager-1", "qa-inspector"],
    dependencies: [
      {
        id: "d5",
        dependsOnMilestoneId: "m5",
        dependencyType: "finish_to_start",
        lagDays: 7
      }
    ],
    evidence: [],
    budget: {
      allocated: 150000,
      spent: 0,
      remaining: 150000
    },
    approvals: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-10-08",
    createdBy: "project-manager-1"
  }
]

const statusColors = {
  draft: "bg-gray-100 text-gray-700",
  submitted: "bg-blue-100 text-blue-700",
  under_review: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  changes_requested: "bg-orange-100 text-orange-700",
  completed: "bg-emerald-100 text-emerald-700"
}

const priorityColors = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  critical: "bg-red-100 text-red-700"
}

export function ProjectMilestoneManager({ project, onProjectUpdate }: ProjectMilestoneManagerProps) {
  const [milestones, setMilestones] = useState<Milestone[]>(sampleMilestones)
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<MilestoneStatus | "all">("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [newMilestone, setNewMilestone] = useState<Partial<Milestone>>({
    title: "",
    description: "",
    plannedDate: "",
    dueDate: "",
    priority: "medium",
    budget: { allocated: 0, spent: 0, remaining: 0 }
  })

  const filteredMilestones = milestones.filter(milestone => {
    if (filterStatus !== "all" && milestone.status !== filterStatus) return false
    if (filterPriority !== "all" && milestone.priority !== filterPriority) return false
    return true
  })

  const createMilestone = () => {
    if (!newMilestone.title || !newMilestone.plannedDate) return

    const milestone: Milestone = {
      id: `m${Date.now()}`,
      projectId: project.id,
      title: newMilestone.title!,
      description: newMilestone.description || "",
      plannedDate: newMilestone.plannedDate!,
      dueDate: newMilestone.dueDate || newMilestone.plannedDate!,
      status: "draft",
      progress: 0,
      priority: newMilestone.priority as any || "medium",
      assignedTo: [],
      dependencies: [],
      evidence: [],
      budget: newMilestone.budget || { allocated: 0, spent: 0, remaining: 0 },
      approvals: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: "current-user"
    }

    setMilestones([...milestones, milestone])
    setNewMilestone({
      title: "",
      description: "",
      plannedDate: "",
      dueDate: "",
      priority: "medium",
      budget: { allocated: 0, spent: 0, remaining: 0 }
    })
    setIsCreateDialogOpen(false)
  }

  const updateMilestoneStatus = (milestoneId: string, status: MilestoneStatus) => {
    setMilestones(milestones.map(m => 
      m.id === milestoneId 
        ? { ...m, status, updatedAt: new Date().toISOString() }
        : m
    ))
  }

  const updateMilestoneProgress = (milestoneId: string, progress: number) => {
    setMilestones(milestones.map(m => 
      m.id === milestoneId 
        ? { 
            ...m, 
            progress, 
            status: progress === 100 ? "completed" : m.status,
            actualCompletionDate: progress === 100 ? new Date().toISOString() : undefined,
            updatedAt: new Date().toISOString() 
          }
        : m
    ))
  }

  const getTotalBudget = () => {
    return milestones.reduce((sum, m) => sum + m.budget.allocated, 0)
  }

  const getTotalSpent = () => {
    return milestones.reduce((sum, m) => sum + m.budget.spent, 0)
  }

  const getOverallProgress = () => {
    if (milestones.length === 0) return 0
    return Math.round(milestones.reduce((sum, m) => sum + m.progress, 0) / milestones.length)
  }

  const getStatusCount = (status: MilestoneStatus) => {
    return milestones.filter(m => m.status === status).length
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Header with Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">{milestones.length}</p>
                <p className="text-xs text-gray-500">Total Milestones</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">{getOverallProgress()}%</p>
                <p className="text-xs text-gray-500">Overall Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">{formatCurrency(getTotalBudget())}</p>
                <p className="text-xs text-gray-500">Total Budget</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-orange-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">{getStatusCount('under_review')}</p>
                <p className="text-xs text-gray-500">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as any)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Milestone
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Milestone</DialogTitle>
              <DialogDescription>
                Add a new milestone to track project progress and manage deliverables.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Milestone Title</Label>
                <Input
                  id="title"
                  value={newMilestone.title || ""}
                  onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                  placeholder="Enter milestone title"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newMilestone.description || ""}
                  onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                  placeholder="Describe the milestone objectives and deliverables"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="planned-date">Planned Date</Label>
                  <Input
                    id="planned-date"
                    type="date"
                    value={newMilestone.plannedDate || ""}
                    onChange={(e) => setNewMilestone({ ...newMilestone, plannedDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="due-date">Due Date</Label>
                  <Input
                    id="due-date"
                    type="date"
                    value={newMilestone.dueDate || ""}
                    onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select 
                    value={newMilestone.priority || "medium"} 
                    onValueChange={(value) => setNewMilestone({ ...newMilestone, priority: value as any })}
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
                <div>
                  <Label htmlFor="budget">Budget Allocation</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={newMilestone.budget?.allocated || 0}
                    onChange={(e) => setNewMilestone({ 
                      ...newMilestone, 
                      budget: { 
                        allocated: Number(e.target.value), 
                        spent: 0, 
                        remaining: Number(e.target.value) 
                      }
                    })}
                    placeholder="Budget amount"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={createMilestone}>Create Milestone</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Project Progress Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Project Progress</span>
                <span>{getOverallProgress()}%</span>
              </div>
              <Progress value={getOverallProgress()} className="h-2" />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Completed</p>
                <p className="font-medium">{getStatusCount('completed')} milestones</p>
              </div>
              <div>
                <p className="text-gray-500">In Progress</p>
                <p className="font-medium">{getStatusCount('under_review') + getStatusCount('submitted')} milestones</p>
              </div>
              <div>
                <p className="text-gray-500">Budget Spent</p>
                <p className="font-medium">{formatCurrency(getTotalSpent())}</p>
              </div>
              <div>
                <p className="text-gray-500">Remaining Budget</p>
                <p className="font-medium">{formatCurrency(getTotalBudget() - getTotalSpent())}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Milestones Table */}
      <Card>
        <CardHeader>
          <CardTitle>Project Milestones</CardTitle>
          <CardDescription>
            Track and manage all project milestones with detailed progress monitoring.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Milestone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMilestones.map((milestone) => (
                <TableRow key={milestone.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{milestone.title}</p>
                      <p className="text-sm text-gray-500 truncate max-w-xs">
                        {milestone.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("text-xs", statusColors[milestone.status])}>
                      {milestone.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn("text-xs", priorityColors[milestone.priority])}>
                      {milestone.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="w-20">
                      <div className="flex items-center gap-2">
                        <Progress value={milestone.progress} className="h-2 flex-1" />
                        <span className="text-xs text-gray-500">{milestone.progress}%</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {new Date(milestone.dueDate).toLocaleDateString()}
                      {new Date(milestone.dueDate) < new Date() && milestone.status !== 'completed' && (
                        <AlertTriangle className="w-4 h-4 text-red-500 inline ml-1" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p className="font-medium">{formatCurrency(milestone.budget.allocated)}</p>
                      <p className="text-gray-500">Spent: {formatCurrency(milestone.budget.spent)}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          onClick={() => {
                            setSelectedMilestone(milestone)
                            setIsViewDialogOpen(true)
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Milestone
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Evidence
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => updateMilestoneStatus(milestone.id, 'submitted')}
                          disabled={milestone.status === 'completed'}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Submit for Review
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredMilestones.length === 0 && (
            <div className="text-center py-8">
              <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No milestones match your current filters</p>
              <Button
                variant="outline"
                onClick={() => {
                  setFilterStatus("all")
                  setFilterPriority("all")
                }}
                className="mt-2"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Milestone Detail Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          {selectedMilestone && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  {selectedMilestone.title}
                </DialogTitle>
                <DialogDescription>
                  Milestone details, progress tracking, and approval status
                </DialogDescription>
              </DialogHeader>
              
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="evidence">Evidence</TabsTrigger>
                  <TabsTrigger value="approvals">Approvals</TabsTrigger>
                  <TabsTrigger value="budget">Budget</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Status</Label>
                      <Badge className={cn("text-xs mt-1", statusColors[selectedMilestone.status])}>
                        {selectedMilestone.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <div>
                      <Label>Priority</Label>
                      <Badge className={cn("text-xs mt-1", priorityColors[selectedMilestone.priority])}>
                        {selectedMilestone.priority}
                      </Badge>
                    </div>
                    <div>
                      <Label>Due Date</Label>
                      <p className="text-sm mt-1">
                        {new Date(selectedMilestone.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <Label>Progress</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={selectedMilestone.progress} className="h-2 flex-1" />
                        <span className="text-sm">{selectedMilestone.progress}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Description</Label>
                    <p className="text-sm text-gray-600 mt-1">{selectedMilestone.description}</p>
                  </div>
                  
                  <div>
                    <Label>Progress Update</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        defaultValue={selectedMilestone.progress}
                        onChange={(e) => updateMilestoneProgress(selectedMilestone.id, Number(e.target.value))}
                        className="w-20"
                      />
                      <span className="text-sm text-gray-500">%</span>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="evidence" className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Evidence & Documentation</Label>
                    <Button size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                  
                  {selectedMilestone.evidence.length > 0 ? (
                    <div className="space-y-3">
                      {selectedMilestone.evidence.map((evidence) => (
                        <div key={evidence.id} className="border rounded-lg p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              {evidence.type === 'image' ? (
                                <FileText className="w-5 h-5 text-blue-500" />
                              ) : (
                                <FileText className="w-5 h-5 text-green-500" />
                              )}
                              <div>
                                <p className="font-medium text-sm">{evidence.title}</p>
                                <p className="text-xs text-gray-500">{evidence.description}</p>
                                <p className="text-xs text-gray-400">
                                  Uploaded {new Date(evidence.uploadedAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">View</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p>No evidence uploaded yet</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="approvals" className="space-y-4">
                  <Label>Approval History</Label>
                  
                  {selectedMilestone.approvals.length > 0 ? (
                    <div className="space-y-3">
                      {selectedMilestone.approvals.map((approval) => (
                        <div key={approval.id} className="border rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-medium text-sm">{approval.reviewerName}</p>
                              <p className="text-xs text-gray-500">{approval.reviewerRole}</p>
                            </div>
                            <Badge className={cn(
                              "text-xs",
                              approval.action === 'approve' ? "bg-green-100 text-green-700" :
                              approval.action === 'reject' ? "bg-red-100 text-red-700" :
                              "bg-orange-100 text-orange-700"
                            )}>
                              {approval.action.replace('_', ' ')}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{approval.reason}</p>
                          {approval.comments && (
                            <p className="text-xs text-gray-500 italic">"{approval.comments}"</p>
                          )}
                          {approval.requiredChanges && approval.requiredChanges.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs font-medium text-orange-600">Required Changes:</p>
                              <ul className="text-xs text-gray-600 ml-4 list-disc">
                                {approval.requiredChanges.map((change, index) => (
                                  <li key={index}>{change}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          <p className="text-xs text-gray-400 mt-2">
                            {new Date(approval.reviewedAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p>No approvals yet</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="budget" className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Allocated</p>
                      <p className="text-lg font-semibold text-blue-600">
                        {formatCurrency(selectedMilestone.budget.allocated)}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Spent</p>
                      <p className="text-lg font-semibold text-red-600">
                        {formatCurrency(selectedMilestone.budget.spent)}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Remaining</p>
                      <p className="text-lg font-semibold text-green-600">
                        {formatCurrency(selectedMilestone.budget.remaining)}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Budget Utilization</span>
                      <span>
                        {((selectedMilestone.budget.spent / selectedMilestone.budget.allocated) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress 
                      value={(selectedMilestone.budget.spent / selectedMilestone.budget.allocated) * 100} 
                      className="h-2" 
                    />
                  </div>
                  
                  <div className="pt-4">
                    <Label>Budget Notes</Label>
                    <p className="text-sm text-gray-600 mt-1">
                      Budget tracking is updated automatically based on approved expenditures and milestone progress.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}