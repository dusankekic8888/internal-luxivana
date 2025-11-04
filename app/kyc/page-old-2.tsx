"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  Clock, 
  Upload, 
  User, 
  Home,
  Building,
  CreditCard,
  AlertTriangle,
  Camera,
  Eye,
  Download,
  ExternalLink,
  TrendingUp,
  Briefcase,
  Users,
  Settings
} from 'lucide-react'
import { format } from 'date-fns'

// Types for different user roles
type UserRole = 'investor' | 'developer' | 'property_manager' | 'admin'

interface VerificationStep {
  id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'approved' | 'rejected'
  required: boolean
  completedDate?: string
  icon: React.ComponentType<any>
  documents?: DocumentType[]
}

interface DocumentType {
  id: string
  name: string
  description: string
  uploaded: boolean
  fileName?: string
  uploadedDate?: string
  status: 'pending' | 'approved' | 'rejected'
}

// Sample user data for different roles
const sampleUserData = {
  investor: {
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    role: "Accredited Investor",
    joinDate: "December 1, 2024",
    investmentCapacity: "$250,000",
    riskTolerance: "Moderate"
  },
  developer: {
    name: "Michael Johnson", 
    email: "michael.johnson@premiumdev.com",
    role: "Property Developer",
    joinDate: "November 15, 2024",
    companyName: "Premium Developments Pty Ltd",
    businessNumber: "ACN 123 456 789"
  },
  property_manager: {
    name: "Emma Taylor",
    email: "emma.taylor@property.com", 
    role: "Property Manager",
    joinDate: "January 4, 2025",
    license: "RE12345",
    experience: "8 years"
  },
  admin: {
    name: "David Chen",
    email: "david.chen@luxivana.com",
    role: "Platform Administrator", 
    joinDate: "October 1, 2024",
    permissions: "Full Access",
    department: "Operations"
  }
}

// Role-specific verification steps
const getVerificationSteps = (role: UserRole): VerificationStep[] => {
  const baseSteps: VerificationStep[] = [
    {
      id: 'identity',
      title: 'Identity Verification',
      description: 'Government-issued ID and selfie verification',
      status: 'approved',
      required: true,
      completedDate: '1/5/2024',
      icon: User,
      documents: [
        {
          id: 'passport',
          name: 'Passport',
          description: 'Government-issued passport',
          uploaded: true,
          fileName: 'passport_scan.pdf',
          uploadedDate: '1/5/2024',
          status: 'approved'
        },
        {
          id: 'selfie',
          name: 'Live Selfie',
          description: 'Selfie with liveness detection',
          uploaded: true,
          fileName: 'selfie_verification.jpg',
          uploadedDate: '1/5/2024', 
          status: 'approved'
        }
      ]
    },
    {
      id: 'address',
      title: 'Proof of Address',
      description: 'Utility bill, bank statement, or lease agreement',
      status: role === 'developer' ? 'approved' : 'pending',
      required: true,
      completedDate: role === 'developer' ? '1/6/2024' : undefined,
      icon: Home,
      documents: [
        {
          id: 'utility_bill',
          name: 'Utility Bill',
          description: 'Recent utility bill (last 3 months)',
          uploaded: role === 'developer',
          fileName: role === 'developer' ? 'electricity_bill_dec2024.pdf' : undefined,
          uploadedDate: role === 'developer' ? '1/6/2024' : undefined,
          status: role === 'developer' ? 'approved' : 'pending'
        }
      ]
    }
  ]

  // Add role-specific steps
  switch (role) {
    case 'investor':
      return [
        ...baseSteps,
        {
          id: 'financial',
          title: 'Financial Verification',
          description: 'Income verification and investment capacity',
          status: 'in_progress',
          required: true,
          icon: CreditCard,
          documents: [
            {
              id: 'bank_statement',
              name: 'Bank Statement',
              description: 'Last 3 months bank statements',
              uploaded: true,
              fileName: 'bank_statement_oct_dec2024.pdf',
              uploadedDate: '1/3/2025',
              status: 'pending'
            },
            {
              id: 'income_proof',
              name: 'Income Verification',
              description: 'Payslips or tax returns',
              uploaded: false,
              status: 'pending'
            }
          ]
        },
        {
          id: 'investment_profile',
          title: 'Investment Profile',
          description: 'Investment preferences and risk assessment',
          status: 'pending',
          required: true,
          icon: TrendingUp,
          documents: [
            {
              id: 'investment_questionnaire',
              name: 'Investment Questionnaire',
              description: 'Risk tolerance and investment goals',
              uploaded: false,
              status: 'pending'
            }
          ]
        }
      ]

    case 'developer':
      return [
        ...baseSteps,
        {
          id: 'business',
          title: 'Business Verification',
          description: 'Company registration and business documents',
          status: 'approved',
          required: true,
          completedDate: '1/7/2024',
          icon: Building,
          documents: [
            {
              id: 'business_registration',
              name: 'Business Registration',
              description: 'ASIC company registration',
              uploaded: true,
              fileName: 'premium_dev_registration.pdf',
              uploadedDate: '1/7/2024',
              status: 'approved'
            },
            {
              id: 'tax_document',
              name: 'ABN Certificate',
              description: 'Australian Business Number certificate',
              uploaded: true,
              fileName: 'abn_certificate.pdf',
              uploadedDate: '1/7/2024',
              status: 'approved'
            }
          ]
        },
        {
          id: 'financial_business',
          title: 'Business Financial Verification',
          description: 'Business bank statements and financial capacity',
          status: 'approved',
          required: true,
          completedDate: '1/8/2024',
          icon: CreditCard,
          documents: [
            {
              id: 'business_bank_statement',
              name: 'Business Bank Statement',
              description: 'Last 6 months business banking',
              uploaded: true,
              fileName: 'business_bank_oct_dec2024.pdf',
              uploadedDate: '1/8/2024',
              status: 'approved'
            }
          ]
        }
      ]

    case 'property_manager':
      return [
        ...baseSteps,
        {
          id: 'professional',
          title: 'Professional License',
          description: 'Real estate license and qualifications',
          status: 'in_progress',
          required: true,
          icon: Briefcase,
          documents: [
            {
              id: 'license',
              name: 'Real Estate License',
              description: 'Current real estate agent license',
              uploaded: true,
              fileName: 'real_estate_license_RE12345.pdf',
              uploadedDate: '1/4/2025',
              status: 'pending'
            },
            {
              id: 'insurance',
              name: 'Professional Insurance',
              description: 'Professional indemnity insurance',
              uploaded: false,
              status: 'pending'
            }
          ]
        },
        {
          id: 'experience',
          title: 'Experience Verification',
          description: 'Work history and references',
          status: 'pending',
          required: false,
          icon: Users,
          documents: [
            {
              id: 'resume',
              name: 'Professional Resume',
              description: 'CV with property management experience',
              uploaded: false,
              status: 'pending'
            }
          ]
        }
      ]

    case 'admin':
      return [
        ...baseSteps,
        {
          id: 'background',
          title: 'Background Check',
          description: 'Enhanced background verification for admin access',
          status: 'approved',
          required: true,
          completedDate: '10/5/2024',
          icon: Shield,
          documents: [
            {
              id: 'background_check',
              name: 'Background Check Report',
              description: 'Police clearance and background verification',
              uploaded: true,
              fileName: 'background_check_report.pdf',
              uploadedDate: '10/5/2024',
              status: 'approved'
            }
          ]
        },
        {
          id: 'admin_approval',
          title: 'Admin Approval',
          description: 'Final approval by senior management',
          status: 'approved',
          required: true,
          completedDate: '10/10/2024',
          icon: Settings,
          documents: [
            {
              id: 'admin_authorization',
              name: 'Admin Authorization',
              description: 'Management approval for admin access',
              uploaded: true,
              fileName: 'admin_authorization.pdf',
              uploadedDate: '10/10/2024',
              status: 'approved'
            }
          ]
        }
      ]

    default:
      return baseSteps
  }
}

// File upload component
const FileUploadZone = ({ 
  title, 
  description, 
  acceptedTypes = "PDF, JPG, PNG up to 10MB",
  uploaded = false,
  fileName = "",
  onUpload 
}: {
  title: string
  description: string
  acceptedTypes?: string
  uploaded?: boolean
  fileName?: string
  onUpload?: () => void
}) => {
  return (
    <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
      uploaded 
        ? 'border-green-300 bg-green-50' 
        : 'border-gray-300 hover:border-gray-400'
    }`}>
      {uploaded ? (
        <div className="space-y-3">
          <CheckCircle className="h-12 w-12 mx-auto text-green-600" />
          <div>
            <h4 className="font-medium text-green-900">{fileName || 'Document uploaded'}</h4>
            <p className="text-sm text-green-700">{description}</p>
          </div>
          <div className="flex justify-center space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="mr-2 h-4 w-4" />
              View
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <Upload className="h-12 w-12 mx-auto text-gray-400" />
          <div>
            <h4 className="font-medium text-gray-900">{title}</h4>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
          <div>
            <Button onClick={onUpload} className="mt-3">
              <Upload className="mr-2 h-4 w-4" />
              Choose File
            </Button>
            <p className="text-xs text-gray-400 mt-2">{acceptedTypes}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function KYCPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('investor')
  const [currentStep, setCurrentStep] = useState(0)
  const [showDocuments, setShowDocuments] = useState<string>('')

  const userInfo = sampleUserData[selectedRole]
  const steps = getVerificationSteps(selectedRole)
  
  const completedSteps = steps.filter(step => step.status === 'approved').length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Approved</Badge>
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">In Progress</Badge>
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Rejected</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Pending</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'in_progress':
        return <Clock className="h-5 w-5 text-blue-600" />
      case 'rejected':
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-gray-400" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">KYC Verification</h1>
              <p className="mt-2 text-gray-600">Complete your verification to access all platform features</p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select user role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="investor">Investor</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="property_manager">Property Manager</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    {userInfo.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{userInfo.name}</h3>
                  <p className="text-gray-600">{userInfo.role}</p>
                  <p className="text-sm text-gray-500">{userInfo.email}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Joined: {userInfo.joinDate}</p>
                {'investmentCapacity' in userInfo && (
                  <p className="text-sm text-gray-600">Investment Capacity: {userInfo.investmentCapacity}</p>
                )}
                {'companyName' in userInfo && (
                  <p className="text-sm text-gray-600">Company: {userInfo.companyName}</p>
                )}
                {'license' in userInfo && (
                  <p className="text-sm text-gray-600">License: {userInfo.license}</p>
                )}
                {'permissions' in userInfo && (
                  <p className="text-sm text-gray-600">Access Level: {userInfo.permissions}</p>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2 h-5 w-5" />
              Verification Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-gray-500">{completedSteps} of {totalSteps} completed</span>
              </div>
              <Progress value={progressPercentage} className="w-full" />
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="mr-1 h-4 w-4 text-green-600" />
                  <span>{completedSteps} Approved</span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4 text-blue-600" />
                  <span>{steps.filter(s => s.status === 'in_progress').length} In Progress</span>
                </div>
                <div className="flex items-center">
                  <AlertTriangle className="mr-1 h-4 w-4 text-gray-400" />
                  <span>{steps.filter(s => s.status === 'pending').length} Pending</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {steps.map((step, index) => {
            const StepIcon = step.icon
            return (
              <Card key={step.id} className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        step.status === 'approved' ? 'bg-green-100' :
                        step.status === 'in_progress' ? 'bg-blue-100' :
                        step.status === 'rejected' ? 'bg-red-100' : 'bg-gray-100'
                      }`}>
                        <StepIcon className={`h-5 w-5 ${
                          step.status === 'approved' ? 'text-green-600' :
                          step.status === 'in_progress' ? 'text-blue-600' :
                          step.status === 'rejected' ? 'text-red-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                        <CardDescription>{step.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(step.status)}
                      {step.required && (
                        <Badge variant="outline" className="text-orange-600 border-orange-200">
                          Required
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {step.completedDate && (
                    <p className="text-sm text-gray-500 mb-4">
                      Completed on {step.completedDate}
                    </p>
                  )}
                  
                  {step.documents && step.documents.length > 0 && (
                    <div className="space-y-4">
                      <Button
                        variant="outline"
                        onClick={() => setShowDocuments(showDocuments === step.id ? '' : step.id)}
                        className="w-full"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        {showDocuments === step.id ? 'Hide' : 'Show'} Documents ({step.documents.length})
                      </Button>
                      
                      {showDocuments === step.id && (
                        <div className="space-y-4 mt-4">
                          {step.documents.map((doc) => (
                            <div key={doc.id} className="border rounded-lg p-4">
                              <div className="flex items-center justify-between mb-3">
                                <div>
                                  <h4 className="font-medium">{doc.name}</h4>
                                  <p className="text-sm text-gray-500">{doc.description}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {getStatusIcon(doc.status)}
                                  {getStatusBadge(doc.status)}
                                </div>
                              </div>
                              
                              <FileUploadZone
                                title={`Upload ${doc.name}`}
                                description={doc.description}
                                uploaded={doc.uploaded}
                                fileName={doc.fileName}
                                onUpload={() => console.log(`Upload ${doc.name}`)}
                              />
                              
                              {doc.uploadedDate && (
                                <p className="text-xs text-gray-500 mt-2">
                                  Uploaded on {doc.uploadedDate}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  
                  {step.status === 'pending' && (
                    <Alert className="mt-4">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        This step is required to proceed with your verification.
                      </AlertDescription>
                    </Alert>
                  )}
                  
                  {step.status === 'rejected' && (
                    <Alert className="mt-4" variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        This verification was rejected. Please review and resubmit your documents.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Next Steps */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            {progressPercentage === 100 ? (
              <div className="text-center py-6">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-green-900 mb-2">
                  Verification Complete!
                </h3>
                <p className="text-gray-600 mb-4">
                  All verification steps have been completed successfully.
                </p>
                <Button className="bg-green-600 hover:bg-green-700">
                  Access Full Platform
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="font-medium">To complete your verification:</h4>
                <ul className="space-y-2">
                  {steps
                    .filter(step => step.status !== 'approved')
                    .map((step, index) => (
                      <li key={step.id} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm">Complete {step.title}</span>
                        {step.required && <span className="text-xs text-orange-600">(Required)</span>}
                      </li>
                    ))}
                </ul>
                <Button className="mt-4">
                  Continue Verification
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}