"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, ExternalLink, CheckCircle, XCircle, Clock } from "lucide-react"
import { stripeIdentityService } from "@/lib/stripe-identity"
import type { KYCDocument } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"

interface StripeIdentityUploadProps {
  documentType: "identity" | "address" | "financial" | "business"
  existingDocuments: KYCDocument[]
  onVerificationComplete: (sessionId: string, status: string) => void
}

export function StripeIdentityUpload({
  documentType,
  existingDocuments,
  onVerificationComplete,
}: StripeIdentityUploadProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const documentTypeLabels = {
    identity: "Identity Verification",
    address: "Address Verification",
    financial: "Financial Verification",
    business: "Business Verification",
  }

  const documentTypeDescriptions = {
    identity: "Verify your identity with government-issued ID using Stripe's secure verification",
    address: "Verify your address with official documents",
    financial: "Verify your financial status and income",
    business: "Verify your business registration and documents",
  }

  const existingDoc = existingDocuments.find((doc) => doc.documentType === documentType)

  const handleStripeVerification = async () => {
    if (!user) return

    setLoading(true)
    setError("")

    try {
      const session = await stripeIdentityService.createVerificationSession(user.id, documentType)

      if (session.url) {
        window.location.href = session.url
      } else {
        throw new Error("No verification URL received")
      }
    } catch (err) {
      setError("Failed to start verification. Please try again.")
      console.error("Stripe verification error:", err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "submitted":
        return <Clock className="h-4 w-4 text-amber-600" />
      default:
        return <Shield className="h-4 w-4 text-muted-foreground" />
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getStatusIcon(existingDoc?.status || "pending")}
          {documentTypeLabels[documentType]}
        </CardTitle>
        <CardDescription>{documentTypeDescriptions[documentType]}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {existingDoc && (
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium text-sm">Stripe Identity Verification</p>
              <p className="text-xs text-muted-foreground">
                Completed {new Date(existingDoc.uploadedAt).toLocaleDateString()}
              </p>
            </div>
            <Badge className={getStatusColor(existingDoc.status)}>{existingDoc.status}</Badge>
          </div>
        )}

        {existingDoc?.status === "rejected" && existingDoc.rejectionReason && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Verification Failed:</strong> {existingDoc.rejectionReason}
            </AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {documentType === "identity" && (!existingDoc || existingDoc.status === "rejected") && (
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-blue-900">Secure Identity Verification</p>
                  <p className="text-blue-700 mt-1">
                    Powered by Stripe Identity - industry-leading document verification with live capture and selfie
                    matching.
                  </p>
                </div>
              </div>
            </div>

            <Button onClick={handleStripeVerification} disabled={loading} className="w-full" size="lg">
              {loading ? (
                "Starting Verification..."
              ) : (
                <>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Start Identity Verification
                </>
              )}
            </Button>
          </div>
        )}

        {documentType !== "identity" && (!existingDoc || existingDoc.status === "rejected") && (
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-3">
              Complete identity verification first to unlock additional document types.
            </p>
            <Button variant="outline" disabled>
              Identity Verification Required
            </Button>
          </div>
        )}

        {existingDoc?.status === "approved" && (
          <div className="text-center py-4">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm font-medium text-green-700">Verification Complete</p>
            <p className="text-xs text-muted-foreground mt-1">Verified by Stripe Identity</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
