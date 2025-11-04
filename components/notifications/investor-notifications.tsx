"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Bell, 
  BellRing, 
  Calendar, 
  FileText, 
  MessageSquare, 
  Clock, 
  CheckCircle2,
  Eye,
  EyeOff,
  Download,
  ExternalLink,
  AlertCircle,
  Users,
  MapPin,
  Phone,
  Video,
  Building,
  Mail,
  Archive,
  Trash2,
  Star,
  StarOff,
  AlertTriangle,
  Info
} from "lucide-react"

// Types for investor notifications
export interface InvestorNotification {
  id: string
  type: 'project_update' | 'meeting_invitation' | 'financial_statement' | 'payment_notification' | 'system_alert' | 'document_upload'
  title: string
  message: string
  priority: 'low' | 'normal' | 'high' | 'urgent'
  status: 'unread' | 'read' | 'archived'
  createdAt: string
  sentBy: {
    name: string
    role: string
    email: string
  }
  projectName?: string
  projectId?: string
  data?: {
    // For project updates
    updateContent?: string
    attachments?: Array<{
      id: string
      name: string
      size: string
      type: string
      url: string
    }>
    
    // For meeting invitations  
    meetingDetails?: {
      title: string
      date: string
      time: string
      duration: number
      type: 'video' | 'phone' | 'in-person' | 'site-visit'
      description: string
      meetingLink?: string
      phoneNumber?: string
      address?: string
      meetingPoint?: string
    }
    
    // For financial statements
    statementPeriod?: string
    statementType?: string
    
    // For payments
    paymentAmount?: number
    paymentType?: string
    expectedDate?: string
  }
  actionRequired?: boolean
  expiresAt?: string
  starred?: boolean
}

// Sample notifications data
const sampleNotifications: InvestorNotification[] = [
  {
    id: "1",
    type: "meeting_invitation",
    title: "Hardy Street Q4 Performance Review - Meeting Invitation",
    message: "You're invited to attend the quarterly performance review meeting to discuss project progress, financial results, and upcoming plans.",
    priority: "normal",
    status: "unread",
    createdAt: "2024-12-26T10:30:00Z",
    sentBy: {
      name: "Sarah Wilson",
      role: "Property Manager", 
      email: "sarah@luxivana.com"
    },
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001",
    actionRequired: true,
    expiresAt: "2024-12-27T14:00:00Z",
    data: {
      meetingDetails: {
        title: "Hardy Street Q4 Performance Review",
        date: "2024-12-27",
        time: "14:00",
        duration: 60,
        type: "video",
        description: "Quarterly performance discussion covering financial results, occupancy updates, and future plans.",
        meetingLink: "https://zoom.us/j/123456789"
      }
    }
  },
  {
    id: "2", 
    type: "project_update",
    title: "Q3 2025 Progress Update - Construction Milestone Reached",
    message: "Excellent progress this quarter with foundation work completed and framing 80% complete. Project remains on schedule and within budget.",
    priority: "normal",
    status: "unread", 
    createdAt: "2024-12-25T15:45:00Z",
    sentBy: {
      name: "Sarah Wilson",
      role: "Property Manager",
      email: "sarah@luxivana.com"
    },
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001",
    starred: true,
    data: {
      updateContent: `# Q3 2025 Progress Update - Construction Milestone Reached

## Executive Summary
Excellent progress this quarter with foundation work completed and framing 80% complete. Project remains on schedule and within budget.

## Key Highlights
- ✅ Foundation work completed (100%)
- 🔨 Framing progress (80% complete) 
- 📊 Budget utilization: 60% of total allocation
- 📅 Timeline: On track for Q4 2025 completion

## Financial Performance
- Current project value: $3,200,000
- Budget remaining: $1,140,000
- Expected ROI: 49.1%

## Next Quarter Plans
- Complete framing work
- Begin roofing installation
- Start electrical and plumbing rough-in
- Continue interior planning`,
      attachments: [
        {
          id: "att1",
          name: "Q3_Progress_Photos.pdf",
          size: "3.2 MB",
          type: "document",
          url: "#"
        },
        {
          id: "att2", 
          name: "Budget_Report_Q3.xlsx",
          size: "1.1 MB",
          type: "spreadsheet", 
          url: "#"
        }
      ]
    }
  },
  {
    id: "3",
    type: "financial_statement",
    title: "Q3 2024 Financial Statement Available",
    message: "The quarterly financial statement for Q3 2024 has been published and is now available for review.",
    priority: "normal",
    status: "read",
    createdAt: "2024-12-20T09:00:00Z", 
    sentBy: {
      name: "Sarah Wilson",
      role: "Property Manager",
      email: "sarah@luxivana.com"
    },
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001",
    data: {
      statementPeriod: "Q3 2024",
      statementType: "Quarterly Report"
    }
  },
  {
    id: "4",
    type: "payment_notification", 
    title: "Distribution Payment Processed",
    message: "Your quarterly distribution payment has been processed and will be deposited within 1-3 business days.",
    priority: "high",
    status: "read",
    createdAt: "2024-12-18T14:20:00Z",
    sentBy: {
      name: "Finance Team",
      role: "System",
      email: "finance@luxivana.com"  
    },
    data: {
      paymentAmount: 15750,
      paymentType: "Quarterly Distribution",
      expectedDate: "2024-12-20"
    }
  },
  {
    id: "5",
    type: "system_alert",
    title: "Property Maintenance Update",
    message: "Scheduled maintenance work will be performed on the Hardy Street property next week. Tenants have been notified.",
    priority: "low", 
    status: "read",
    createdAt: "2024-12-15T11:30:00Z",
    sentBy: {
      name: "Maintenance Team",
      role: "Property Manager",
      email: "maintenance@luxivana.com"
    },
    projectName: "Hardy Street Development",
    projectId: "hardy-st-001"
  },
  {
    id: "6",
    type: "meeting_invitation",
    title: "Site Visit Invitation - Hardy Street",
    message: "You're invited to visit the Hardy Street development site to see the latest progress and discuss upcoming milestones.",
    priority: "normal", 
    status: "archived",
    createdAt: "2024-12-10T16:00:00Z",
    sentBy: {
      name: "Sarah Wilson", 
      role: "Property Manager",
      email: "sarah@luxivana.com"
    },
    projectName: "Hardy Street Development", 
    projectId: "hardy-st-001",
    actionRequired: false,
    data: {
      meetingDetails: {
        title: "Hardy Street Site Visit",
        date: "2024-12-15",
        time: "10:00", 
        duration: 120,
        type: "site-visit",
        description: "On-site tour of the Hardy Street property to review current status and progress.",
        address: "25 Hardy St, South Yarra, VIC 3141",
        meetingPoint: "Main entrance lobby"
      }
    }
  }
]

export function InvestorNotifications() {
  const [notifications, setNotifications] = useState<InvestorNotification[]>(sampleNotifications)
  const [selectedNotification, setSelectedNotification] = useState<InvestorNotification | null>(null) 
  const [activeTab, setActiveTab] = useState("all")
  const [showDetails, setShowDetails] = useState(false)

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, status: 'read' } : notif
      )
    )
  }

  const markAsUnread = (id: string) => {
    setNotifications(prev =>
      prev.map(notif => 
        notif.id === id ? { ...notif, status: 'unread' } : notif
      )
    )
  }

  const toggleStar = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, starred: !notif.starred } : notif  
      )
    )
  }

  const archiveNotification = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, status: 'archived' } : notif
      )
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Yesterday'
    if (diffDays <= 7) return `${diffDays} days ago`
    
    return date.toLocaleDateString('en-AU', {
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

  const getNotificationIcon = (type: string, priority: string) => {
    const baseClasses = "h-5 w-5"
    const iconColor = priority === 'urgent' ? 'text-red-500' :
                     priority === 'high' ? 'text-orange-500' :
                     priority === 'normal' ? 'text-blue-500' : 'text-gray-500'
    
    switch (type) {
      case 'project_update': return <FileText className={`${baseClasses} ${iconColor}`} />
      case 'meeting_invitation': return <Calendar className={`${baseClasses} ${iconColor}`} />
      case 'financial_statement': return <FileText className={`${baseClasses} text-green-500`} />
      case 'payment_notification': return <Bell className={`${baseClasses} text-green-500`} />
      case 'system_alert': return <AlertCircle className={`${baseClasses} ${iconColor}`} />
      case 'document_upload': return <ExternalLink className={`${baseClasses} ${iconColor}`} />
      default: return <Bell className={`${baseClasses} ${iconColor}`} />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800' 
      case 'normal': return 'bg-blue-100 text-blue-800'
      case 'low': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'project_update': return 'Project Update'
      case 'meeting_invitation': return 'Meeting Invitation' 
      case 'financial_statement': return 'Financial Statement'
      case 'payment_notification': return 'Payment Notification'
      case 'system_alert': return 'System Alert'
      case 'document_upload': return 'Document Upload'
      default: return 'Notification'
    }
  }

  const acceptMeeting = (notificationId: string) => {
    // In real app, this would make API call to update meeting status and add to investor's calendar
    const notification = notifications.find(n => n.id === notificationId)
    if (notification?.data?.meetingDetails) {
      // Update meeting status in the system
      console.log('Accepting meeting:', notification.data.meetingDetails.title)
      
      // Send response to property manager
      alert(`✅ Meeting invitation accepted! 

Meeting: ${notification.data.meetingDetails.title}
Date: ${new Date(notification.data.meetingDetails.date + 'T' + notification.data.meetingDetails.time).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}

✓ Calendar invitation sent to your email
✓ Meeting details updated in "My Meetings" tab
✓ Property manager has been notified of your acceptance`)
    }
    markAsRead(notificationId)
  }

  const declineMeeting = (notificationId: string) => {
    // In real app, this would make API call to update meeting status
    const notification = notifications.find(n => n.id === notificationId)
    if (notification?.data?.meetingDetails) {
      console.log('Declining meeting:', notification.data.meetingDetails.title)
      
      alert(`❌ Meeting invitation declined.

Meeting: ${notification.data.meetingDetails.title}
✓ The property manager (${notification.sentBy.name}) has been notified
✓ You can change this decision by contacting the organizer directly`)
    }
    markAsRead(notificationId)
  }

  // Filter notifications based on active tab
  const filteredNotifications = notifications.filter(notif => {
    switch (activeTab) {
      case 'unread': return notif.status === 'unread'
      case 'starred': return notif.starred === true
      case 'meetings': return notif.type === 'meeting_invitation'
      case 'updates': return notif.type === 'project_update'
      case 'archived': return notif.status === 'archived'
      default: return notif.status !== 'archived' // Show all except archived
    }
  })

  const unreadCount = notifications.filter(n => n.status === 'unread').length
  const starredCount = notifications.filter(n => n.starred === true).length
  const meetingCount = notifications.filter(n => n.type === 'meeting_invitation' && n.status !== 'archived').length
  const updateCount = notifications.filter(n => n.type === 'project_update' && n.status !== 'archived').length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Bell className="h-6 w-6" />
            Notifications & Updates
          </h2>
          <p className="text-muted-foreground">
            Stay updated with project progress, meetings, and important communications
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            View All Meetings
          </Button>
          <Button variant="outline" size="sm">
            <Archive className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notification Settings
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread" className="relative">
            Unread 
            {unreadCount > 0 && (
              <Badge className="ml-1 h-5 w-5 rounded-full p-0 text-xs bg-red-500 text-white">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="starred">
            Starred ({starredCount})
          </TabsTrigger>
          <TabsTrigger value="meetings">
            Meetings ({meetingCount})
          </TabsTrigger>
          <TabsTrigger value="updates">
            Updates ({updateCount})  
          </TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No notifications</h3>
                <p className="text-muted-foreground">
                  {activeTab === 'unread' ? "You're all caught up! No unread notifications." :
                   activeTab === 'starred' ? "No starred notifications." :
                   activeTab === 'meetings' ? "No meeting invitations." :
                   activeTab === 'updates' ? "No project updates." :
                   activeTab === 'archived' ? "No archived notifications." :
                   "No notifications to show."}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card key={notification.id} className={`hover:shadow-md transition-shadow ${
                notification.status === 'unread' ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''
              }`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getNotificationIcon(notification.type, notification.priority)}
                        <Badge variant="outline" className="text-xs">
                          {getTypeLabel(notification.type)}
                        </Badge>
                        <Badge className={getPriorityColor(notification.priority)}>
                          {notification.priority}
                        </Badge>
                        {notification.actionRequired && (
                          <Badge className="bg-yellow-100 text-yellow-800">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Action Required
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{notification.title}</CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-2">
                        <span>From: {notification.sentBy.name} ({notification.sentBy.role})</span>
                        <span>•</span>
                        <span>{formatDate(notification.createdAt)}</span>
                        {notification.projectName && (
                          <>
                            <span>•</span>
                            <span className="font-medium">{notification.projectName}</span>
                          </>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleStar(notification.id)}
                      >
                        {notification.starred ? (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        ) : (
                          <StarOff className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost" 
                        size="sm"
                        onClick={() => notification.status === 'unread' ? markAsRead(notification.id) : markAsUnread(notification.id)}
                      >
                        {notification.status === 'unread' ? (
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
                              setSelectedNotification(notification)
                              if (notification.status === 'unread') markAsRead(notification.id)
                            }}
                          >
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              {getNotificationIcon(notification.type, notification.priority)}
                              {notification.title}
                            </DialogTitle>
                            <DialogDescription>
                              From {notification.sentBy.name} • {formatDate(notification.createdAt)}
                              {notification.projectName && ` • ${notification.projectName}`}
                            </DialogDescription>
                          </DialogHeader>
                          
                          {selectedNotification && (
                            <div className="space-y-6">
                              {/* Message Content */}
                              <div>
                                <h4 className="font-semibold mb-2">Message</h4>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  {selectedNotification.data?.updateContent ? (
                                    <div className="prose prose-sm max-w-none">
                                      <pre className="whitespace-pre-wrap text-sm">{selectedNotification.data.updateContent}</pre>
                                    </div>
                                  ) : (
                                    <p className="text-sm">{selectedNotification.message}</p>
                                  )}
                                </div>
                              </div>

                              {/* Meeting Details */}
                              {selectedNotification.type === 'meeting_invitation' && selectedNotification.data?.meetingDetails && (
                                <div>
                                  <h4 className="font-semibold mb-3">Meeting Details</h4>
                                  <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <span className="text-sm font-medium">Date & Time:</span>
                                        <p className="text-sm">{new Date(selectedNotification.data.meetingDetails.date + 'T' + selectedNotification.data.meetingDetails.time).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                                      </div>
                                      <div>
                                        <span className="text-sm font-medium">Duration:</span>
                                        <p className="text-sm">{selectedNotification.data.meetingDetails.duration} minutes</p>
                                      </div>
                                    </div>
                                    
                                    {selectedNotification.data.meetingDetails.meetingLink && (
                                      <div>
                                        <span className="text-sm font-medium">Meeting Link:</span>
                                        <p className="text-sm font-mono bg-white p-2 rounded border">
                                          {selectedNotification.data.meetingDetails.meetingLink}
                                        </p>
                                      </div>
                                    )}
                                    
                                    {selectedNotification.data.meetingDetails.address && (
                                      <div>
                                        <span className="text-sm font-medium">Location:</span>
                                        <p className="text-sm">{selectedNotification.data.meetingDetails.address}</p>
                                        {selectedNotification.data.meetingDetails.meetingPoint && (
                                          <p className="text-sm text-muted-foreground">Meeting point: {selectedNotification.data.meetingDetails.meetingPoint}</p>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                  
                                  {selectedNotification.actionRequired && (
                                    <div className="flex gap-3 mt-4">
                                      <Button 
                                        onClick={() => acceptMeeting(selectedNotification.id)}
                                        className="flex-1"
                                      >
                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                        Accept Invitation
                                      </Button>
                                      <Button 
                                        variant="outline"
                                        onClick={() => declineMeeting(selectedNotification.id)}
                                        className="flex-1"
                                      >
                                        <Clock className="h-4 w-4 mr-2" />
                                        Decline
                                      </Button>
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Payment Details */}
                              {selectedNotification.type === 'payment_notification' && selectedNotification.data?.paymentAmount && (
                                <div>
                                  <h4 className="font-semibold mb-3">Payment Details</h4>
                                  <div className="bg-green-50 p-4 rounded-lg">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <span className="text-sm font-medium">Amount:</span>
                                        <p className="text-lg font-bold text-green-600">{formatCurrency(selectedNotification.data.paymentAmount)}</p>
                                      </div>
                                      <div>
                                        <span className="text-sm font-medium">Type:</span>
                                        <p className="text-sm">{selectedNotification.data.paymentType}</p>
                                      </div>
                                    </div>
                                    {selectedNotification.data.expectedDate && (
                                      <div className="mt-3">
                                        <span className="text-sm font-medium">Expected Deposit Date:</span>
                                        <p className="text-sm">{new Date(selectedNotification.data.expectedDate).toLocaleDateString('en-AU')}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Attachments */}
                              {selectedNotification.data?.attachments && selectedNotification.data.attachments.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-3">Attachments</h4>
                                  <div className="space-y-2">
                                    {selectedNotification.data.attachments.map((attachment) => (
                                      <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                          <ExternalLink className="h-5 w-5 text-blue-500" />
                                          <div>
                                            <p className="text-sm font-medium">{attachment.name}</p>
                                            <p className="text-xs text-muted-foreground">{attachment.size}</p>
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
                                  <Button variant="ghost" size="sm" onClick={() => archiveNotification(selectedNotification.id)}>
                                    <Archive className="h-4 w-4 mr-2" />
                                    Archive
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Reply
                                  </Button>
                                </div>
                                <Badge className={getPriorityColor(selectedNotification.priority)}>
                                  {selectedNotification.priority.toUpperCase()} PRIORITY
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
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {notification.message}
                  </p>
                  
                  {/* Quick actions for meeting invitations */}
                  {notification.type === 'meeting_invitation' && notification.actionRequired && notification.status === 'unread' && (
                    <div className="flex gap-2 mt-3">
                      <Button 
                        size="sm" 
                        onClick={() => acceptMeeting(notification.id)}
                      >
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Accept
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => declineMeeting(notification.id)}
                      >
                        Decline
                      </Button>
                    </div>
                  )}
                  
                  {/* Show payment amount for payment notifications */}
                  {notification.type === 'payment_notification' && notification.data?.paymentAmount && (
                    <div className="mt-3 p-2 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium text-green-700">
                        Payment Amount: {formatCurrency(notification.data.paymentAmount)}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-3">
                    <span>
                      {notification.status === 'unread' ? '● Unread' : '✓ Read'}
                      {notification.starred && ' ⭐'}
                    </span>
                    {notification.expiresAt && (
                      <span className="text-orange-600">
                        Expires: {formatDate(notification.expiresAt)}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}