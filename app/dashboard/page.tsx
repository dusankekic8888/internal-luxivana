"use client"

import { DashboardRouter } from "@/components/dashboard/dashboard-router"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardPage() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to access your dashboard</h1>
          <Button asChild>
            <Link href="/">Go to Login</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">
              {user.role === "admin"
                ? "Admin Dashboard"
                : user.role === "developer"
                  ? "Developer Dashboard"
                  : user.role === "property_manager"
                    ? "Property Manager Dashboard"
                    : "Investor Dashboard"}
            </h1>
            <p className="text-muted-foreground text-pretty">
              Welcome back, {user.firstName} {user.lastName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button variant="outline" onClick={logout}>
              Sign Out
            </Button>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <DashboardRouter user={user} />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </div>
    </div>
  )
}
