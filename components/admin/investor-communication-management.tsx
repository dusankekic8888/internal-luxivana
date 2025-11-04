"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MessageCircle,
  Plus,
  Send,
  Eye,
  Users,
  Pin,
  Reply,
  Heart,
  ThumbsUp,
  Paperclip,
  Bell,
  Settings,
  Search,
  Filter,
  MessageSquare,
  Megaphone,
  FileText,
  Calendar
} from "lucide-react"
import { InvestorCommunicationChannel, CommunicationMessage, Phase4CommunicationTemplate } from "@/lib/admin-types"
import { format } from "date-fns"

interface InvestorCommunicationManagementProps {
  channels: InvestorCommunicationChannel[]
  templates: Phase4CommunicationTemplate[]
  onCreateChannel: (channel: Partial<InvestorCommunicationChannel>) => void
  onSendMessage: (channelId: string, message: any) => void
  onSendNotification: (template: string, recipients: string[], data: any) => void
}

export function InvestorCommunicationManagement({
  channels,
  templates,
  onCreateChannel,
  onSendMessage,
  onSendNotification
}: InvestorCommunicationManagementProps) {
  const [createChannelDialog, setCreateChannelDialog] = useState(false)
  const [selectedChannel, setSelectedChannel] = useState<InvestorCommunicationChannel | null>(null)
  const [sendMessageDialog, setSendMessageDialog] = useState(false)
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const [channelForm, setChannelForm] = useState({
    projectId: "",
    projectName: "",
    channelType: "project_updates" as const,
    title: "",
    description: "",
    visibility: "all_investors" as const,
    allowInvestorMessages: true,
    requireModeration: false,
    autoNotifications: true
  })

  const [messageForm, setMessageForm] = useState({
    content: "",
    messageType: "text" as const,
    priority: "normal" as const,
    isPrivate: false,
    isPinned: false
  })

  // Filter channels
  const filteredChannels = channels.filter(channel => {
    const matchesSearch = 
      channel.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      channel.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      channel.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = filterType === "all" || channel.channelType === filterType
    
    return matchesSearch && matchesType
  })

  const getChannelTypeColor = (type: string) => {
    switch (type) {
      case "project_updates": return "bg-blue-100 text-blue-800"
      case "q_and_a": return "bg-green-100 text-green-800"
      case "announcements": return "bg-purple-100 text-purple-800"
      case "financial_reports": return "bg-yellow-100 text-yellow-800"
      case "compliance_updates": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getChannelTypeIcon = (type: string) => {
    switch (type) {
      case "project_updates": return <FileText className="h-4 w-4" />
      case "q_and_a": return <MessageSquare className="h-4 w-4" />
      case "announcements": return <Megaphone className="h-4 w-4" />
      case "financial_reports": return <FileText className="h-4 w-4" />
      case "compliance_updates": return <Bell className="h-4 w-4" />
      default: return <MessageCircle className="h-4 w-4" />
    }
  }

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case "announcement": return "bg-purple-100 text-purple-800"
      case "update": return "bg-blue-100 text-blue-800"
      case "question": return "bg-green-100 text-green-800"
      case "file_share": return "bg-orange-100 text-orange-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateChannel = () => {
    if (!channelForm.title || !channelForm.projectName) return

    const newChannel: Partial<InvestorCommunicationChannel> = {
      projectName: channelForm.projectName,
      channelType: channelForm.channelType,
      title: channelForm.title,
      description: channelForm.description,
      visibility: channelForm.visibility,
      allowInvestorMessages: channelForm.allowInvestorMessages,
      requireModeration: channelForm.requireModeration,
      autoNotifications: channelForm.autoNotifications,
      isActive: true,
      participants: [],
      messages: [],
      moderators: []
    }

    onCreateChannel(newChannel)
    setCreateChannelDialog(false)
    setChannelForm({
      projectId: "",
      projectName: "",
      channelType: "project_updates",
      title: "",
      description: "",
      visibility: "all_investors",
      allowInvestorMessages: true,
      requireModeration: false,
      autoNotifications: true
    })
  }

  const handleSendMessage = () => {
    if (!selectedChannel || !messageForm.content) return

    const newMessage = {
      content: messageForm.content,
      messageType: messageForm.messageType,
      priority: messageForm.priority,
      isPrivate: messageForm.isPrivate,
      isPinned: messageForm.isPinned,
      attachments: []
    }

    onSendMessage(selectedChannel.id, newMessage)
    setSendMessageDialog(false)
    setMessageForm({
      content: "",
      messageType: "text",
      priority: "normal",
      isPrivate: false,
      isPinned: false
    })
  }

  // Calculate summary statistics
  const totalChannels = channels.length
  const activeChannels = channels.filter(c => c.isActive).length
  const totalMessages = channels.reduce((sum, c) => sum + c.messages.length, 0)
  const unreadMessages = channels.reduce((sum, c) => {
    return sum + c.messages.filter(m => m.readBy.length === 0).length
  }, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Investor Communication Management
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage communication channels and direct investor messaging
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={sendMessageDialog} onOpenChange={setSendMessageDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" disabled={!selectedChannel}>
                <Send className="h-4 w-4 mr-1" />
                Send Message
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Send Message to Channel</DialogTitle>
                <DialogDescription>
                  Send a message to {selectedChannel?.title}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="message-type">Message Type</Label>
                    <Select 
                      value={messageForm.messageType} 
                      onValueChange={(value: any) => setMessageForm(prev => ({ ...prev, messageType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text Message</SelectItem>
                        <SelectItem value="announcement">Announcement</SelectItem>
                        <SelectItem value="update">Progress Update</SelectItem>
                        <SelectItem value="question">Question</SelectItem>
                        <SelectItem value="file_share">File Share</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message-priority">Priority</Label>
                    <Select 
                      value={messageForm.priority} 
                      onValueChange={(value: any) => setMessageForm(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message-content">Message Content</Label>
                  <Textarea
                    id="message-content"
                    value={messageForm.content}
                    onChange={(e) => setMessageForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Write your message here..."
                    className="min-h-[120px]"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={messageForm.isPrivate}
                      onChange={(e) => setMessageForm(prev => ({ ...prev, isPrivate: e.target.checked }))}
                    />
                    <span className="text-sm">Private message</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={messageForm.isPinned}
                      onChange={(e) => setMessageForm(prev => ({ ...prev, isPinned: e.target.checked }))}
                    />
                    <span className="text-sm">Pin message</span>
                  </label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSendMessageDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!messageForm.content}
                >
                  <Send className="h-4 w-4 mr-1" />
                  Send Message
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={createChannelDialog} onOpenChange={setCreateChannelDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-1" />
                Create Channel
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Communication Channel</DialogTitle>
                <DialogDescription>
                  Create a new communication channel for investors
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="channel-project">Project Name</Label>
                    <Input
                      id="channel-project"
                      value={channelForm.projectName}
                      onChange={(e) => setChannelForm(prev => ({ ...prev, projectName: e.target.value }))}
                      placeholder="Project name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="channel-type">Channel Type</Label>
                    <Select 
                      value={channelForm.channelType} 
                      onValueChange={(value: any) => setChannelForm(prev => ({ ...prev, channelType: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="project_updates">Project Updates</SelectItem>
                        <SelectItem value="q_and_a">Q&A</SelectItem>
                        <SelectItem value="announcements">Announcements</SelectItem>
                        <SelectItem value="financial_reports">Financial Reports</SelectItem>
                        <SelectItem value="compliance_updates">Compliance Updates</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="channel-title">Channel Title</Label>
                  <Input
                    id="channel-title"
                    value={channelForm.title}
                    onChange={(e) => setChannelForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Channel title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="channel-description">Description</Label>
                  <Textarea
                    id="channel-description"
                    value={channelForm.description}
                    onChange={(e) => setChannelForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description of the channel purpose"
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="channel-visibility">Visibility</Label>
                  <Select 
                    value={channelForm.visibility} 
                    onValueChange={(value: any) => setChannelForm(prev => ({ ...prev, visibility: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all_investors">All Investors</SelectItem>
                      <SelectItem value="specific_investors">Specific Investors</SelectItem>
                      <SelectItem value="verified_investors_only">Verified Investors Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-medium">Channel Settings</Label>
                  <div className="space-y-3">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={channelForm.allowInvestorMessages}
                        onChange={(e) => setChannelForm(prev => ({ ...prev, allowInvestorMessages: e.target.checked }))}
                      />
                      <span className="text-sm">Allow investor messages</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={channelForm.requireModeration}
                        onChange={(e) => setChannelForm(prev => ({ ...prev, requireModeration: e.target.checked }))}
                      />
                      <span className="text-sm">Require message moderation</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={channelForm.autoNotifications}
                        onChange={(e) => setChannelForm(prev => ({ ...prev, autoNotifications: e.target.checked }))}
                      />
                      <span className="text-sm">Auto-send notifications for new messages</span>
                    </label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateChannelDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateChannel}
                  disabled={!channelForm.title || !channelForm.projectName}
                >
                  Create Channel
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalChannels}</div>
            <p className="text-xs text-muted-foreground">Communication channels</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeChannels}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{totalMessages}</div>
            <p className="text-xs text-muted-foreground">All messages sent</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{unreadMessages}</div>
            <p className="text-xs text-muted-foreground">Requiring attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search channels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Channel Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="project_updates">Project Updates</SelectItem>
            <SelectItem value="q_and_a">Q&A</SelectItem>
            <SelectItem value="announcements">Announcements</SelectItem>
            <SelectItem value="financial_reports">Financial Reports</SelectItem>
            <SelectItem value="compliance_updates">Compliance Updates</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="channels" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="channels">Communication Channels</TabsTrigger>
          <TabsTrigger value="messages">Recent Messages</TabsTrigger>
          <TabsTrigger value="templates">Message Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="channels" className="space-y-4">
          <div className="grid gap-4">
            {filteredChannels.map((channel) => (
              <Card 
                key={channel.id} 
                className={`cursor-pointer transition-colors ${
                  selectedChannel?.id === channel.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedChannel(channel)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getChannelTypeIcon(channel.channelType)}
                        <CardTitle className="text-lg">{channel.title}</CardTitle>
                        <Badge className={getChannelTypeColor(channel.channelType)}>
                          {channel.channelType.replace("_", " ")}
                        </Badge>
                        {!channel.isActive && (
                          <Badge variant="secondary">Inactive</Badge>
                        )}
                      </div>
                      <CardDescription>
                        {channel.projectName} • Created {format(channel.createdAt, "MMM dd, yyyy")} •
                        Last activity {format(channel.lastActivity, "MMM dd, yyyy")}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {channel.visibility.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{channel.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Participants</div>
                      <div className="font-medium">{channel.participants.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Messages</div>
                      <div className="font-medium">{channel.messages.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Moderators</div>
                      <div className="font-medium">{channel.moderators.length}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Unread</div>
                      <div className="font-medium text-orange-600">
                        {channel.messages.filter(m => m.readBy.length === 0).length}
                      </div>
                    </div>
                  </div>

                  {/* Recent Messages Preview */}
                  {channel.messages.slice(0, 2).map((message) => (
                    <div key={message.id} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {message.senderName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{message.senderName}</span>
                          <Badge className={getMessageTypeColor(message.messageType)} variant="outline">
                            {message.messageType}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {format(message.createdAt, "MMM dd, HH:mm")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {message.content}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Reply className="h-3 w-3" />
                            {message.replies.length}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {message.reactions.length}
                          </span>
                          {message.isPinned && (
                            <span className="flex items-center gap-1 text-blue-600">
                              <Pin className="h-3 w-3" />
                              Pinned
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {channel.participants.length} participants
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        {channel.messages.length} messages
                      </span>
                      {channel.autoNotifications && (
                        <span className="flex items-center gap-1 text-green-600">
                          <Bell className="h-4 w-4" />
                          Auto-notify
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View Messages
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="h-4 w-4 mr-1" />
                        Settings
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredChannels.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No communication channels found matching your criteria
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="messages" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Recent messages across all channels
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Message templates for automated communications
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}