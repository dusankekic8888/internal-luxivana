"use client"

import { MilestoneManager } from "@/components/milestones/milestone-manager"
import { useAuth } from "@/contexts/auth-context"
import { useParams } from "next/navigation"
import type { Milestone } from "@/lib/milestone-types"
import { useState } from "react"

// Mock milestone data
const mockMilestones: Milestone[] = [
  {
    id: "1",
    projectId: "1",
    title: "Foundation Complete",
    description: "Complete foundation work and underground utilities",
    plannedDate: "2024-06-15",
    dueDate: "2024-06-30",
    actualCompletionDate: "2024-06-20",
    status: "completed",
    progress: 100,
    priority: "high",
    assignedTo: ["John Smith", "Construction Team"],
    dependencies: [],
    evidence: [],
    budget: { allocated: 250000, spent: 245000, remaining: 5000 },
    approvals: [
      {
        id: "1",
        milestoneId: "1",
        reviewerId: "admin1",
        reviewerName: "Sarah Johnson",
        reviewerRole: "Project Manager",
        action: "approve",
        reason: "",
        comments: "Foundation work completed to specification",
        reviewedAt: "2024-06-21",
      },
    ],
    createdAt: "2024-03-01",
    updatedAt: "2024-06-21",
    createdBy: "dev1",
  },
  {
    id: "2",
    projectId: "1",
    title: "Structural Framework",
    description: "Complete main structural framework and steel work",
    plannedDate: "2024-09-01",
    dueDate: "2024-12-01",
    status: "under_review",
    progress: 75,
    priority: "critical",
    assignedTo: ["Construction Team", "Steel Workers"],
    dependencies: [],
    evidence: [],
    budget: { allocated: 500000, spent: 375000, remaining: 125000 },
    approvals: [],
    createdAt: "2024-03-01",
    updatedAt: "2024-11-15",
    createdBy: "dev1",
  },
]

export default function ProjectMilestonesPage() {
  const { user } = useAuth()
  const params = useParams()
  const projectId = params.id as string

  const [milestones, setMilestones] = useState<Milestone[]>(mockMilestones)

  if (!user) {
    return <div>Please log in to view project milestones.</div>
  }

  const handleCreateMilestone = (milestone: Omit<Milestone, "id" | "createdAt" | "updatedAt">) => {
    const newMilestone: Milestone = {
      ...milestone,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setMilestones([...milestones, newMilestone])
  }

  const handleUpdateMilestone = (id: string, updates: Partial<Milestone>) => {
    setMilestones((milestones) =>
      milestones.map((milestone) =>
        milestone.id === id ? { ...milestone, ...updates, updatedAt: new Date().toISOString() } : milestone,
      ),
    )
  }

  const handleDeleteMilestone = (id: string) => {
    setMilestones((milestones) => milestones.filter((milestone) => milestone.id !== id))
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <MilestoneManager
          projectId={projectId}
          milestones={milestones}
          onCreateMilestone={handleCreateMilestone}
          onUpdateMilestone={handleUpdateMilestone}
          onDeleteMilestone={handleDeleteMilestone}
          isAdmin={user.role === "admin"}
        />
      </div>
    </div>
  )
}
