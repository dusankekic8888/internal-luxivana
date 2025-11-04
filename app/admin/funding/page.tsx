"use client"

import { AdminFundingShortfall } from "@/components/admin/admin-funding-shortfall"

export default function AdminFundingPage() {
  const handleActionDecision = (shortfallId: string, action: any, details: any) => {
    console.log("Action decision:", { shortfallId, action, details })
    // In real app, this would call your API
  }

  const handleNotifyStakeholders = (shortfallId: string, notification: any) => {
    console.log("Notify stakeholders:", { shortfallId, notification })
    // In real app, this would send notifications
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminFundingShortfall 
        onActionDecision={handleActionDecision}
        onNotifyStakeholders={handleNotifyStakeholders}
      />
    </div>
  )
}