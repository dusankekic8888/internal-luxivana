"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"
import type { KYCDocument } from "@/lib/types"

interface KYCProgressProps {
  documents: KYCDocument[]
}

export function KYCProgress({ documents }: KYCProgressProps) {
  const documentTypes = ["identity", "address", "financial", "business"]

  const getDocumentStatus = (type: string) => {
    const doc = documents.find((d) => d.documentType === type)
    return doc?.status || "pending"
  }

  const approvedCount = documentTypes.filter((type) => getDocumentStatus(type) === "approved").length
  const submittedCount = documentTypes.filter((type) =>
    ["submitted", "approved"].includes(getDocumentStatus(type)),
  ).length
  const rejectedCount = documentTypes.filter((type) => getDocumentStatus(type) === "rejected").length

  const progressPercentage = (approvedCount / documentTypes.length) * 100
  const submissionPercentage = (submittedCount / documentTypes.length) * 100

  const getOverallStatus = () => {
    if (approvedCount === documentTypes.length) return "approved"
    if (rejectedCount > 0) return "rejected"
    if (submittedCount > 0) return "in-review"
    return "pending"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "rejected":
        return <AlertCircle className="h-5 w-5 text-red-600" />
      case "in-review":
        return <Clock className="h-5 w-5 text-amber-600" />
      default:
        return <Clock className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "in-review":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const overallStatus = getOverallStatus()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getStatusIcon(overallStatus)}
          KYC Verification Progress
        </CardTitle>
        <CardDescription>Complete all document uploads for full verification</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span>
              {approvedCount}/{documentTypes.length} Approved
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Current Status:</span>
          <Badge className={getStatusColor(overallStatus)}>
            {overallStatus === "in-review" ? "Under Review" : overallStatus}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{submittedCount}</div>
            <div className="text-muted-foreground">Submitted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
            <div className="text-muted-foreground">Approved</div>
          </div>
        </div>

        {rejectedCount > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">
              <strong>{rejectedCount}</strong> document{rejectedCount > 1 ? "s" : ""} rejected. Please review and
              resubmit.
            </p>
          </div>
        )}

        {overallStatus === "approved" && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Congratulations!</strong> Your KYC verification is complete.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
