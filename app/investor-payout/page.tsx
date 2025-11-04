"use client"

import { InvestorPayoutDecision } from "@/components/investor/investor-payout-decision"

export default function InvestorPayoutPage() {
  const samplePayout = {
    id: "payout-inv-001",
    projectName: "25 Hardy St Duplex",
    originalInvestment: 250000,
    returnAmount: 296250,
    returnPercentage: 18.5,
    receivedAt: "2025-03-20T14:00:00Z",
    status: "received" as const
  }

  const sampleAvailableInvestments = [
    {
      id: "inv-new-001",
      title: "Collins Street Commercial Development",
      type: "equity" as const,
      minimumInvestment: 50000,
      expectedReturn: 22.5,
      duration: "24 months",
      riskLevel: "medium" as const,
      currentlyRaised: 2500000,
      targetAmount: 5000000,
      location: "Melbourne CBD, VIC",
      featured: true
    },
    {
      id: "inv-new-002",
      title: "Brighton Beach Luxury Apartments",
      type: "mixed" as const,
      minimumInvestment: 100000,
      expectedReturn: 18.0,
      duration: "18 months", 
      riskLevel: "low" as const,
      currentlyRaised: 1800000,
      targetAmount: 3200000,
      location: "Brighton, VIC",
      featured: false
    }
  ]

  return (
    <InvestorPayoutDecision
      payout={samplePayout}
      walletBalance={50000}
      availableInvestments={sampleAvailableInvestments}
      onCashOut={(amount, method) => {
        console.log("Cash out:", amount, method)
        alert(`Cashing out ${amount} via ${method}`)
      }}
      onReinvest={(investments) => {
        console.log("Reinvesting:", investments)
        alert("Reinvestment selections confirmed!")
      }}
      onPartialDecision={(cashOut, reinvest, investments) => {
        console.log("Partial decision:", { cashOut, reinvest, investments })
        alert(`Split decision: Cash out ${cashOut}, Reinvest ${reinvest}`)
      }}
    />
  )
}