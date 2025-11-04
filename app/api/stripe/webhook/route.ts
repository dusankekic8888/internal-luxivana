import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { emailService } from "@/lib/email-service"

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
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!webhookSecret) {
      throw new Error("STRIPE_WEBHOOK_SECRET is not configured")
    }

    const stripe = getStripe()
    const body = await request.text()
    const signature = request.headers.get("stripe-signature")!

    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)

    if (event.type === "identity.verification_session.verified") {
      const session = event.data.object as Stripe.Identity.VerificationSession

      // Extract user info from metadata
      const userId = session.metadata?.user_id
      const documentType = session.metadata?.document_type

      if (userId) {
        // Update user KYC status to approved
        // In a real app, you'd update your database here
        console.log(`[v0] User ${userId} verification approved for ${documentType}`)

        // Send approval email
        await emailService.sendKYCApprovedEmail({
          email: "user@example.com", // Get from your user database
          firstName: session.verified_outputs?.first_name || "User",
          lastName: session.verified_outputs?.last_name || "",
        })
      }
    }

    if (event.type === "identity.verification_session.canceled") {
      const session = event.data.object as Stripe.Identity.VerificationSession

      const userId = session.metadata?.user_id
      const documentType = session.metadata?.document_type

      if (userId) {
        console.log(`[v0] User ${userId} verification canceled for ${documentType}`)

        // Send rejection email
        await emailService.sendKYCRejectedEmail({
          email: "user@example.com", // Get from your user database
          firstName: "User",
          lastName: "",
          rejectionReason: session.last_error?.reason || "Verification was canceled",
        })
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 400 })
  }
}
