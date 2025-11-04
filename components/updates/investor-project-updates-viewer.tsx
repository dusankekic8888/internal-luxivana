"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  FileText, 
  Calendar, 
  Download, 
  ExternalLink, 
  Eye, 
  EyeOff,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Users,
  Target,
  AlertTriangle,
  Info,
  Star,
  StarOff,
  Share,
  Archive
} from "lucide-react"

// Interface for quarterly updates received by investors
interface ReceivedQuarterlyUpdate {
  id: string
  title: string
  quarter: string
  year: number
  projectName: string
  projectId: string
  body: string
  summary: string
  publishedAt: string
  createdBy: {
    name: string
    role: string
    email: string
  }
  status: 'published' | 'draft'
  readStatus: 'unread' | 'read' | 'starred'
  readAt?: string
  
  // Financial metrics
  financialMetrics?: {
    currentValue: number
    projectedValue: number
    budget: {
      allocated: number
      spent: number
      remaining: number
    }
    milestones: {
      completed: number
      total: number
    }
    expectedCompletion: string
  }
  
  // Key performance indicators
  kpis?: {
    occupancy?: number
    noi?: number
    dscr?: number
    roi?: number
    rentCollected?: number
  }
  
  // Media and attachments
  media: Array<{
    id: string
    title: string
    type: 'image' | 'video' | 'document'
    url: string
    size?: string
  }>
  
  // Milestones achieved
  milestone?: string
  
  // Tags and categories
  tags: string[]
  category: 'construction' | 'operations' | 'financial' | 'legal' | 'marketing'
}

// Sample received updates data
const sampleReceivedUpdates: ReceivedQuarterlyUpdate[] = [
  {
    id: "qu-001",
    title: "Q3 2025 Progress Update - Construction Milestone Reached",
    quarter: "Q3",
    year: 2025,
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001",
    summary: "Excellent progress this quarter with foundation work completed and framing 80% complete. Project remains on schedule and within budget.",
    body: `# Q3 2025 Progress Update - Construction Milestone Reached

## Executive Summary
We're pleased to report excellent progress this quarter with several major milestones achieved. The Hardy Street development continues to exceed expectations in both timeline and budget performance.

## Key Highlights
- ✅ **Foundation work completed** (100%)
- 🔨 **Framing progress** (80% complete) 
- 📊 **Budget utilization**: 60% of total allocation
- 📅 **Timeline**: On track for Q4 2025 completion
- 🎯 **Quality metrics**: All inspections passed with commendations

## Financial Performance
- **Current project value**: $3,200,000 (+6.7% from last quarter)
- **Budget remaining**: $1,140,000
- **Expected ROI**: 49.1% (ahead of 45% projection)
- **Cost savings**: $85,000 under budget due to efficient contractor negotiations

## Construction Progress
### Completed This Quarter
- Foundation and basement construction (100%)
- Structural steel installation (100%)
- Framing work (80% complete)
- Electrical rough-in (60% complete)
- Plumbing rough-in (55% complete)

### Next Quarter Plans
- Complete remaining framing work
- Begin roofing installation
- Complete electrical and plumbing rough-in
- Start interior planning and finishes selection
- Begin exterior cladding installation

## Market Conditions
The South Yarra market continues to show strong growth with:
- **Average rental yield**: 4.2% (up from 3.8%)
- **Vacancy rates**: 2.1% (down from 2.8%)
- **Capital growth**: 8.3% year-on-year

## Tenant Pre-leasing
We're excited to announce that pre-leasing activities have begun:
- **Interest level**: High, with 15 inquiries in first week
- **Expected occupancy**: 95% at completion
- **Rental rates**: 12% above initial projections

## Risk Management
All identified risks remain well-managed:
- Weather delays: Minimal impact due to excellent planning
- Supply chain: No material delays experienced
- Labor availability: Contractor capacity secured through project completion

## Upcoming Milestones
- **December 2024**: Framing completion
- **January 2025**: Roofing completion
- **February 2025**: Exterior completion
- **March 2025**: Interior fit-out begins
- **June 2025**: Pre-settlement inspections

## Investor Communication
We will be hosting a site visit in January 2025 for all interested investors. Please respond to this update if you'd like to attend.

Thank you for your continued investment and confidence in this project.

Best regards,
Sarah Wilson  
Property Manager`,
    publishedAt: "2024-12-25T15:45:00Z",
    createdBy: {
      name: "Sarah Wilson",
      role: "Property Manager",
      email: "sarah@luxivana.com"
    },
    status: "published",
    readStatus: "unread",
    financialMetrics: {
      currentValue: 3200000,
      projectedValue: 2125000,
      budget: {
        allocated: 2850000,
        spent: 1710000,
        remaining: 1140000
      },
      milestones: {
        completed: 8,
        total: 12
      },
      expectedCompletion: "2025-06-30"
    },
    kpis: {
      occupancy: 95,
      roi: 49.1,
      dscr: 1.45
    },
    media: [
      {
        id: "m1",
        title: "Construction Progress Photos",
        type: "image",
        url: "#",
        size: "3.2 MB"
      },
      {
        id: "m2", 
        title: "Framing Completion Video",
        type: "video",
        url: "#",
        size: "15.8 MB"
      },
      {
        id: "m3",
        title: "Q3 Financial Report",
        type: "document", 
        url: "#",
        size: "1.1 MB"
      }
    ],
    milestone: "Foundation Complete",
    tags: ["construction", "on-track", "milestone"],
    category: "construction"
  },
  {
    id: "qu-002",
    title: "Q2 2025 Financial Performance Review",
    quarter: "Q2", 
    year: 2025,
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001",
    summary: "Strong financial performance with revenue ahead of projections and expenses well-controlled.",
    body: `# Q2 2025 Financial Performance Review

## Financial Highlights
- Revenue: $485,000 (+12% vs projection)
- Operating expenses: $142,000 (-5% vs budget)  
- Net Operating Income: $343,000
- DSCR: 1.42 (exceeding bank requirements)

## Leasing Update
- Current occupancy: 92%
- Average rent: $650/week (+8% vs market)
- Tenant retention: 95%

## Capital Improvements
- Lobby renovation completed: $35,000
- Energy efficiency upgrades: $18,000
- ROI from improvements: 15.2%

## Market Analysis
South Yarra rental market remains strong with continued demand growth.`,
    publishedAt: "2024-09-25T10:30:00Z",
    createdBy: {
      name: "Sarah Wilson",
      role: "Property Manager", 
      email: "sarah@luxivana.com"
    },
    status: "published",
    readStatus: "read",
    readAt: "2024-09-26T09:15:00Z",
    financialMetrics: {
      currentValue: 2950000,
      projectedValue: 2125000,
      budget: {
        allocated: 2850000,
        spent: 1420000,
        remaining: 1430000
      },
      milestones: {
        completed: 6,
        total: 12  
      },
      expectedCompletion: "2025-06-30"
    },
    kpis: {
      occupancy: 92,
      noi: 343000,
      dscr: 1.42,
      roi: 38.9,
      rentCollected: 95
    },
    media: [
      {
        id: "m4",
        title: "Q2 Financial Statement",
        type: "document",
        url: "#",
        size: "890 KB"
      },
      {
        id: "m5",
        title: "Occupancy Report", 
        type: "document",
        url: "#",
        size: "652 KB"
      }
    ],
    tags: ["financial", "performance", "ahead-of-target"],
    category: "financial"
  },
  {
    id: "qu-003",
    title: "Q1 2025 Operations Update",
    quarter: "Q1",
    year: 2025,
    projectName: "Hardy Street Development", 
    projectId: "hardy-st-001",
    summary: "Smooth operations transition with new management systems implemented and tenant satisfaction high.",
    body: `# Q1 2025 Operations Update

## Operations Highlights
- Successfully transitioned to new property management system
- Tenant satisfaction survey: 4.6/5 average rating
- Maintenance response time improved by 35%
- Energy consumption reduced by 12% through efficiency measures

## Facility Management
- Completed annual building inspections
- Updated fire safety systems
- Landscaping improvements completed

## Tenant Relations
- Welcome program for new tenants launched
- Community events organized (2 successful events)
- Tenant feedback portal implemented`,
    publishedAt: "2024-06-25T14:20:00Z", 
    createdBy: {
      name: "Sarah Wilson",
      role: "Property Manager",
      email: "sarah@luxivana.com"
    },
    status: "published",
    readStatus: "starred",
    readAt: "2024-06-25T16:45:00Z",
    kpis: {
      occupancy: 88,
      noi: 298000,
      dscr: 1.38
    },
    media: [
      {
        id: "m6",
        title: "Tenant Satisfaction Report",
        type: "document",
        url: "#", 
        size: "445 KB"
      }
    ],
    tags: ["operations", "tenant-satisfaction", "efficiency"], 
    category: "operations"
  }
]

export function InvestorProjectUpdatesViewer() {
  const [updates, setUpdates] = useState<ReceivedQuarterlyUpdate[]>(sampleReceivedUpdates)
  const [selectedUpdate, setSelectedUpdate] = useState<ReceivedQuarterlyUpdate | null>(null)
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterReadStatus, setFilterReadStatus] = useState<string>("all")

  const markAsRead = (id: string) => {
    setUpdates(prev => 
      prev.map(update => 
        update.id === id ? { 
          ...update, 
          readStatus: update.readStatus === 'starred' ? 'starred' : 'read',
          readAt: new Date().toISOString()
        } : update
      )
    )
  }

  const markAsUnread = (id: string) => {
    setUpdates(prev =>
      prev.map(update => 
        update.id === id ? { 
          ...update, 
          readStatus: update.readStatus === 'starred' ? 'starred' : 'unread',
          readAt: undefined
        } : update
      )
    )
  }

  const toggleStar = (id: string) => {
    setUpdates(prev =>
      prev.map(update =>
        update.id === id ? { 
          ...update, 
          readStatus: update.readStatus === 'starred' ? 'read' : 'starred'
        } : update
      )
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'construction': return 'bg-blue-100 text-blue-800'
      case 'operations': return 'bg-green-100 text-green-800'
      case 'financial': return 'bg-purple-100 text-purple-800'
      case 'legal': return 'bg-red-100 text-red-800'
      case 'marketing': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Filter updates
  const filteredUpdates = updates.filter(update => {
    const matchesCategory = filterCategory === 'all' || update.category === filterCategory
    const matchesReadStatus = filterReadStatus === 'all' || 
      (filterReadStatus === 'unread' && update.readStatus === 'unread') ||
      (filterReadStatus === 'read' && update.readStatus === 'read') ||
      (filterReadStatus === 'starred' && update.readStatus === 'starred')
    
    return matchesCategory && matchesReadStatus
  })

  const unreadCount = updates.filter(u => u.readStatus === 'unread').length
  const starredCount = updates.filter(u => u.readStatus === 'starred').length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Project Updates
          </h2>
          <p className="text-muted-foreground">
            Quarterly updates and reports from your property managers
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button variant="outline" size="sm">
            <Archive className="h-4 w-4 mr-2" />
            Archive Read
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2">
              <span className="text-sm font-medium">Category:</span>
              {['all', 'construction', 'operations', 'financial', 'legal', 'marketing'].map(cat => (
                <Button
                  key={cat}
                  variant={filterCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterCategory(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <span className="text-sm font-medium">Status:</span>
              {[
                { value: 'all', label: 'All' },
                { value: 'unread', label: `Unread (${unreadCount})` },
                { value: 'read', label: 'Read' },
                { value: 'starred', label: `Starred (${starredCount})` }
              ].map(status => (
                <Button
                  key={status.value}
                  variant={filterReadStatus === status.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterReadStatus(status.value)}
                >
                  {status.label}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Updates List */}
      <div className="space-y-4">
        {filteredUpdates.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No updates found</h3>
              <p className="text-muted-foreground">
                No project updates match your current filters.
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredUpdates.map((update) => (
            <Card key={update.id} className={`hover:shadow-md transition-shadow ${
              update.readStatus === 'unread' ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''
            }`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge className={getCategoryColor(update.category)}>
                        {update.category}
                      </Badge>
                      <Badge variant="outline">
                        {update.quarter} {update.year}
                      </Badge>
                      {update.milestone && (
                        <Badge className="bg-yellow-100 text-yellow-800">
                          <Target className="h-3 w-3 mr-1" />
                          {update.milestone}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{update.title}</CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span className="font-medium">{update.projectName}</span>
                      <span>•</span>
                      <span>From: {update.createdBy.name}</span>
                      <span>•</span>
                      <span>{formatDate(update.publishedAt)}</span>
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleStar(update.id)}
                    >
                      {update.readStatus === 'starred' ? (
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      ) : (
                        <StarOff className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => update.readStatus === 'unread' ? markAsRead(update.id) : markAsUnread(update.id)}
                    >
                      {update.readStatus === 'unread' ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedUpdate(update)
                            if (update.readStatus === 'unread') markAsRead(update.id)
                          }}
                        >
                          Read Full Update
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            {update.title}
                          </DialogTitle>
                          <DialogDescription>
                            {update.projectName} • {update.quarter} {update.year} • {formatDate(update.publishedAt)}
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedUpdate && (
                          <div className="space-y-6">
                            {/* KPIs Summary */}
                            {selectedUpdate.financialMetrics && (
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                      <DollarSign className="h-4 w-4 text-green-500" />
                                      <span className="text-sm font-medium">Current Value</span>
                                    </div>
                                    <div className="text-xl font-bold">
                                      {formatCurrency(selectedUpdate.financialMetrics.currentValue)}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      vs {formatCurrency(selectedUpdate.financialMetrics.projectedValue)} projected
                                    </div>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                      <Target className="h-4 w-4 text-blue-500" />
                                      <span className="text-sm font-medium">Progress</span>
                                    </div>
                                    <div className="text-xl font-bold">
                                      {selectedUpdate.financialMetrics.milestones.completed}/{selectedUpdate.financialMetrics.milestones.total}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                      milestones completed
                                    </div>
                                  </CardContent>
                                </Card>

                                {selectedUpdate.kpis?.roi && (
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="flex items-center gap-2 mb-2">
                                        <TrendingUp className="h-4 w-4 text-purple-500" />
                                        <span className="text-sm font-medium">Expected ROI</span>
                                      </div>
                                      <div className="text-xl font-bold text-green-600">
                                        {selectedUpdate.kpis.roi}%
                                      </div>
                                    </CardContent>
                                  </Card>
                                )}

                                {selectedUpdate.kpis?.occupancy && (
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="flex items-center gap-2 mb-2">
                                        <Building className="h-4 w-4 text-orange-500" />
                                        <span className="text-sm font-medium">Occupancy</span>
                                      </div>
                                      <div className="text-xl font-bold">
                                        {selectedUpdate.kpis.occupancy}%
                                      </div>
                                    </CardContent>
                                  </Card>
                                )}
                              </div>
                            )}

                            {/* Update Content */}
                            <div>
                              <h4 className="font-semibold mb-3">Full Update</h4>
                              <div className="prose prose-sm max-w-none bg-gray-50 p-6 rounded-lg">
                                <pre className="whitespace-pre-wrap text-sm">{selectedUpdate.body}</pre>
                              </div>
                            </div>

                            {/* Attachments */}
                            {selectedUpdate.media.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-3">Attachments</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {selectedUpdate.media.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                      <div className="flex items-center gap-3">
                                        {item.type === 'image' && <FileText className="h-5 w-5 text-blue-500" />}
                                        {item.type === 'video' && <ExternalLink className="h-5 w-5 text-red-500" />}
                                        {item.type === 'document' && <FileText className="h-5 w-5 text-green-500" />}
                                        <div>
                                          <p className="text-sm font-medium">{item.title}</p>
                                          {item.size && <p className="text-xs text-muted-foreground">{item.size}</p>}
                                        </div>
                                      </div>
                                      <Button variant="ghost" size="sm">
                                        <Download className="h-4 w-4 mr-2" />
                                        Download
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Actions */}
                            <div className="flex justify-between items-center pt-4 border-t">
                              <div className="flex gap-2">
                                <Button variant="ghost" size="sm">
                                  <Share className="h-4 w-4 mr-2" />
                                  Share
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4 mr-2" />
                                  Download PDF
                                </Button>
                              </div>
                              <Badge className={getCategoryColor(selectedUpdate.category)}>
                                {selectedUpdate.category.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {update.summary}
                </p>
                
                {/* Quick KPIs */}
                {update.kpis && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {update.kpis.roi && (
                      <div className="text-center p-2 bg-green-50 rounded">
                        <div className="font-semibold text-green-600">{update.kpis.roi}%</div>
                        <div className="text-xs text-muted-foreground">ROI</div>
                      </div>
                    )}
                    {update.kpis.occupancy && (
                      <div className="text-center p-2 bg-blue-50 rounded">
                        <div className="font-semibold text-blue-600">{update.kpis.occupancy}%</div>
                        <div className="text-xs text-muted-foreground">Occupancy</div>
                      </div>
                    )}
                    {update.kpis.dscr && (
                      <div className="text-center p-2 bg-purple-50 rounded">
                        <div className="font-semibold text-purple-600">{update.kpis.dscr}x</div>
                        <div className="text-xs text-muted-foreground">DSCR</div>
                      </div>
                    )}
                    {update.kpis.noi && (
                      <div className="text-center p-2 bg-orange-50 rounded">
                        <div className="font-semibold text-orange-600">{formatCurrency(update.kpis.noi)}</div>
                        <div className="text-xs text-muted-foreground">NOI</div>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span>
                      {update.readStatus === 'unread' ? '● Unread' : 
                       update.readStatus === 'starred' ? '⭐ Starred' : '✓ Read'}
                    </span>
                    {update.readAt && (
                      <span>Read: {formatDate(update.readAt)}</span>
                    )}
                    {update.media.length > 0 && (
                      <span>{update.media.length} attachments</span>
                    )}
                  </div>
                  <div className="flex gap-1">
                    {update.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}