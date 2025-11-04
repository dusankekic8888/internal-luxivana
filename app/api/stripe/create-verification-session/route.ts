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

export async function POST(request: NextRequest) {
  try {
    const { userId, documentType, return_url } = await request.json()
    const stripe = getStripe()

    const verificationSession = await stripe.identity.verificationSessions.create({
      type: "document",
      metadata: {
        user_id: userId,
        document_type: documentType,
      },
      return_url,
      options: {
        document: {
          // Allow multiple document types based on KYC requirements
          allowed_types: ["driving_license", "passport", "id_card"],
          require_id_number: true,
          require_live_capture: true,
          require_matching_selfie: true,
        },
      },
    })

    return NextResponse.json({
      id: verificationSession.id,
      status: verificationSession.status,
      client_secret: verificationSession.client_secret,
      url: verificationSession.url,
    })
  } catch (error) {
    console.error("Error creating verification session:", error)
    return NextResponse.json({ error: "Failed to create verification session" }, { status: 500 })
  }
}
