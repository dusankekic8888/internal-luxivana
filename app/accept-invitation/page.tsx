"use client"

import { useSearchParams } from "next/navigation"
import { AcceptInvitation } from "@/components/invitations/accept-invitation"
import { Suspense } from "react"

function AcceptInvitationContent() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  if (!token) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Invalid Invitation Link</h1>
          <p className="text-muted-foreground">The invitation link is missing or invalid.</p>
        </div>
      </div>
    )
  }

  return <AcceptInvitation token={token} />
}

export default function AcceptInvitationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full"></div>
        </div>
      }
    >
      <AcceptInvitationContent />
    </Suspense>
  )
}
