"use client"

import { DeveloperPayoutInitiation } from "@/components/developer/developer-payout-initiation"

export default function DeveloperPayoutPage() {
  const sampleProject = {
    id: "proj-004",
    name: "25 Hardy St Duplex",
    totalInvestment: 2850000,
    currentInvestors: 12,
    totalInvestors: 12,
    status: "completed" as const,
    salePrice: 3600000,
    expectedProfit: 750000,
    completionDate: "March 2025",
    titleStatus: "ready" as const
  }

  return (
    <DeveloperPayoutInitiation
      project={sampleProject}
      onSubmit={(data) => {
        console.log("Payout submitted:", data)
        alert("Payout request submitted successfully!")
      }}
      onBack={() => window.history.back()}
    />
  )
}