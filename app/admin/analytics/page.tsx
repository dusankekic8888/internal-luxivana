"use client"

import { AdminAnalyticsDashboard } from "@/components/admin/admin-analytics-dashboard"
import { useAuth } from "@/contexts/auth-context"
import type { SystemAnalytics } from "@/lib/admin-types"

// Mock analytics data
const mockAnalytics: SystemAnalytics = {
  totalUsers: 1247,
  activeUsers: 892,
  newUsersThisMonth: 156,
  totalProjects: 89,
  activeProjects: 28,
  completedProjects: 45,
  totalInvestments: 125000000,
  platformRevenue: 3125000,
  kycApprovalRate: 87.5,
  averageProjectDuration: 18,
  userGrowthRate: 15.2,
  projectSuccessRate: 84.3,
}

export default function AdminAnalyticsPage() {
  const { user } = useAuth()

  if (!user || user.role !== "admin") {
    return <div>Access denied. Admin privileges required.</div>
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <AdminAnalyticsDashboard analytics={mockAnalytics} />
      </div>
    </div>
  )
}
