"use client"

import { ProjectDetailWithMilestones } from "@/components/projects/project-detail-with-milestones"
import { useAuth } from "@/contexts/auth-context"
import { useParams, useRouter } from "next/navigation"

export default function ProjectDetailPage() {
  const { user } = useAuth()
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to view project details.</p>
        </div>
      </div>
    )
  }

  const handleBack = () => {
    router.push('/projects')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <ProjectDetailWithMilestones 
          projectId={projectId} 
          onBack={handleBack}
        />
      </div>
    </div>
  )
}
