"use client"

import { useAuth } from "@/contexts/auth-context"
import { MilestoneFundingDashboard } from "@/components/funding/milestone-funding-dashboard"
import { redirect } from "next/navigation"
import { canAccess } from "@/lib/permissions"

export default function FundingPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  // Check if user has permission to view funding
  if (!canAccess.funding.view(user.role)) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access funding management.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <MilestoneFundingDashboard />
    </div>
  )
}
