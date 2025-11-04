"use client"

import { useAuth } from "@/contexts/auth-context"
import { MaintenanceManager } from "@/components/property/maintenance-manager"
import { redirect } from "next/navigation"

export default function MaintenancePage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  // Only property managers and admins can access maintenance management
  if (user.role !== "property_manager" && user.role !== "luxivana_admin") {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access maintenance management.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <MaintenanceManager />
    </div>
  )
}
