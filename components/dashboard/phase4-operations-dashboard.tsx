"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { phase4SampleData } from "@/lib/phase4-sample-data"
import { InvestorMeetings } from "@/components/meetings/investor-meetings"
import { InvestorNotifications } from "@/components/notifications/investor-notifications"
import { InvestorProjectUpdatesViewer } from "@/components/updates/investor-project-updates-viewer"
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign,
  BarChart3,
  FileText,
  MessageSquare,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Building,
  Users,
  Target,
  Activity,
  Bell
} from "lucide-react"

export function Phase4OperationsDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("3months")
  const { dashboard, updates, statements, events, messages } = phase4SampleData

  const getStatusColor = (status: string) => {
    switch (status) {
      case "green": return "bg-green-100 text-green-800"
      case "amber": return "bg-amber-100 text-amber-800"
      case "red": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-blue-100 text-blue-800"
      case "medium": return "bg-yellow-100 text-yellow-800"
      case "high": return "bg-orange-100 text-orange-800"
      case "critical": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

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

  return (
    <div className="space-y-6">
      {/* Header */}
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">
              Investor Dashboard
            </h1>
            <p className="text-muted-foreground">
              Project monitoring, notifications, and investor communications
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="relative">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                3
              </Badge>
            </Button>
            <Button variant="outline" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Request Meeting
            </Button>
          </div>
        </header>      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio NOI</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(dashboard.project_summary.total_noi_current)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +11.0%
              </span>
              vs projected {formatCurrency(dashboard.project_summary.total_noi_projected)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Occupancy</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dashboard.project_summary.average_occupancy}%
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +2.5%
              </span>
              from last quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projects On Track</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dashboard.project_summary.projects_on_track}/{dashboard.project_summary.total_projects}
            </div>
            <p className="text-xs text-muted-foreground">
              {dashboard.project_summary.projects_at_risk} projects need attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg DSCR</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dashboard.project_summary.average_dscr}x
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="inline-flex items-center text-green-600">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +5.1%
              </span>
              vs projected 1.31x
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="notifications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="updates">Recent Updates</TabsTrigger>
          <TabsTrigger value="financial">Financial Statements</TabsTrigger>
          <TabsTrigger value="events">Major Events</TabsTrigger>
          <TabsTrigger value="communications">Communications</TabsTrigger>
          <TabsTrigger value="meetings">My Meetings</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <InvestorNotifications />
        </TabsContent>

        {/* Recent Updates Tab */}
        <TabsContent value="updates">
          <InvestorProjectUpdatesViewer />
        </TabsContent>

        {/* Financial Statements Tab */}
        <TabsContent value="financial" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Financial Statements</h3>
            <Button variant="outline" size="sm">Upload Statement</Button>
          </div>

          <div className="grid gap-4">
            {statements.map((statement) => (
              <Card key={statement.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{statement.period} Financial Statement</CardTitle>
                      <CardDescription>
                        {statement.type === 'quarterly' ? 'Quarterly' : 'Monthly'} • 
                        Published {formatDate(statement.publishedAt!)}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Published</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div>
                      <div className="text-2xl font-bold">{formatCurrency(statement.totals.noi)}</div>
                      <div className="text-sm text-muted-foreground">Net Operating Income</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{statement.kpis.occupancy_percent}%</div>
                      <div className="text-sm text-muted-foreground">Occupancy Rate</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{statement.totals.dscr}x</div>
                      <div className="text-sm text-muted-foreground">DSCR</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{statement.kpis.rent_collected_percent}%</div>
                      <div className="text-sm text-muted-foreground">Collection Rate</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">Variance Analysis</h4>
                    <div className="grid gap-2">
                      {Object.entries(statement.variance).map(([key, variance]) => (
                        <div key={key} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${
                              variance.status === 'green' ? 'bg-green-500' :
                              variance.status === 'amber' ? 'bg-amber-500' : 'bg-red-500'
                            }`} />
                            <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <span>
                              {typeof variance.projected === 'number' && variance.projected > 1000 
                                ? formatCurrency(variance.projected)
                                : variance.projected + (key.includes('percent') ? '%' : '')}
                            </span>
                            <span>→</span>
                            <span className="font-semibold">
                              {typeof variance.actual === 'number' && variance.actual > 1000
                                ? formatCurrency(variance.actual)
                                : variance.actual + (key.includes('percent') ? '%' : '')}
                            </span>
                            <Badge className={variance.variance_percent >= 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {variance.variance_percent >= 0 ? '+' : ''}{variance.variance_percent.toFixed(1)}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                      {statement.attachments.map((attachment) => (
                        <Badge key={attachment.id} variant="secondary">
                          📄 {attachment.title}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="ghost" size="sm">
                      View Full Statement
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Major Events Tab */}
        <TabsContent value="events" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Major Events & Alerts</h3>
            <Button variant="outline" size="sm">Create Event</Button>
          </div>

          <div className="grid gap-4">
            {events.map((event) => (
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
                    <Badge className={
                      event.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      event.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }>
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
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Communications Tab */}
        <TabsContent value="communications" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Communications & Meetings</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                My Meetings
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </div>
          </div>

          {/* Scheduled Meetings Section */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Meetings
                </CardTitle>
                <Button variant="outline" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {/* Sample scheduled meetings */}
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex-1">
                    <div className="font-semibold">Hardy Street Q4 Performance Review</div>
                    <div className="text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Tomorrow, 2:00 PM - 3:00 PM
                      </span>
                      <span className="mx-2">•</span>
                      <span>Video Conference</span>
                    </div>
                    <div className="text-sm text-blue-600 mt-1">
                      🔗 https://zoom.us/j/123456789 • Password: Hardy123
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Join Meeting
                    </Button>
                    <Button size="sm">
                      Add to Calendar
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <div className="flex-1">
                    <div className="font-semibold">Monthly Investor Update Discussion</div>
                    <div className="text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Dec 28, 2024, 10:00 AM - 11:00 PM
                      </span>
                      <span className="mx-2">•</span>
                      <span>Phone Conference</span>
                    </div>
                    <div className="text-sm text-green-600 mt-1">
                      📞 +61 2 8015 6011 • Conference ID: 847293
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Call In
                    </Button>
                    <Button size="sm">
                      Add to Calendar
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                  <div className="flex-1">
                    <div className="font-semibold">Hardy Street Site Visit</div>
                    <div className="text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Jan 15, 2025, 9:00 AM - 11:00 AM
                      </span>
                      <span className="mx-2">•</span>
                      <span>Site Visit</span>
                    </div>
                    <div className="text-sm text-orange-600 mt-1">
                      📍 25 Hardy St, South Yarra, VIC • Meet at main entrance
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Get Directions
                    </Button>
                    <Button size="sm">
                      Add to Calendar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboard.communication_summary.total_messages}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Unread</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">{dashboard.communication_summary.unread_messages}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Active Threads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboard.communication_summary.active_threads}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboard.communication_summary.avg_response_time_hours}h</div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {messages.map((message) => (
              <Card key={message.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base">{message.authorName}</CardTitle>
                      <CardDescription>
                        <Badge variant="outline" className="mr-2 capitalize">
                          {message.authorRole}
                        </Badge>
                        {formatDate(message.createdAt)}
                        {message.pinned && (
                          <Badge className="ml-2 bg-yellow-100 text-yellow-800">Pinned</Badge>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {message.helpful_count} helpful
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-4">{message.body}</p>
                  
                  {message.replies.length > 0 && (
                    <div className="border-l-2 border-gray-200 pl-4 space-y-3">
                      {message.replies.map((reply) => (
                        <div key={reply.id} className="bg-gray-50 p-3 rounded">
                          <div className="flex justify-between items-start mb-2">
                            <div className="font-medium text-sm">{reply.authorName}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-2">
                              {formatDate(reply.createdAt)}
                              {reply.pinned && <Badge className="text-xs bg-yellow-100 text-yellow-800">Pinned</Badge>}
                            </div>
                          </div>
                          <p className="text-sm">{reply.body}</p>
                          {reply.helpful_count > 0 && (
                            <div className="text-xs text-muted-foreground mt-2">
                              {reply.helpful_count} people found this helpful
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center mt-4">
                    <Button variant="ghost" size="sm">Reply</Button>
                    <Button variant="ghost" size="sm">Mark Helpful</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings">
          <InvestorMeetings />
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Compliance & Reporting</h3>
            <Button variant="outline" size="sm">
              <Activity className="h-4 w-4 mr-2" />
              Run Compliance Check
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Statements Due</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">
                  {dashboard.compliance_status.statements_due}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Overdue Statements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {dashboard.compliance_status.statements_overdue}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Updates Overdue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {dashboard.compliance_status.updates_overdue}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Events Pending</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {dashboard.compliance_status.events_pending_resolution}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Last Compliance Check</CardTitle>
              <CardDescription>
                {formatDate(dashboard.compliance_status.last_compliance_check)}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>All financial statements current</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-amber-500" />
                    <span>1 project update overdue (Brisbane Resort)</span>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800">Action Required</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-500" />
                    <span>3 major events pending resolution</span>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Monitoring</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}