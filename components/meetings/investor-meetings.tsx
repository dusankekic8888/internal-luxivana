"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Video, 
  Building, 
  ExternalLink,
  Download,
  CheckCircle,
  AlertCircle,
  Users,
  Mail,
  Copy,
  Bell,
  BellOff
} from "lucide-react"

// Sample meeting data
const sampleMeetings = [
  {
    id: "1",
    title: "Hardy Street Q4 Performance Review",
    type: "video",
    status: "upcoming",
    date: "2024-12-27",
    time: "14:00",
    duration: 60,
    description: "Quarterly performance discussion covering financial results, occupancy updates, and future plans.",
    organizer: "Property Manager",
    organizerName: "Sarah Wilson",
    organizerEmail: "sarah@luxivana.com",
    attendees: [
      { name: "James Investor", email: "equity@luxivana.com", status: "accepted" },
      { name: "Michael Chen", email: "michael@example.com", status: "pending" },
      { name: "Emma Davis", email: "emma@example.com", status: "accepted" }
    ],
    meetingDetails: {
      videoLink: "https://zoom.us/j/123456789",
      password: "Hardy123",
      dialIn: "+61 2 8015 6011",
      conferenceId: "123456789"
    },
    agenda: [
      "Q4 Financial Performance Review",
      "Occupancy Rate Analysis", 
      "Upcoming Maintenance Schedule",
      "Market Update & Outlook",
      "Q&A Session"
    ],
    attachments: [
      { id: "1", name: "Q4_Financial_Report.pdf", size: "2.3 MB", type: "document" },
      { id: "2", name: "Occupancy_Analysis.xlsx", size: "1.1 MB", type: "spreadsheet" }
    ],
    reminders: {
      email: true,
      sms: false,
      calendar: true
    }
  },
  {
    id: "2", 
    title: "Monthly Investor Update Discussion",
    type: "phone",
    status: "upcoming",
    date: "2024-12-28",
    time: "10:00", 
    duration: 60,
    description: "Monthly check-in to discuss project updates, address investor questions, and review upcoming milestones.",
    organizer: "Property Manager",
    organizerName: "Sarah Wilson", 
    organizerEmail: "sarah@luxivana.com",
    attendees: [
      { name: "James Investor", email: "equity@luxivana.com", status: "accepted" },
      { name: "Lisa Rodriguez", email: "lisa@example.com", status: "accepted" }
    ],
    meetingDetails: {
      phoneNumber: "+61 2 8015 6011",
      conferenceId: "847293",
      accessCode: "9876"
    },
    agenda: [
      "Project Status Update",
      "Financial Performance Review",
      "Investor Q&A",
      "Next Steps Discussion"
    ],
    attachments: [
      { id: "3", name: "Monthly_Update_Dec2024.pdf", size: "1.8 MB", type: "document" }
    ],
    reminders: {
      email: true,
      sms: true,
      calendar: true
    }
  },
  {
    id: "3",
    title: "Hardy Street Site Visit", 
    type: "site-visit",
    status: "upcoming",
    date: "2025-01-15",
    time: "09:00",
    duration: 120,
    description: "On-site tour of the Hardy Street property to review current status, discuss progress, and address any investor questions.",
    organizer: "Property Manager",
    organizerName: "Sarah Wilson",
    organizerEmail: "sarah@luxivana.com", 
    attendees: [
      { name: "James Investor", email: "equity@luxivana.com", status: "accepted" },
      { name: "Michael Chen", email: "michael@example.com", status: "tentative" },
      { name: "David Kim", email: "david@example.com", status: "pending" }
    ],
    meetingDetails: {
      address: "25 Hardy St, South Yarra, VIC 3141",
      meetingPoint: "Main entrance lobby",
      parkingInfo: "Visitor parking available on Hardy Street",
      contactNumber: "+61 423 567 890"
    },
    agenda: [
      "Property Tour & Overview",
      "Current Status Review", 
      "Upcoming Improvements Discussion",
      "Tenant Feedback Summary",
      "Investment Performance Review"
    ],
    attachments: [
      { id: "4", name: "Site_Visit_Guidelines.pdf", size: "0.8 MB", type: "document" },
      { id: "5", name: "Property_Layout_Map.pdf", size: "1.2 MB", type: "document" }
    ],
    reminders: {
      email: true,
      sms: true,
      calendar: true
    }
  }
]

export function InvestorMeetings() {
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("upcoming")

  const formatDate = (date: string, time: string) => {
    const dateTime = new Date(`${date}T${time}`)
    return dateTime.toLocaleDateString('en-AU', {
      weekday: 'long',
      year: 'numeric', 
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':')
    const date = new Date()
    date.setHours(parseInt(hours), parseInt(minutes))
    return date.toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  const getMeetingIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />
      case 'phone': return <Phone className="h-4 w-4" />
      case 'in-person': return <MapPin className="h-4 w-4" />
      case 'site-visit': return <Building className="h-4 w-4" />
      default: return <Calendar className="h-4 w-4" />
    }
  }

  const getMeetingTypeLabel = (type: string) => {
    switch (type) {
      case 'video': return 'Video Conference'
      case 'phone': return 'Phone Call'
      case 'in-person': return 'In-Person Meeting'
      case 'site-visit': return 'Site Visit'
      default: return type
    }
  }

  const getMeetingStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800'
      case 'ongoing': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-gray-100 text-gray-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
    alert(`Copied to clipboard: ${text}`)
  }

  const joinMeeting = (meeting: any) => {
    if (meeting.type === 'video' && meeting.meetingDetails.videoLink) {
      window.open(meeting.meetingDetails.videoLink, '_blank')
    } else if (meeting.type === 'phone' && meeting.meetingDetails.phoneNumber) {
      window.open(`tel:${meeting.meetingDetails.phoneNumber}`, '_self')
    } else if (meeting.type === 'site-visit' && meeting.meetingDetails.address) {
      window.open(`https://maps.google.com/?q=${encodeURIComponent(meeting.meetingDetails.address)}`, '_blank')
    }
  }

  const upcomingMeetings = sampleMeetings.filter(m => m.status === 'upcoming')
  const pastMeetings = sampleMeetings.filter(m => m.status === 'completed')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">My Meetings</h2>
          <p className="text-muted-foreground">
            Schedule and manage meetings with your property managers
          </p>
        </div>
        <Button>
          <Calendar className="h-4 w-4 mr-2" />
          Request Meeting
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcomingMeetings.length})</TabsTrigger>
          <TabsTrigger value="past">Past Meetings</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingMeetings.map((meeting) => (
            <Card key={meeting.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {getMeetingIcon(meeting.type)}
                      {meeting.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(meeting.date, meeting.time)} at {formatTime(meeting.time)}
                      </span>
                      <Badge variant="outline">{getMeetingTypeLabel(meeting.type)}</Badge>
                      <Badge className={getMeetingStatusColor(meeting.status)}>
                        {meeting.status}
                      </Badge>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" onClick={() => setSelectedMeeting(meeting)}>
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            {getMeetingIcon(meeting.type)}
                            {meeting.title}
                          </DialogTitle>
                          <DialogDescription>
                            {formatDate(meeting.date, meeting.time)} at {formatTime(meeting.time)} • {meeting.duration} minutes
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedMeeting && (
                          <div className="space-y-6">
                            {/* Meeting Info */}
                            <div>
                              <h4 className="font-semibold mb-2">Meeting Information</h4>
                              <p className="text-sm text-muted-foreground mb-4">{selectedMeeting.description}</p>
                              
                              {/* Connection Details */}
                              <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                                <h5 className="font-medium flex items-center gap-2">
                                  {getMeetingIcon(selectedMeeting.type)}
                                  Connection Details
                                </h5>
                                
                                {selectedMeeting.type === 'video' && (
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-sm">Meeting Link:</span>
                                      <div className="flex items-center gap-2">
                                        <code className="text-sm bg-white px-2 py-1 rounded">
                                          {selectedMeeting.meetingDetails.videoLink}
                                        </code>
                                        <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.videoLink!)}>
                                          <Copy className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                    {selectedMeeting.meetingDetails.password && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm">Password:</span>
                                        <div className="flex items-center gap-2">
                                          <code className="text-sm bg-white px-2 py-1 rounded">
                                            {selectedMeeting.meetingDetails.password}
                                          </code>
                                          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.password!)}>
                                            <Copy className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      </div>
                                    )}
                                    {selectedMeeting.meetingDetails.dialIn && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm">Dial-in Number:</span>
                                        <div className="flex items-center gap-2">
                                          <code className="text-sm bg-white px-2 py-1 rounded">
                                            {selectedMeeting.meetingDetails.dialIn}
                                          </code>
                                          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.dialIn!)}>
                                            <Copy className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {selectedMeeting.type === 'phone' && (
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <span className="text-sm">Phone Number:</span>
                                      <div className="flex items-center gap-2">
                                        <code className="text-sm bg-white px-2 py-1 rounded">
                                          {selectedMeeting.meetingDetails.phoneNumber}
                                        </code>
                                        <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.phoneNumber!)}>
                                          <Copy className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                    {selectedMeeting.meetingDetails.conferenceId && (
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm">Conference ID:</span>
                                        <div className="flex items-center gap-2">
                                          <code className="text-sm bg-white px-2 py-1 rounded">
                                            {selectedMeeting.meetingDetails.conferenceId}
                                          </code>
                                          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.conferenceId!)}>
                                            <Copy className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {selectedMeeting.type === 'site-visit' && (
                                  <div className="space-y-2">
                                    <div>
                                      <span className="text-sm font-medium">Address:</span>
                                      <div className="flex items-center gap-2 mt-1">
                                        <code className="text-sm bg-white px-2 py-1 rounded flex-1">
                                          {selectedMeeting.meetingDetails.address}
                                        </code>
                                        <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.address!)}>
                                          <Copy className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    </div>
                                    {selectedMeeting.meetingDetails.meetingPoint && (
                                      <div>
                                        <span className="text-sm font-medium">Meeting Point:</span>
                                        <p className="text-sm text-muted-foreground mt-1">{selectedMeeting.meetingDetails.meetingPoint}</p>
                                      </div>
                                    )}
                                    {selectedMeeting.meetingDetails.parkingInfo && (
                                      <div>
                                        <span className="text-sm font-medium">Parking:</span>
                                        <p className="text-sm text-muted-foreground mt-1">{selectedMeeting.meetingDetails.parkingInfo}</p>
                                      </div>
                                    )}
                                    {selectedMeeting.meetingDetails.contactNumber && (
                                      <div>
                                        <span className="text-sm font-medium">Contact:</span>
                                        <div className="flex items-center gap-2 mt-1">
                                          <code className="text-sm bg-white px-2 py-1 rounded">
                                            {selectedMeeting.meetingDetails.contactNumber}
                                          </code>
                                          <Button size="sm" variant="ghost" onClick={() => copyToClipboard(selectedMeeting.meetingDetails.contactNumber!)}>
                                            <Copy className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Organizer */}
                            <div>
                              <h4 className="font-semibold mb-2">Organizer</h4>
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <Users className="h-4 w-4 text-blue-600" />
                                </div>
                                <div>
                                  <div className="font-medium">{selectedMeeting.organizerName}</div>
                                  <div className="text-sm text-muted-foreground">{selectedMeeting.organizerEmail}</div>
                                </div>
                              </div>
                            </div>

                            {/* Attendees */}
                            <div>
                              <h4 className="font-semibold mb-2">Attendees ({selectedMeeting.attendees.length})</h4>
                              <div className="space-y-2">
                                {selectedMeeting.attendees.map((attendee: any, index: number) => (
                                  <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                                        <span className="text-xs">{attendee.name.charAt(0)}</span>
                                      </div>
                                      <div>
                                        <div className="text-sm font-medium">{attendee.name}</div>
                                        <div className="text-xs text-muted-foreground">{attendee.email}</div>
                                      </div>
                                    </div>
                                    <Badge variant={
                                      attendee.status === 'accepted' ? 'default' :
                                      attendee.status === 'tentative' ? 'secondary' : 'outline'
                                    }>
                                      {attendee.status}
                                    </Badge>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Agenda */}
                            <div>
                              <h4 className="font-semibold mb-2">Agenda</h4>
                              <ul className="space-y-1">
                                {selectedMeeting.agenda.map((item: string, index: number) => (
                                  <li key={index} className="text-sm flex items-center gap-2">
                                    <CheckCircle className="h-3 w-3 text-green-500" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Attachments */}
                            {selectedMeeting.attachments.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-2">Attachments</h4>
                                <div className="space-y-2">
                                  {selectedMeeting.attachments.map((attachment: any) => (
                                    <div key={attachment.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                      <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                                          <ExternalLink className="h-3 w-3 text-blue-600" />
                                        </div>
                                        <div>
                                          <div className="text-sm font-medium">{attachment.name}</div>
                                          <div className="text-xs text-muted-foreground">{attachment.size}</div>
                                        </div>
                                      </div>
                                      <Button size="sm" variant="ghost">
                                        <Download className="h-3 w-3 mr-1" />
                                        Download
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t">
                              <Button onClick={() => joinMeeting(selectedMeeting)} className="flex-1">
                                {selectedMeeting.type === 'video' && <Video className="h-4 w-4 mr-2" />}
                                {selectedMeeting.type === 'phone' && <Phone className="h-4 w-4 mr-2" />}
                                {selectedMeeting.type === 'site-visit' && <MapPin className="h-4 w-4 mr-2" />}
                                {selectedMeeting.type === 'video' ? 'Join Video Call' :
                                 selectedMeeting.type === 'phone' ? 'Call Now' :
                                 selectedMeeting.type === 'site-visit' ? 'Get Directions' : 'Join Meeting'}
                              </Button>
                              <Button variant="outline">
                                <Calendar className="h-4 w-4 mr-2" />
                                Add to Calendar
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    <Button size="sm" onClick={() => joinMeeting(meeting)}>
                      {meeting.type === 'video' && 'Join Meeting'}
                      {meeting.type === 'phone' && 'Call In'}
                      {meeting.type === 'site-visit' && 'Get Directions'}
                      {meeting.type === 'in-person' && 'Get Directions'}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{meeting.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {meeting.attendees.length} attendees
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {meeting.duration} minutes
                    </span>
                    {meeting.attachments.length > 0 && (
                      <span className="flex items-center gap-1">
                        <ExternalLink className="h-3 w-3" />
                        {meeting.attachments.length} attachments
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {meeting.reminders.email && <Bell className="h-3 w-3 text-blue-500" />}
                    {meeting.reminders.sms && <Phone className="h-3 w-3 text-green-500" />}
                    <Badge variant="outline" className="text-xs">
                      Organizer: {meeting.organizerName}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {upcomingMeetings.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No upcoming meetings</h3>
                <p className="text-muted-foreground mb-4">
                  You don't have any scheduled meetings at the moment.
                </p>
                <Button>
                  <Calendar className="h-4 w-4 mr-2" />
                  Request Meeting
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Past Meetings</h3>
            <p className="text-muted-foreground">
              Past meeting history and recordings will appear here.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Calendar View</h3>
            <p className="text-muted-foreground">
              Calendar integration coming soon.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}