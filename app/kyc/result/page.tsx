"use client"

import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  XCircle,
  Loader2,
  Shield,
  Wallet,
  FileCheck
} from 'lucide-react'
import Link from 'next/link'

interface VerificationResult {
  status: 'verified' | 'processing' | 'requires_input' | 'canceled' | 'error'
  sessionId?: string
  message?: string
  nextSteps?: string[]
  walletAddress?: string
  contractStatus?: string
}

export default function KYCResultPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (sessionId) {
      checkVerificationResult(sessionId)
    } else {
      setResult({
        status: 'error',
        message: 'No verification session found'
      })
      setLoading(false)
    }
  }, [sessionId])

  const checkVerificationResult = async (sessionId: string) => {
    try {
      // In a real app, this would check the verification status
      // For now, simulate different outcomes
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call

      const outcomes = [
        {
          status: 'verified' as const,
          message: 'Your identity has been successfully verified!',
          nextSteps: [
            'Wallet initialized with address: 0x742d35Cc7bf429c3ba6bc9df8732B1e2eD3C48EC',
            'Smart contract whitelist updated',
            'You can now access all platform features'
          ],
          walletAddress: '0x742d35Cc7bf429c3ba6bc9df8732B1e2eD3C48EC',
          contractStatus: 'whitelisted'
        },
        {
          status: 'processing' as const,
          message: 'Your documents are being reviewed',
          nextSteps: [
            'Identity verification in progress',
            'AML/PEP screening underway',
            'Results typically available within 24 hours'
          ]
        },
        {
          status: 'requires_input' as const,
          message: 'Additional information required',
          nextSteps: [
            'Document image quality was insufficient',
            'Please retake photos with better lighting',
            'Ensure all document details are clearly visible'
          ]
        }
      ]

      // Simulate random outcome based on session ID
      const outcome = outcomes[sessionId.charCodeAt(sessionId.length - 1) % outcomes.length]
      setResult(outcome)

    } catch (error) {
      setResult({
        status: 'error',
        message: 'Failed to check verification status'
      })
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = () => {
    if (loading) return <Loader2 className="h-16 w-16 animate-spin text-blue-600" />
    
    switch (result?.status) {
      case 'verified':
        return <CheckCircle className="h-16 w-16 text-green-600" />
      case 'processing':
        return <Clock className="h-16 w-16 text-blue-600" />
      case 'requires_input':
        return <AlertTriangle className="h-16 w-16 text-orange-600" />
      case 'canceled':
      case 'error':
        return <XCircle className="h-16 w-16 text-red-600" />
      default:
        return <AlertTriangle className="h-16 w-16 text-gray-400" />
    }
  }

  const getStatusColor = () => {
    switch (result?.status) {
      case 'verified': return 'border-green-200 bg-green-50'
      case 'processing': return 'border-blue-200 bg-blue-50'
      case 'requires_input': return 'border-orange-200 bg-orange-50'
      case 'canceled':
      case 'error': return 'border-red-200 bg-red-50'
      default: return 'border-gray-200 bg-gray-50'
    }
  }

  const getActionButtons = () => {
    switch (result?.status) {
      case 'verified':
        return (
          <div className="space-y-3">
            <Link href="/projects" className="w-full">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Shield className="mr-2 h-4 w-4" />
                Access Platform
              </Button>
            </Link>
            <Link href="/wallet" className="w-full">
              <Button variant="outline" className="w-full">
                <Wallet className="mr-2 h-4 w-4" />
                View Wallet
              </Button>
            </Link>
          </div>
        )
      case 'processing':
        return (
          <div className="space-y-3">
            <Button disabled className="w-full">
              <Clock className="mr-2 h-4 w-4" />
              Verification in Progress
            </Button>
            <Link href="/kyc" className="w-full">
              <Button variant="outline" className="w-full">
                Check Status
              </Button>
            </Link>
          </div>
        )
      case 'requires_input':
        return (
          <div className="space-y-3">
            <Link href="/kyc" className="w-full">
              <Button className="w-full bg-orange-600 hover:bg-orange-700">
                <FileCheck className="mr-2 h-4 w-4" />
                Retry Verification
              </Button>
            </Link>
            <Button variant="outline" className="w-full">
              Contact Support
            </Button>
          </div>
        )
      default:
        return (
          <Link href="/kyc" className="w-full">
            <Button variant="outline" className="w-full">
              Return to KYC
            </Button>
          </Link>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className={`${getStatusColor()} border-2`}>
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              {getStatusIcon()}
            </div>
            <CardTitle className="text-2xl">
              {loading ? 'Checking Verification...' : 
               result?.status === 'verified' ? 'Verification Complete!' :
               result?.status === 'processing' ? 'Verification in Progress' :
               result?.status === 'requires_input' ? 'Action Required' :
               'Verification Issue'}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {result?.message && (
              <Alert>
                <AlertDescription className="text-center">
                  {result.message}
                </AlertDescription>
              </Alert>
            )}

            {result?.nextSteps && (
              <div>
                <h4 className="font-medium mb-3">Next Steps:</h4>
                <ul className="space-y-2">
                  {result.nextSteps.map((step, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-current rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result?.walletAddress && (
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-medium mb-2">Wallet Information:</h4>
                <div className="space-y-1">
                  <p className="text-sm text-gray-600">Address:</p>
                  <p className="font-mono text-xs break-all bg-gray-100 p-2 rounded">
                    {result.walletAddress}
                  </p>
                  <p className="text-xs text-green-600">✓ Whitelisted in Smart Contract</p>
                </div>
              </div>
            )}

            {sessionId && (
              <div className="text-center text-xs text-gray-500">
                Session ID: {sessionId}
              </div>
            )}

            <div className="pt-4">
              {getActionButtons()}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}