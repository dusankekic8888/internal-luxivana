export interface StripeVerificationSession {
  id: string
  status: "requires_input" | "processing" | "verified" | "canceled"
  client_secret: string
  url?: string
  last_error?: {
    code: string
    reason: string
  }
  verified_outputs?: {
    first_name?: string
    last_name?: string
    dob?: {
      day: number
      month: number
      year: number
    }
    id_number?: string
    address?: {
      line1: string
      city: string
      state: string
      postal_code: string
      country: string
    }
  }
}

export interface CreateVerificationSessionRequest {
  type: "document" | "id_number"
  metadata?: Record<string, string>
  return_url?: string
}

export class StripeIdentityService {
  private baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"

  async createVerificationSession(userId: string, documentType: string): Promise<StripeVerificationSession> {
    const response = await fetch("/api/stripe/create-verification-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        documentType,
        return_url: `${this.baseUrl}/kyc?session_id={CHECKOUT_SESSION_ID}`,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to create verification session")
    }

    return response.json()
  }

  async getVerificationSession(sessionId: string): Promise<StripeVerificationSession> {
    const response = await fetch(`/api/stripe/verification-session/${sessionId}`)

    if (!response.ok) {
      throw new Error("Failed to retrieve verification session")
    }

    return response.json()
  }

  mapStripeStatusToKYC(stripeStatus: string): "pending" | "submitted" | "approved" | "rejected" {
    switch (stripeStatus) {
      case "verified":
        return "approved"
      case "processing":
        return "submitted"
      case "canceled":
        return "rejected"
      case "requires_input":
      default:
        return "pending"
    }
  }
}

export const stripeIdentityService = new StripeIdentityService()
