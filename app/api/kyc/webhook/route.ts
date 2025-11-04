import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { headers } from 'next/headers'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const headersList = headers()
    const signature = headersList.get('stripe-signature')!

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    // Handle the event
    switch (event.type) {
      case 'identity.verification_session.verified':
        await handleVerificationVerified(event.data.object as Stripe.Identity.VerificationSession)
        break
      case 'identity.verification_session.requires_input':
        await handleVerificationRequiresInput(event.data.object as Stripe.Identity.VerificationSession)
        break
      case 'identity.verification_session.canceled':
        await handleVerificationCanceled(event.data.object as Stripe.Identity.VerificationSession)
        break
      case 'identity.verification_session.processing':
        await handleVerificationProcessing(event.data.object as Stripe.Identity.VerificationSession)
        break
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
}

async function handleVerificationVerified(session: Stripe.Identity.VerificationSession) {
  const { metadata } = session
  const { userId, userRole, email } = metadata

  console.log('KYC Verification VERIFIED for user:', userId)

  try {
    // 1. Update KYC status in database
    const updatedUser = {
      userId,
      kycStatus: 'verified',
      kycVerifiedAt: new Date().toISOString(),
      stripeVerificationId: session.id,
      verificationData: {
        sessionId: session.id,
        status: session.status,
        verifiedAt: new Date().toISOString(),
        // Note: Stripe Identity verified_outputs structure varies by API version
        // In production, access specific fields based on your Stripe API version
      }
    }

    // 2. Initialize wallet for the user
    const walletAddress = await initializeUserWallet(userId)
    
    // 3. Call Smart Contract to whitelist user
    await whitelistUserInContract(walletAddress, userId)

    console.log('User KYC completed and whitelisted:', {
      userId,
      walletAddress,
      kycStatus: 'verified'
    })

  } catch (error) {
    console.error('Error processing verified KYC:', error)
  }
}

async function handleVerificationRequiresInput(session: Stripe.Identity.VerificationSession) {
  const { metadata } = session
  const { userId } = metadata

  console.log('KYC Verification REQUIRES INPUT for user:', userId)

  // Update KYC status to require re-upload
  const updatedUser = {
    userId,
    kycStatus: 'requires_input',
    kycUpdatedAt: new Date().toISOString(),
    stripeVerificationId: session.id,
    errorReason: session.last_error?.reason || 'Document verification failed',
  }

  // In real app, update database
  console.log('User needs to re-upload documents:', updatedUser)
}

async function handleVerificationCanceled(session: Stripe.Identity.VerificationSession) {
  const { metadata } = session
  const { userId } = metadata

  console.log('KYC Verification CANCELED for user:', userId)

  // Update KYC status to failed
  const updatedUser = {
    userId,
    kycStatus: 'canceled',
    kycUpdatedAt: new Date().toISOString(),
    stripeVerificationId: session.id,
    cancelReason: session.last_error?.reason || 'Verification canceled by user',
  }

  // In real app, update database
  console.log('User KYC canceled:', updatedUser)
}

async function handleVerificationProcessing(session: Stripe.Identity.VerificationSession) {
  const { metadata } = session
  const { userId } = metadata

  console.log('KYC Verification PROCESSING for user:', userId)

  // Update KYC status to processing
  const updatedUser = {
    userId,
    kycStatus: 'processing',
    kycUpdatedAt: new Date().toISOString(),
    stripeVerificationId: session.id,
  }

  // In real app, update database
  console.log('User KYC processing:', updatedUser)
}

// Simulate wallet initialization
async function initializeUserWallet(userId: string): Promise<string> {
  // In a real app, this would:
  // 1. Generate a new EVM address or smart account
  // 2. Store wallet mapping in database
  // 3. Initialize with 0 balance
  
  const walletAddress = `0x${Math.random().toString(16).substring(2, 42).padStart(40, '0')}`
  
  console.log('Wallet initialized:', {
    userId,
    walletAddress,
    balance: 0
  })

  return walletAddress
}

// Simulate smart contract interaction
async function whitelistUserInContract(walletAddress: string, userId: string) {
  // In a real app, this would:
  // 1. Connect to blockchain (Ethereum, Polygon, etc.)
  // 2. Call KYCRegistry.setVerified(address, true)
  // 3. Listen for KYCVerified event
  
  console.log('Smart Contract Call: KYCRegistry.setVerified()', {
    address: walletAddress,
    verified: true,
    userId,
    blockNumber: Math.floor(Math.random() * 1000000) + 18000000,
    transactionHash: `0x${Math.random().toString(16).substring(2, 66)}`,
    gasUsed: Math.floor(Math.random() * 50000) + 21000,
    event: 'KYCVerified',
    eventData: { address: walletAddress, userId }
  })
}