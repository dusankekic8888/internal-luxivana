"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload, File, CheckCircle, XCircle, Clock } from "lucide-react"
import type { KYCDocument } from "@/lib/types"

interface DocumentUploadProps {
  documentType: "identity" | "address" | "financial" | "business"
  onUpload: (file: File, documentType: string) => Promise<void>
  existingDocuments: KYCDocument[]
}

export function DocumentUpload({ documentType, onUpload, existingDocuments }: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState("")

  const documentTypeLabels = {
    identity: "Identity Documents",
    address: "Proof of Address",
    financial: "Financial Documents",
    business: "Business Documents",
  }

  const documentTypeDescriptions = {
    identity: "Government-issued ID, passport, or driver's license",
    address: "Utility bill, bank statement, or lease agreement",
    financial: "Bank statements, tax returns, or income verification",
    business: "Business registration, articles of incorporation",
  }

  const acceptedFileTypes = {
    "image/*": [".jpeg", ".jpg", ".png"],
    "application/pdf": [".pdf"],
  }

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return

      const file = acceptedFiles[0]
      setError("")
      setUploading(true)
      setUploadProgress(0)

      try {
        // Simulate upload progress
        const progressInterval = setInterval(() => {
          setUploadProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval)
              return 90
            }
            return prev + 10
          })
        }, 200)

        await onUpload(file, documentType)

        clearInterval(progressInterval)
        setUploadProgress(100)

        setTimeout(() => {
          setUploading(false)
          setUploadProgress(0)
        }, 1000)
      } catch (err) {
        setError("Upload failed. Please try again.")
        setUploading(false)
        setUploadProgress(0)
      }
    },
    [documentType, onUpload],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes,
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const existingDoc = existingDocuments.find((doc) => doc.documentType === documentType)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "submitted":
        return <Clock className="h-4 w-4 text-amber-600" />
      default:
        return <Upload className="h-4 w-4 text-muted-foreground" />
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
            <div className="flex items-center gap-3">
              <File className="h-4 w-4" />
              <div>
                <p className="font-medium text-sm">{existingDoc.fileName}</p>
                <p className="text-xs text-muted-foreground">
                  Uploaded {new Date(existingDoc.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <Badge className={getStatusColor(existingDoc.status)}>{existingDoc.status}</Badge>
          </div>
        )}

        {existingDoc?.status === "rejected" && existingDoc.rejectionReason && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Rejected:</strong> {existingDoc.rejectionReason}
            </AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {uploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} />
          </div>
        )}

        {(!existingDoc || existingDoc.status === "rejected") && !uploading && (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            {isDragActive ? (
              <p className="text-sm">Drop the file here...</p>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-medium">Drag & drop a file here, or click to select</p>
                <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
              </div>
            )}
          </div>
        )}

        {existingDoc?.status === "approved" && (
          <div className="text-center py-4">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="text-sm font-medium text-green-700">Document Approved</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
