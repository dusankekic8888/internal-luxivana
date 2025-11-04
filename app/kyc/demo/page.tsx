"use client"

import KYCVerification4Step from '@/components/kyc/kyc-verification-4step'

"use client"

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  Clock, 
  Mail, 
  Shield, 
  Wallet, 
  FileText,
  User,
  Building,
  Database,
  ExternalLink,
  ArrowRight,
  Loader2,
  AlertTriangle,
  Camera,
  Fingerprint
} from 'lucide-react'
import Link from 'next/link'

interface FlowStep {
  id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'completed' | 'error'
  icon: React.ComponentType<any>
  details?: string[]
  duration?: string
}

export default function KYCDemoFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [autoProgress, setAutoProgress] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const flowSteps: FlowStep[] = [
    {
      id: 'registration',
      title: 'User Registration',
      description: 'User creates account and provides basic information',
      status: 'completed',
      icon: User,
      details: [
        'User fills registration form with name, email, role',
        'Backend validates input and creates user record',
        'Password is hashed and stored securely',
        'User receives confirmation of account creation'
      ],
      duration: '1-2 minutes'
    },
    {
      id: 'email_verification',
      title: 'Email Verification',
      description: 'Backend sends verification email with secure token',
      status: 'completed',
      icon: Mail,
      details: [
        'System generates unique verification token',
        'Email sent with verification link (24h expiry)',
        'User clicks link to verify email address',
        'Backend updates user status to email_verified'
      ],
      duration: '2-5 minutes'
    },
    {
      id: 'kyc_initiation',
      title: 'KYC Process Initiation',
      description: 'User is redirected to start KYC verification',
      status: currentStep >= 2 ? 'completed' : 'pending',
      icon: Shield,
      details: [
        'User accesses KYC verification page',
        'System checks email verification status',
        'User can start identity verification process',
        'Clear instructions and requirements displayed'
      ],
      duration: '30 seconds'
    },
    {
      id: 'stripe_session',
      title: 'Stripe Identity Session',
      description: 'Backend creates verification session with Stripe',
      status: currentStep >= 3 ? 'completed' : 'pending',
      icon: FileText,
      details: [
        'Backend calls Stripe Identity API',
        'Creates verification session with user metadata',
        'Configures document types and requirements',
        'Returns session URL for user redirection'
      ],
      duration: '2-3 seconds'
    },
    {
      id: 'stripe_hosted',
      title: 'Stripe Hosted Verification',
      description: 'User completes ID upload and selfie verification',
      status: currentStep >= 4 ? 'completed' : 'pending',
      icon: Camera,
      details: [
        'User uploads government ID (Passport/License/ID Card)',
        'Stripe performs OCR and document validation',
        'User takes live selfie with liveness detection',
        'Face matching between ID photo and selfie',
        'AML/PEP background screening performed'
      ],
      duration: '3-5 minutes'
    },
    {
      id: 'stripe_processing',
      title: 'Stripe Identity Processing',
      description: 'Automated verification and security checks',
      status: currentStep >= 5 ? 'completed' : 'pending',
      icon: Fingerprint,
      details: [
        'OCR extracts and validates document information',
        'Document authenticity verification',
        'Biometric face matching analysis',
        'Liveness detection to prevent spoofing',
        'AML/PEP database screening',
        'Risk assessment and fraud detection'
      ],
      duration: '30 seconds - 24 hours'
    },
    {
      id: 'webhook_result',
      title: 'Webhook Processing',
      description: 'Stripe sends verification result to backend',
      status: currentStep >= 6 ? 'completed' : 'pending',
      icon: Database,
      details: [
        'Stripe sends webhook with verification result',
        'Backend validates webhook signature',
        'User KYC status updated in database',
        'Verification data stored securely'
      ],
      duration: '1-2 seconds'
    },
    {
      id: 'wallet_init',
      title: 'Wallet Initialization',
      description: 'System creates and initializes user wallet',
      status: currentStep >= 7 ? 'completed' : 'pending',
      icon: Wallet,
      details: [
        'Generate new EVM wallet address',
        'Initialize wallet with zero balance',
        'Store user ↔ wallet mapping in database',
        'Prepare for smart contract interaction'
      ],
      duration: '2-3 seconds'
    },
    {
      id: 'contract_whitelist',
      title: 'Smart Contract Whitelisting',
      description: 'User wallet is whitelisted in KYC registry contract',
      status: currentStep >= 8 ? 'completed' : 'pending',
      icon: Building,
      details: [
        'Backend calls KYCRegistry.setVerified(address, true)',
        'Transaction is submitted to blockchain',
        'Contract emits KYCVerified(address, userId) event',
        'Immutable audit trail created on-chain',
        'User can now participate in platform activities'
      ],
      duration: '15-30 seconds'
    },
    {
      id: 'platform_access',
      title: 'Platform Access Granted',
      description: 'User can access all platform features',
      status: currentStep >= 9 ? 'completed' : 'pending',
      icon: CheckCircle,
      details: [
        'KYC status updated to "verified" in frontend',
        'User gains access to investment features',
        'Can browse and invest in projects',
        'Full platform functionality unlocked'
      ],
      duration: 'Immediate'
    }
  ]

  useEffect(() => {
    if (autoProgress && currentStep < flowSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1)
        
        // Generate wallet address when reaching wallet initialization
        if (currentStep === 6) {
          setWalletAddress(`0x${Math.random().toString(16).substring(2, 42).padStart(40, '0')}`)
        }
      }, 2000)
      
      return () => clearTimeout(timer)
    }
  }, [autoProgress, currentStep, flowSteps.length])

  const getStepStatus = (index: number) => {
    if (index < currentStep) return 'completed'
    if (index === currentStep && autoProgress) return 'in_progress'
    return 'pending'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'in_progress':
        return <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case 'in_progress':
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
      case 'error':
        return <Badge className="bg-red-100 text-red-800">Error</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>
    }
  }

  const progressPercentage = (currentStep / (flowSteps.length - 1)) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Complete KYC Flow with Stripe Identity
          </h1>
          <p className="text-gray-600 mb-6">
            Comprehensive demonstration of the end-to-end KYC verification process
          </p>
          
          <div className="flex justify-center space-x-4 mb-6">
            {!autoProgress ? (
              <Button onClick={() => setAutoProgress(true)} size="lg">
                <ArrowRight className="mr-2 h-4 w-4" />
                Start Demo Flow
              </Button>
            ) : (
              <Button onClick={() => setAutoProgress(false)} variant="outline" size="lg">
                Pause Demo
              </Button>
            )}
            
            <Button 
              onClick={() => {
                setCurrentStep(0)
                setAutoProgress(false)
                setWalletAddress('')
              }} 
              variant="outline" 
              size="lg"
            >
              Reset Demo
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>{currentStep} / {flowSteps.length}</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </div>
        </div>

        {/* Flow Steps */}
        <div className="space-y-6">
          {flowSteps.map((step, index) => {
            const StepIcon = step.icon
            const stepStatus = getStepStatus(index)
            
            return (
              <Card 
                key={step.id} 
                className={`transition-all duration-300 ${
                  stepStatus === 'in_progress' ? 'ring-2 ring-blue-500 shadow-lg' :
                  stepStatus === 'completed' ? 'border-green-200 bg-green-50' :
                  'border-gray-200'
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full ${
                        stepStatus === 'completed' ? 'bg-green-100' :
                        stepStatus === 'in_progress' ? 'bg-blue-100' :
                        'bg-gray-100'
                      }`}>
                        <StepIcon className={`h-6 w-6 ${
                          stepStatus === 'completed' ? 'text-green-600' :
                          stepStatus === 'in_progress' ? 'text-blue-600' :
                          'text-gray-400'
                        }`} />
                      </div>
                      <div>
                        <div className="flex items-center space-x-3">
                          <CardTitle className="text-xl">
                            {index + 1}. {step.title}
                          </CardTitle>
                          {getStatusIcon(stepStatus)}
                        </div>
                        <CardDescription className="mt-1">
                          {step.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(stepStatus)}
                      {step.duration && (
                        <p className="text-sm text-gray-500 mt-1">
                          Duration: {step.duration}
                        </p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                {(stepStatus === 'in_progress' || stepStatus === 'completed') && step.details && (
                  <CardContent>
                    <div className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Special displays for certain steps */}
                    {step.id === 'wallet_init' && walletAddress && (
                      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Generated Wallet:</h4>
                        <p className="font-mono text-sm bg-white p-2 rounded border break-all">
                          {walletAddress}
                        </p>
                      </div>
                    )}

                    {step.id === 'contract_whitelist' && stepStatus === 'completed' && (
                      <div className="mt-4 p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-900 mb-2">Smart Contract Event:</h4>
                        <div className="text-sm space-y-1">
                          <p><strong>Event:</strong> KYCVerified(address, userId)</p>
                          <p><strong>Block:</strong> #{Math.floor(Math.random() * 1000000) + 18000000}</p>
                          <p><strong>Gas Used:</strong> {Math.floor(Math.random() * 50000) + 21000}</p>
                          <p><strong>Status:</strong> Confirmed ✓</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                )}
              </Card>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="mt-12 text-center space-y-4">
          <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <Link href="/auth/register">
              <Button variant="outline" className="w-full">
                <User className="mr-2 h-4 w-4" />
                Try Registration
              </Button>
            </Link>
            
            <Link href="/kyc">
              <Button variant="outline" className="w-full">
                <Shield className="mr-2 h-4 w-4" />
                Try KYC Flow
              </Button>
            </Link>
            
            <Link href="/admin/phase1">
              <Button variant="outline" className="w-full">
                <Building className="mr-2 h-4 w-4" />
                Admin Dashboard
              </Button>
            </Link>
          </div>

          {currentStep >= flowSteps.length - 1 && (
            <Alert className="max-w-2xl mx-auto border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                <strong>KYC Flow Complete!</strong> The user is now fully verified and can access all platform features including investing in projects and managing their portfolio.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  )
}