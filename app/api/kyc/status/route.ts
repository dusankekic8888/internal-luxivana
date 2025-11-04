import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId parameter' },
        { status: 400 }
      )
    }

    // In a real app, fetch from database
    // For now, simulate different KYC states based on userId
    const mockKycData = getMockKycStatus(userId)

    return NextResponse.json(mockKycData)

  } catch (error) {
    console.error('Error fetching KYC status:', error)
    return NextResponse.json(
      { error: 'Failed to fetch KYC status' },
      { status: 500 }
    )
  }
}

function getMockKycStatus(userId: string) {
  // Simulate different KYC states for demonstration
  const userMod = userId.charCodeAt(0) % 4

  const baseData = {
    userId,
    email: `user-${userId}@example.com`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  switch (userMod) {
    case 0: // Verified user
      return {
        ...baseData,
        kycStatus: 'verified',
        kycVerifiedAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        walletAddress: `0x${Math.random().toString(16).substring(2, 42).padStart(40, '0')}`,
        contractWhitelisted: true,
        verificationData: {
          sessionId: `vs_${Math.random().toString(36).substring(2)}`,
          documentVerified: true,
          selfieVerified: true,
          amlScreeningPassed: true,
        },
        nextSteps: ['access_platform', 'start_investing']
      }

    case 1: // Processing
      return {
        ...baseData,
        kycStatus: 'processing',
        stripeSessionId: `vs_${Math.random().toString(36).substring(2)}`,
        processingStartedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        estimatedCompletionTime: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
        nextSteps: ['wait_for_verification']
      }

    case 2: // Requires input
      return {
        ...baseData,
        kycStatus: 'requires_input',
        lastAttemptAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        errorReason: 'Document image quality too low',
        retryCount: 1,
        maxRetries: 3,
        nextSteps: ['retry_document_upload', 'contact_support']
      }

    case 3: // Pending start
      return {
        ...baseData,
        kycStatus: 'pending',
        emailVerified: true,
        accountCreatedAt: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
        nextSteps: ['start_kyc_verification']
      }

    default:
      return {
        ...baseData,
        kycStatus: 'pending',
        nextSteps: ['verify_email', 'start_kyc_verification']
      }
  }
}