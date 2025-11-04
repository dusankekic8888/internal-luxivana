"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { emailService } from "@/lib/email-service"
import { Mail, CheckCircle, RefreshCw } from "lucide-react"

export function EmailQueue() {
  const [emailQueue, setEmailQueue] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const loadEmailQueue = () => {
    setLoading(true)
    const queue = emailService.getEmailQueue()
    setEmailQueue(queue)
    setLoading(false)
  }

  useEffect(() => {
    loadEmailQueue()
  }, [])

  const getTemplateLabel = (template: string) => {
    const labels: Record<string, string> = {
      welcome: "Welcome Email",
      emailVerification: "Email Verification",
      kycSubmitted: "KYC Submitted",
      kycApproved: "KYC Approved",
      kycRejected: "KYC Rejected",
      propertyManagerInvitation: "Property Manager Invitation",
      invitationAccepted: "Invitation Accepted",
    }
    return labels[template] || template
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Email Queue
            </CardTitle>
            <CardDescription>Monitor sent and pending email communications</CardDescription>
          </div>
          <Button variant="outline" onClick={loadEmailQueue} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {emailQueue.length > 0 ? (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {emailQueue.map((email, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {email.data.firstName} {email.data.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">{email.to}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{getTemplateLabel(email.template)}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor("sent")}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Sent
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {email.data.sentAt ? new Date(email.data.sentAt).toLocaleString() : "Just now"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No emails in queue</p>
            <p className="text-sm">Sent emails will appear here</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
