"use client"

import { useState } from "react"
import { FundingShortfallManagement } from "./funding-shortfall-management"
import type { 
  FundingShortfall, 
  FundingShortfallAction, 
  MinimumFundingThreshold,
  FundingExtension,
  GapCoverage
} from "@/lib/funding-shortfall-types"

/**
 * Example usage of the Funding Shortfall Management system
 * 
 * This demonstrates how to integrate the funding shortfall management
 * into your admin dashboard for handling partial funding scenarios.
 */
export function FundingShortfallExample() {
  const [shortfalls, setShortfalls] = useState<FundingShortfall[]>([])
  
  // Sample thresholds for funding requirements
  const sampleThresholds: MinimumFundingThreshold[] = [
    {
      projectId: "proj-004",
      minimumPercentage: 80,
      minimumAmount: 2000000,
      gracePeriodDays: 7,
      autoReturnThreshold: 50,
      actionOptions: ["return_funds", "cover_gap", "extend_marketing"],
      decisionTimeframe: 48
    }
  ]

  // Handler for when admin makes a decision on funding shortfall
  const handleActionDecision = async (
    shortfallId: string, 
    action: FundingShortfallAction, 
    details: any
  ) => {
    console.log("Processing funding shortfall decision:", {
      shortfallId,
      action,
      details
    })

    try {
      // Here you would integrate with your backend API
      const response = await fetch(`/api/funding-shortfalls/${shortfallId}/actions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
          details,
          timestamp: new Date().toISOString(),
          adminId: "current-admin-id" // Replace with actual admin ID
        })
      })

      if (!response.ok) {
        throw new Error('Failed to process funding shortfall action')
      }

      const result = await response.json()
      
      // Update the shortfall status locally
      setShortfalls(prev => prev.map(shortfall => 
        shortfall.id === shortfallId 
          ? { ...shortfall, status: "gap_covered" as const }
          : shortfall
      ))

      // Show success notification
      console.log("Funding shortfall action processed successfully:", result)
      
    } catch (error) {
      console.error("Error processing funding shortfall action:", error)
      // Handle error (show notification, etc.)
    }
  }

  const handleProcessRefunds = async (shortfallId: string) => {
    console.log("Processing refunds for:", shortfallId)
    // Implement refund processing logic
  }

  const handleExtendFunding = async (shortfallId: string, extension: Partial<FundingExtension>) => {
    console.log("Extending funding for:", shortfallId, extension)
    // Implement funding extension logic
  }

  const handleCoverGap = async (shortfallId: string, coverage: Partial<GapCoverage>) => {
    console.log("Covering gap for:", shortfallId, coverage)
    // Implement gap coverage logic
  }

  const handleNotifyStakeholders = async (shortfallId: string, notification: any) => {
    console.log("Notifying stakeholders for:", shortfallId, notification)
    // Implement stakeholder notification logic
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Funding Shortfall Management</h1>
        <p className="text-muted-foreground">
          Manage projects that haven't reached their full funding targets. 
          Choose from multiple resolution strategies to protect investor interests.
        </p>
      </div>

      <FundingShortfallManagement 
        shortfalls={shortfalls}
        thresholds={sampleThresholds}
        onActionDecision={handleActionDecision}
        onProcessRefunds={handleProcessRefunds}
        onExtendFunding={handleExtendFunding}
        onCoverGap={handleCoverGap}
        onNotifyStakeholders={handleNotifyStakeholders}
      />
    </div>
  )
}

/**
 * API Integration Example
 * 
 * Add these API routes to handle funding shortfall management:
 * 
 * 1. GET /api/funding-shortfalls
 *    - Returns list of projects with funding shortfalls
 *    - Includes detection logic and recommended actions
 * 
 * 2. POST /api/funding-shortfalls/{id}/actions
 *    - Processes admin decisions on funding shortfalls
 *    - Executes the chosen action (refund, gap coverage, etc.)
 * 
 * 3. GET /api/funding-shortfalls/{id}/analytics
 *    - Returns detailed analytics for impact assessment
 *    - Helps admins make informed decisions
 * 
 * Example integration with your existing admin routes:
 * 
 * // In your admin dashboard layout
 * import { FundingShortfallExample } from "@/components/funding/funding-shortfall-example"
 * 
 * export default function AdminFundingPage() {
 *   return <FundingShortfallExample />
 * }
 */