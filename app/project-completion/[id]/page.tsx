"use client"

import { ProjectCompletionDashboard } from "@/components/project-completion/project-completion-dashboard"

interface ProjectCompletionDetailPageProps {
  params: {
    id: string
  }
}

export default function ProjectCompletionDetailPage({ params }: ProjectCompletionDetailPageProps) {
  return <ProjectCompletionDashboard projectId={params.id} />
}