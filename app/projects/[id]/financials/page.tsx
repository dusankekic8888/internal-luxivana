"use client"

import { CashFlowManager } from "@/components/financial/cash-flow-manager"
import { useAuth } from "@/contexts/auth-context"
import { useParams } from "next/navigation"
import type { CashFlowEntry } from "@/lib/financial-types"
import { useState } from "react"

// Mock cash flow data
const mockCashFlowEntries: CashFlowEntry[] = [
  {
    id: "1",
    projectId: "1",
    month: 1,
    year: 2024,
    cashIn: 120000,
    cashOut: 85000,
    netCashFlow: 35000,
    category: "Operations",
    description: "Monthly rental income and operating expenses",
    isActual: true,
    createdAt: "2024-01-31",
  },
  {
    id: "2",
    projectId: "1",
    month: 2,
    year: 2024,
    cashIn: 125000,
    cashOut: 88000,
    netCashFlow: 37000,
    category: "Operations",
    description: "Monthly rental income and operating expenses",
    isActual: true,
    createdAt: "2024-02-29",
  },
]

export default function ProjectFinancialsPage() {
  const { user } = useAuth()
  const params = useParams()
  const projectId = params.id as string

  const [cashFlowEntries, setCashFlowEntries] = useState<CashFlowEntry[]>(mockCashFlowEntries)

  if (!user) {
    return <div>Please log in to view project financials.</div>
  }

  const handleAddEntry = (entry: Omit<CashFlowEntry, "id" | "createdAt">) => {
    const newEntry: CashFlowEntry = {
      ...entry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setCashFlowEntries([...cashFlowEntries, newEntry])
  }

  const handleUpdateEntry = (id: string, updates: Partial<CashFlowEntry>) => {
    setCashFlowEntries((entries) => entries.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)))
  }

  const handleDeleteEntry = (id: string) => {
    setCashFlowEntries((entries) => entries.filter((entry) => entry.id !== id))
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <CashFlowManager
          projectId={projectId}
          cashFlowEntries={cashFlowEntries}
          onAddEntry={handleAddEntry}
          onUpdateEntry={handleUpdateEntry}
          onDeleteEntry={handleDeleteEntry}
        />
      </div>
    </div>
  )
}
