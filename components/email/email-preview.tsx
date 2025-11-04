"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { emailTemplates, type EmailData } from "@/lib/email-templates"
import { Mail, Send, Eye } from "lucide-react"

export function EmailPreview() {
  const [selectedTemplate, setSelectedTemplate] = useState<keyof typeof emailTemplates>("welcome")
  const [previewData, setPreviewData] = useState<EmailData>({
    to: "user@example.com",
    firstName: "John",
    lastName: "Doe",
    verificationUrl: "https://platform.com/verify",
    dashboardUrl: "https://platform.com/dashboard",
    rejectionReason: "Document quality is unclear",
    developerName: "ABC Development",
    projectName: "Sunset Towers",
    managerName: "Jane Smith",
    acceptUrl: "https://platform.com/accept",
    teamUrl: "https://platform.com/team",
    resubmitUrl: "https://platform.com/kyc",
  })
  const [showPreview, setShowPreview] = useState(false)

  const templateOptions = [
    { value: "welcome", label: "Welcome Email" },
    { value: "emailVerification", label: "Email Verification" },
    { value: "kycSubmitted", label: "KYC Submitted" },
    { value: "kycApproved", label: "KYC Approved" },
    { value: "kycRejected", label: "KYC Rejected" },
    { value: "propertyManagerInvitation", label: "Property Manager Invitation" },
    { value: "invitationAccepted", label: "Invitation Accepted" },
  ]

  const generatePreview = () => {
    const template = emailTemplates[selectedTemplate](previewData)
    setShowPreview(true)
    return template
  }

  const template = showPreview ? generatePreview() : null

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Email Template Preview
          </CardTitle>
          <CardDescription>Preview and test email templates with custom data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="template">Email Template</Label>
              <Select
                value={selectedTemplate}
                onValueChange={(value: keyof typeof emailTemplates) => setSelectedTemplate(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  {templateOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Recipient Email</Label>
              <Input
                id="email"
                value={previewData.to}
                onChange={(e) => setPreviewData({ ...previewData, to: e.target.value })}
                placeholder="user@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={previewData.firstName}
                onChange={(e) => setPreviewData({ ...previewData, firstName: e.target.value })}
                placeholder="John"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={previewData.lastName}
                onChange={(e) => setPreviewData({ ...previewData, lastName: e.target.value })}
                placeholder="Doe"
              />
            </div>
          </div>

          {selectedTemplate === "kycRejected" && (
            <div className="space-y-2">
              <Label htmlFor="rejectionReason">Rejection Reason</Label>
              <Textarea
                id="rejectionReason"
                value={previewData.rejectionReason}
                onChange={(e) => setPreviewData({ ...previewData, rejectionReason: e.target.value })}
                placeholder="Reason for rejection..."
              />
            </div>
          )}

          {selectedTemplate === "propertyManagerInvitation" && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="developerName">Developer Name</Label>
                <Input
                  id="developerName"
                  value={previewData.developerName}
                  onChange={(e) => setPreviewData({ ...previewData, developerName: e.target.value })}
                  placeholder="ABC Development"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  value={previewData.projectName}
                  onChange={(e) => setPreviewData({ ...previewData, projectName: e.target.value })}
                  placeholder="Sunset Towers"
                />
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={() => setShowPreview(true)} variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button onClick={() => console.log("Send test email")}>
              <Send className="h-4 w-4 mr-2" />
              Send Test Email
            </Button>
          </div>
        </CardContent>
      </Card>

      {showPreview && template && (
        <Card>
          <CardHeader>
            <CardTitle>Email Preview</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Subject: {template.subject}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-4 bg-white">
              <div dangerouslySetInnerHTML={{ __html: template.html }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
