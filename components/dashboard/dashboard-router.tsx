"use client"

import { InvestorDashboard } from "./investor-dashboard"
import { DeveloperDashboard } from "./developer-dashboard"
import { PropertyManagerDashboard } from "./property-manager-dashboard"
import { AdminDashboard } from "../admin/admin-dashboard"
import { Phase3InvestorDashboard } from "./phase3-investor-dashboard"
import { Phase3DeveloperDashboard } from "./phase3-developer-dashboard"
import { Phase3AdminDashboard } from "../admin/phase3-admin-dashboard"
import { Phase4OperationsDashboard } from "./phase4-operations-dashboard"
import { useAuth } from "@/contexts/auth-context"

export function DashboardRouter() {
  const { user } = useAuth()

  if (!user) {
    return <div>Please log in to view the dashboard.</div>
  }

  // For demo purposes, show Phase 4 Operations Dashboard for all users
  // In production, this would be based on project status and user preferences
  const showPhase4Demo = true

  if (showPhase4Demo) {
    return <Phase4OperationsDashboard />
  }

  // Original routing logic for other phases
  switch (user.role) {
    case "investor":
      return <Phase3InvestorDashboard />
    case "developer":
      return <Phase3DeveloperDashboard />
    case "property_manager":
      return <PropertyManagerDashboard user={user} />
    case "admin":
    case "luxivana_admin":
      return <Phase3AdminDashboard />
    default:
      return <Phase3InvestorDashboard />
  }
}