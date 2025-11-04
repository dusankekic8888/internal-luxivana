"use client"

import { useAuth } from "@/contexts/auth-context"
import { DistributionDashboard } from "@/components/distributions/distribution-dashboard"
import { redirect } from "next/navigation"

export default function DistributionsPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <DistributionDashboard />
    </div>
  )
}
