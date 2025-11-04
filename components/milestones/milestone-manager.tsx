"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash2, CalendarIcon, Clock, CheckCircle, XCircle, AlertCircle, FileText } from "lucide-react"
import type { Milestone, MilestoneStatus } from "@/lib/milestone-types"

interface MilestoneManagerProps {
  projectId: string
  milestones: Milestone[]
  onCreateMilestone: (milestone: Omit<Milestone, "id" | "createdAt" | "updatedAt">) => void
  onUpdateMilestone: (id: string, updates: Partial<Milestone>) => void
  onDeleteMilestone: (id: string) => void
  isAdmin?: boolean
}

export function MilestoneManager({
  projectId,
  milestones,
  onCreateMilestone,
  onUpdateMilestone,
  onDeleteMilestone,
  isAdmin = false,
}: MilestoneManagerProps) {
  const [isCreating, setIsCreating] = useState(false)
  const [editingMilestone, setEditingMilestone] = useState<string | null>(null)
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null)
  const [activeTab, setActiveTab] = useState("list")

  const [newMilestone, setNewMilestone] = useState({
    title: "",
    description: "",
    plannedDate: "",
    dueDate: "",
    priority: "medium" as const,
    assignedTo: [] as string[],
    budget: { allocated: 0, spent: 0, remaining: 0 },
  })

  const getStatusIcon = (status: MilestoneStatus) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-primary" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-destructive" />
      case "under_review":
        return <Clock className="h-4 w-4 text-secondary" />
      case "changes_requested":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadgeVariant = (status: MilestoneStatus) => {
    switch (status) {
      case "completed":
      case "approved":
        return "default"
      case "under_review":
        return "secondary"
      case "rejected":
        return "destructive"
      case "changes_requested":
        return "outline"
      default:
        return "outline"
    }
  }

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive"
      case "high":
        return "secondary"
      case "medium":
        return "outline"
      default:
        return "outline"
    }
  }

  const handleCreateMilestone = () => {
    const milestone = {
      projectId,
      status: "draft" as MilestoneStatus,
      progress: 0,
      dependencies: [],
      evidence: [],
      approvals: [],
      createdBy: "current-user", // In real app, get from auth context
      ...newMilestone,
      budget: {
        ...newMilestone.budget,
        remaining: newMilestone.budget.allocated - newMilestone.budget.spent,
      },
    }

    onCreateMilestone(milestone)
    setNewMilestone({
      title: "",
      description: "",
      plannedDate: "",
      dueDate: "",
      priority: "medium",
      assignedTo: [],
      budget: { allocated: 0, spent: 0, remaining: 0 },
    })
    setIsCreating(false)
  }

  const calculateOverallProgress = () => {
    if (milestones.length === 0) return 0
    const totalProgress = milestones.reduce((sum, milestone) => sum + milestone.progress, 0)
    return Math.round(totalProgress / milestones.length)
  }

  const getUpcomingMilestones = () => {
    const now = new Date()
    return milestones
      .filter((milestone) => {
        const dueDate = new Date(milestone.dueDate)
        return dueDate > now && milestone.status !== "completed"
      })
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">Project Milestones</h2>
          <p className="text-muted-foreground text-pretty">Track progress and manage project milestones</p>
        </div>
        <Button onClick={() => setIsCreating(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Milestone
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Milestones</p>
                <p className="text-2xl font-bold">{milestones.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-primary">
                  {milestones.filter((m) => m.status === "completed").length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Review</p>
                <p className="text-2xl font-bold text-secondary">
                  {milestones.filter((m) => m.status === "under_review").length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold text-primary">{calculateOverallProgress()}%</p>
              </div>
              <div className="w-8 h-8 flex items-center justify-center">
                <Progress value={calculateOverallProgress()} className="w-8 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="list">Milestone List</TabsTrigger>
          <TabsTrigger value="timeline">Timeline View</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="approvals">Approvals</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {/* Create Milestone Form */}
          {isCreating && (
            <Card>
              <CardHeader>
                <CardTitle>Create New Milestone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      value={newMilestone.title}
                      onChange={(e) => setNewMilestone({ ...newMilestone, title: e.target.value })}
                      placeholder="Milestone title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select
                      value={newMilestone.priority}
                      onValueChange={(value: any) => setNewMilestone({ ...newMilestone, priority: value })}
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
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={newMilestone.description}
                    onChange={(e) => setNewMilestone({ ...newMilestone, description: e.target.value })}
                    placeholder="Milestone description"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Planned Date</Label>
                    <Input
                      type="date"
                      value={newMilestone.plannedDate}
                      onChange={(e) => setNewMilestone({ ...newMilestone, plannedDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Input
                      type="date"
                      value={newMilestone.dueDate}
                      onChange={(e) => setNewMilestone({ ...newMilestone, dueDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Budget Allocation ($)</Label>
                  <Input
                    type="number"
                    value={newMilestone.budget.allocated}
                    onChange={(e) =>
                      setNewMilestone({
                        ...newMilestone,
                        budget: { ...newMilestone.budget, allocated: Number(e.target.value) },
                      })
                    }
                    placeholder="0"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleCreateMilestone}>Create Milestone</Button>
                  <Button variant="outline" onClick={() => setIsCreating(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Milestones Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {milestones.map((milestone) => (
                    <TableRow key={milestone.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{milestone.title}</p>
                          <p className="text-sm text-muted-foreground truncate max-w-xs">{milestone.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(milestone.status)}
                          <Badge variant={getStatusBadgeVariant(milestone.status)}>
                            {milestone.status.replace("_", " ")}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityBadgeVariant(milestone.priority)}>{milestone.priority}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={milestone.progress} className="w-16 h-2" />
                          <span className="text-sm">{milestone.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm">
                          <CalendarIcon className="h-3 w-3" />
                          {new Date(milestone.dueDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p className="font-medium">${milestone.budget.allocated.toLocaleString()}</p>
                          <p className="text-muted-foreground">${milestone.budget.spent.toLocaleString()} spent</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedMilestone(milestone)}>
                            <Edit className="h-3 w-3" />
                          </Button>
                          {isAdmin && (
                            <Button variant="ghost" size="sm" onClick={() => onDeleteMilestone(milestone.id)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Milestone Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {milestones
                  .sort((a, b) => new Date(a.plannedDate).getTime() - new Date(b.plannedDate).getTime())
                  .map((milestone, index) => (
                    <div key={milestone.id} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-4 h-4 rounded-full border-2 ${
                            milestone.status === "completed"
                              ? "bg-primary border-primary"
                              : "bg-background border-muted-foreground"
                          }`}
                        />
                        {index < milestones.length - 1 && <div className="w-0.5 h-16 bg-muted-foreground/20 mt-2" />}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{milestone.title}</h4>
                            <p className="text-sm text-muted-foreground">{milestone.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              {new Date(milestone.plannedDate).toLocaleDateString()}
                            </p>
                            <Badge variant={getStatusBadgeVariant(milestone.status)} className="text-xs">
                              {milestone.status.replace("_", " ")}
                            </Badge>
                          </div>
                        </div>
                        <div className="mt-2">
                          <Progress value={milestone.progress} className="w-full h-2" />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {getUpcomingMilestones().map((milestone) => (
                <div key={milestone.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(milestone.status)}
                    <div>
                      <p className="font-medium">{milestone.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {new Date(milestone.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getPriorityBadgeVariant(milestone.priority)}>{milestone.priority}</Badge>
                    <Progress value={milestone.progress} className="w-20 h-2" />
                    <span className="text-sm">{milestone.progress}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Milestone Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {milestones
                  .filter((m) => m.status === "under_review" || m.approvals.length > 0)
                  .map((milestone) => (
                    <div key={milestone.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{milestone.title}</h4>
                        <Badge variant={getStatusBadgeVariant(milestone.status)}>
                          {milestone.status.replace("_", " ")}
                        </Badge>
                      </div>
                      {milestone.approvals.length > 0 ? (
                        <div className="space-y-2">
                          {milestone.approvals.map((approval) => (
                            <div key={approval.id} className="flex items-center justify-between text-sm">
                              <div>
                                <span className="font-medium">{approval.reviewerName}</span>
                                <span className="text-muted-foreground"> ({approval.reviewerRole})</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant={
                                    approval.action === "approve"
                                      ? "default"
                                      : approval.action === "reject"
                                        ? "destructive"
                                        : "outline"
                                  }
                                >
                                  {approval.action.replace("_", " ")}
                                </Badge>
                                <span className="text-muted-foreground">
                                  {new Date(approval.reviewedAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">Pending approval</p>
                      )}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
