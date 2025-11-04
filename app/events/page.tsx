"use client"

import { useAuth } from "@/contexts/auth-context"
import { EventManagementDashboard } from "@/components/events/event-management-dashboard"
import { redirect } from "next/navigation"
import { canAccess } from "@/lib/permissions"

export default function EventsPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  // Check if user has permission to view events
  if (!canAccess.events.view(user.role)) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access event management.</p>
        </div>
      </div>
    )
  }

  return <EventManagementDashboard />
}