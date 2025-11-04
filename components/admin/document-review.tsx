"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, Eye, Download, Clock } from "lucide-react"
import type { KYCDocument, User } from "@/lib/types"
import { emailService } from "@/lib/email-service"

interface DocumentReviewProps {
  document: KYCDocument
  user: User
  onApprove: (documentId: string) => Promise<void>
  onReject: (documentId: string, reason: string) => Promise<void>
}

export function DocumentReview({ document, user, onApprove, onReject }: DocumentReviewProps) {
  const [isReviewOpen, setIsReviewOpen] = useState(false)
  const [rejectionReason, setRejectionReason] = useState("")
  const [loading, setLoading] = useState(false)

  const handleApprove = async () => {
    setLoading(true)
    try {
      await onApprove(document.id)
      await emailService.sendKYCApprovedEmail({
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      })
      setIsReviewOpen(false)
    } catch (error) {
      console.error("Failed to approve document:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    if (!rejectionReason.trim()) return

    setLoading(true)
    try {
      await onReject(document.id, rejectionReason)
      await emailService.sendKYCRejectedEmail({
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        rejectionReason,
      })
      setIsReviewOpen(false)
      setRejectionReason("")
    } catch (error) {
      console.error("Failed to reject document:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "submitted":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const documentTypeLabels = {
    identity: "Identity Document",
    address: "Proof of Address",
    financial: "Financial Document",
    business: "Business Document",
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{documentTypeLabels[document.documentType]}</CardTitle>
            <CardDescription>
              {user.firstName} {user.lastName} • {user.email}
            </CardDescription>
          </div>
          <Badge className={getStatusColor(document.status)}>{document.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{document.fileName}</span>
          <span className="text-muted-foreground">{new Date(document.uploadedAt).toLocaleDateString()}</span>
        </div>

        {document.status === "rejected" && document.rejectionReason && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Rejection Reason:</strong> {document.rejectionReason}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline" size="sm" className="flex-1 bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          {document.status === "submitted" && (
            <Dialog open={isReviewOpen} onOpenChange={setIsReviewOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="flex-1">
                  <Clock className="h-4 w-4 mr-2" />
                  Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Review Document</DialogTitle>
                  <DialogDescription>
                    Review and approve or reject this {documentTypeLabels[document.documentType].toLowerCase()}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm font-medium">{document.fileName}</div>
                    <div className="text-xs text-muted-foreground">
                      Submitted by {user.firstName} {user.lastName}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rejection-reason">Rejection Reason (if rejecting)</Label>
                    <Textarea
                      id="rejection-reason"
                      placeholder="Provide a clear reason for rejection..."
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>

                <DialogFooter className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleReject}
                    disabled={loading || !rejectionReason.trim()}
                    className="flex-1 bg-transparent"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    {loading ? "Rejecting..." : "Reject"}
                  </Button>
                  <Button onClick={handleApprove} disabled={loading} className="flex-1">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    {loading ? "Approving..." : "Approve"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
