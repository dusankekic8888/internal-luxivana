"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { 
  Building2, 
  MapPin, 
  TrendingUp,
  Eye,
  Heart,
  Star,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  Search,
  ArrowUpDown,
  PlusCircle,
  Filter,
  Users,
  BarChart3,
  Settings,
  Send,
  Save,
  Calendar
} from 'lucide-react'
import { ProjectCreateForm } from "@/components/projects/project-create-form"
import { sampleProjects, sampleAlerts, sampleProjectStats, sampleDevelopers } from "@/lib/phase2-sample-data"
import type { Project, ProjectFilters, ProjectStatus, ProjectAlert, ProjectStats } from "@/lib/phase2-types"

type UserRole = 'developer' | 'admin' | 'investor' | 'property_manager' | 'system'
type ViewMode = 'list' | 'create' | 'detail'

// Sample user data for demo
const sampleUsers = {
  developer: {
    id: "dev_001",
    name: "Michael Johnson",
    email: "michael.johnson@premiumdev.com",
    role: "developer" as UserRole,
    company: "Premium Development Group"
  },
  admin: {
    id: "admin_001", 
    name: "David Chen",
    email: "david.chen@luxivana.com",
    role: "admin" as UserRole,
    company: "Luxivana Platform"
  },
  investor: {
    id: "inv_001",
    name: "Sarah Wilson", 
    email: "sarah.wilson@email.com",
    role: "investor" as UserRole,
    company: "Wilson Capital"
  },
  property_manager: {
    id: "pm_001",
    name: "Emma Taylor",
    email: "emma.taylor@property.com",
    role: "property_manager" as UserRole,
    company: "Taylor Property Management"
  }
}

export default function ProjectsPage() {
  const [currentUser, setCurrentUser] = useState<keyof typeof sampleUsers>('developer')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [projects, setProjects] = useState<Project[]>(sampleProjects)
  const [alerts, setAlerts] = useState<ProjectAlert[]>(sampleAlerts)
  const [filters, setFilters] = useState<ProjectFilters>({})
  const [sortBy, setSortBy] = useState<string>('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')

  const userInfo = sampleUsers[currentUser]
  
  // Safety check for userInfo
  if (!userInfo) {
    return <div>Error: User information not found</div>
  }

  // Status configuration
  const statusConfig = {
    'draft': { 
      label: 'Draft', 
      color: 'bg-gray-100 text-gray-800 border-gray-200',
      icon: <FileText className="h-3 w-3" />
    },
    'pending_admin_review': { 
      label: 'Pending Review', 
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      icon: <Clock className="h-3 w-3" />
    },
    'approved': { 
      label: 'Approved', 
      color: 'bg-green-100 text-green-800 border-green-200',
      icon: <CheckCircle className="h-3 w-3" />
    },
    'rejected': { 
      label: 'Rejected', 
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: <XCircle className="h-3 w-3" />
    },
    'active': { 
      label: 'Active', 
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: <TrendingUp className="h-3 w-3" />
    },
    'completed': { 
      label: 'Completed', 
      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: <CheckCircle className="h-3 w-3" />
    },
    'cancelled': { 
      label: 'Cancelled', 
      color: 'bg-gray-100 text-gray-800 border-gray-200',
      icon: <XCircle className="h-3 w-3" />
    }
  }

  // Filter projects based on user role and filters
  const filteredProjects = projects
    .filter(project => {
      // Role-based filtering
      if (currentUser === 'developer') {
        // Developers only see their own projects
        return userInfo && project.developerId === userInfo.id
      }
      if (currentUser === 'investor') {
        // Investors only see approved projects
        return project.status === 'approved' && project.isReadyForInvestment
      }
      if (currentUser === 'property_manager') {
        // Property managers see active and completed projects for operational management
        return project.status === 'active' || project.status === 'completed' || 
               (project.status === 'approved' && project.isReadyForInvestment)
      }
      // Admins see all projects
      
      // Search filtering
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        if (!project.title.toLowerCase().includes(searchLower) && 
            !project.developer.name.toLowerCase().includes(searchLower) &&
            !project.location.city.toLowerCase().includes(searchLower)) {
          return false
        }
      }
      
      // Status filtering
      if (filters.status && !filters.status.includes(project.status)) return false
      if (filters.type && !filters.type.includes(project.type)) return false
      if (filters.minInvestment && project.fundingStructure?.minInvestment && project.fundingStructure.minInvestment < filters.minInvestment) return false
      if (filters.maxInvestment && project.fundingStructure?.minInvestment && project.fundingStructure.minInvestment > filters.maxInvestment) return false
      
      return true
    })
    .sort((a, b) => {
      let aVal: any, bVal: any
      
      switch (sortBy) {
        case 'title':
          aVal = a.title
          bVal = b.title
          break
        case 'createdAt':
          aVal = new Date(a.createdAt)
          bVal = new Date(b.createdAt)
          break
        case 'fundingTarget':
          aVal = a.fundingStructure.totalRaiseTarget
          bVal = b.fundingStructure.totalRaiseTarget
          break
        case 'irr':
          aVal = a.financials.projectedReturns.irr
          bVal = b.financials.projectedReturns.irr
          break
        case 'rating':
          aVal = a.developer.credentials.rating
          bVal = b.developer.credentials.rating
          break
        default:
          return 0
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1
      } else {
        return aVal < bVal ? 1 : -1
      }
    })

  const handleProjectCreate = (projectData: Partial<Project>) => {
    const newProject: Project = {
      ...projectData as Project,
      id: `proj_${Date.now()}`,
      viewCount: 0,
      favoriteCount: 0,
      status: 'pending_admin_review',
      isReadyForInvestment: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      adminNotes: 'New project submission - pending initial review',
      timeline: {
        phases: [],
        keyDates: []
      }
    }
    
    setProjects([...projects, newProject])
    setViewMode('list')
    
    // Create alert for admin
    const newAlert: ProjectAlert = {
      id: `alert_${Date.now()}`,
      type: 'project_created',
      projectId: newProject.id,
      recipientId: 'admin_001',
      recipientRole: 'admin',
      title: 'New Project Submitted for Review',
      message: `${newProject.title} has been submitted by ${newProject.developer.name} and requires admin review.`,
      actionRequired: true,
      actionUrl: `/admin/projects/${newProject.id}/review`,
      createdAt: new Date().toISOString()
    }
    
    setAlerts([...alerts, newAlert])
    alert('Project submitted successfully! You will receive an email notification once it has been reviewed.')
  }

  const handleProjectApprove = (projectId: string) => {
    setProjects(projects.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            status: 'approved' as ProjectStatus, 
            isReadyForInvestment: true,
            approvedAt: new Date().toISOString(),
            approvedBy: userInfo?.id || 'unknown',
            adminNotes: 'Project approved - ready for investment phase'
          }
        : project
    ))
    
    const project = projects.find(p => p.id === projectId)
    if (project) {
      const approvalAlert: ProjectAlert = {
        id: `alert_${Date.now()}`,
        type: 'project_approved',
        projectId: projectId,
        recipientId: project.developerId,
        recipientRole: 'developer',
        title: 'Project Approved - Ready for Investment',
        message: `Congratulations! ${project.title} has been approved and is now ready for investment phase.`,
        actionRequired: false,
        actionUrl: `/projects/${projectId}`,
        createdAt: new Date().toISOString()
      }
      setAlerts([...alerts, approvalAlert])
    }
    
    alert('Project approved successfully! Developer has been notified.')
  }

  const handleProjectReject = (projectId: string, reason: string) => {
    setProjects(projects.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            status: 'rejected' as ProjectStatus,
            rejectionReason: reason,
            adminNotes: `Project rejected - ${reason}`
          }
        : project
    ))
    
    const project = projects.find(p => p.id === projectId)
    if (project) {
      const rejectionAlert: ProjectAlert = {
        id: `alert_${Date.now()}`,
        type: 'project_rejected',
        projectId: projectId,
        recipientId: project.developerId,
        recipientRole: 'developer',
        title: 'Project Requires Changes',
        message: `${project.title} has been reviewed and requires changes: ${reason}`,
        actionRequired: true,
        actionUrl: `/projects/${projectId}/edit`,
        createdAt: new Date().toISOString()
      }
      setAlerts([...alerts, rejectionAlert])
    }
    
    alert('Project rejected. Developer has been notified with feedback.')
  }

  const handleProjectClick = (project: Project) => {
    setViewMode('detail')
    setSelectedProject(project)
    // Increment view count
    setProjects(projects.map(p => 
      p.id === project.id 
        ? { ...p, viewCount: p.viewCount + 1 }
        : p
    ))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (viewMode === 'create') {
    return (
      <div className="min-h-screen bg-gray-50">
        <ProjectCreateForm 
          onSubmit={handleProjectCreate}
          onCancel={() => setViewMode('list')}
          developer={sampleDevelopers.find(dev => dev.id === userInfo?.id) || sampleDevelopers[0]}
        />
      </div>
    )
  }

  // Project Detail View
  if (viewMode === 'detail' && selectedProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header with Back Button */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Button 
                variant="outline" 
                onClick={() => {
                  setViewMode('list')
                  setSelectedProject(null)
                }}
                className="flex items-center gap-2"
              >
                ← Back to Projects
              </Button>
              <div className="flex items-center gap-2">
                <Building2 className="h-6 w-6" />
                <h1 className="text-3xl font-bold text-gray-900">{selectedProject.title}</h1>
              </div>
            </div>
            <p className="text-lg text-gray-600 max-w-4xl">{selectedProject.description}</p>
          </div>

          {/* Project Detail Content */}
          <div className="space-y-8">
            {/* Top Information Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="font-medium">{selectedProject.location.address}</div>
                  <div className="text-gray-600">
                    {selectedProject.location.city}, {selectedProject.location.state} {selectedProject.location.zipCode}
                  </div>
                  <div className="text-gray-600">{selectedProject.location.country}</div>
                </CardContent>
              </Card>

              {/* Project Details Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    Project Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium capitalize">{selectedProject.type.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-medium">{selectedProject.basics?.projectSize || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Units:</span>
                    <span className="font-medium">{selectedProject.basics?.estimatedUnits || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completion:</span>
                    <span className="font-medium">{formatDate(selectedProject.basics?.expectedCompletion)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats Card */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Status:</span>
                    <Badge variant={
                      selectedProject.status === 'approved' ? 'default' :
                      selectedProject.status === 'active' ? 'default' :
                      selectedProject.status === 'completed' ? 'default' :
                      selectedProject.status === 'rejected' ? 'destructive' :
                      'secondary'
                    }>
                      {selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1).replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Views:</span>
                    <span className="font-medium">{selectedProject.viewCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Favorites:</span>
                    <span className="font-medium">{selectedProject.favoriteCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span className="font-medium">{formatDate(selectedProject.createdAt)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Financial Information */}
            {selectedProject.fundingStructure && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <TrendingUp className="h-6 w-6" />
                    Financial Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Financial Metrics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
                    <div className="bg-blue-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-blue-600 font-medium mb-2">Total Project Cost</div>
                      <div className="font-bold text-2xl text-blue-700">
                        {formatCurrency(selectedProject.fundingStructure.totalProjectCost)}
                      </div>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-green-600 font-medium mb-2">Funding Target</div>
                      <div className="font-bold text-2xl text-green-700">
                        {formatCurrency(selectedProject.fundingStructure.totalRaiseTarget)}
                      </div>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-purple-600 font-medium mb-2">Min Investment</div>
                      <div className="font-bold text-2xl text-purple-700">
                        {formatCurrency(selectedProject.fundingStructure.minInvestment)}
                      </div>
                    </div>
                    <div className="bg-indigo-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-indigo-600 font-medium mb-2">Max Investment</div>
                      <div className="font-bold text-2xl text-indigo-700">
                        {formatCurrency(selectedProject.fundingStructure.maxInvestment || 0)}
                      </div>
                    </div>
                    <div className="bg-orange-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-orange-600 font-medium mb-2">Expected IRR</div>
                      <div className="font-bold text-2xl text-orange-700">
                        {selectedProject.financials?.projectedReturns?.irr || 0}%
                      </div>
                    </div>
                    <div className="bg-red-50 p-6 rounded-lg text-center border">
                      <div className="text-sm text-red-600 font-medium mb-2">MOIC</div>
                      <div className="font-bold text-2xl text-red-700">
                        {selectedProject.financials?.projectedReturns?.moic || 0}x
                      </div>
                    </div>
                  </div>
                  
                  {/* Investment Terms */}
                  {selectedProject.terms && (
                    <div className="border-t pt-8">
                      <h3 className="font-semibold text-lg mb-6">Investment Terms</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gray-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-gray-600 font-medium mb-2">Investment Type</div>
                          <div className="font-medium capitalize">{selectedProject.terms?.investmentType || 'Equity'}</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-gray-600 font-medium mb-2">Lock-in Period</div>
                          <div className="font-medium">{selectedProject.terms?.lockInPeriod || 36} months</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-gray-600 font-medium mb-2">Hold Period</div>
                          <div className="font-medium">{selectedProject.terms?.projectedHoldPeriod || 48} months</div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-gray-600 font-medium mb-2">Management Fee</div>
                          <div className="font-medium">{selectedProject.terms?.managementFee || 2}%</div>
                        </div>
                      </div>
                      
                      {selectedProject.terms?.exitStrategy && (
                        <div className="mt-6">
                          <div className="font-medium text-gray-700 mb-3">Exit Strategy</div>
                          <div className="bg-gray-50 p-4 rounded-lg border">{selectedProject.terms.exitStrategy}</div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Timeline Information */}
            {selectedProject.timeline?.phases && selectedProject.timeline.phases.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Calendar className="h-6 w-6" />
                    Project Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {selectedProject.timeline.phases.map((phase, index) => (
                      <div key={phase.id} className="border-l-4 border-blue-500 pl-6 pb-6">
                        <h4 className="font-semibold text-lg mb-2">{phase.name}</h4>
                        <p className="text-gray-600 mb-4">{phase.description}</p>
                        <div className="flex items-center gap-6 text-sm mb-4">
                          <span>Start: {formatDate(phase.startDate)}</span>
                          <span>End: {formatDate(phase.endDate)}</span>
                          <Badge variant={
                            phase.status === 'completed' ? 'default' :
                            phase.status === 'in_progress' ? 'default' :
                            phase.status === 'approved' ? 'secondary' :
                            'outline'
                          }>
                            {phase.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        {phase.progressPct > 0 && (
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>{phase.progressPct}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                              <div 
                                className="bg-blue-600 h-3 rounded-full" 
                                style={{width: `${phase.progressPct}%`}}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Developer Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Users className="h-6 w-6" />
                  Developer Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-xl">
                      {selectedProject.developer?.name?.split(' ').map(n => n[0]).join('') || 'D'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-xl mb-2">{selectedProject.developer?.name || 'Developer'}</h3>
                    <p className="text-gray-600 text-lg mb-4">{selectedProject.developer?.company || 'Company'}</p>
                    <p className="text-gray-500 mb-6">{selectedProject.developer?.email}</p>
                    
                    {selectedProject.developer?.credentials && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="bg-yellow-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-yellow-600 font-medium mb-2">Rating</div>
                          <div className="font-bold text-lg">⭐ {selectedProject.developer.credentials.rating}/5</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-blue-600 font-medium mb-2">Completed Projects</div>
                          <div className="font-bold text-lg">{selectedProject.developer.credentials.completedProjects}</div>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg text-center border">
                          <div className="text-sm text-green-600 font-medium mb-2">Total Value Delivered</div>
                          <div className="font-bold text-lg">{formatCurrency(selectedProject.developer.credentials.totalValueDelivered)}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Investment Actions */}
            {currentUser === 'investor' && selectedProject.status === 'approved' && selectedProject.isReadyForInvestment && (
              <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-semibold text-green-800 mb-4">Investment Opportunity</h3>
                    <p className="text-green-700 mb-6 text-lg">This project is ready for investment</p>
                    <Button className="bg-green-600 hover:bg-green-700" size="lg">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Invest in This Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Admin Notes */}
            {selectedProject.adminNotes && (currentUser === 'admin' || currentUser === 'developer') && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Admin Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-blue-50 p-4 rounded-lg border">{selectedProject.adminNotes}</div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Phase 2 - Project Management
              </h1>
              <p className="mt-2 text-gray-600">
                {currentUser === 'admin' && 'Review and approve project submissions'}
                {currentUser === 'developer' && 'Create and manage your project portfolio'}
                {currentUser === 'investor' && 'Discover vetted investment opportunities'}
                {currentUser === 'property_manager' && 'Oversee operational management and performance tracking'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={currentUser} onValueChange={(value) => setCurrentUser(value as keyof typeof sampleUsers)}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select user role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="developer">👨‍💻 Developer</SelectItem>
                  <SelectItem value="admin">👨‍💼 Admin</SelectItem>
                  <SelectItem value="investor">💰 Investor</SelectItem>
                  <SelectItem value="property_manager">🏠 Property Manager</SelectItem>
                </SelectContent>
              </Select>
              
              {currentUser === 'developer' && (
                <Button onClick={() => setViewMode('create')} className="bg-blue-600 hover:bg-blue-700">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Project
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {userInfo.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{userInfo.name}</h3>
                <p className="text-gray-600">{userInfo.company}</p>
                <p className="text-sm text-gray-500">{userInfo.email}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{filteredProjects.length}</p>
                </div>
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {currentUser === 'admin' ? 'Pending Review' : 'Approved'}
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    {currentUser === 'admin' 
                      ? projects.filter(p => p.status === 'pending_admin_review').length
                      : projects.filter(p => p.status === 'approved').length
                    }
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Funding</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {formatCurrency(filteredProjects.reduce((acc, p) => acc + p.fundingStructure.totalRaiseTarget, 0))}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg IRR</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {(filteredProjects.reduce((acc, p) => acc + p.financials.projectedReturns.irr, 0) / (filteredProjects.length || 1)).toFixed(1)}%
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select onValueChange={(value) => setFilters({...filters, status: value === 'all' || !value ? undefined : [value as ProjectStatus]})}>
                  <SelectTrigger>
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="pending_admin_review">Pending Review</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type</label>
                <Select onValueChange={(value) => setFilters({...filters, type: value === 'all' || !value ? undefined : [value]})}>
                  <SelectTrigger>
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    <SelectItem value="residential">Residential</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="mixed_use">Mixed Use</SelectItem>
                    <SelectItem value="hospitality">Hospitality</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <div className="flex space-x-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="createdAt">Date Created</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="fundingTarget">Funding Target</SelectItem>
                      <SelectItem value="irr">Expected IRR</SelectItem>
                      <SelectItem value="rating">Developer Rating</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  >
                    <ArrowUpDown className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const status = statusConfig[project.status]
            
            return (
              <Card 
                key={project.id} 
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => handleProjectClick(project)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={status.color}>
                          {status.icon}
                          <span className="ml-1">{status.label}</span>
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {project.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{project.favoriteCount}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Location */}
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {project.location.city}, {project.location.state}
                  </div>

                  {/* Developer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-semibold text-xs">
                          {project.developer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium">{project.developer.name}</div>
                        <div className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-400 mr-1" />
                          <span className="text-xs text-gray-500">{project.developer.credentials.rating}/5</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Financial Summary */}
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                    <div>
                      <div className="text-xs text-gray-500">Funding Target</div>
                      <div className="font-semibold text-sm">
                        {formatCurrency(project.fundingStructure?.totalRaiseTarget || 0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Expected IRR</div>
                      <div className="font-semibold text-sm text-green-600">
                        {project.financials?.projectedReturns?.irr || 0}%
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Min Investment</div>
                      <div className="font-semibold text-sm">
                        {formatCurrency(project.fundingStructure?.minInvestment || 0)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Completion</div>
                      <div className="font-semibold text-sm">
                        {formatDate(project.basics?.expectedCompletion)}
                      </div>
                    </div>
                  </div>

                  {/* Admin Actions */}
                  {currentUser === 'admin' && project.status === 'pending_admin_review' && (
                    <div className="flex space-x-2 pt-2 border-t">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleProjectApprove(project.id)
                        }}
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive" 
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedProject(project)
                          setShowRejectModal(true)
                        }}
                      >
                        <XCircle className="h-3 w-3 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}

                  {/* Investment Button for Approved Projects */}
                  {currentUser === 'investor' && project.status === 'approved' && project.isReadyForInvestment && (
                    <Button className="w-full" onClick={(e) => e.stopPropagation()}>
                      <TrendingUp className="h-4 w-4 mr-2" />
                      View Investment Details
                    </Button>
                  )}

                  {/* Property Manager Actions */}
                  {currentUser === 'property_manager' && (project.status === 'active' || project.status === 'completed') && (
                    <div className="flex space-x-2 pt-2 border-t">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          alert(`Opening operational dashboard for ${project.title}`)
                        }}
                      >
                        <Settings className="h-3 w-3 mr-1" />
                        Manage
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation()
                          alert(`Viewing financial reports for ${project.title}`)
                        }}
                      >
                        <BarChart3 className="h-3 w-3 mr-1" />
                        Reports
                      </Button>
                    </div>
                  )}

                  {/* Property Manager View for Approved Projects */}
                  {currentUser === 'property_manager' && project.status === 'approved' && project.isReadyForInvestment && (
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700" 
                      onClick={(e) => {
                        e.stopPropagation()
                        alert(`Setting up operational management for ${project.title}`)
                      }}
                    >
                      <Building2 className="h-4 w-4 mr-2" />
                      Setup Management
                    </Button>
                  )}

                  {/* View Count */}
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
                    <div className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {project.viewCount} views
                    </div>
                    <div>
                      Created {formatDate(project.createdAt)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || filters.status || filters.type 
                  ? 'Try adjusting your filters or search terms'
                  : currentUser === 'developer' 
                    ? 'Create your first project to get started'
                    : 'No projects available'}
              </p>
              {currentUser === 'developer' && !searchTerm && !filters.status && !filters.type && (
                <Button onClick={() => setViewMode('create')} className="bg-blue-600 hover:bg-blue-700">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Your First Project
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Project Detail Modal */}
        {selectedProject && !showRejectModal && (
          <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
            <DialogContent className="max-w-[95vw] w-[95vw] max-h-[95vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Building2 className="h-6 w-6" />
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-base">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Top Information Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Location Card */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Location
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-1">
                      <div className="font-medium text-sm">{selectedProject.location.address}</div>
                      <div className="text-gray-600 text-sm">
                        {selectedProject.location.city}, {selectedProject.location.state} {selectedProject.location.zipCode}
                      </div>
                      <div className="text-gray-600 text-sm">{selectedProject.location.country}</div>
                    </CardContent>
                  </Card>

                  {/* Project Details Card */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Building2 className="h-4 w-4" />
                        Project Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-medium capitalize">{selectedProject.type.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Size:</span>
                        <span className="font-medium">{selectedProject.basics?.projectSize || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Units:</span>
                        <span className="font-medium">{selectedProject.basics?.estimatedUnits || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Completion:</span>
                        <span className="font-medium">{formatDate(selectedProject.basics?.expectedCompletion)}</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Stats Card */}
                  <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Quick Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Status:</span>
                        <Badge variant={
                          selectedProject.status === 'approved' ? 'default' :
                          selectedProject.status === 'active' ? 'default' :
                          selectedProject.status === 'completed' ? 'default' :
                          selectedProject.status === 'rejected' ? 'destructive' :
                          'secondary'
                        } className="text-xs">
                          {selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1).replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Views:</span>
                        <span className="font-medium">{selectedProject.viewCount}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Favorites:</span>
                        <span className="font-medium">{selectedProject.favoriteCount}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium">{formatDate(selectedProject.createdAt)}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Financial Information */}
                {selectedProject.fundingStructure && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Financial Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {/* Financial Metrics Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-blue-600 font-medium mb-1">Total Project Cost</div>
                          <div className="font-bold text-lg text-blue-700">
                            {formatCurrency(selectedProject.fundingStructure.totalProjectCost)}
                          </div>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-green-600 font-medium mb-1">Funding Target</div>
                          <div className="font-bold text-lg text-green-700">
                            {formatCurrency(selectedProject.fundingStructure.totalRaiseTarget)}
                          </div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-purple-600 font-medium mb-1">Min Investment</div>
                          <div className="font-bold text-lg text-purple-700">
                            {formatCurrency(selectedProject.fundingStructure.minInvestment)}
                          </div>
                        </div>
                        <div className="bg-indigo-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-indigo-600 font-medium mb-1">Max Investment</div>
                          <div className="font-bold text-lg text-indigo-700">
                            {formatCurrency(selectedProject.fundingStructure.maxInvestment || 0)}
                          </div>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-orange-600 font-medium mb-1">Expected IRR</div>
                          <div className="font-bold text-lg text-orange-700">
                            {selectedProject.financials?.projectedReturns?.irr || 0}%
                          </div>
                        </div>
                        <div className="bg-red-50 p-4 rounded-lg text-center">
                          <div className="text-xs text-red-600 font-medium mb-1">MOIC</div>
                          <div className="font-bold text-lg text-red-700">
                            {selectedProject.financials?.projectedReturns?.moic || 0}x
                          </div>
                        </div>
                      </div>
                      
                      {/* Investment Terms */}
                      {selectedProject.terms && (
                        <div className="border-t pt-6">
                          <h4 className="font-semibold text-base mb-4">Investment Terms</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="bg-gray-50 p-3 rounded-lg text-center">
                              <div className="text-xs text-gray-600 font-medium mb-1">Investment Type</div>
                              <div className="font-medium text-sm capitalize">{selectedProject.terms?.investmentType || 'Equity'}</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg text-center">
                              <div className="text-xs text-gray-600 font-medium mb-1">Lock-in Period</div>
                              <div className="font-medium text-sm">{selectedProject.terms?.lockInPeriod || 36} months</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg text-center">
                              <div className="text-xs text-gray-600 font-medium mb-1">Hold Period</div>
                              <div className="font-medium text-sm">{selectedProject.terms?.projectedHoldPeriod || 48} months</div>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg text-center">
                              <div className="text-xs text-gray-600 font-medium mb-1">Management Fee</div>
                              <div className="font-medium text-sm">{selectedProject.terms?.managementFee || 2}%</div>
                            </div>
                          </div>
                          
                          {selectedProject.terms?.exitStrategy && (
                            <div className="mt-4">
                              <div className="text-sm font-medium text-gray-700 mb-2">Exit Strategy</div>
                              <div className="text-sm bg-gray-50 p-3 rounded-lg border">{selectedProject.terms.exitStrategy}</div>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {/* Timeline Information */}
                {selectedProject.timeline?.phases && selectedProject.timeline.phases.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Project Timeline
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedProject.timeline.phases.map((phase, index) => (
                          <div key={phase.id} className="border-l-4 border-blue-500 pl-4">
                            <h5 className="font-semibold">{phase.name}</h5>
                            <p className="text-sm text-gray-600 mb-2">{phase.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                              <span>Start: {formatDate(phase.startDate)}</span>
                              <span>End: {formatDate(phase.endDate)}</span>
                              <Badge variant={
                                phase.status === 'completed' ? 'default' :
                                phase.status === 'in_progress' ? 'default' :
                                phase.status === 'approved' ? 'secondary' :
                                'outline'
                              }>
                                {phase.status.replace('_', ' ')}
                              </Badge>
                            </div>
                            {phase.progressPct > 0 && (
                              <div className="mt-2">
                                <div className="flex justify-between text-sm mb-1">
                                  <span>Progress</span>
                                  <span>{phase.progressPct}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-600 h-2 rounded-full" 
                                    style={{width: `${phase.progressPct}%`}}
                                  ></div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Developer Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Developer
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold text-lg">
                          {selectedProject.developer?.name?.split(' ').map(n => n[0]).join('') || 'D'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-lg">{selectedProject.developer?.name || 'Developer'}</h4>
                        <p className="text-gray-600 mb-2">{selectedProject.developer?.company || 'Company'}</p>
                        <p className="text-sm text-gray-500 mb-4">{selectedProject.developer?.email}</p>
                        
                        {selectedProject.developer?.credentials && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div className="text-center p-2 bg-yellow-50 rounded">
                              <div className="text-xs text-gray-600 mb-1">Rating</div>
                              <div className="font-medium">⭐ {selectedProject.developer.credentials.rating}/5</div>
                            </div>
                            <div className="text-center p-2 bg-blue-50 rounded">
                              <div className="text-xs text-gray-600 mb-1">Projects</div>
                              <div className="font-medium">{selectedProject.developer.credentials.completedProjects}</div>
                            </div>
                            <div className="text-center p-2 bg-green-50 rounded">
                              <div className="text-xs text-gray-600 mb-1">Total Value</div>
                              <div className="font-medium">{formatCurrency(selectedProject.developer.credentials.totalValueDelivered)}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Investment Actions */}
                {currentUser === 'investor' && selectedProject.status === 'approved' && selectedProject.isReadyForInvestment && (
                  <Card className="border-green-200 bg-green-50">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold text-green-800 mb-2">Investment Opportunity</h3>
                        <p className="text-green-700 mb-4">This project is ready for investment</p>
                        <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Invest in This Project
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Admin Notes */}
                {selectedProject.adminNotes && (currentUser === 'admin' || currentUser === 'developer') && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Admin Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm bg-blue-50 p-3 rounded-lg">{selectedProject.adminNotes}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Reject Modal */}
        {showRejectModal && selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Reject Project</CardTitle>
                <CardDescription>
                  Please provide a reason for rejecting "{selectedProject.title}"
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Enter rejection reason..."
                  rows={4}
                />
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setShowRejectModal(false)
                      setRejectionReason('')
                      setSelectedProject(null)
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={() => {
                      handleProjectReject(selectedProject.id, rejectionReason)
                      setShowRejectModal(false)
                      setRejectionReason('')
                      setSelectedProject(null)
                    }}
                    disabled={!rejectionReason.trim()}
                  >
                    Reject Project
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
