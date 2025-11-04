import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

// Initialize Stripe only when needed
function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured")
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-08-27.basil",
  })
}

export async function GET(request: NextRequest, { params }: { params: { sessionId: string } }) {
  try {
    const { sessionId } = params
    const stripe = getStripe()

    const verificationSession = await stripe.identity.verificationSessions.retrieve(sessionId)

    return NextResponse.json({
      id: verificationSession.id,
      status: verificationSession.status,
      client_secret: verificationSession.client_secret,
      url: verificationSession.url,
      last_error: verificationSession.last_error,
      verified_outputs: verificationSession.verified_outputs,
    })
  } catch (error) {
    console.error("Error retrieving verification session:", error)
    return NextResponse.json({ error: "Failed to retrieve verification session" }, { status: 500 })
  }
}
