import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

export async function POST(request: NextRequest) {
  try {
    const { userId, userRole, email } = await request.json()

    if (!userId || !userRole || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, userRole, email' },
        { status: 400 }
      )
    }

    // Create Stripe Identity verification session
    const verificationSession = await stripe.identity.verificationSessions.create({
      type: 'document',
      metadata: {
        userId,
        userRole,
        email,
      },
      options: {
        document: {
          allowed_types: ['passport', 'id_card', 'driving_license'],
          require_id_number: true,
          require_live_capture: true,
          require_matching_selfie: true,
        },
      },
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/kyc/result?session_id={CHECKOUT_SESSION_ID}`,
    })

    // Store session in database (simulated)
    const kycSession = {
      id: verificationSession.id,
      userId,
      userRole,
      email,
      status: 'pending',
      stripeSessionId: verificationSession.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // In a real app, save to database
    console.log('KYC Session created:', kycSession)

    return NextResponse.json({
      sessionId: verificationSession.id,
      clientSecret: verificationSession.client_secret,
      url: verificationSession.url,
      status: verificationSession.status,
    })

  } catch (error) {
    console.error('Error creating verification session:', error)
    return NextResponse.json(
      { error: 'Failed to create verification session' },
      { status: 500 }
    )
  }
}