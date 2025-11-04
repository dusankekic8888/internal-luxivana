"use client"

import { useState, useEffect } from "react"
import { DocumentUpload } from "./document-upload"
import { KYCProgress } from "./kyc-progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { KYCDocument } from "@/lib/types"
import { useAuth } from "@/contexts/auth-context"
import { FileText, Shield, Clock, CheckCircle } from "lucide-react"
import { StripeIdentityUpload } from "./stripe-identity-upload"
import { stripeIdentityService } from "@/lib/stripe-identity"

export function KYCDashboard() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState<KYCDocument[]>([])
  const [loading, setLoading] = useState(false)

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate loading existing documents
    const mockDocuments: KYCDocument[] = [
      {
        id: "1",
        userId: user?.id || "1",
        documentType: "identity",
        fileName: "passport.pdf",
        fileUrl: "/mock/passport.pdf",
        status: "approved",
        uploadedAt: new Date("2024-01-15"),
        reviewedAt: new Date("2024-01-16"),
        reviewedBy: "admin@platform.com",
      },
    ]
    setDocuments(mockDocuments)
  }, [user?.id])

  const handleDocumentUpload = async (file: File, documentType: string) => {
    setLoading(true)

    // Simulate file upload
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newDocument: KYCDocument = {
      id: Date.now().toString(),
      userId: user?.id || "1",
      documentType: documentType as any,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      status: "submitted",
      uploadedAt: new Date(),
    }

    setDocuments((prev) => [...prev.filter((d) => d.documentType !== documentType), newDocument])
    setLoading(false)
  }

  const handleVerificationComplete = async (sessionId: string, status: string) => {
    try {
      const session = await stripeIdentityService.getVerificationSession(sessionId)
      const kycStatus = stripeIdentityService.mapStripeStatusToKYC(session.status)

      // Update document with Stripe verification results
      const newDocument: KYCDocument = {
        id: sessionId,
        userId: user?.id || "1",
        documentType: "identity",
        fileName: "Stripe Identity Verification",
        fileUrl: "",
        status: kycStatus,
        uploadedAt: new Date(),
        reviewedAt: kycStatus === "approved" ? new Date() : undefined,
        reviewedBy: kycStatus === "approved" ? "Stripe Identity" : undefined,
        rejectionReason: session.last_error?.reason,
      }

      setDocuments((prev) => [...prev.filter((d) => d.documentType !== "identity"), newDocument])
    } catch (error) {
      console.error("Failed to process verification result:", error)
    }
  }

  const documentTypes = [
    {
      type: "identity" as const,
      title: "Identity Verification",
      description: "Government-issued identification",
      icon: <Shield className="h-5 w-5" />,
    },
    {
      type: "address" as const,
      title: "Address Verification",
      description: "Proof of residential address",
      icon: <FileText className="h-5 w-5" />,
    },
    {
      type: "financial" as const,
      title: "Financial Verification",
      description: "Income and financial status",
      icon: <CheckCircle className="h-5 w-5" />,
    },
    {
      type: "business" as const,
      title: "Business Verification",
      description: "Business registration and documents",
      icon: <Clock className="h-5 w-5" />,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-balance">KYC Verification</h2>
          <p className="text-muted-foreground text-pretty">
            Complete your Know Your Customer verification to access all platform features
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="upload">Upload Documents</TabsTrigger>
              <TabsTrigger value="status">Review Status</TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {documentTypes.map((docType) =>
                  docType.type === "identity" ? (
                    <StripeIdentityUpload
                      key={docType.type}
                      documentType={docType.type}
                      existingDocuments={documents}
                      onVerificationComplete={handleVerificationComplete}
                    />
                  ) : (
                    <DocumentUpload
                      key={docType.type}
                      documentType={docType.type}
                      onUpload={handleDocumentUpload}
                      existingDocuments={documents}
                    />
                  ),
                )}
              </div>
            </TabsContent>

            <TabsContent value="status" className="space-y-6">
              <div className="grid gap-4">
                {documentTypes.map((docType) => {
                  const doc = documents.find((d) => d.documentType === docType.type)
                  return (
                    <Card key={docType.type}>
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          {docType.icon}
                          {docType.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {doc ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{doc.fileName}</span>
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  doc.status === "approved"
                                    ? "bg-green-100 text-green-800"
                                    : doc.status === "rejected"
                                      ? "bg-red-100 text-red-800"
                                      : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {doc.status}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                            </p>
                            {doc.rejectionReason && (
                              <p className="text-xs text-red-600">Reason: {doc.rejectionReason}</p>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No document uploaded</p>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <KYCProgress documents={documents} />
        </div>
      </div>
    </div>
  )
}
