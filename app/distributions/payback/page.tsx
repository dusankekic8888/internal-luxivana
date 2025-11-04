"use client"

import { useAuth } from "@/contexts/auth-context"
import { DeveloperPaybackDashboard } from "@/components/distributions/developer-payback-dashboard"
import { redirect } from "next/navigation"

export default function DeveloperPaybackPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  // Only allow developers and admins to access payback management
  if (user.role !== "developer" && user.role !== "luxivana_admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
          <p className="text-gray-600">Only developers and administrators can manage payback obligations.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <DeveloperPaybackDashboard />
    </div>
  )
}