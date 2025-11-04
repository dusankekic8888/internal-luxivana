"use client"

import { useState } from "react"
import ProjectDetailEnhanced from "@/components/projects/project-detail-enhanced"

export default function InvestorProjectView() {
  const [showProject, setShowProject] = useState(true)

  if (showProject) {
    return (
      <ProjectDetailEnhanced 
        projectId="proj-004" 
        onBack={() => setShowProject(false)}
      />
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Investor Project Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div 
          className="p-6 border rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setShowProject(true)}
        >
          <h2 className="text-xl font-semibold mb-2">25 Hardy St Duplex</h2>
          <p className="text-gray-600 mb-4">Premium duplex development in South Yarra</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Progress:</span>
              <span className="font-medium">68%</span>
            </div>
            <div className="flex justify-between">
              <span>Target IRR:</span>
              <span className="font-medium text-green-600">22.5%</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="font-medium text-blue-600">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}