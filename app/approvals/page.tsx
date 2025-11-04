"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Clock, XCircle, AlertTriangle, Building2, FileText } from "lucide-react"
import Link from "next/link"

// Mock projects needing approval
const mockPendingProjects = [
  {
    id: "proj-005",
    name: "Perth Waterfront Resort",
    type: "Commercial",
    description: "Luxury waterfront resort development with 150 rooms, conference facilities, and premium amenities.",
    developer: "Coastal Developments Pty Ltd",
    submittedBy: "John Smith",
    submittedAt: "2024-11-05T10:30:00Z",
    status: "Submitted",
    totalInvestment: 45000000,
    requestedAmount: 35000000,
    location: "Perth, WA",
    documents: ["Business Plan", "Financial Projections", "Environmental Impact", "Building Permits"]
  },
  {
    id: "proj-006", 
    name: "Adelaide Industrial Hub",
    type: "Industrial",
    description: "Modern industrial and logistics hub with automated warehouse facilities and distribution center.",
    developer: "Industrial Solutions Group",
    submittedBy: "Sarah Johnson",
    submittedAt: "2024-11-03T14:15:00Z", 
    status: "Submitted",
    totalInvestment: 28000000,
    requestedAmount: 22000000,
    location: "Adelaide, SA",
    documents: ["Technical Specifications", "Market Analysis", "Construction Timeline", "Safety Plans"]
  }
]

export default function ApprovalsPage() {
  const { user } = useAuth()
  const [pendingProjects, setPendingProjects] = useState(mockPendingProjects)
  const [activeTab, setActiveTab] = useState("projects")

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Authentication Required</h2>
          <p className="text-gray-600">Please log in to view approvals.</p>
        </div>
      </div>
    )
  }

  // Check if user can approve projects
  const canApprove = user.role === "luxivana_admin" || user.role === "property_manager"

  if (!canApprove) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Access Restricted</h3>
            <p className="text-gray-500">
              You don't have permission to access the approvals system.
              Only administrators and property managers can approve projects.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleApproveProject = (projectId: string) => {
    setPendingProjects(prev => prev.filter(p => p.id !== projectId))
    console.log(`Project ${projectId} approved`)
    // In real app, this would make an API call
  }

  const handleRejectProject = (projectId: string) => {
    setPendingProjects(prev => prev.filter(p => p.id !== projectId))
    console.log(`Project ${projectId} rejected`)
    // In real app, this would make an API call
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
              Project Approvals
            </h1>
            <p className="text-gray-600 mt-2">
              Review and approve submitted projects
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pending Approval</p>
                  <p className="text-2xl font-bold text-amber-600">{pendingProjects.length}</p>
                </div>
                <Clock className="w-8 h-8 text-amber-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Value</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {formatCurrency(pendingProjects.reduce((sum, p) => sum + p.totalInvestment, 0))}
                  </p>
                </div>
                <Building2 className="w-8 h-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Avg. Processing</p>
                  <p className="text-2xl font-bold text-blue-600">2.3 days</p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Projects */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Projects Awaiting Approval</h2>
          
          {pendingProjects.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">All Caught Up!</h3>
                <p className="text-gray-500">
                  No projects are currently waiting for approval.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {pendingProjects.map((project) => (
                <Card key={project.id} className="border-l-4 border-l-amber-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{project.name}</CardTitle>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge className="bg-amber-100 text-amber-700 border-amber-300">
                            <Clock className="w-3 h-3 mr-1" />
                            Awaiting Approval
                          </Badge>
                          <Badge variant="outline">{project.type}</Badge>
                          <span className="text-sm text-gray-500">
                            Submitted {formatDate(project.submittedAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Project Details */}
                    <div>
                      <p className="text-gray-600 mb-4">{project.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Developer</p>
                          <p className="font-medium">{project.developer}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Location</p>
                          <p className="font-medium">{project.location}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total Investment</p>
                          <p className="font-medium">{formatCurrency(project.totalInvestment)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Requested Amount</p>
                          <p className="font-medium">{formatCurrency(project.requestedAmount)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Documents */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Submitted Documents:</p>
                      <div className="flex flex-wrap gap-2">
                        {project.documents.map((doc, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <FileText className="w-3 h-3 mr-1" />
                            {doc}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-4 border-t">
                      <Link href={`/projects/${project.id}`}>
                        <Button variant="outline">
                          View Details
                        </Button>
                      </Link>
                      <Button 
                        variant="default"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApproveProject(project.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button 
                        variant="destructive"
                        onClick={() => handleRejectProject(project.id)}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}