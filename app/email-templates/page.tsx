"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { 
  Mail, 
  Send, 
  Eye, 
  Download, 
  Copy, 
  Edit3, 
  Settings,
  FileText,
  Users,
  DollarSign,
  Building,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Info,
  Bell,
  Zap,
  TrendingUp,
  RefreshCw,
  Shield,
  UserPlus,
  CreditCard,
  PiggyBank,
  MessageSquare
} from "lucide-react"
import { allEmailTemplates, type TemplateData, type EmailTemplateCategory, type EmailTemplateDefinition } from "@/lib/all-email-templates"

export default function EmailTemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState<EmailTemplateCategory>("authentication")
  const [selectedTemplate, setSelectedTemplate] = useState("welcome")
  const [previewData, setPreviewData] = useState<TemplateData>({
    recipientName: "John Smith",
    recipientEmail: "john.smith@example.com",
    firstName: "John",
    lastName: "Smith",
    projectName: "Hardy Street Duplex",
    amount: "100000",
    platformName: "Luxivana",
    verificationUrl: "https://luxivana.com/verify",
    dashboardUrl: "https://luxivana.com/dashboard",
    rejectionReason: "Document quality needs improvement",
    developerName: "Premium Developments",
    managerName: "Sarah Johnson",
    acceptUrl: "https://luxivana.com/accept",
    teamUrl: "https://luxivana.com/team",
    resubmitUrl: "https://luxivana.com/kyc",
    meetingUrl: "https://luxivana.com/meetings/123",
    meetingDate: "2024-12-15",
    meetingTime: "2:00 PM",
    transactionId: "TXN-123456789",
    completionDate: "2024-12-31",
    quarter: "Q4",
    year: "2024",
    distributionAmount: "125000",
    reinvestmentAmount: "75000",
    updateSummary: "Project is on track with 85% completion",
    milestoneTitle: "Foundation Complete",
    paymentDueDate: "2024-12-01"
  })
  const [showPreview, setShowPreview] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("browse")

  const categories = [
    { id: "authentication", name: "Authentication", icon: Shield, count: 3 },
    { id: "kyc", name: "KYC & Verification", icon: CheckCircle, count: 4 },
    { id: "invitations", name: "Team Invitations", icon: UserPlus, count: 3 },
    { id: "investment", name: "Investment Process", icon: DollarSign, count: 5 },
    { id: "payment", name: "Payment & Transactions", icon: CreditCard, count: 4 },
    { id: "project_updates", name: "Project Updates", icon: Building, count: 3 },
    { id: "meetings", name: "Meetings & Events", icon: Calendar, count: 4 },
    { id: "distributions", name: "Return Distributions", icon: PiggyBank, count: 4 },
    { id: "milestones", name: "Milestone Notifications", icon: TrendingUp, count: 3 },
    { id: "communications", name: "General Communications", icon: MessageSquare, count: 5 },
    { id: "admin", name: "Admin Notifications", icon: Settings, count: 6 }
  ]

  const filteredTemplates = allEmailTemplates.filter((template: EmailTemplateDefinition) => {
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    const matchesSearch = searchQuery === "" || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const selectedTemplateData = allEmailTemplates.find((t: EmailTemplateDefinition) => t.id === selectedTemplate)

  const generatePreview = () => {
    if (!selectedTemplateData) return null
    try {
      const template = selectedTemplateData.generator(previewData)
      return template
    } catch (error) {
      console.error("Error generating template:", error)
      return null
    }
  }

  const template = showPreview && selectedTemplateData ? generatePreview() : null

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const exportTemplate = (templateId: string) => {
    const template = allEmailTemplates.find(t => t.id === templateId)
    if (template) {
      const exportData = {
        ...template,
        sampleData: previewData,
        generatedAt: new Date().toISOString()
      }
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${template.id}-template.json`
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  const sendTestEmail = () => {
    if (selectedTemplateData) {
      console.log("Sending test email:", {
        template: selectedTemplateData.id,
        to: previewData.recipientEmail,
        data: previewData
      })
      // In a real implementation, this would call your email service
      alert(`Test email would be sent to ${previewData.recipientEmail}`)
    }
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Mail className="w-8 h-8 text-blue-600" />
            Email Template Management
          </h1>
          <p className="text-muted-foreground">
            Centralized management for all email templates across the platform
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Global Settings
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1 max-w-md">
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{allEmailTemplates.length}</div>
                <div className="text-muted-foreground">Total Templates</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{categories.length}</div>
                <div className="text-muted-foreground">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {allEmailTemplates.reduce((sum, t) => sum + t.variables.length, 0)}
                </div>
                <div className="text-muted-foreground">Variables</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="browse">Browse Templates</TabsTrigger>
          <TabsTrigger value="preview">Template Preview</TabsTrigger>
          <TabsTrigger value="editor">Template Editor</TabsTrigger>
          <TabsTrigger value="analytics">Usage Analytics</TabsTrigger>
        </TabsList>

        {/* Browse Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Categories Sidebar */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory("all" as EmailTemplateCategory)}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    All Templates
                    <Badge variant="secondary" className="ml-auto">
                      {allEmailTemplates.length}
                    </Badge>
                  </Button>
                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setSelectedCategory(category.id as EmailTemplateCategory)}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {category.name}
                        <Badge variant="secondary" className="ml-auto">
                          {category.count}
                        </Badge>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Templates Grid */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  {selectedCategory === "all" ? "All Templates" : 
                   categories.find(c => c.id === selectedCategory)?.name}
                </h3>
                <Badge variant="outline">
                  {filteredTemplates.length} templates
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTemplates.map((template) => (
                  <Card 
                    key={template.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedTemplate === template.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            {template.name}
                            <Badge className={
                              template.status === 'active' ? 'bg-green-100 text-green-800' :
                              template.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }>
                              {template.status}
                            </Badge>
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {template.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1">
                          {template.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {template.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{template.tags.length - 3} more
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{template.variables.length} variables</span>
                          <span>Updated {template.lastUpdated}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={(e) => {
                            e.stopPropagation()
                            setSelectedTemplate(template.id)
                            setShowPreview(true)
                            setActiveTab("preview")
                          }}>
                            <Eye className="w-3 h-3 mr-1" />
                            Preview
                          </Button>
                          <Button size="sm" variant="outline" onClick={(e) => {
                            e.stopPropagation()
                            copyToClipboard(template.id)
                          }}>
                            <Copy className="w-3 h-3 mr-1" />
                            Copy ID
                          </Button>
                          <Button size="sm" variant="outline" onClick={(e) => {
                            e.stopPropagation()
                            exportTemplate(template.id)
                          }}>
                            <Download className="w-3 h-3 mr-1" />
                            Export
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Template Preview Tab */}
        <TabsContent value="preview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Preview Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Preview Configuration</CardTitle>
                <CardDescription>
                  Select a template and customize the preview data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="template-select">Template</Label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select template" />
                    </SelectTrigger>
                    <SelectContent>
                      {allEmailTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedTemplateData && (
                  <div className="space-y-4">
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-3">Template Variables</h4>
                      <div className="grid gap-3">
                        {selectedTemplateData.variables.map((variable) => (
                          <div key={variable} className="space-y-1">
                            <Label className="text-sm">{variable.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</Label>
                            <Input
                              value={(previewData as any)[variable] || ''}
                              onChange={(e) => setPreviewData({
                                ...previewData,
                                [variable]: e.target.value
                              })}
                              placeholder={`Enter ${variable}`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />
                    <div className="flex gap-2">
                      <Button onClick={() => setShowPreview(true)} className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        Generate Preview
                      </Button>
                      <Button onClick={sendTestEmail} variant="outline">
                        <Send className="w-4 h-4 mr-2" />
                        Send Test
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Template Info */}
            {selectedTemplateData && (
              <Card>
                <CardHeader>
                  <CardTitle>Template Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Name</Label>
                    <p className="text-sm">{selectedTemplateData.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Description</Label>
                    <p className="text-sm text-muted-foreground">{selectedTemplateData.description}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Category</Label>
                    <Badge className="mt-1">{selectedTemplateData.category}</Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge className={
                      selectedTemplateData.status === 'active' ? 'bg-green-100 text-green-800 mt-1' :
                      selectedTemplateData.status === 'draft' ? 'bg-yellow-100 text-yellow-800 mt-1' :
                      'bg-gray-100 text-gray-800 mt-1'
                    }>
                      {selectedTemplateData.status}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Tags</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedTemplateData.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Variables ({selectedTemplateData.variables.length})</Label>
                    <div className="text-xs text-muted-foreground mt-1">
                      {selectedTemplateData.variables.join(", ")}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Preview Display */}
          {showPreview && template && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Email Preview
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">Subject: {template.subject}</Badge>
                    <Button size="sm" variant="outline" onClick={() => copyToClipboard(template.html)}>
                      <Copy className="w-3 h-3 mr-1" />
                      Copy HTML
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border rounded-lg p-6 bg-white min-h-[600px] overflow-y-auto">
                  <div dangerouslySetInnerHTML={{ __html: template.html }} />
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Template Editor Tab */}
        <TabsContent value="editor" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Template Editor</CardTitle>
              <CardDescription>
                Create and edit email templates (Coming Soon)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Edit3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Template Editor</h3>
                <p className="text-muted-foreground mb-4">
                  Advanced template editing capabilities will be available soon
                </p>
                <Button variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Notify me when available
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Templates Sent</p>
                    <p className="text-2xl font-bold">12,847</p>
                  </div>
                  <Send className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  +15% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Open Rate</p>
                    <p className="text-2xl font-bold">68.5%</p>
                  </div>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  +2.1% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Click Rate</p>
                    <p className="text-2xl font-bold">23.8%</p>
                  </div>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  +5.2% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Bounce Rate</p>
                    <p className="text-2xl font-bold">1.2%</p>
                  </div>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  -0.3% from last month
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Most Used Templates</CardTitle>
              <CardDescription>
                Top performing email templates by send volume
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Welcome Email", sends: 2847, category: "authentication", growth: 15 },
                  { name: "Investment Confirmation", sends: 1923, category: "investment", growth: 8 },
                  { name: "Quarterly Update", sends: 1567, category: "project_updates", growth: 22 },
                  { name: "Payment Confirmation", sends: 1234, category: "payment", growth: -3 },
                  { name: "Meeting Invitation", sends: 987, category: "meetings", growth: 12 }
                ].map((template, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{template.name}</p>
                        <p className="text-sm text-muted-foreground">{template.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{template.sends.toLocaleString()}</p>
                      <p className={`text-sm ${template.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {template.growth >= 0 ? '+' : ''}{template.growth}%
                      </p>
                    </div>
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