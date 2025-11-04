"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { phase4SampleData } from "@/lib/phase4-sample-data"
import { useAuth } from "@/contexts/auth-context"
import { canAccess } from "@/lib/permissions"
import { 
  AlertTriangle,
  AlertCircle,
  Clock,
  CheckCircle,
  Calendar,
  DollarSign,
  Filter,
  Plus,
  Eye,
  Save,
  Send
} from "lucide-react"

interface ProjectEventsProps {
  projectId: string
}

export function ProjectEvents({ projectId }: ProjectEventsProps) {
  const { user } = useAuth()
  const [filter, setFilter] = useState({
    category: "all",
    severity: "all",
    status: "all"
  })
  const [showCreateForm, setShowCreateForm] = useState(false)

  // Filter events for this specific project
  const projectEvents = phase4SampleData.events.filter(event => 
    event.projectId === projectId
  )

  const eventCategories = [
    { value: "vacancy", label: "Vacancy", icon: "🏢", color: "orange" },
    { value: "repair", label: "Repair", icon: "🔧", color: "yellow" },
    { value: "insurance", label: "Insurance", icon: "🛡️", color: "blue" },
    { value: "refinancing", label: "Refinancing", icon: "🏦", color: "green" },
    { value: "sale", label: "Sale", icon: "💰", color: "purple" },
    { value: "general", label: "General", icon: "📢", color: "gray" }
  ]

  const severityLevels = [
    { value: "low", label: "Low", icon: CheckCircle, color: "green" },
    { value: "medium", label: "Medium", icon: Clock, color: "yellow" },
    { value: "high", label: "High", icon: AlertCircle, color: "orange" },
    { value: "critical", label: "Critical", icon: AlertTriangle, color: "red" }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-green-100 text-green-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "critical": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved": return "bg-green-100 text-green-800"
      case "ongoing": return "bg-blue-100 text-blue-800"
      case "monitoring": return "bg-yellow-100 text-yellow-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const filteredEvents = projectEvents.filter(event => {
    if (filter.category !== "all" && event.category !== filter.category) return false
    if (filter.severity !== "all" && event.severity !== filter.severity) return false
    if (filter.status !== "all" && event.status !== filter.status) return false
    return true
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const totalFinancialImpact = projectEvents.reduce((sum, event) => sum + event.impact.financial_impact, 0)
  const ongoingEvents = projectEvents.filter(e => e.status === 'ongoing').length

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">Project Events</h2>
          <p className="text-muted-foreground">Track major events and incidents for this project</p>
        </div>
        {canAccess.events.create(user?.role || "investor") && (
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectEvents.length}</div>
            <div className="text-sm text-muted-foreground">All time</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Ongoing Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{ongoingEvents}</div>
            <div className="text-sm text-muted-foreground">Requiring attention</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Financial Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalFinancialImpact >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {totalFinancialImpact >= 0 ? 
                formatCurrency(totalFinancialImpact) :
                '-' + formatCurrency(Math.abs(totalFinancialImpact))
              }
            </div>
            <div className="text-sm text-muted-foreground">Net impact</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {projectEvents.length > 0 ? 
                Math.round((projectEvents.filter(e => e.status === 'resolved').length / projectEvents.length) * 100) : 0
              }%
            </div>
            <div className="text-sm text-muted-foreground">Events resolved</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={filter.category} onValueChange={(value) => setFilter(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {eventCategories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.icon} {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Severity</Label>
              <Select value={filter.severity} onValueChange={(value) => setFilter(prev => ({ ...prev, severity: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  {severityLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={filter.status} onValueChange={(value) => setFilter(prev => ({ ...prev, status: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="monitoring">Monitoring</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Events List */}
      {filteredEvents.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <div className="text-muted-foreground">
              {projectEvents.length === 0 ? 
                "No events recorded for this project yet." :
                "No events match the current filters."
              }
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <Card key={event.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {event.severity === 'critical' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {event.severity === 'high' && <AlertCircle className="h-5 w-5 text-orange-500" />}
                      {event.severity === 'medium' && <Clock className="h-5 w-5 text-yellow-500" />}
                      {event.severity === 'low' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {event.title}
                    </CardTitle>
                    <CardDescription>
                      <Badge className={getSeverityColor(event.severity)}>
                        {event.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="ml-2 capitalize">
                        {event.category}
                      </Badge>
                      <span className="ml-2">
                        {formatDate(event.publishedAt)}
                      </span>
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(event.status)}>
                    {event.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {event.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <div className="font-semibold text-lg">
                      {event.impact.financial_impact >= 0 ? 
                        formatCurrency(event.impact.financial_impact) :
                        '-' + formatCurrency(Math.abs(event.impact.financial_impact))
                      }
                    </div>
                    <div className="text-sm text-muted-foreground">Financial Impact</div>
                  </div>
                  {event.impact.occupancy_impact && (
                    <div>
                      <div className="font-semibold text-lg">
                        {event.impact.occupancy_impact > 0 ? '+' : ''}{event.impact.occupancy_impact}%
                      </div>
                      <div className="text-sm text-muted-foreground">Occupancy Impact</div>
                    </div>
                  )}
                  {event.impact.timeline_impact_days && (
                    <div>
                      <div className="font-semibold text-lg">
                        {event.impact.timeline_impact_days} days
                      </div>
                      <div className="text-sm text-muted-foreground">Timeline Impact</div>
                    </div>
                  )}
                </div>

                {event.details.eta_completion && (
                  <div className="mt-4 p-3 bg-blue-50 rounded">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">Expected Resolution:</span>
                      <span>{formatDate(event.details.eta_completion)}</span>
                    </div>
                    {event.details.contractor && (
                      <div className="text-sm text-muted-foreground mt-1">
                        Contractor: {event.details.contractor}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm text-muted-foreground">
                    Created by {event.createdBy} • {formatDate(event.publishedAt)}
                  </div>
                  <div className="flex gap-2">
                    {canAccess.events.edit(user?.role || "investor") && (
                      <>
                        <Button variant="ghost" size="sm">Update Status</Button>
                        <Button variant="ghost" size="sm">Add Comment</Button>
                      </>
                    )}
                    <Button variant="ghost" size="sm">View Details</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}