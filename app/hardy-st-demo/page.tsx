"use client"

import { useState, useEffect } from "react"
import { ProjectDetailWithMilestones } from "@/components/projects/project-detail-with-milestones"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"

export default function HardyStProjectDemo() {
  const [showProjectDetail, setShowProjectDetail] = useState(false)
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

  if (showProjectDetail) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4">
          <ProjectDetailWithMilestones 
            projectId="proj-004" 
            onBack={() => setShowProjectDetail(false)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Hardy St Duplex - Investor View Demo</h1>
        <div className="text-sm text-gray-600">
          Logged in as: <span className="font-medium">{user.firstName} {user.lastName}</span> ({user.role})
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>25 Hardy St Duplex Project</CardTitle>
          <CardDescription>
            Premium duplex development with comprehensive event tracking and investor transparency
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Status:</span> Active
              </div>
              <div>
                <span className="font-medium">Progress:</span> 68%
              </div>
              <div>
                <span className="font-medium">Target IRR:</span> 22.5%
              </div>
              <div>
                <span className="font-medium">Active Events:</span> 2
              </div>
            </div>
            
            <div className="pt-4">
              <h3 className="font-semibold mb-2">Recent Events Available:</h3>
              <ul className="text-sm space-y-1 text-gray-600">
                <li>• Plumbing Emergency Unit A (Medium Priority - Ongoing)</li>
                <li>• Garden Landscaping Completion (Low Priority - Resolved)</li>
                <li>• Property Insurance Renewal Secured (Low Priority - Resolved)</li>
                <li>• Unit B Tenant Lease Renewal (Medium Priority - Resolved)</li>
                <li>• Council Final Inspection Approval (Low Priority - Resolved)</li>
                <li>• Kitchen Installation Progress (Low Priority - Ongoing)</li>
              </ul>
            </div>
            
            <Button 
              onClick={() => setShowProjectDetail(true)}
              className="w-full"
            >
              View Project Detail with Events
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>How to View Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>1. Click "View Project Detail with Events" above</p>
            <p>2. Navigate to the <strong>"Events"</strong> tab in the project detail view</p>
            <p>3. You'll see all Hardy St Duplex events with:</p>
            <ul className="ml-4 space-y-1">
              <li>• Financial impact tracking</li>
              <li>• Timeline impact analysis</li>
              <li>• Severity and status indicators</li>
              <li>• Contractor and resolution details</li>
              <li>• Investor communication transparency</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}