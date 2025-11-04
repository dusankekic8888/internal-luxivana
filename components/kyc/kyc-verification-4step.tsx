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
  Briefcase,
  Star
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

// 4-Step KYC Verification Process
interface KYCStep {
  stepNumber: number
  stepName: string
  stepType: 'identity' | 'address' | 'financial' | 'business'
  status: 'pending' | 'in_progress' | 'completed' | 'failed'
  completedAt?: Date
  icon: React.ComponentType<any>
  description: string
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
  },
  {
    id: "doc_003",
    type: "utility_bill",
    status: "verified",
    stripeFileId: "file_1OvKJ92eZvKYlo2CqE8h9K7q",
    submittedAt: new Date('2025-01-03'),
    verifiedAt: new Date('2025-01-03')
  },
  {
    id: "doc_004",
    type: "business_registration",
    status: "verified",
    stripeFileId: "file_1OvKJ92eZvKYlo2CqE8h9K8r",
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
  const [currentStep, setCurrentStep] = useState(1)
  const [isStartingVerification, setIsStartingVerification] = useState(false)
  const [verificationSession, setVerificationSession] = useState<KYCVerificationSession | undefined>(existingSession)
  const [manualReviewNotes, setManualReviewNotes] = useState('')
  const [showManualReview, setShowManualReview] = useState(false)
  const [verificationType, setVerificationType] = useState<'individual' | 'business'>(
    userRole === 'developer' ? 'business' : 'individual'
  )

  // Define 4-step verification process
  const getVerificationSteps = (): KYCStep[] => {
    if (verificationType === 'business') {
      return [
        {
          stepNumber: 1,
          stepName: "Identity Verification",
          stepType: 'identity',
          status: 'completed',
          completedAt: new Date('2025-01-03'),
          icon: User,
          description: "Verify your identity with government-issued ID and selfie"
        },
        {
          stepNumber: 2,
          stepName: "Address Verification",
          stepType: 'address',
          status: 'completed',
          completedAt: new Date('2025-01-03'),
          icon: Home,
          description: "Confirm your address with utility bill or bank statement"
        },
        {
          stepNumber: 3,
          stepName: "Business Verification",
          stepType: 'business',
          status: 'completed',
          completedAt: new Date('2025-01-03'),
          icon: Building,
          description: "Verify business registration and company documents"
        },
        {
          stepNumber: 4,
          stepName: "Financial Verification",
          stepType: 'financial',
          status: 'completed',
          completedAt: new Date('2025-01-03'),
          icon: CreditCard,
          description: "Bank account verification and financial capacity assessment"
        }
      ]
    } else {
      return [
        {
          stepNumber: 1,
          stepName: "Identity Verification",
          stepType: 'identity',
          status: currentStep >= 1 ? 'completed' : 'pending',
          completedAt: currentStep >= 1 ? new Date('2025-01-03') : undefined,
          icon: User,
          description: "Verify your identity with government-issued ID and selfie"
        },
        {
          stepNumber: 2,
          stepName: "Address Verification", 
          stepType: 'address',
          status: currentStep >= 2 ? 'completed' : currentStep === 2 ? 'in_progress' : 'pending',
          completedAt: currentStep >= 2 ? new Date('2025-01-03') : undefined,
          icon: Home,
          description: "Confirm your address with utility bill or bank statement"
        },
        {
          stepNumber: 3,
          stepName: "Financial Information",
          stepType: 'financial',
          status: currentStep >= 3 ? 'completed' : currentStep === 3 ? 'in_progress' : 'pending',
          completedAt: currentStep >= 3 ? new Date('2025-01-03') : undefined,
          icon: CreditCard,
          description: "Provide income verification and investment capacity"
        },
        {
          stepNumber: 4,
          stepName: "Review & Approval",
          stepType: 'identity',
          status: currentStep >= 4 ? 'completed' : currentStep === 4 ? 'in_progress' : 'pending',
          completedAt: currentStep >= 4 ? new Date('2025-01-03') : undefined,
          icon: Star,
          description: "Final review and verification approval"
        }
      ]
    }
  }

  const verificationSteps = getVerificationSteps()
  const totalSteps = verificationSteps.length
  const progressPercentage = (currentStep / totalSteps) * 100

  const getStatusColor = (status: KYCStatus | string) => {
    switch (status) {
      case "verified":
      case "completed": return "default"
      case "processing":
      case "in_progress": return "secondary"
      case "requires_input": return "destructive"
      case "pending": return "secondary"
      case "rejected":
      case "failed": return "destructive"
      case "expired": return "destructive"
      default: return "secondary"
    }
  }

  const getStatusIcon = (status: KYCStatus | string) => {
    switch (status) {
      case "verified":
      case "completed": return CheckCircle
      case "processing":
      case "in_progress": return Clock
      case "requires_input": return AlertTriangle
      case "pending": return Clock
      case "rejected":
      case "failed": return XCircle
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
      default: return String(type).replace('_', ' ')
    }
  }

  const handleStartVerification = async () => {
    setIsStartingVerification(true)
    try {
      const sessionUrl = await onStartVerification(userId, verificationType)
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
      setCurrentStep(2) // Progress to next step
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

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const isVerified = currentKYCStatus === 'verified'
  const isRejected = currentKYCStatus === 'rejected'
  const needsManualReview = currentKYCStatus === 'manual_review'

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Shield className="h-5 w-5" />
          <h3 className="text-lg font-semibold">KYC Verification - 4 Step Process</h3>
          <Badge variant={getStatusColor(currentKYCStatus)}>
            {currentKYCStatus.replace('_', ' ')}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Complete {verificationType === 'business' ? 'business' : 'individual'} verification with Stripe Identity integration
        </p>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Verification Progress</span>
            <Badge variant="outline">Step {currentStep} of {totalSteps}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(progressPercentage)}% Complete</span>
            </div>
            <Progress value={progressPercentage} className="w-full" />
          </div>

          {/* Step Indicators */}
          <div className="grid grid-cols-4 gap-4">
            {verificationSteps.map((step) => {
              const StepIcon = step.icon
              const StatusIcon = getStatusIcon(step.status)
              
              return (
                <div
                  key={step.stepNumber}
                  className={`p-4 border rounded-lg ${
                    step.stepNumber === currentStep ? 'border-primary bg-primary/5' : 
                    step.status === 'completed' ? 'border-green-500 bg-green-50' : 
                    'border-gray-200'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="relative">
                      <StepIcon className={`h-6 w-6 ${
                        step.status === 'completed' ? 'text-green-600' :
                        step.stepNumber === currentStep ? 'text-primary' :
                        'text-gray-400'
                      }`} />
                      <StatusIcon className={`absolute -top-1 -right-1 h-3 w-3 ${
                        step.status === 'completed' ? 'text-green-600' :
                        step.status === 'in_progress' ? 'text-blue-600' :
                        'text-gray-400'
                      }`} />
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-medium">{step.stepName}</div>
                      <Badge variant={getStatusColor(step.status)} className="text-xs mt-1">
                        {step.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Current Step Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {React.createElement(verificationSteps[currentStep - 1]?.icon || User, { className: "h-5 w-5" })}
            <span>Step {currentStep}: {verificationSteps[currentStep - 1]?.stepName}</span>
          </CardTitle>
          <CardDescription>
            {verificationSteps[currentStep - 1]?.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Identity Verification */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <Alert>
                <User className="h-4 w-4" />
                <AlertDescription>
                  Verify your identity using government-issued ID and live selfie verification through Stripe Identity.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium">Government ID</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Upload a clear photo of your passport, driver's license, or national ID
                  </p>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Drag & drop or click to upload</p>
                    <p className="text-xs text-gray-400">PDF, JPG, PNG up to 10MB</p>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <CameraIcon className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium">Live Selfie</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Take a live selfie to verify your identity matches your ID
                  </p>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center">
                    <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">Click to start camera</p>
                    <p className="text-xs text-gray-400">Live verification required</p>
                  </div>
                </Card>
              </div>

              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-900">Stripe Identity Integration</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  This step will redirect you to Stripe's secure verification platform for identity verification.
                </p>
                <Button 
                  onClick={handleStartVerification}
                  disabled={isStartingVerification}
                  className="w-full"
                >
                  {isStartingVerification ? (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                      Starting Verification...
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Start Identity Verification
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Address Verification */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <Alert>
                <Home className="h-4 w-4" />
                <AlertDescription>
                  Verify your residential address with a recent utility bill, bank statement, or lease agreement.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div>
                  <Label>Address Verification Document</Label>
                  <div className="mt-2 border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <h4 className="font-medium mb-2">Upload Proof of Address</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Utility bill, bank statement, or lease agreement dated within the last 3 months
                    </p>
                    <Button variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      Choose File
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Current Address</Label>
                    <div className="mt-2 p-3 bg-gray-50 rounded border">
                      <div className="text-sm">
                        <div>{mockPersonalData.address.line1}</div>
                        {mockPersonalData.address.line2 && <div>{mockPersonalData.address.line2}</div>}
                        <div>{mockPersonalData.address.city}, {mockPersonalData.address.state} {mockPersonalData.address.postalCode}</div>
                        <div>{mockPersonalData.address.country}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Verification Status</Label>
                    <div className="mt-2 p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Address Verified</span>
                      </div>
                      <p className="text-xs text-green-700 mt-1">
                        Verified on {format(new Date(), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Financial Information */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <Alert>
                <CreditCard className="h-4 w-4" />
                <AlertDescription>
                  {verificationType === 'business' 
                    ? 'Verify business financial information and banking details.'
                    : 'Provide income verification and investment capacity information.'
                  }
                </AlertDescription>
              </Alert>

              {verificationType === 'business' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4">
                      <h4 className="font-medium mb-3">Business Banking</h4>
                      <div className="space-y-3">
                        <div>
                          <Label>Bank Name</Label>
                          <Input value="Commonwealth Bank of Australia" disabled />
                        </div>
                        <div>
                          <Label>Account Type</Label>
                          <Input value="Business Transaction Account" disabled />
                        </div>
                        <div>
                          <Label>BSB</Label>
                          <Input value="062-001" disabled />
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4">
                      <h4 className="font-medium mb-3">Financial Capacity</h4>
                      <div className="space-y-3">
                        <div>
                          <Label>Annual Revenue</Label>
                          <Input value="AUD $2,500,000" disabled />
                        </div>
                        <div>
                          <Label>Available Capital</Label>
                          <Input value="AUD $500,000" disabled />
                        </div>
                        <div>
                          <Label>Credit Rating</Label>
                          <Badge variant="default">AAA Excellent</Badge>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div>
                    <Label>Business Bank Statement</Label>
                    <div className="mt-2 p-4 border rounded-lg bg-green-50 border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-green-600" />
                          <div>
                            <div className="font-medium">business_statement_dec2024.pdf</div>
                            <div className="text-sm text-muted-foreground">Uploaded and verified</div>
                          </div>
                        </div>
                        <Badge variant="default">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Verified
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Annual Income</Label>
                      <Select defaultValue="150000-250000">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                          <SelectItem value="100000-150000">$100,000 - $150,000</SelectItem>
                          <SelectItem value="150000-250000">$150,000 - $250,000</SelectItem>
                          <SelectItem value="250000+">$250,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Investment Capacity</Label>
                      <Select defaultValue="50000-100000">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10000-50000">$10,000 - $50,000</SelectItem>
                          <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                          <SelectItem value="100000-250000">$100,000 - $250,000</SelectItem>
                          <SelectItem value="250000+">$250,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Income Verification Document</Label>
                    <div className="mt-2 p-4 border rounded-lg bg-green-50 border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-green-600" />
                          <div>
                            <div className="font-medium">payslip_december_2024.pdf</div>
                            <div className="text-sm text-muted-foreground">Income verification</div>
                          </div>
                        </div>
                        <Badge variant="default">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Verified
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Bank Statement</Label>
                    <div className="mt-2 p-4 border rounded-lg bg-green-50 border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-green-600" />
                          <div>
                            <div className="font-medium">bank_statement_dec2024.pdf</div>
                            <div className="text-sm text-muted-foreground">Financial capacity verification</div>
                          </div>
                        </div>
                        <Badge variant="default">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Verified
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Review & Approval */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <Alert>
                <Star className="h-4 w-4" />
                <AlertDescription>
                  Final review of all submitted information and documents. Your verification will be approved shortly.
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-2 gap-6">
                <Card className="p-4">
                  <h4 className="font-medium mb-4">Verification Summary</h4>
                  <div className="space-y-3">
                    {verificationSteps.slice(0, 3).map((step) => (
                      <div key={step.stepNumber} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {React.createElement(step.icon, { className: "h-4 w-4 text-green-600" })}
                          <span className="text-sm">{step.stepName}</span>
                        </div>
                        <Badge variant="default">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Completed
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-4">
                  <h4 className="font-medium mb-4">Stripe Identity Results</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Identity Verified</span>
                      </div>
                      <p className="text-xs text-green-700">Confidence Score: 98%</p>
                    </div>

                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Document Authentic</span>
                      </div>
                      <p className="text-xs text-green-700">All security features verified</p>
                    </div>

                    <div className="p-3 bg-green-50 rounded border border-green-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Liveness Check Passed</span>
                      </div>
                      <p className="text-xs text-green-700">Live person verified</p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="bg-green-50 p-6 rounded border border-green-200">
                <div className="text-center">
                  <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                  <h3 className="text-lg font-semibold text-green-900 mb-2">Verification Complete!</h3>
                  <p className="text-green-700 mb-4">
                    Your KYC verification has been successfully completed. You now have full access to all platform features.
                  </p>
                  <div className="text-sm text-green-600">
                    <div>Verified on: {format(new Date(), 'MMM dd, yyyy HH:mm')}</div>
                    <div>Verification ID: VS_{userId.toUpperCase()}_2024</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePreviousStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous Step
            </Button>

            <Button
              onClick={handleNextStep}
              disabled={currentStep === totalSteps}
            >
              {currentStep === totalSteps ? (
                'Verification Complete'
              ) : (
                <>
                  Next Step
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Documents Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Submitted Documents</CardTitle>
          <CardDescription>All documents uploaded during the verification process</CardDescription>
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
    </div>
  )
}