"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Shield, 
  Camera, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  Upload, 
  Eye, 
  Download,
  RefreshCw,
  Building,
  User,
  Camera as CameraIcon,
  CircleCheck,
  Circle,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Home,
  Briefcase
} from 'lucide-react'
import { format } from 'date-fns'
import { 
  KYCVerificationSession,
  KYCDocumentType,
  KYCStatus,
  UserRole,
  VerificationDocument,
  BusinessVerificationData,
  PersonalVerificationData
} from '@/lib/admin-types'

interface KYCVerificationComponentProps {
  userId: string
  userRole: UserRole
  currentKYCStatus: KYCStatus
  onStartVerification: (userId: string, verificationType: 'individual' | 'business') => Promise<string>
  onCompleteVerification: (sessionId: string) => void
  onManualReview: (userId: string, notes: string) => void
  stripePublishableKey: string
  existingSession?: KYCVerificationSession
}

// Mock verification data for demonstration
const mockPersonalData: PersonalVerificationData = {
  firstName: "Sarah",
  lastName: "Wilson",
  dateOfBirth: "1985-06-15",
  address: {
    line1: "123 Collins Street",
    line2: "Suite 456",
    city: "Melbourne",
    state: "VIC",
    postalCode: "3000",
    country: "AU"
  },
  idNumber: "PA1234567",
  phoneNumber: "+61 2 8765 4321"
}

const mockBusinessData: BusinessVerificationData = {
  legalName: "Premium Developments Pty Ltd",
  businessType: "corporation",
  registrationNumber: "ACN 123 456 789",
  taxId: "ABN 12 345 678 901",
  address: {
    line1: "789 Business Street",
    city: "Sydney",
    state: "NSW",
    postalCode: "2000",
    country: "AU"
  },
  industry: "Real Estate Development",
  website: "https://premiumdev.com.au",
  directors: [
    {
      firstName: "Michael",
      lastName: "Johnson",
      dateOfBirth: "1975-03-20",
      ownershipPercentage: 100,
      address: {
        line1: "456 Director Street",
        city: "Sydney",
        state: "NSW",
        postalCode: "2001",
        country: "AU"
      }
    }
  ],
  ultimateBeneficialOwners: [
    {
      firstName: "Michael",
      lastName: "Johnson",
      dateOfBirth: "1975-03-20",
      ownershipPercentage: 100
    }
  ]
}

const mockDocuments: VerificationDocument[] = [
  {
    id: "doc_001",
    type: "passport",
    status: "verified",
    stripeFileId: "file_1OvKJ92eZvKYlo2CqE8h9K5o",
    submittedAt: new Date('2025-01-03'),
    verifiedAt: new Date('2025-01-03')
  },
  {
    id: "doc_002",
    type: "selfie",
    status: "verified",
    stripeFileId: "file_1OvKJ92eZvKYlo2CqE8h9K6p",
    submittedAt: new Date('2025-01-03'),
    verifiedAt: new Date('2025-01-03')
  }
]

export default function KYCVerificationComponent({
  userId,
  userRole,
  currentKYCStatus,
  onStartVerification,
  onCompleteVerification,
  onManualReview,
  stripePublishableKey,
  existingSession
}: KYCVerificationComponentProps) {
  const [isStartingVerification, setIsStartingVerification] = useState(false)
  const [verificationSession, setVerificationSession] = useState<KYCVerificationSession | undefined>(existingSession)
  const [manualReviewNotes, setManualReviewNotes] = useState('')
  const [showManualReview, setShowManualReview] = useState(false)
  const [verificationType, setVerificationType] = useState<'individual' | 'business'>(
    userRole === 'developer' ? 'business' : 'individual'
  )

  const getStatusColor = (status: KYCStatus | string) => {
    switch (status) {
      case "verified": return "default"
      case "processing": return "secondary"
      case "requires_input": return "destructive"
      case "pending": return "secondary"
      case "rejected": return "destructive"
      case "expired": return "destructive"
      default: return "secondary"
    }
  }

  const getStatusIcon = (status: KYCStatus | string) => {
    switch (status) {
      case "verified": return CheckCircle
      case "processing": return Clock
      case "requires_input": return AlertTriangle
      case "pending": return Clock
      case "rejected": return XCircle
      case "expired": return XCircle
      default: return Clock
    }
  }

  const getDocumentTypeLabel = (type: KYCDocumentType) => {
    switch (type) {
      case "passport": return "Passport"
      case "drivers_license": return "Driver's License"
      case "national_id": return "National ID"
      case "selfie": return "Selfie"
      case "business_registration": return "Business Registration"
      case "tax_document": return "Tax Document"
      case "bank_statement": return "Bank Statement"
      case "utility_bill": return "Utility Bill"
      default: return type.replace('_', ' ')
    }
  }

  const handleStartVerification = async () => {
    setIsStartingVerification(true)
    try {
      const sessionUrl = await onStartVerification(userId, verificationType)
      // In a real implementation, you would redirect to the Stripe verification URL
      console.log('Redirecting to Stripe verification:', sessionUrl)
      
      // For demo purposes, simulate a session being created
      const mockSession: KYCVerificationSession = {
        id: `session_${Date.now()}`,
        userId,
        stripeSessionId: `vs_${Date.now()}`,
        sessionType: verificationType === 'business' ? 'company_verification' : 'document_and_selfie',
        status: 'processing',
        verificationUrl: sessionUrl,
        returnUrl: `${window.location.origin}/kyc/complete`,
        documentTypes: verificationType === 'business' 
          ? ["business_registration", "tax_document"] 
          : ["passport", "selfie"],
        requiredDocuments: verificationType === 'business'
          ? ["business_registration", "director_id", "tax_document"]
          : ["government_id", "selfie"],
        submittedDocuments: [],
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      setVerificationSession(mockSession)
    } catch (error) {
      console.error('Failed to start verification:', error)
    } finally {
      setIsStartingVerification(false)
    }
  }

  const handleManualReview = () => {
    onManualReview(userId, manualReviewNotes)
    setShowManualReview(false)
    setManualReviewNotes('')
  }

  const needsVerification = [
    'email_verification_required',
    'pending',
    'stripe_verification_pending',
    'stripe_verification_submitted'
  ].includes(currentKYCStatus)

  const canStartVerification = currentKYCStatus === 'email_verification_required' || 
                              currentKYCStatus === 'pending' ||
                              currentKYCStatus === 'stripe_verification_pending'

  const isVerified = currentKYCStatus === 'verified'
  const isRejected = currentKYCStatus === 'rejected'
  const needsManualReview = currentKYCStatus === 'manual_review'

  const StatusIcon = getStatusIcon(currentKYCStatus)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Shield className="h-5 w-5" />
          <h3 className="text-lg font-semibold">KYC Verification</h3>
          <Badge variant={getStatusColor(currentKYCStatus)}>
            <StatusIcon className="mr-1 h-3 w-3" />
            {currentKYCStatus.replace('_', ' ')}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {verificationType === 'business' 
            ? 'Business verification with Stripe Identity for enhanced security and compliance'
            : 'Individual verification with document and selfie validation'
          }
        </p>
      </div>

      {/* Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <StatusIcon className="h-4 w-4" />
            <span>Verification Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isVerified && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                KYC verification completed successfully. All identity checks have passed.
              </AlertDescription>
            </Alert>
          )}

          {isRejected && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                KYC verification was rejected. Please contact support or try again with different documents.
              </AlertDescription>
            </Alert>
          )}

          {needsManualReview && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                This verification requires manual review. Our team will review your documents within 24-48 hours.
              </AlertDescription>
            </Alert>
          )}

          {needsVerification && (
            <Alert>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                {currentKYCStatus === 'email_verification_required' 
                  ? 'Please verify your email address before starting KYC verification.'
                  : 'KYC verification is required to access platform features.'
                }
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Verification Type</Label>
              <Select 
                value={verificationType} 
                onValueChange={(value: 'individual' | 'business') => setVerificationType(value)}
                disabled={!!verificationSession || isVerified}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Individual Verification</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="business">
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4" />
                      <span>Business Verification</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>User Role</Label>
              <Input value={userRole.replace('_', ' ')} disabled />
            </div>
          </div>

          {canStartVerification && (
            <div className="flex space-x-2">
              <Button 
                onClick={handleStartVerification}
                disabled={isStartingVerification}
                className="flex-1"
              >
                {isStartingVerification ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Starting Verification...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2 h-4 w-4" />
                    Start {verificationType === 'business' ? 'Business' : 'Identity'} Verification
                  </>
                )}
              </Button>
            </div>
          )}

          {needsManualReview && (
            <div className="flex space-x-2">
              <Dialog open={showManualReview} onOpenChange={setShowManualReview}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Eye className="mr-2 h-4 w-4" />
                    Manual Review
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Manual Review</DialogTitle>
                    <DialogDescription>
                      Add notes for manual review of this user's KYC verification.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Review Notes</Label>
                      <Textarea
                        value={manualReviewNotes}
                        onChange={(e) => setManualReviewNotes(e.target.value)}
                        placeholder="Enter your review notes..."
                        rows={4}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowManualReview(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleManualReview} disabled={!manualReviewNotes.trim()}>
                      Submit Review
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Verification Session Details */}
      {verificationSession && (
        <Card>
          <CardHeader>
            <CardTitle>Verification Session</CardTitle>
            <CardDescription>
              Session ID: {verificationSession.stripeSessionId}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Session Type</Label>
                <div className="text-sm font-medium">{verificationSession.sessionType.replace('_', ' ')}</div>
              </div>
              <div>
                <Label>Status</Label>
                <Badge variant={getStatusColor(verificationSession.status)}>
                  {verificationSession.status}
                </Badge>
              </div>
              <div>
                <Label>Created</Label>
                <div className="text-sm">{format(verificationSession.createdAt, 'MMM dd, yyyy HH:mm')}</div>
              </div>
              <div>
                <Label>Expires</Label>
                <div className="text-sm">{format(verificationSession.expiresAt, 'MMM dd, yyyy HH:mm')}</div>
              </div>
            </div>

            {verificationSession.requiredDocuments && verificationSession.requiredDocuments.length > 0 && (
              <div>
                <Label>Required Documents</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {verificationSession.requiredDocuments.map((docType, index) => (
                    <Badge key={index} variant="outline">
                      {getDocumentTypeLabel(docType as KYCDocumentType)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {verificationSession.submittedDocuments && verificationSession.submittedDocuments.length > 0 && (
              <div>
                <Label>Submitted Documents</Label>
                <div className="space-y-2 mt-2">
                  {verificationSession.submittedDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-4 w-4" />
                        <div>
                          <div className="font-medium">{getDocumentTypeLabel(doc.type)}</div>
                          <div className="text-xs text-muted-foreground">
                            Submitted: {format(doc.submittedAt, 'MMM dd, yyyy HH:mm')}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(doc.status)}>
                          {doc.status}
                        </Badge>
                        {doc.verifiedAt && (
                          <div className="text-xs text-muted-foreground">
                            Verified: {format(doc.verifiedAt, 'MMM dd, yyyy HH:mm')}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {verificationSession.verificationUrl && verificationSession.status === 'requires_input' && (
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-900">Continue Verification</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  Your verification session is ready. Click the button below to continue with Stripe Identity.
                </p>
                <Button asChild size="sm">
                  <a href={verificationSession.verificationUrl} target="_blank" rel="noopener noreferrer">
                    <Upload className="mr-2 h-4 w-4" />
                    Continue Verification
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Mock Data Display */}
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Data</TabsTrigger>
          <TabsTrigger value="business">Business Data</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information (Sample Data)</CardTitle>
              <CardDescription>Sample data showing what would be collected during verification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input value={mockPersonalData.firstName} disabled />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input value={mockPersonalData.lastName} disabled />
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Input value={mockPersonalData.dateOfBirth} disabled />
                </div>
                <div>
                  <Label>ID Number</Label>
                  <Input value={mockPersonalData.idNumber} disabled />
                </div>
                <div>
                  <Label>Phone Number</Label>
                  <Input value={mockPersonalData.phoneNumber} disabled />
                </div>
              </div>
              
              <div>
                <Label>Address</Label>
                <div className="space-y-2">
                  <Input value={mockPersonalData.address.line1} disabled />
                  {mockPersonalData.address.line2 && (
                    <Input value={mockPersonalData.address.line2} disabled />
                  )}
                  <div className="grid grid-cols-3 gap-2">
                    <Input value={mockPersonalData.address.city} disabled />
                    <Input value={mockPersonalData.address.state} disabled />
                    <Input value={mockPersonalData.address.postalCode} disabled />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="business" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Business Information (Sample Data)</CardTitle>
              <CardDescription>Sample business verification data for developers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Legal Name</Label>
                  <Input value={mockBusinessData.legalName} disabled />
                </div>
                <div>
                  <Label>Business Type</Label>
                  <Input value={mockBusinessData.businessType} disabled />
                </div>
                <div>
                  <Label>Registration Number</Label>
                  <Input value={mockBusinessData.registrationNumber} disabled />
                </div>
                <div>
                  <Label>Tax ID</Label>
                  <Input value={mockBusinessData.taxId} disabled />
                </div>
                <div>
                  <Label>Industry</Label>
                  <Input value={mockBusinessData.industry} disabled />
                </div>
                <div>
                  <Label>Website</Label>
                  <Input value={mockBusinessData.website} disabled />
                </div>
              </div>

              <div>
                <Label>Business Address</Label>
                <div className="space-y-2">
                  <Input value={mockBusinessData.address.line1} disabled />
                  <div className="grid grid-cols-3 gap-2">
                    <Input value={mockBusinessData.address.city} disabled />
                    <Input value={mockBusinessData.address.state} disabled />
                    <Input value={mockBusinessData.address.postalCode} disabled />
                  </div>
                </div>
              </div>

              {mockBusinessData.directors && mockBusinessData.directors.length > 0 && (
                <div>
                  <Label>Directors</Label>
                  <div className="space-y-3 mt-2">
                    {mockBusinessData.directors.map((director, index) => (
                      <div key={index} className="border p-3 rounded">
                        <div className="grid grid-cols-3 gap-2">
                          <Input value={director.firstName} placeholder="First Name" disabled />
                          <Input value={director.lastName} placeholder="Last Name" disabled />
                          <Input value={`${director.ownershipPercentage}%`} placeholder="Ownership" disabled />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verification Documents (Sample)</CardTitle>
              <CardDescription>Sample documents that would be uploaded during verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockDocuments.map((doc) => {
                  const StatusIcon = getStatusIcon(doc.status)
                  return (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center space-x-3">
                        {doc.type === 'selfie' ? (
                          <CameraIcon className="h-8 w-8 text-muted-foreground" />
                        ) : (
                          <FileText className="h-8 w-8 text-muted-foreground" />
                        )}
                        <div>
                          <div className="font-medium">{getDocumentTypeLabel(doc.type)}</div>
                          <div className="text-sm text-muted-foreground">
                            File ID: {doc.stripeFileId}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Submitted: {format(doc.submittedAt, 'MMM dd, yyyy HH:mm')}
                            {doc.verifiedAt && (
                              <span> • Verified: {format(doc.verifiedAt, 'MMM dd, yyyy HH:mm')}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(doc.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {doc.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}