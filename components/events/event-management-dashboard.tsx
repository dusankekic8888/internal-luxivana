"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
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
  Building,
  Users,
  FileText,
  Send,
  Save,
  Eye,
  Filter,
  Search,
  Plus
} from "lucide-react"

export function EventManagementDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("events")
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [eventForm, setEventForm] = useState({
    category: "",
    severity: "",
    title: "",
    description: "",
    affected_units: "",
    estimated_cost: "",
    contractor: "",
    eta_completion: "",
    financial_impact: "",
    timeline_impact_days: ""
  })
  const [filter, setFilter] = useState({
    category: "all",
    severity: "all",
    status: "all"
  })

  const { events } = phase4SampleData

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

  const filteredEvents = events.filter(event => {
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

  const handleSubmit = (action: 'draft' | 'review' | 'publish') => {
    console.log("Submitting event:", { eventForm, action })
    // API call would go here
    setShowCreateForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Event Management</h1>
          <p className="text-muted-foreground">
            Track and manage major property events and incidents
          </p>
        </div>
        {canAccess.events.create(user?.role || "investor") && (
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        )}
      </div>

      {showCreateForm ? (
        <Card>
          <CardHeader>
            <CardTitle>Create New Event</CardTitle>
            <CardDescription>
              Report a new major event or incident
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="space-y-6">
              <TabsList>
                <TabsTrigger value="basic">Basic Details</TabsTrigger>
                <TabsTrigger value="impact">Impact Assessment</TabsTrigger>
                <TabsTrigger value="review">Review</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={eventForm.category} onValueChange={(value) => setEventForm(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {eventCategories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            <span className="flex items-center gap-2">
                              <span>{cat.icon}</span>
                              {cat.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="severity">Severity</Label>
                    <Select value={eventForm.severity} onValueChange={(value) => setEventForm(prev => ({ ...prev, severity: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        {severityLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <span className="flex items-center gap-2">
                              <level.icon className="h-4 w-4" />
                              {level.label}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input
                    id="title"
                    placeholder="Brief descriptive title of the event"
                    value={eventForm.title}
                    onChange={(e) => setEventForm(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Detailed description of the event, including what happened, when, and current status..."
                    className="min-h-[100px]"
                    value={eventForm.description}
                    onChange={(e) => setEventForm(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contractor">Contractor/Vendor</Label>
                    <Input
                      id="contractor"
                      placeholder="Company handling the issue"
                      value={eventForm.contractor}
                      onChange={(e) => setEventForm(prev => ({ ...prev, contractor: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eta">Expected Resolution</Label>
                    <Input
                      id="eta"
                      type="date"
                      value={eventForm.eta_completion}
                      onChange={(e) => setEventForm(prev => ({ ...prev, eta_completion: e.target.value }))}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="impact" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="financial-impact">Financial Impact (AUD)</Label>
                    <Input
                      id="financial-impact"
                      type="number"
                      placeholder="0"
                      value={eventForm.financial_impact}
                      onChange={(e) => setEventForm(prev => ({ ...prev, financial_impact: e.target.value }))}
                    />
                    <div className="text-sm text-muted-foreground">
                      Use negative numbers for savings/income
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeline-impact">Timeline Impact (Days)</Label>
                    <Input
                      id="timeline-impact"
                      type="number"
                      placeholder="0"
                      value={eventForm.timeline_impact_days}
                      onChange={(e) => setEventForm(prev => ({ ...prev, timeline_impact_days: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="affected-units">Affected Units/Areas</Label>
                  <Input
                    id="affected-units"
                    placeholder="e.g., Units 14-20, Lobby, Parking Level B1"
                    value={eventForm.affected_units}
                    onChange={(e) => setEventForm(prev => ({ ...prev, affected_units: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimated-cost">Estimated Cost (AUD)</Label>
                  <Input
                    id="estimated-cost"
                    type="number"
                    placeholder="0"
                    value={eventForm.estimated_cost}
                    onChange={(e) => setEventForm(prev => ({ ...prev, estimated_cost: e.target.value }))}
                  />
                </div>
              </TabsContent>

              <TabsContent value="review" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Event Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-semibold">{eventForm.title || "Untitled Event"}</h3>
                        <div className="flex gap-2 mt-2">
                          {eventForm.category && (
                            <Badge variant="outline" className="capitalize">
                              {eventForm.category}
                            </Badge>
                          )}
                          {eventForm.severity && (
                            <Badge className={getSeverityColor(eventForm.severity)}>
                              {eventForm.severity.toUpperCase()}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {eventForm.description && (
                      <div className="prose max-w-none">
                        <p className="whitespace-pre-wrap">{eventForm.description}</p>
                      </div>
                    )}

                    {(eventForm.financial_impact || eventForm.timeline_impact_days) && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                        {eventForm.financial_impact && (
                          <div>
                            <div className="text-2xl font-bold">
                              {formatCurrency(parseInt(eventForm.financial_impact))}
                            </div>
                            <div className="text-sm text-muted-foreground">Financial Impact</div>
                          </div>
                        )}
                        {eventForm.timeline_impact_days && (
                          <div>
                            <div className="text-2xl font-bold">
                              {eventForm.timeline_impact_days} days
                            </div>
                            <div className="text-sm text-muted-foreground">Timeline Impact</div>
                          </div>
                        )}
                        {eventForm.estimated_cost && (
                          <div>
                            <div className="text-2xl font-bold">
                              {formatCurrency(parseInt(eventForm.estimated_cost))}
                            </div>
                            <div className="text-sm text-muted-foreground">Estimated Cost</div>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => handleSubmit('draft')}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button variant="outline" onClick={() => handleSubmit('review')}>
                    <Eye className="h-4 w-4 mr-2" />
                    Submit for Review
                  </Button>
                  <Button onClick={() => handleSubmit('publish')}>
                    <Send className="h-4 w-4 mr-2" />
                    Publish Event
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="events">Active Events</TabsTrigger>
            <TabsTrigger value="analytics">Event Analytics</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="events" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

                  <div className="space-y-2">
                    <Label>&nbsp;</Label>
                    <Button variant="outline" className="w-full">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events List */}
            <div className="grid gap-4">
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
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{events.length}</div>
                  <div className="text-sm text-muted-foreground">This month</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Ongoing Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-600">
                    {events.filter(e => e.status === 'ongoing').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Requiring attention</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    {formatCurrency(events.reduce((sum, e) => sum + e.impact.financial_impact, 0))}
                  </div>
                  <div className="text-sm text-muted-foreground">Financial impact</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Avg Resolution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12 days</div>
                  <div className="text-sm text-muted-foreground">Average time</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Event Distribution by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {eventCategories.map((category) => {
                    const count = events.filter(e => e.category === category.value).length
                    const percentage = events.length > 0 ? (count / events.length) * 100 : 0
                    
                    return (
                      <div key={category.value} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span>{category.icon}</span>
                          <span className="font-medium">{category.label}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-8">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                  Configure how and when event notifications are sent
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Critical Events</div>
                      <div className="text-sm text-muted-foreground">
                        Immediate notification for critical severity events
                      </div>
                    </div>
                    <Checkbox defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">High Severity Events</div>
                      <div className="text-sm text-muted-foreground">
                        Notification within 1 hour for high severity events
                      </div>
                    </div>
                    <Checkbox defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Event Status Updates</div>
                      <div className="text-sm text-muted-foreground">
                        Notify when event status changes
                      </div>
                    </div>
                    <Checkbox defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Daily Digest</div>
                      <div className="text-sm text-muted-foreground">
                        Daily summary of all events and updates
                      </div>
                    </div>
                    <Checkbox />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Critical Event: Lift #2 Emergency Repair</div>
                      <div className="text-sm text-muted-foreground">
                        Melbourne CBD Development • 2 hours ago
                      </div>
                    </div>
                    <Badge className="bg-red-100 text-red-800">CRITICAL</Badge>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Event Resolved: Insurance Claim Processed</div>
                      <div className="text-sm text-muted-foreground">
                        Brisbane Resort • 1 day ago
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">RESOLVED</Badge>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded">
                    <Clock className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-medium">Event Update: Refinancing Terms Finalized</div>
                      <div className="text-sm text-muted-foreground">
                        Sydney Debt Fund • 3 days ago
                      </div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">UPDATE</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}