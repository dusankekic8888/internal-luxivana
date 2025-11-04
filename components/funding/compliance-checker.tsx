"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Shield, CheckCircle, XCircle, AlertTriangle, Clock, FileText } from "lucide-react"
import type { ComplianceCheck, ComplianceCheckType } from "@/lib/funding-types"

interface ComplianceCheckerProps {
  fundingRequestId: string
  onComplianceUpdate: (checks: ComplianceCheck[]) => void
}

export function ComplianceChecker({ fundingRequestId, onComplianceUpdate }: ComplianceCheckerProps) {
  const [checks, setChecks] = useState<ComplianceCheck[]>([
    {
      id: "kyc-1",
      type: "kyc",
      status: "passed",
      checkedBy: "compliance-officer-1",
      checkedAt: new Date("2024-02-20"),
      notes: "All KYC documentation verified and approved",
    },
    {
      id: "aml-1",
      type: "aml",
      status: "passed",
      checkedBy: "aml-specialist-1",
      checkedAt: new Date("2024-02-20"),
      notes: "AML screening completed, no red flags identified",
    },
    {
      id: "reg-1",
      type: "regulatory",
      status: "pending",
      checkedBy: "regulatory-team-1",
      checkedAt: new Date("2024-02-22"),
    },
    {
      id: "fin-1",
      type: "financial",
      status: "requires_review",
      checkedBy: "financial-analyst-1",
      checkedAt: new Date("2024-02-21"),
      notes: "Budget variance requires additional review",
      requiredActions: ["Provide updated budget breakdown", "Justify cost overruns"],
    },
    {
      id: "tech-1",
      type: "technical",
      status: "passed",
      checkedBy: "technical-lead-1",
      checkedAt: new Date("2024-02-19"),
      notes: "Technical milestone completion verified",
    },
  ])

  const [activeCheck, setActiveCheck] = useState<string | null>(null)
  const [reviewNotes, setReviewNotes] = useState("")

  const getCheckIcon = (status: ComplianceCheck["status"]) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "failed":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "requires_review":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      default:
        return <Clock className="h-5 w-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: ComplianceCheck["status"]) => {
    switch (status) {
      case "passed":
        return "bg-green-100 text-green-800"
      case "failed":
        return "bg-red-100 text-red-800"
      case "requires_review":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCheckTypeLabel = (type: ComplianceCheckType) => {
    switch (type) {
      case "kyc":
        return "KYC Verification"
      case "aml":
        return "AML Screening"
      case "regulatory":
        return "Regulatory Compliance"
      case "financial":
        return "Financial Review"
      case "technical":
        return "Technical Verification"
      default:
        return type
    }
  }

  const updateCheckStatus = (checkId: string, status: ComplianceCheck["status"]) => {
    const updatedChecks = checks.map((check) =>
      check.id === checkId
        ? {
            ...check,
            status,
            notes: reviewNotes,
            checkedAt: new Date(),
          }
        : check,
    )
    setChecks(updatedChecks)
    onComplianceUpdate(updatedChecks)
    setActiveCheck(null)
    setReviewNotes("")
  }

  const overallProgress = (checks.filter((c) => c.status === "passed").length / checks.length) * 100
  const allPassed = checks.every((c) => c.status === "passed")
  const hasFailed = checks.some((c) => c.status === "failed")
  const requiresReview = checks.some((c) => c.status === "requires_review")

  return (
    <div className="space-y-6">
      {/* Overall Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Compliance Status
              </CardTitle>
              <CardDescription>Overall compliance verification progress</CardDescription>
            </div>
            <Badge
              className={
                allPassed
                  ? "bg-green-100 text-green-800"
                  : hasFailed
                    ? "bg-red-100 text-red-800"
                    : requiresReview
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
              }
            >
              {allPassed
                ? "All Checks Passed"
                : hasFailed
                  ? "Failed Checks"
                  : requiresReview
                    ? "Requires Review"
                    : "In Progress"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Compliance Progress</span>
              <span>{Math.round(overallProgress)}% Complete</span>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <p className="text-xs text-muted-foreground">
              {checks.filter((c) => c.status === "passed").length} of {checks.length} checks completed
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Individual Checks */}
      <div className="space-y-4">
        {checks.map((check) => (
          <Card key={check.id} className={activeCheck === check.id ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getCheckIcon(check.status)}
                  <div>
                    <h4 className="font-semibold">{getCheckTypeLabel(check.type)}</h4>
                    <p className="text-sm text-muted-foreground">
                      Checked by {check.checkedBy} • {check.checkedAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(check.status)}>{check.status.replace("_", " ")}</Badge>
                  {check.status === "pending" && (
                    <Button variant="outline" size="sm" onClick={() => setActiveCheck(check.id)}>
                      Review
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            {(check.notes || check.requiredActions || activeCheck === check.id) && (
              <CardContent className="space-y-4">
                {check.notes && (
                  <div>
                    <h5 className="text-sm font-medium mb-1">Notes</h5>
                    <p className="text-sm text-muted-foreground">{check.notes}</p>
                  </div>
                )}

                {check.requiredActions && check.requiredActions.length > 0 && (
                  <div>
                    <h5 className="text-sm font-medium mb-2">Required Actions</h5>
                    <ul className="space-y-1">
                      {check.requiredActions.map((action, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-yellow-600">•</span>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeCheck === check.id && (
                  <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                    <div className="space-y-2">
                      <Label htmlFor="reviewNotes">Review Notes</Label>
                      <Textarea
                        id="reviewNotes"
                        placeholder="Add your review notes..."
                        value={reviewNotes}
                        onChange={(e) => setReviewNotes(e.target.value)}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => updateCheckStatus(check.id, "passed")}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Pass
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => updateCheckStatus(check.id, "failed")}>
                        <XCircle className="h-3 w-3 mr-1" />
                        Fail
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => updateCheckStatus(check.id, "requires_review")}
                      >
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Needs Review
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setActiveCheck(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Summary Actions */}
      {allPassed && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800">All compliance checks passed</span>
              </div>
              <Button className="bg-green-600 hover:bg-green-700">
                <FileText className="h-4 w-4 mr-2" />
                Approve Funding Release
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
