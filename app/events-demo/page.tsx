"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"
import { ProjectEvents } from "@/components/projects/project-events"

export default function SimpleEventsDemo() {
  const { user, login } = useAuth()

  // Auto-login as investor for demo purposes
  useEffect(() => {
    if (!user) {
      login("investor@luxivana.com", "password")
    }
  }, [user, login])

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardContent className="text-center py-8">
            <p>Logging in as investor...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Hardy St Duplex - Events Demo</h1>
          <p className="text-gray-600 mt-2">View all project events and incident tracking</p>
        </div>
        <div className="text-sm text-gray-600">
          Logged in as: <span className="font-medium">{user.firstName} {user.lastName}</span> ({user.role})
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Project Events for Hardy St Duplex</CardTitle>
          <CardDescription>
            Real-time event tracking showing plumbing emergency, landscaping completion, and other project activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-600 mb-4">
            <strong>Available Events:</strong>
            <ul className="mt-2 space-y-1">
              <li>• Plumbing Emergency Unit A - $12,500 impact, 3-day delay</li>
              <li>• Garden Landscaping Completion - $8,500 cost, 2 days ahead</li>
              <li>• Property Insurance Renewal - $2,400 annual savings</li>
              <li>• Unit B Tenant Lease Renewal - $18,720 additional income</li>
              <li>• Council Final Inspection Approval - Risk reduction</li>
              <li>• Kitchen Installation Progress - $45,000 value-add</li>
            </ul>
          </div>
        </CardContent>
      </Card>
      
      {/* Events Component */}
      <ProjectEvents projectId="proj-004" />
    </div>
  )
}