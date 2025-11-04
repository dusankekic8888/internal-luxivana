"use client"

import { ProjectCreationWithMilestones } from "@/components/projects/project-creation-with-milestones"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export default function NewProjectPage() {
  const { user } = useAuth()
  const router = useRouter()

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to create a project.</p>
        </div>
      </div>
    )
  }

  if (user.role !== "luxivana_admin" && user.role !== "developer") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
          <p className="text-gray-600">Only administrators and developers can create projects.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <ProjectCreationWithMilestones />
      </div>
    </div>
  )
}
