"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Wrench, AlertTriangle, Calendar, DollarSign, User, Camera } from "lucide-react"
import type { MaintenanceRequest } from "@/lib/property-types"

// Mock data for demonstration
const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: "maint-1",
    propertyId: "prop-1",
    unitNumber: "1508",
    requestType: "emergency",
    category: "plumbing",
    description: "Burst pipe in bathroom causing water damage to ceiling below",
    priority: "urgent",
    status: "in_progress",
    requestedBy: "tenant-1508",
    assignedTo: "plumber-team-1",
    estimatedCost: 2500,
    scheduledDate: new Date("2024-02-21"),
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "maint-2",
    propertyId: "prop-1",
    unitNumber: "0805",
    requestType: "routine",
    category: "cosmetic",
    description: "Repaint apartment after tenant move-out, minor wall repairs needed",
    priority: "medium",
    status: "assigned",
    requestedBy: "property-manager",
    assignedTo: "painting-contractor-1",
    estimatedCost: 1200,
    scheduledDate: new Date("2024-02-25"),
    createdAt: new Date("2024-02-18"),
  },
  {
    id: "maint-3",
    propertyId: "prop-1",
    requestType: "preventive",
    category: "hvac",
    description: "Quarterly HVAC system maintenance and filter replacement",
    priority: "low",
    status: "submitted",
    requestedBy: "property-manager",
    estimatedCost: 800,
    createdAt: new Date("2024-02-15"),
  },
]

export function MaintenanceManager() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockMaintenanceRequests)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newRequest, setNewRequest] = useState({
    unitNumber: "",
    requestType: "routine" as MaintenanceRequest["requestType"],
    category: "maintenance" as MaintenanceRequest["category"],
    description: "",
    priority: "medium" as MaintenanceRequest["priority"],
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "urgent":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in_progress":
        return "bg-blue-100 text-blue-800"
      case "assigned":
        return "bg-purple-100 text-purple-800"
      case "submitted":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateRequest = () => {
    const request: MaintenanceRequest = {
      id: `maint-${Date.now()}`,
      propertyId: "prop-1",
      unitNumber: newRequest.unitNumber,
      requestType: newRequest.requestType,
      category: newRequest.category,
      description: newRequest.description,
      priority: newRequest.priority,
      status: "submitted",
      requestedBy: "current-user",
      createdAt: new Date(),
    }

    setRequests([request, ...requests])
    setNewRequest({
      unitNumber: "",
      requestType: "routine",
      category: "maintenance",
      description: "",
      priority: "medium",
    })
    setIsCreateDialogOpen(false)
  }

  const updateRequestStatus = (requestId: string, newStatus: MaintenanceRequest["status"]) => {
    setRequests(
      requests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              status: newStatus,
              completedDate: newStatus === "completed" ? new Date() : undefined,
            }
          : req,
      ),
    )
  }

  const urgentRequests = requests.filter((req) => req.priority === "urgent" && req.status !== "completed")
  const totalEstimatedCosts = requests
    .filter((req) => req.status !== "completed" && req.estimatedCost)
    .reduce((sum, req) => sum + (req.estimatedCost || 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Maintenance Management</h1>
          <p className="text-muted-foreground">Track and manage property maintenance requests</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Wrench className="h-4 w-4 mr-2" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Maintenance Request</DialogTitle>
              <DialogDescription>Submit a new maintenance request for the property</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="unitNumber">Unit Number (Optional)</Label>
                <Input
                  id="unitNumber"
                  placeholder="e.g., 1205, G01, Common Area"
                  value={newRequest.unitNumber}
                  onChange={(e) => setNewRequest({ ...newRequest, unitNumber: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Request Type</Label>
                  <Select
                    value={newRequest.requestType}
                    onValueChange={(value: MaintenanceRequest["requestType"]) =>
                      setNewRequest({ ...newRequest, requestType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="preventive">Preventive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={newRequest.category}
                    onValueChange={(value: MaintenanceRequest["category"]) =>
                      setNewRequest({ ...newRequest, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="hvac">HVAC</SelectItem>
                      <SelectItem value="structural">Structural</SelectItem>
                      <SelectItem value="cosmetic">Cosmetic</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Priority</Label>
                <Select
                  value={newRequest.priority}
                  onValueChange={(value: MaintenanceRequest["priority"]) =>
                    setNewRequest({ ...newRequest, priority: value })
                  }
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
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the maintenance issue in detail..."
                  value={newRequest.description}
                  onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateRequest} disabled={!newRequest.description}>
                  Create Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{requests.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent Requests</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentRequests.length}</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {requests.filter((req) => req.status === "in_progress" || req.status === "assigned").length}
            </div>
            <p className="text-xs text-muted-foreground">Being worked on</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Costs</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalEstimatedCosts)}</div>
            <p className="text-xs text-muted-foreground">Pending requests</p>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance Requests List */}
      <Card>
        <CardHeader>
          <CardTitle>Maintenance Requests</CardTitle>
          <CardDescription>Manage and track all property maintenance activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="flex items-start justify-between p-4 border rounded-lg">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">
                      {request.unitNumber ? `Unit ${request.unitNumber}` : "Common Area"} - {request.category}
                    </h4>
                    <Badge className={getPriorityColor(request.priority)}>{request.priority}</Badge>
                    <Badge variant="outline">{request.requestType}</Badge>
                  </div>

                  <p className="text-sm text-muted-foreground text-pretty">{request.description}</p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>Created: {request.createdAt.toLocaleDateString()}</span>
                    </div>
                    {request.scheduledDate && (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Scheduled: {request.scheduledDate.toLocaleDateString()}</span>
                      </div>
                    )}
                    {request.estimatedCost && (
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        <span>Est: {formatCurrency(request.estimatedCost)}</span>
                      </div>
                    )}
                    {request.assignedTo && (
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>Assigned: {request.assignedTo}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <Badge className={getStatusColor(request.status)}>{request.status.replace("_", " ")}</Badge>

                  <div className="flex gap-1">
                    {request.status === "submitted" && (
                      <Button variant="outline" size="sm" onClick={() => updateRequestStatus(request.id, "assigned")}>
                        Assign
                      </Button>
                    )}
                    {request.status === "assigned" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateRequestStatus(request.id, "in_progress")}
                      >
                        Start Work
                      </Button>
                    )}
                    {request.status === "in_progress" && (
                      <Button variant="outline" size="sm" onClick={() => updateRequestStatus(request.id, "completed")}>
                        Complete
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Camera className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
