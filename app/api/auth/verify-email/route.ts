import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')
    const userId = searchParams.get('userId')

    if (!token || !userId) {
      return NextResponse.json(
        { error: 'Missing verification token or user ID' },
        { status: 400 }
      )
    }

    // In a real app, verify the token against the database
    // For demo purposes, we'll simulate successful verification
    
    const user = {
      userId,
      emailVerified: true,
      emailVerifiedAt: new Date().toISOString(),
      kycStatus: 'pending', // Ready to start KYC
      updatedAt: new Date().toISOString(),
    }

    console.log('Email verified for user:', userId)

    // Redirect to KYC page with success message
    const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL}/kyc?verified=true&userId=${userId}`
    
    return NextResponse.redirect(redirectUrl)

  } catch (error) {
    console.error('Email verification error:', error)
    
    const errorUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/verify-error`
    return NextResponse.redirect(errorUrl)
  }
}

export async function POST(request: NextRequest) {
  try {
    const { token, userId } = await request.json()

    if (!token || !userId) {
      return NextResponse.json(
        { error: 'Missing verification token or user ID' },
        { status: 400 }
      )
    }

    // Verify token (in real app, check against database)
    const isValidToken = token.length === 64 // Simple validation for demo
    
    if (!isValidToken) {
      return NextResponse.json(
        { error: 'Invalid verification token' },
        { status: 400 }
      )
    }

    // Update user verification status
    const user = {
      userId,
      emailVerified: true,
      emailVerifiedAt: new Date().toISOString(),
      kycStatus: 'pending',
      updatedAt: new Date().toISOString(),
    }

    console.log('Email verified via API for user:', userId)

    return NextResponse.json({
      success: true,
      message: 'Email verified successfully',
      redirectTo: '/kyc'
    })

  } catch (error) {
    console.error('Email verification API error:', error)
    return NextResponse.json(
      { error: 'Verification failed' },
      { status: 500 }
    )
  }
}