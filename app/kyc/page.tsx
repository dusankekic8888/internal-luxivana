"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
  Eye,
  Download,
  ExternalLink,
  TrendingUp,
  Briefcase,
  Users,
  Settings,
  Loader2,
  Wallet,
  ArrowRight
} from 'lucide-react'

// Types
type UserRole = 'investor' | 'developer' | 'property_manager' | 'admin'
type KYCStatus = 'pending' | 'processing' | 'verified' | 'requires_input' | 'canceled'

interface KYCData {
  userId: string
  email: string
  kycStatus: KYCStatus
  walletAddress?: string
  contractWhitelisted?: boolean
  nextSteps: string[]
  verificationData?: any
  errorReason?: string
}

interface StripeSession {
  sessionId: string
  clientSecret: string
  url: string
  status: string
}

// Sample user data
const sampleUserData = {
  investor: {
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    role: "Accredited Investor",
    userId: "inv_001"
  },
  developer: {
    name: "Michael Johnson", 
    email: "michael.johnson@premiumdev.com",
    role: "Property Developer",
    userId: "dev_001"
  },
  property_manager: {
    name: "Emma Taylor",
    email: "emma.taylor@property.com", 
    role: "Property Manager",
    userId: "pm_001"
  },
  admin: {
    name: "David Chen",
    email: "david.chen@luxivana.com",
    role: "Platform Administrator",
    userId: "admin_001"
  }
}

export default function KYCPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('investor')
  const [kycData, setKycData] = useState<KYCData | null>(null)
  const [loading, setLoading] = useState(false)
  const [stripeLoading, setStripeLoading] = useState(false)

  const userInfo = sampleUserData[selectedRole]

  useEffect(() => {
    fetchKYCStatus()
  }, [selectedRole])

  const fetchKYCStatus = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/kyc/status?userId=${userInfo.userId}`)
      const data = await response.json()
      setKycData(data)
    } catch (error) {
      console.error('Error fetching KYC status:', error)
    } finally {
      setLoading(false)
    }
  }

  const startStripeVerification = async () => {
    setStripeLoading(true)
    try {
      const response = await fetch('/api/kyc/create-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: userInfo.userId,
          userRole: selectedRole,
          email: userInfo.email,
        }),
      })

      const session: StripeSession = await response.json()
      
      if (session.url) {
        // Redirect to Stripe Identity flow
        window.location.href = session.url
      } else {
        throw new Error('No verification URL received')
      }
    } catch (error) {
      console.error('Error starting verification:', error)
      alert('Failed to start verification. Please try again.')
    } finally {
      setStripeLoading(false)
    }
  }

  const getStatusBadge = (status: KYCStatus) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Verified</Badge>
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Processing</Badge>
      case 'requires_input':
        return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Requires Input</Badge>
      case 'canceled':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Canceled</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Pending</Badge>
    }
  }

  const getStatusIcon = (status: KYCStatus) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="h-8 w-8 text-green-600" />
      case 'processing':
        return <Clock className="h-8 w-8 text-blue-600" />
      case 'requires_input':
        return <AlertTriangle className="h-8 w-8 text-orange-600" />
      case 'canceled':
        return <AlertTriangle className="h-8 w-8 text-red-600" />
      default:
        return <Clock className="h-8 w-8 text-gray-400" />
    }
  }

  const renderKYCFlow = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2">Loading KYC status...</span>
        </div>
      )
    }

    if (!kycData) {
      return (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Failed to load KYC status. Please refresh the page.
          </AlertDescription>
        </Alert>
      )
    }

    return (
      <div className="space-y-6">
        {/* KYC Status Card */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {getStatusIcon(kycData.kycStatus)}
                <div>
                  <CardTitle className="text-xl">Identity Verification</CardTitle>
                  <CardDescription>
                    Secure verification powered by Stripe Identity
                  </CardDescription>
                </div>
              </div>
              <div className="text-right">
                {getStatusBadge(kycData.kycStatus)}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {kycData.kycStatus === 'pending' && (
              <div className="space-y-4">
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    Ready to start your KYC verification. This process includes:
                    <ul className="mt-2 space-y-1 ml-4">
                      <li>• Government ID verification (Passport, Driver's License, or ID Card)</li>
                      <li>• Live selfie with liveness detection</li>
                      <li>• AML/PEP background screening</li>
                      <li>• Automatic wallet initialization upon approval</li>
                    </ul>
                  </AlertDescription>
                </Alert>
                <Button 
                  onClick={startStripeVerification}
                  disabled={stripeLoading}
                  className="w-full"
                  size="lg"
                >
                  {stripeLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Starting Verification...
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Start Identity Verification
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}

            {kycData.kycStatus === 'processing' && (
              <div className="space-y-4">
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    Your documents are being reviewed. This typically takes 24-48 hours.
                    You'll receive an email notification once verification is complete.
                  </AlertDescription>
                </Alert>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Documents Uploaded</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <Loader2 className="h-6 w-6 text-blue-600 mx-auto mb-2 animate-spin" />
                    <p className="text-sm font-medium">OCR Processing</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <Clock className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-medium">AML Screening</p>
                  </div>
                </div>
              </div>
            )}

            {kycData.kycStatus === 'verified' && (
              <div className="space-y-4">
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Verification Complete!</strong> Your identity has been verified and your wallet has been initialized.
                  </AlertDescription>
                </Alert>
                
                {kycData.walletAddress && (
                  <div className="bg-white border rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center">
                      <Wallet className="mr-2 h-4 w-4" />
                      Wallet Information
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-gray-600">Wallet Address:</p>
                        <p className="font-mono text-sm bg-gray-100 p-2 rounded break-all">
                          {kycData.walletAddress}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-green-600">Whitelisted in Smart Contract</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Start Investing
                  </Button>
                  <Button variant="outline">
                    <Building className="mr-2 h-4 w-4" />
                    Browse Projects
                  </Button>
                </div>
              </div>
            )}

            {kycData.kycStatus === 'requires_input' && (
              <div className="space-y-4">
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Action Required:</strong> {kycData.errorReason || 'Additional verification needed.'}
                  </AlertDescription>
                </Alert>
                <Button 
                  onClick={startStripeVerification}
                  disabled={stripeLoading}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  {stripeLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Retrying...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Retry Verification
                    </>
                  )}
                </Button>
              </div>
            )}

            {kycData.kycStatus === 'canceled' && (
              <div className="space-y-4">
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Verification was canceled. Please try again or contact support if you need assistance.
                  </AlertDescription>
                </Alert>
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    onClick={startStripeVerification}
                    disabled={stripeLoading}
                    variant="outline"
                  >
                    Try Again
                  </Button>
                  <Button variant="outline">
                    Contact Support
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Steps */}
        {kycData.nextSteps && kycData.nextSteps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {kycData.nextSteps.map((step, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-sm">{step}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">KYC Verification</h1>
              <p className="mt-2 text-gray-600">Complete your identity verification to access the platform</p>
            </div>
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

        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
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
          </CardHeader>
        </Card>

        {/* KYC Flow */}
        {renderKYCFlow()}

        {/* Information Card */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2 h-5 w-5" />
              About Our Verification Process
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">What We Verify</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Government-issued photo ID</li>
                  <li>• Live selfie with liveness detection</li>
                  <li>• AML/PEP background screening</li>
                  <li>• Document authenticity checks</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">What Happens Next</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Wallet automatically initialized</li>
                  <li>• Smart contract whitelist updated</li>
                  <li>• Full platform access granted</li>
                  <li>• Investment capabilities unlocked</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}