"use client"

import { LuxivanaPayoutProcessing } from "@/components/admin/luxivana-payout-processing"

export default function AdminPayoutPage() {
  const samplePayoutRequest = {
    id: "payout-001",
    projectId: "proj-004",
    projectName: "25 Hardy St Duplex",
    developerName: "Hardy Builders Pty Ltd",
    saleAmount: 3600000,
    saleDate: "2025-03-15",
    payoutBreakdown: {
      totalSale: 3600000,
      sellingCosts: 108000,
      luxivanaFees: 54000,
      netProceeds: 3438000,
      investorDistribution: 3375000,
      developerProfit: 63000
    },
    investors: [
      {
        id: "inv-001",
        name: "John Smith",
        email: "john@example.com",
        investmentAmount: 250000,
        returnAmount: 296250,
        returnPercentage: 18.5
      },
      {
        id: "inv-002", 
        name: "Sarah Johnson",
        email: "sarah@example.com",
        investmentAmount: 500000,
        returnAmount: 592500,
        returnPercentage: 18.5
      }
    ],
    documents: {
      saleContract: true,
      settlementStatement: true,
      titleDocuments: true,
      inspectionReports: true
    },
    status: "pending_review" as const,
    submittedAt: "2025-03-15T10:00:00Z"
  }

  return (
    <LuxivanaPayoutProcessing
      payoutRequest={samplePayoutRequest}
      onApprove={(request) => {
        console.log("Request approved:", request)
        alert("Payout request approved!")
      }}
      onReject={(request, reason) => {
        console.log("Request rejected:", request, reason)
        alert("Payout request rejected: " + reason)
      }}
      onInitiateTitleTransfer={(request) => {
        console.log("Title transfer initiated:", request)
        alert("Title transfer initiated!")
      }}
      onDistributeFunds={(request) => {
        console.log("Funds distributed:", request)
        alert("Funds distributed to investors!")
      }}
    />
  )
}