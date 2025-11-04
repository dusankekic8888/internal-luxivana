"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { 
  Mail,
  Send,
  Eye,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Edit,
  Copy,
  Users,
  MessageSquare,
  Paperclip
} from "lucide-react"
import { 
  InvestmentCommunication,
  CommunicationTemplate,
  InvestmentRequest
} from "@/lib/admin-types"
import { format } from "date-fns"

interface InvestmentCommunicationsProps {
  communications: InvestmentCommunication[]
  templates: CommunicationTemplate[]
  investmentRequests: InvestmentRequest[]
  onSendCommunication: (communication: Partial<InvestmentCommunication>) => void
  onCreateTemplate: (template: Partial<CommunicationTemplate>) => void
  onUpdateTemplate: (id: string, updates: Partial<CommunicationTemplate>) => void
  onBulkSend: (templateId: string, recipients: string[]) => void
}

export function InvestmentCommunications({
  communications,
  templates,
  investmentRequests,
  onSendCommunication,
  onCreateTemplate,
  onUpdateTemplate,
  onBulkSend
}: InvestmentCommunicationsProps) {
  const [createTemplateDialog, setCreateTemplateDialog] = useState(false)
  const [sendCommunicationDialog, setSendCommunicationDialog] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<CommunicationTemplate | null>(null)
  const [selectedRequest, setSelectedRequest] = useState<InvestmentRequest | null>(null)

  const [templateForm, setTemplateForm] = useState({
    name: "",
    type: "investment_request_confirmation" as const,
    subject: "",
    htmlContent: "",
    textContent: ""
  })

  const [communicationForm, setCommunicationForm] = useState({
    recipientEmail: "",
    templateId: "",
    subject: "",
    content: "",
    variables: {} as Record<string, any>
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": case "opened": case "clicked": return "bg-green-100 text-green-800"
      case "sent": case "queued": return "bg-blue-100 text-blue-800"
      case "failed": return "bg-red-100 text-red-800"
      case "draft": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "investment_request_summary": return <FileText className="h-4 w-4" />
      case "investment_request_confirmation": return <CheckCircle className="h-4 w-4" />
      case "investment_acceptance": return <CheckCircle className="h-4 w-4 text-green-600" />
      case "investment_rejection": return <XCircle className="h-4 w-4 text-red-600" />
      case "payment_reminder": return <Clock className="h-4 w-4 text-yellow-600" />
      default: return <Mail className="h-4 w-4" />
    }
  }

  const defaultTemplates = {
    investment_request_summary: {
      subject: "Investment Request Summary - \{\{projectName\}\}",
      content: `Dear \{\{investorName\}\},

Thank you for your interest in investing in \{\{projectName\}\}. Here's a summary of your investment request:

Investment Details:
- Project: \{\{projectName\}\}
- Investment Type: \{\{investmentType\}\}
- Requested Amount: $\{\{requestedAmount\}\}
- Submission Date: \{\{submissionDate\}\}

Your request is currently under review. We will notify you within 2-3 business days regarding the status of your application.

If you have any questions, please don't hesitate to contact us.

Best regards,
Luxivana Investment Team`
    },
    investment_request_confirmation: {
      subject: "Investment Request Received - \{\{projectName\}\}",
      content: `Dear \{\{investorName\}\},

We have successfully received your investment request for \{\{projectName\}\}.

Request Details:
- Request ID: \{\{requestId\}\}
- Amount: $\{\{requestedAmount\}\}
- Received: \{\{submissionDate\}\}

What happens next:
1. Our team will review your request within 2-3 business days
2. We'll verify your investor profile and KYC status
3. You'll receive notification of our decision
4. If approved, payment instructions will be provided

You can track the status of your request in your investor dashboard.

Thank you for choosing Luxivana.

Best regards,
Luxivana Investment Team`
    },
    investment_acceptance: {
      subject: "Investment Approved - Welcome to \{\{projectName\}\}!",
      content: `Dear \{\{investorName\}\},

Congratulations! Your investment request for \{\{projectName\}\} has been approved.

Investment Summary:
- Project: \{\{projectName\}\}
- Investment Amount: $\{\{finalAmount\}\}
- Investment Type: \{\{investmentType\}\}
- Expected Returns: \{\{expectedReturns\}\}%

Next Steps:
1. Complete payment within 5 business days
2. Review and sign investment documents
3. Receive your investment certificate
4. Regular project updates will be sent

Payment Instructions:
\{\{paymentInstructions\}\}

Welcome to the Luxivana investor community!

Best regards,
Luxivana Investment Team`
    },
    investment_rejection: {
      subject: "Investment Request Update - \{\{projectName\}\}",
      content: `Dear \{\{investorName\}\},

Thank you for your interest in \{\{projectName\}\}. After careful review, we regret to inform you that we cannot approve your investment request at this time.

Reason: \{\{rejectionReason\}\}

Alternative Options:
- Review other available investment opportunities
- Update your investor profile to meet requirements
- Contact our team for personalized investment advice

We appreciate your interest in Luxivana and encourage you to explore other opportunities that may be suitable for your investment profile.

Best regards,
Luxivana Investment Team`
    }
  }

  const handleCreateTemplate = () => {
    if (!templateForm.name || !templateForm.subject) return

    onCreateTemplate({
      name: templateForm.name,
      type: templateForm.type,
      subject: templateForm.subject,
      htmlContent: templateForm.htmlContent,
      textContent: templateForm.textContent,
      variables: extractVariables(templateForm.subject + " " + templateForm.htmlContent),
      isActive: true,
      version: "1.0"
    })

    setCreateTemplateDialog(false)
    setTemplateForm({
      name: "",
      type: "investment_request_confirmation",
      subject: "",
      htmlContent: "",
      textContent: ""
    })
  }

  const extractVariables = (content: string) => {
    const matches = content.match(/\{\{(\w+)\}\}/g) || []
    return matches.map(match => {
      const name = match.replace(/\{\{|\}\}/g, "")
      return {
        name,
        type: "string" as const,
        description: `Variable for ${name}`,
        required: true
      }
    })
  }

  const handleSendCommunication = () => {
    if (!communicationForm.recipientEmail || !communicationForm.subject) return

    onSendCommunication({
      investorId: selectedRequest?.investorId || "",
      investmentRequestId: selectedRequest?.id,
      type: "status_update",
      channel: "email",
      subject: communicationForm.subject,
      content: communicationForm.content,
      templateId: communicationForm.templateId || undefined,
      variables: communicationForm.variables
    })

    setSendCommunicationDialog(false)
    setCommunicationForm({
      recipientEmail: "",
      templateId: "",
      subject: "",
      content: "",
      variables: {}
    })
  }

  const useTemplate = (templateType: keyof typeof defaultTemplates) => {
    const template = defaultTemplates[templateType]
    setTemplateForm(prev => ({
      ...prev,
      subject: template.subject,
      htmlContent: template.content,
      textContent: template.content
    }))
  }

  // Filter communications by type
  const recentCommunications = communications.slice(0, 10)
  const pendingCommunications = communications.filter(c => c.status === "queued" || c.status === "draft")
  const failedCommunications = communications.filter(c => c.status === "failed")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Investment Communications
          </h3>
          <p className="text-sm text-muted-foreground">
            Manage investor communications, templates, and automated messages
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={sendCommunicationDialog} onOpenChange={setSendCommunicationDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Send className="h-4 w-4 mr-1" />
                Send Message
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Send Investment Communication</DialogTitle>
                <DialogDescription>
                  Send a message to an investor or investment request
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recipient-email">Recipient Email</Label>
                    <Input
                      id="recipient-email"
                      type="email"
                      value={communicationForm.recipientEmail}
                      onChange={(e) => setCommunicationForm(prev => ({ ...prev, recipientEmail: e.target.value }))}
                      placeholder="investor@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="communication-template">Template (Optional)</Label>
                    <Select 
                      value={communicationForm.templateId} 
                      onValueChange={(value: string) => setCommunicationForm(prev => ({ ...prev, templateId: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose template" />
                      </SelectTrigger>
                      <SelectContent>
                        {templates.filter(t => t.isActive).map(template => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="communication-subject">Subject</Label>
                  <Input
                    id="communication-subject"
                    value={communicationForm.subject}
                    onChange={(e) => setCommunicationForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Investment update for your request"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="communication-content">Message Content</Label>
                  <Textarea
                    id="communication-content"
                    value={communicationForm.content}
                    onChange={(e) => setCommunicationForm(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Write your message here..."
                    className="min-h-[200px]"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSendCommunicationDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSendCommunication}
                  disabled={!communicationForm.recipientEmail || !communicationForm.subject}
                >
                  <Send className="h-4 w-4 mr-1" />
                  Send Message
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={createTemplateDialog} onOpenChange={setCreateTemplateDialog}>
            <DialogTrigger asChild>
              <Button>
                <FileText className="h-4 w-4 mr-1" />
                Create Template
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Create Communication Template</DialogTitle>
                <DialogDescription>
                  Create a reusable template for investment communications
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="template-name">Template Name</Label>
                    <Input
                      id="template-name"
                      value={templateForm.name}
                      onChange={(e) => setTemplateForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Investment Approval Notification"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="template-type">Template Type</Label>
                    <Select 
                      value={templateForm.type} 
                      onValueChange={(value: any) => setTemplateForm(prev => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="investment_request_summary">Investment Request Summary</SelectItem>
                        <SelectItem value="investment_request_confirmation">Investment Request Confirmation</SelectItem>
                        <SelectItem value="investment_acceptance">Investment Acceptance</SelectItem>
                        <SelectItem value="investment_rejection">Investment Rejection</SelectItem>
                        <SelectItem value="payment_reminder">Payment Reminder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Quick Templates</Label>
                  <div className="flex gap-2">
                    {Object.keys(defaultTemplates).map(templateType => (
                      <Button
                        key={templateType}
                        variant="outline"
                        size="sm"
                        onClick={() => useTemplate(templateType as keyof typeof defaultTemplates)}
                      >
                        {templateType.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="template-subject">Subject Line</Label>
                  <Input
                    id="template-subject"
                    value={templateForm.subject}
                    onChange={(e) => setTemplateForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Investment Request Confirmation - {`{{projectName}}`}"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="template-content">Email Content</Label>
                  <Textarea
                    id="template-content"
                    value={templateForm.htmlContent}
                    onChange={(e) => setTemplateForm(prev => ({ 
                      ...prev, 
                      htmlContent: e.target.value,
                      textContent: e.target.value
                    }))}
                    placeholder="Dear {`{{investorName}}`}, ..."
                    className="min-h-[300px] font-mono text-sm"
                  />
                  <div className="text-xs text-muted-foreground">
                    Use {`{{variableName}}`} for dynamic content. Available variables: investorName, projectName, requestedAmount, submissionDate, etc.
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateTemplateDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateTemplate}
                  disabled={!templateForm.name || !templateForm.subject}
                >
                  Create Template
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
            <CardTitle className="text-sm font-medium">Recent Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {communications.length}
            </div>
            <p className="text-xs text-muted-foreground">Total sent</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {pendingCommunications.length}
            </div>
            <p className="text-xs text-muted-foreground">Queued/Draft</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {communications.length > 0 ? 
                Math.round((communications.filter(c => c.status === "delivered").length / communications.length) * 100) 
                : 0}%
            </div>
            <p className="text-xs text-muted-foreground">Successfully delivered</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {failedCommunications.length}
            </div>
            <p className="text-xs text-muted-foreground">Delivery failed</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="communications" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="communications">Recent Messages</TabsTrigger>
          <TabsTrigger value="templates">Templates ({templates.length})</TabsTrigger>
          <TabsTrigger value="automated">Automated Flows</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="communications" className="space-y-4">
          {recentCommunications.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No communications sent yet
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {recentCommunications.map((communication) => (
                <Card key={communication.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {getTypeIcon(communication.type)}
                          {communication.subject}
                        </CardTitle>
                        <CardDescription>
                          To: {communication.investorId} • 
                          {format(communication.sentAt || new Date(), "MMM dd, yyyy 'at' HH:mm")} •
                          Channel: {communication.channel}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(communication.status)}>
                          {communication.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm bg-muted/50 p-3 rounded">
                      {communication.content.substring(0, 200)}
                      {communication.content.length > 200 && "..."}
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Type:</span>
                        <div className="font-medium capitalize">{communication.type.replace(/_/g, " ")}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Tracking ID:</span>
                        <div className="font-medium font-mono text-xs">{communication.trackingId}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Template:</span>
                        <div className="font-medium">{communication.templateId ? "Yes" : "Manual"}</div>
                      </div>
                    </div>

                    {communication.status === "failed" && communication.failureReason && (
                      <Alert className="border-red-200 bg-red-50">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertTitle className="text-red-800">Delivery Failed</AlertTitle>
                        <AlertDescription className="text-red-700">
                          {communication.failureReason}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Full Message
                      </Button>
                      {communication.status === "failed" && (
                        <Button variant="outline" size="sm">
                          <Send className="h-4 w-4 mr-1" />
                          Retry Send
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-1" />
                        Copy Content
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          {templates.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No templates created yet
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {templates.map((template) => (
                <Card key={template.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <CardDescription>
                          {template.type.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())} • 
                          Version {template.version} • 
                          {template.isActive ? "Active" : "Inactive"}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={template.isActive ? "default" : "secondary"}>
                          {template.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="text-sm font-medium mb-1">Subject:</div>
                      <div className="text-sm bg-muted/50 p-2 rounded">{template.subject}</div>
                    </div>

                    <div>
                      <div className="text-sm font-medium mb-1">Variables:</div>
                      <div className="flex flex-wrap gap-1">
                        {template.variables.map((variable, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {`{${variable.name}}`}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit Template
                      </Button>
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-1" />
                        Duplicate
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-1" />
                        Bulk Send
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="automated" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Automated communication flows configuration
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="text-center py-8 text-muted-foreground">
            Communication analytics and performance metrics
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}