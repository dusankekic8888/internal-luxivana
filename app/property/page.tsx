"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import {
  Building2,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  FileText,
  TrendingUp,
  Plus,
  Eye,
  Edit,
  MessageSquare,
  Settings,
  Wrench,
  MapPin,
  BarChart3,
  Target,
  Activity,
  Bell,
  Camera,
  Upload,
  Download,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Mock data for property operations
const mockPropertyData = {
  activeProjects: [
    {
      id: "proj-001",
      name: "Melbourne CBD Development",
      status: "Active",
      progress: 42,
      budget: 5200000,
      spent: 2184000,
      milestones: { completed: 2, total: 6 },
      nextMilestone: "External Envelope & Roofing",
      nextDeadline: "2024-12-01",
      riskLevel: "Low",
      teamMembers: 8
    },
    {
      id: "proj-004",
      name: "25 Hardy St Duplex",
      status: "Active",
      progress: 68,
      budget: 2950000,
      spent: 2006000,
      milestones: { completed: 4, total: 6 },
      nextMilestone: "Interior Fit-out & Finishes",
      nextDeadline: "2024-09-01",
      riskLevel: "Medium",
      teamMembers: 12,
      issues: 1 // Plumbing emergency
    }
  ],
  
  recentEvents: [
    {
      id: "evt-001",
      title: "25 Hardy St Duplex - Plumbing Emergency Unit A",
      type: "Emergency",
      severity: "Medium",
      status: "ongoing",
      project: "25 Hardy St Duplex",
      created: "2024-10-08",
      cost: 12500,
      timeline: "3 days",
      contractor: "Elite Plumbing Solutions",
      description: "Major plumbing leak discovered in Unit A bathroom during routine inspection."
    },
    {
      id: "evt-002", 
      title: "25 Hardy St Duplex - Garden Landscaping Completion",
      type: "Milestone",
      severity: "Low",
      status: "resolved",
      project: "25 Hardy St Duplex",
      created: "2024-10-05",
      cost: 8500,
      timeline: "-2 days",
      contractor: "Melbourne Garden Masters",
      description: "Front garden landscaping project completed ahead of schedule."
    },
    {
      id: "evt-003",
      title: "Melbourne CBD - Foundation Inspection",
      type: "Routine",
      severity: "Low", 
      status: "scheduled",
      project: "Melbourne CBD Development",
      created: "2024-10-07",
      cost: 2500,
      timeline: "1 day",
      contractor: "City Building Inspections",
      description: "Scheduled foundation and structural integrity inspection."
    }
  ],

  upcomingTasks: [
    {
      id: "task-001",
      title: "Submit Monthly Progress Report",
      project: "Melbourne CBD Development", 
      dueDate: "2024-10-15",
      priority: "High",
      type: "Reporting",
      status: "pending"
    },
    {
      id: "task-002",
      title: "Approve Final Landscaping Invoice",
      project: "25 Hardy St Duplex",
      dueDate: "2024-10-12",
      priority: "Medium", 
      type: "Financial",
      status: "pending"
    },
    {
      id: "task-003",
      title: "Schedule Interior Fit-out Contractor Meeting",
      project: "25 Hardy St Duplex",
      dueDate: "2024-10-20",
      priority: "Medium",
      type: "Coordination",
      status: "pending"
    },
    {
      id: "task-004",
      title: "Review and Approve Change Order #003",
      project: "Melbourne CBD Development",
      dueDate: "2024-10-18",
      priority: "High",
      type: "Approval",
      status: "pending"
    }
  ],

  maintenanceSchedule: [
    {
      id: "maint-001",
      title: "HVAC System Quarterly Inspection",
      property: "25 Hardy St Duplex",
      scheduled: "2024-10-25",
      contractor: "Climate Control Specialists",
      cost: 850,
      status: "scheduled"
    },
    {
      id: "maint-002", 
      title: "Elevator Safety Inspection",
      property: "Melbourne CBD Development",
      scheduled: "2024-11-02",
      contractor: "Metro Elevator Services",
      cost: 1200,
      status: "scheduled"
    },
    {
      id: "maint-003",
      title: "Fire Safety System Test",
      property: "Melbourne CBD Development", 
      scheduled: "2024-10-30",
      contractor: "SafeGuard Fire Protection",
      cost: 650,
      status: "scheduled"
    }
  ]
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "ongoing": return "bg-orange-100 text-orange-700 border-orange-300"
    case "resolved": return "bg-green-100 text-green-700 border-green-300"
    case "scheduled": return "bg-blue-100 text-blue-700 border-blue-300"
    default: return "bg-gray-100 text-gray-700 border-gray-300"
  }
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "High": return "text-red-600"
    case "Medium": return "text-orange-600" 
    case "Low": return "text-green-600"
    default: return "text-gray-600"
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High": return "bg-red-100 text-red-700 border-red-300"
    case "Medium": return "bg-orange-100 text-orange-700 border-orange-300"
    case "Low": return "bg-green-100 text-green-700 border-green-300"
    default: return "bg-gray-100 text-gray-700 border-gray-300"
  }
}

export default function PropertyOperationsPage() {
  const { user, loading } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to access property operations.</p>
        </div>
      </div>
    )
  }

  // Only property managers and admins can access property management
  if (user.role !== "property_manager" && user.role !== "luxivana_admin") {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access property management.</p>
        </div>
      </div>
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Building2 className="w-8 h-8 text-emerald-600" />
              Property Operations
            </h1>
            <p className="text-gray-600 mt-2">
              Manage construction projects, track events, and oversee property operations
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Link href="/updates/create">
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Create Update
              </Button>
            </Link>
            <Link href="/events">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Projects</p>
                  <p className="text-2xl font-bold">{mockPropertyData.activeProjects.length}</p>
                  <p className="text-xs text-gray-400">
                    Avg {Math.round(mockPropertyData.activeProjects.reduce((sum, p) => sum + p.progress, 0) / mockPropertyData.activeProjects.length)}% complete
                  </p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Events</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {mockPropertyData.recentEvents.filter(e => e.status === "ongoing").length}
                  </p>
                  <p className="text-xs text-gray-400">Require attention</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pending Tasks</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {mockPropertyData.upcomingTasks.filter(t => t.status === "pending").length}
                  </p>
                  <p className="text-xs text-gray-400">This week</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Budget</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(mockPropertyData.activeProjects.reduce((sum, p) => sum + p.budget, 0))}
                  </p>
                  <p className="text-xs text-gray-400">
                    {Math.round((mockPropertyData.activeProjects.reduce((sum, p) => sum + p.spent, 0) / mockPropertyData.activeProjects.reduce((sum, p) => sum + p.budget, 0)) * 100)}% utilized
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Active Projects Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Active Projects
                  </CardTitle>
                  <CardDescription>Current construction projects requiring oversight</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockPropertyData.activeProjects.map((project) => (
                    <div key={project.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{project.name}</h4>
                          {project.issues && (
                            <Badge variant="destructive" className="text-xs">
                              {project.issues} issue{project.issues > 1 ? 's' : ''}
                            </Badge>
                          )}
                        </div>
                        <Badge className={cn("text-xs", getStatusColor(project.status.toLowerCase()))}>
                          {project.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                        <div>
                          <p className="text-gray-500">Budget Utilization</p>
                          <p className="font-medium">
                            {Math.round((project.spent / project.budget) * 100)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Milestones</p>
                          <p className="font-medium">
                            {project.milestones.completed}/{project.milestones.total}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t">
                        <div className="text-xs text-gray-500">
                          Next: {project.nextMilestone}
                        </div>
                        <Link href={`/projects/${project.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Recent Events
                  </CardTitle>
                  <CardDescription>Latest incidents and milestones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockPropertyData.recentEvents.slice(0, 3).map((event) => (
                    <div key={event.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-sm">{event.title}</h4>
                          <p className="text-xs text-gray-500">{event.project}</p>
                        </div>
                        <Badge className={cn("text-xs", getStatusColor(event.status))}>
                          {event.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-2 text-xs">
                        <div>
                          <span className="text-gray-500">Cost Impact:</span>
                          <span className="font-medium ml-1">{formatCurrency(event.cost)}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Timeline:</span>
                          <span className="font-medium ml-1">{event.timeline}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t">
                        <span className="text-xs text-gray-500">
                          {formatDate(event.created)}
                        </span>
                        <Link href="/events">
                          <Button variant="ghost" size="sm" className="text-xs">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-2">
                    <Link href="/events">
                      <Button variant="outline" className="w-full">
                        View All Events
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Upcoming Tasks
                </CardTitle>
                <CardDescription>Priority tasks requiring your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockPropertyData.upcomingTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{task.title}</h4>
                          <Badge className={cn("text-xs", getPriorityColor(task.priority))}>
                            {task.priority}
                          </Badge>
                        </div>
                        <div className="text-sm text-gray-500">
                          {task.project} • Due {formatDate(task.dueDate)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button size="sm">
                          Complete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Management</CardTitle>
                <CardDescription>Detailed view of all active construction projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Detailed Project View</h3>
                  <p className="text-gray-500 mb-4">
                    Access comprehensive project details, milestones, and team coordination tools.
                  </p>
                  <Link href="/projects">
                    <Button>
                      <Eye className="w-4 h-4 mr-2" />
                      View All Projects
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Management</CardTitle>
                <CardDescription>Track incidents, emergencies, and property events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Comprehensive Event Tracking</h3>
                  <p className="text-gray-500 mb-4">
                    Monitor and manage all property-related incidents, maintenance, and milestone events.
                  </p>
                  <Link href="/events">
                    <Button>
                      <Eye className="w-4 h-4 mr-2" />
                      View Event Management
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Task Management</CardTitle>
                <CardDescription>Track and manage operational tasks and deliverables</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockPropertyData.upcomingTasks.map((task) => (
                  <Card key={task.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{task.title}</h4>
                            <Badge className={cn("text-xs", getPriorityColor(task.priority))}>
                              {task.priority} Priority
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {task.type}
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 mb-2">
                            <strong>Project:</strong> {task.project}
                          </div>
                          <div className="text-sm text-gray-500">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            Due: {formatDate(task.dueDate)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Complete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Maintenance Tab */}
          <TabsContent value="maintenance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="w-5 h-5" />
                  Maintenance Schedule
                </CardTitle>
                <CardDescription>Scheduled maintenance and inspections</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockPropertyData.maintenanceSchedule.map((maintenance) => (
                  <Card key={maintenance.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{maintenance.title}</h4>
                          <div className="text-sm text-gray-600 mb-2">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            {maintenance.property}
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Scheduled:</span>
                              <span className="font-medium ml-1">{formatDate(maintenance.scheduled)}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Cost:</span>
                              <span className="font-medium ml-1">{formatCurrency(maintenance.cost)}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500 mt-2">
                            <strong>Contractor:</strong> {maintenance.contractor}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={cn("text-xs", getStatusColor(maintenance.status))}>
                            {maintenance.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Calendar className="w-3 h-3 mr-1" />
                            Reschedule
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="mt-8 bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-emerald-900 mb-1">Property Manager Hub</h3>
                <p className="text-emerald-700 text-sm">
                  Centralized control for all property operations, from project oversight to event management.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/approvals">
                  <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approvals
                  </Button>
                </Link>
                <Link href="/updates/create">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <FileText className="w-4 h-4 mr-2" />
                    Create Update
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
